"""Jam tunggal 48 kHz, 60 fps. Simpan satu slot gambar per aksi tutur."""

import argparse
import difflib
import json
import math
import re
import subprocess
import textwrap
import wave
from pathlib import Path

parser = argparse.ArgumentParser(description="Susun WAV, takarir dan jam cerita")
parser.add_argument(
    "--kunci",
    action="store_true",
    help="Pertahankan jumlah frame dan pemicu dari src/waktu.json ketika memperbaiki rekaman",
)
parser.add_argument(
    "--pemicu",
    nargs="+",
    default=[],
    help="Hitung ulang pemicu kata hanya pada shot ini saat --kunci",
)
args = parser.parse_args()
import numpy as np


def read(p):
    return json.loads(Path(p).read_text(encoding="utf-8-sig"))


def save(p, x):
    Path(p).write_text(
        json.dumps(x, ensure_ascii=False, indent=1) + "\n", encoding="utf8"
    )


def norm(w):
    return re.sub("[^a-z0-9]", "", w.lower())


def ms(f):
    return round(f * 1000 / 60)


def timestamp(n):
    return f"{n // 3600000:02}:{n // 60000 % 60:02}:{n // 1000 % 60:02},{n % 1000:03}"


def arrange(words, stamp, end):
    out = []
    while words:
        candidates = []
        for j in range(1, len(words) + 1):
            s = " ".join(words[:j])
            if len(s) > 71:
                break
            ln = textwrap.wrap(
                s, width=37, break_long_words=False, break_on_hyphens=False
            )
            if len(ln) > 2:
                break
            dt = (stamp[j] if j < len(words) else end) - stamp[0]
            cps = len(s) / max(0.1, dt)
            score = (
                (
                    10
                    if j == len(words)
                    else 4
                    if s[-1] in ".!?"
                    else 2
                    if s[-1] == ","
                    else 0
                )
                - 0.6 * abs(dt - 3.4)
                - 6 * (dt < 1.18)
                - 6 * (dt > 5.9)
                - max(0, cps - 17)
                - 4 * (len(words) - j == 1)
            )
            if (
                j == len(words)
                and dt > 4
                and any(w.endswith(("?", "!")) for w in words[: j - 1])
            ):
                score -= 10
            if len(s) > 37:
                q = min(
                    (
                        q
                        for q in range(1, j)
                        if max(len(" ".join(words[:q])), len(" ".join(words[q:j])))
                        <= 37
                    ),
                    key=lambda q: abs(
                        len(" ".join(words[:q])) - len(" ".join(words[q:j]))
                    ),
                )
                ln = [" ".join(words[:q]), " ".join(words[q:j])]
            candidates.append((score, j, "\n".join(ln)))
        _, j, line = max(candidates)
        out.append((stamp[0], line))
        words = words[j:]
        stamp = stamp[j:]
    return out


script = read("naskah.json")["script"]
locked = {r["id"]: r for r in read("src/waktu.json")} if args.kunci else {}
if set(args.pemicu) - set(locked):
    raise ValueError("--pemicu memerlukan --kunci dan ID yang ada di linimasa.")
if args.kunci and list(locked) != [r["id"] for r in script]:
    raise ValueError("Urutan naskah berbeda. Buat ulang linimasa.")
if not all(re.fullmatch("[a-z0-9]+-[1-4]", r["id"]) for r in script):
    raise ValueError("ID tidak sah")


def stretch(samples, tempo):
    # WSOLA hanya dipakai untuk koreksi pendek. Tidak mengubah tinggi nada.
    raw = subprocess.run(
        [
            "ffmpeg",
            "-v",
            "error",
            "-nostdin",
            "-f",
            "f32le",
            "-ar",
            "48000",
            "-ac",
            "1",
            "-i",
            "pipe:0",
            "-af",
            f"atempo={tempo:.8f}",
            "-f",
            "f32le",
            "pipe:1",
        ],
        input=samples.astype("<f4").tobytes(),
        capture_output=True,
        check=True,
    )
    return np.frombuffer(raw.stdout, "<f4").copy()


prev = {r["id"]: r for r in read("out/ucapan.json")["lines"]}
alt = (
    {r["id"]: r for r in read("out/ulang.json")["lines"]}
    if Path("out/ulang.json").exists()
    else {}
)
hits = {
    "warung-1": "sekarang",
    "warung-2": "geser",
    "warung-3": "setitik",
    "warung-4": "ngaduk",
    "pesan-1": "itu",
    "pesan-2": "tengah",
    "pesan-3": "jelas",
    "lapak-3": "dekat",
    "lapak-4": "semut",
    "tanah-4": "lautan",
    "datar-2": "datar",
    "datar-3": "Anaksimenes",
    "malam-2": "digigit",
    "malam-4": "melengkung",
    "koin-2": "miringkan",
    "koin-3": "putar",
    "kota-3": "Eratostenes",
    "jejak-2": "Kleomedes",
    "jejak-4": "Siene",
    "sumur-3": "dasar",
    "sumur-4": "tanahnya",
    "curiga-2": "pemberat",
    "lampu-1": "pinggir",
    "lampu-2": "bayangan",
    "malam-1": "teras",
    "malam-3": "tunggu",
    "gerhana-2": "bumi",
    "koin-4": "koin",
    "bintang-4": "pindah",
    "pelaut-4": "semut",
    "curiga-4": "meja",
    "jauh-3": "sejajar",
    "pulang-1": "benang",
    "penutup-2": "dua",
    "lampu-4": "tinggi",
    "tegak-1": "tancapin",
    "tegak-2": "ketemu",
    "tegak-3": "tengah",
    "tegak-4": "celah",
    "jiplak-4": "ngebor",
    "ruas-3": "semutnya",
    "hasil-3": "empat",
    "jiplak-1": "geser",
    "jiplak-2": "pas",
    "ruas-1": "tujuh",
    "ruas-4": "puluh",
    "jarak-2": "belok",
    "ragu-1": "dua",
    "hasil-2": "hasilnya",
    "pulang-2": "kapal",
    "tidore-1": "cengkih",
    "pontianak-2": "sebelas",
    "pontianak-3": "keluar",
    "penutup-4": "sepanjang",
}
total = 0
frames = []
subs = []
info = []
with wave.open("out/bersih.wav", "wb") as mix:
    mix.setparams((1, 2, 48000, 0, "NONE", ""))
    for n, r in enumerate(script):
        key = r["id"]
        take = key in alt and alt[key]["spoken"] == r["spoken"]
        line = alt[key] if take else prev[key]
        assert r["spoken"] == line["spoken"], key
        folder = "retake" if take else "voice"
        with wave.open("out/" + folder + "/" + key + ".wav", "rb") as f:
            assert (
                f.getframerate() == 48000
                and f.getsampwidth() == 2
                and f.getnchannels() == 1
            )
            a = np.frombuffer(f.readframes(f.getnframes()), "<i2").astype("f") / 32768
        if abs(len(a) / 48000 - line["duration"]) > 0.005:
            raise ValueError("WAV berubah setelah alignment. Selaraskan kembali " + key)
        if len(a) < 4800 or not np.isfinite(a).all() or max(abs(a)) < 0.0001:
            raise ValueError("WAV kosong atau terlalu pendek " + key)
        speed = 1.0
        if args.kunci:
            slot = locked[key]
            if slot["start"] != total:
                raise ValueError("Celah pada jam lama " + key)
            target = slot["voice"] * 800
            if len(a) > target or target - len(a) > 800:
                speed = len(a) / target
                if not 0.86 <= speed <= 1.13:
                    raise ValueError(
                        f"Pilih take lain untuk {key}, tempo yang diperlukan {speed:.3f}"
                    )
                a = stretch(a, speed)
                if len(a) > target and max(abs(a[target:])) > 0.06:
                    raise ValueError("Akhir kata akan terpotong " + key)
                a = np.pad(a[:target], (0, max(0, target - len(a))))
        # Samakan median energi ucapan aktif, biarkan tekanan tiap suku kata tetap berbeda.
        db = np.sqrt(np.mean(a[: len(a) // 2400 * 2400].reshape(-1, 2400) ** 2, axis=1))
        active = db[db > np.quantile(db, 0.94) * 0.15]
        gain = min(0.91 / max(abs(a)), 0.116 / np.median(active))
        a *= gain
        fade = np.linspace(0, 1, 240)
        a[:240] *= fade
        a[-240:] *= fade[::-1]
        pre = 68 if n == 0 else 0
        post = (
            [10, 15, 14, 32, 21, 18, 28][n % 7]
            if n % 4 < 3
            else [33, 49, 27, 39][n // 4 % 4]
        )
        if key in ("curiga-3", "ruas-3", "malam-4", "datar-1", "jejak-1"):
            post += 43
        if key == "penutup-4":
            post = 171
        voice = math.ceil(len(a) / 800)
        count = pre + voice + post
        if n == len(script) - 1:
            count += (-(total + count)) % 60
        if args.kunci:
            pre, voice, count = slot["pre"], slot["voice"], slot["frames"]
            assert len(a) <= voice * 800 and pre + voice <= count
        mix.writeframes(
            b"\0" * (pre * 1600)
            + (a * 32767).astype("<i2").tobytes()
            + b"\0" * ((count - pre) * 1600 - 2 * len(a))
        )
        words = [
            dict(w, start=w["start"] / speed, end=w["end"] / speed)
            for w in line["words"]
            if w["end"] > w["start"]
        ]
        if not words:
            raise ValueError("Tidak ada kata selaras " + key)
        cue = hits.get(key)
        if cue and not any(norm(cue) in norm(w["word"]) for w in words):
            print("Tinjau pemicu", key, cue, "tidak ditemukan, gunakan perkiraan 42%")
        hit = next(
            (w["start"] for w in words if cue and norm(cue) in norm(w["word"])),
            0.42 * len(a) / 48000,
        )
        # Jepretan muncul sesudah frasa "foto pensil itu", di sela sebelum "terus".
        if key == "pesan-1":
            ix = next(
                (i for i, w in enumerate(words) if norm(w["word"]) == "itu"), None
            )
            if ix is not None:
                akhir = words[ix]["end"]
                batas = (
                    words[ix + 1]["start"] if ix + 1 < len(words) else len(a) / 48000
                )
                hit = min(
                    akhir + min(17 / 60, max(0, batas - akhir) / 2),
                    len(a) / 48000 - 1 / 60,
                )
        start = (total + pre) / 60
        frames.append(
            dict(
                id=key,
                start=total,
                frames=count,
                voice=voice,
                hit=slot["hit"]
                if args.kunci and key not in args.pemicu
                else pre + round(60 * hit),
                pre=pre,
            )
        )
        info.append(
            dict(
                id=key,
                tempo=speed,
                hitAktual=pre + round(60 * hit),
                take=folder,
                detik=start,
                asr=line["asr"],
                gain=float(gain),
                kata=words,
            )
        )
        caption = r["caption"].split()
        slots = [None] * len(caption)
        for a0, b0, m in difflib.SequenceMatcher(
            None, [norm(v) for v in caption], [norm(v["word"]) for v in words]
        ).get_matching_blocks():
            for j in range(m):
                slots[a0 + j] = words[b0 + j]["start"]
        slots[0] = min(0.18, words[0]["start"])
        valid = np.array(
            [i for i, x in enumerate(slots) if x is not None] + [len(slots)]
        )
        end = min(voice / 60 + 0.11, words[-1]["end"] + 0.27)
        pos = np.interp(
            np.arange(len(slots)), valid, [slots[i] for i in valid[:-1]] + [end]
        )
        groups = arrange(caption, list(pos), end)
        bounds = (
            [max(0, groups[0][0] - 0.07)]
            + [g[0] for g in groups[1:]]
            + [min((count - pre) / 60 - 0.04, end + 0.13)]
        )
        needed = [max(0.87, len(s.replace("\n", " ")) / 19.6) for _, s in groups]
        if sum(needed) > bounds[-1] - bounds[0]:
            bounds[-1] = min((count - pre) / 60 - 0.025, sum(needed) + bounds[0] + 0.01)
        for j in range(len(groups) - 1, 0, -1):
            bounds[j] = min(bounds[j], bounds[j + 1] - needed[j])
        for j in range(1, len(groups)):
            bounds[j] = max(bounds[j], bounds[j - 1] + needed[j - 1])
        for j, (_, text) in enumerate(groups):
            subs.append(
                dict(
                    text=text,
                    startMs=round((start + bounds[j]) * 1000),
                    endMs=round((start + bounds[j + 1]) * 1000) - 1,
                    timestampMs=None,
                    confidence=None,
                )
            )
        total += count
save("src/waktu.json", frames)
save("out/cek-suara.json", info)
save("out/sub.json", subs)
srt = (
    "\n\n".join(
        f"{i + 1}\n{timestamp(g['startMs'])} --> {timestamp(g['endMs'])}\n{g['text']}"
        for i, g in enumerate(subs)
    )
    + "\n"
)
Path("out/film.srt").write_text(srt, encoding="utf8")
print(
    total,
    total / 60,
    len(subs),
    round(len(" ".join(r["spoken"] for r in script).split()) / total * 3600, 1),
)
print(
    "cepat",
    [
        (q["text"], q["endMs"] - q["startMs"])
        for q in subs
        if len(q["text"]) * 1000 / (q["endMs"] - q["startMs"]) > 20
        or q["endMs"] - q["startMs"] < 750
    ],
)
assert all(0 <= r["startMs"] < r["endMs"] <= ms(total) for r in subs)
assert all(a["endMs"] <= b["startMs"] for a, b in zip(subs, subs[1:]))
