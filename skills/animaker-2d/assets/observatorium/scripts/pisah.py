"""Bagi WAV beruntun di jeda antarbab, tanpa mengubah tempo atau membuang sampel."""

from pathlib import Path
import io
import difflib
import wave

import numpy as np

from studio import sesi, baca, simpan, sha
from waktu import norm

SR = 48000
STUDIO = Path("out/studio")


def jeda(x, akhir, mulai):
    # Beri bobot pada bagian pelan, tetapi jangan berpindah ke suku kata lain.
    if mulai < akhir - 0.1 or not 0 < mulai < len(x) / SR:
        raise ValueError(f"Periksa batas {akhir:.3f}–{mulai:.3f} detik")
    tengah = round((akhir + mulai) * SR / 2)
    radius = max(0.06, (mulai - akhir) * 0.5)
    lo = max(960, tengah - round(radius * SR))
    hi = min(len(x) - 960, tengah + round(radius * SR))
    if hi <= lo:
        raise ValueError("Batas bab di luar audio")
    q = np.arange(lo, hi + 1, 48)
    y = x[lo - 960 : hi + 960].astype(float) / 32768
    ss = np.concatenate(([0.0], np.cumsum(y * y)))
    rms = np.sqrt((ss[q - lo + 1920] - ss[q - lo]) / 1920)
    index = np.argmin(rms + 0.0006 * abs(q - tengah) / max(1, hi - lo))
    return int(q[index]), round(float(20 * np.log10(max(1e-7, rms[index]))), 2)


def pulihkan(row):
    """Pakai waktu ASR hanya bila kata cocok dan dekat, tanpa melewati tetangga."""
    words = [dict(w) for w in row["words"]]
    heard = row.get("heard", [])

    def tokens(seq):
        return [norm(w["word"]) for w in seq]

    matcher = difflib.SequenceMatcher(
        None, tokens(words), tokens(heard), autojunk=False
    )
    for a, b, count in matcher.get_matching_blocks():
        for i in range(a, a + count):
            w = words[i]
            q = heard[b + i - a]
            if w["end"] > w["start"] or abs(w["start"] - q["end"]) > 0.18:
                continue
            start = max(q["start"], words[i - 1]["end"] if i else 0)
            end = min(
                q["end"],
                words[i + 1]["start"] if i + 1 < len(words) else row["duration"],
            )
            if 0.035 <= end - start <= 0.8:
                w.update(start=start, end=end, sumber="ASR")
    return words


def rangkai():
    cfg, blok = sesi()
    if baca(STUDIO / "studio.json") != dict(**cfg, script=blok):
        raise ValueError("Profil atau naskah berubah")
    bab = {b["id"]: b["spoken"] for b in baca("paragraf.json")["script"]}
    hasil = baca(STUDIO / "selaras.json")["lines"]
    if [x["id"] for x in hasil] != [x["id"] for x in blok]:
        raise ValueError("Sesi tidak lengkap atau tidak urut")
    for b, row in zip(blok, hasil):
        key = b["id"]
        raw = (STUDIO / (key + ".wav")).read_bytes()
        if sha(raw) != row["wavSha256"] or b["spoken"] != row["spoken"]:
            raise ValueError("Penyelarasan usang " + key)
        with wave.open(io.BytesIO(raw)) as f:
            if f.getparams()[:3] != (1, 2, SR):
                raise ValueError("Butuh PCM mono 16-bit 48 kHz")
            x = np.frombuffer(f.readframes(f.getnframes()), "<i2")
        words = pulihkan(row)
        if abs(len(x) / SR - row["duration"]) > 0.005 or norm(
            "".join(w["word"] for w in words)
        ) != norm(b["spoken"]):
            raise ValueError("Durasi atau kata berbeda " + key)
        offsets = np.cumsum([0] + [len(norm(w["word"])) for w in words]).tolist()
        start = i = n = 0
        for k in b["bab"]:
            n += len(norm(bab[k]))
            j = offsets.index(n) if k != b["bab"][-1] else len(words)
            if j == len(words):
                end, level = len(x), None
            else:
                end, level = jeda(x, words[j - 1]["end"], words[j]["start"])
            if end <= start:
                raise ValueError("Bab kosong " + k)
            duration = (end - start) / SR

            def cap(t):
                return round(min(duration, max(0, t - start / SR)), 6)

            local = [
                dict(w, start=cap(w["start"]), end=cap(w["end"])) for w in words[i:j]
            ]
            buffer = io.BytesIO()
            with wave.open(buffer, "wb") as f:
                f.setparams((1, 2, SR, 0, "NONE", "none"))
                f.writeframes(x[start:end].tobytes())
            payload = buffer.getvalue()
            meta = dict(
                id=k,
                sesi=key,
                startSample=start,
                endSample=end,
                rmsAkhirDb=level,
                dariASR=sum(w.get("sumber") == "ASR" for w in local),
            )
            yield (
                payload,
                meta,
                dict(
                    id=k,
                    spoken=bab[k],
                    duration=duration,
                    words=local,
                    collapsedWords=sum(w["end"] <= w["start"] for w in local),
                    wavSha256=sha(payload),
                ),
            )
            start, i = end, j


def main():
    cfg, _ = sesi()
    dest = Path("out/babak")
    paket = list(rangkai())
    hasil = [v for _, _, v in paket]
    catatan = dict(
        model=cfg["model"],
        revision="studio",
        voice=cfg["voice"],
        referenceSha256=sha(cfg["voice"].encode()),
        guideSha256=sha(cfg["style"].encode()),
        takes=[m for _, m, _ in paket],
    )
    if dest.exists() and any(dest.iterdir()):
        raise ValueError("Arsipkan out/babak sebelum membuat versi baru")
    dest.mkdir(parents=True, exist_ok=True)
    for raw, m, v in paket:
        (dest / (v["id"] + ".wav")).write_bytes(raw)
        if v["collapsedWords"] or (
            m["rmsAkhirDb"] is not None and m["rmsAkhirDb"] > -44
        ):
            print("Dengarkan", m, "kata berdurasi nol", v["collapsedWords"])
    simpan(dest / "catatan-studio.json", catatan)
    simpan("out/ucapan.json", dict(lines=hasil))
    print(len(hasil), "bab", round(sum(v["duration"] for v in hasil), 2), "detik")


if __name__ == "__main__":
    main()
