"""Bentuk linimasa dari rekaman utuh. Satu frame video selalu 800 sampel audio."""

import difflib
import json
import math
import re
import wave
from pathlib import Path

import numpy as np
from rekaman import check
from napas import atur


def read(p):
    return json.loads(Path(p).read_text(encoding="utf-8-sig"))


def save(p, x):
    Path(p).write_text(
        json.dumps(x, ensure_ascii=False, indent=1) + "\n", encoding="utf8"
    )


def norm(w):
    return re.sub("[^a-z0-9]", "", w.lower())


def timestamp(f):
    n = round(f * 1000 / 60)
    return f"{n // 3600000:02}:{n // 60000 % 60:02}:{n // 1000 % 60:02},{n % 1000:03}"


def stamps(raw, words):
    # Cocokkan per karakter agar pemisah kata majemuk dan ejaan angka tidak menggeser kata berikutnya.
    chars = ""
    times = []
    for r in raw:
        w = norm(r["word"])
        chars += w
        times.extend(np.linspace(r["start"], r["end"], len(w), endpoint=False))
    target = norm("".join(words))
    ix = []
    ty = []
    for a, b, n in difflib.SequenceMatcher(
        None, chars, target, autojunk=False
    ).get_matching_blocks():
        ix.extend(range(b, b + n))
        ty.extend(times[a : a + n])
    if not ix or len(ix) < 0.57 * len(target):
        raise ValueError("Hasil penyelarasan menyimpang " + target)
    return np.interp(np.cumsum([0] + [len(norm(w)) for w in words[:-1]]), ix, ty)


def layout(c, ts, end):
    words = c.split()
    n = len(words)
    best = {n: (0, [])}
    for j in reversed(range(n)):
        candidates = []
        for k in range(j + 1, n + 1):
            text = " ".join(words[j:k])
            if len(text) > 75:
                break
            if k not in best:
                continue
            if len(text) > 37:
                pairs = [
                    (" ".join(words[j:l]), " ".join(words[l:k]))
                    for l in range(j + 1, k)
                ]
                pairs = [(a, b) for a, b in pairs if max(len(a), len(b)) <= 37]
                if not pairs:
                    continue
                a, b = min(
                    pairs,
                    key=lambda p: abs(len(p[0]) - len(p[1]))
                    + 6 * (p[0].split()[-1] in ("di", "dan", "yang", "ke", "dari")),
                )
                text = a + "\n" + b
            dt = (end if k == n else ts[k]) - ts[j]
            score = (
                best[k][0]
                + 1.45
                + abs(dt - 2.91) * 0.57
                + max(0, 1.18 - dt) * 4
                + max(0, len(text) - 18 * dt) * 0.12
            )
            if k != n and words[k - 1].casefold() in ("oh,", "eh,", "nah,", "jadi,", "tapi", "kalau", "kok,"):
                score += 5.5
            if k < n and (words[k-1].isdigit() or words[k].casefold() in ("belas", "ratus", "ribu", "sm")):
                score += 15
            if text[-1] not in "?!.," and k != n:
                score += 1.4
            if k != n and words[k - 1] in (
                "ke",
                "di",
                "yang",
                "dari",
                "sebelah",
                "dan",
                "sebuah",
            ):
                score += 1
            if k == j + 1:
                score += 1.8
            candidates.append(
                (
                    score,
                    [
                        (round(ts[j] * 60), text, max(51, math.ceil(len(text) * 60/18) + 1)),
                        *best[k][1],
                    ],
                )
            )
        if candidates:
            best[j] = min(candidates, key=lambda v: v[0])
    return best[0][1]


# Batas disesuaikan di gambar dan takarir. Sampel suara tetap di tempatnya.
def edges(desired, minimum, start, end):
    if sum(minimum) > end - start:
        raise ValueError((minimum, end - start))
    cuts = [start]
    for j, p in enumerate(desired[1:], 1):
        cuts.append(min(end - sum(minimum[j:]), max(cuts[-1] + minimum[j - 1], p)))
    return cuts + [end]


hits = dict(
    s.split(":")
    for s in """
potret-1:fotoin potret-2:mana potret-3:gelap potret-4:gigitan bekas-2:bayangan bekas-3:kita
kunci-1:jatuh kunci-4:miletos kertas-1:remas kertas-2:dilepas kertas-4:lantai kulit-1:plato kulit-3:bola mundur-2:mundur pipih-2:garis pipih-4:anaksimenes siapa-2:parmenides layar-1:aristoteles layar-2:lewat layar-3:kepalanya layar-4:bumi
lengkung-1:melengkung lengkung-4:uang senter-1:bundar senter-2:miringin senter-3:tipis senter-4:jeruk
putar-1:dibolak putar-2:koin putar-4:tinggal langit-1:mesir langit-3:semut langit-4:jalan atas-2:jarimu atas-3:berubah atas-4:muncul
ulang-1:beda ulang-2:planet ulang-3:ngirim ulang-4:kelihatan
""".split()
)


def main():
    script = read("naskah.json")["script"]
    data = {r["id"]: r for r in read("out/ucapan.json")["lines"]}
    check("out/babak", data)
    from itertools import groupby
    chapters = [(k, list(rows)) for k, rows in groupby(script, key=lambda r: r["id"].split("-")[0])]
    if list(data) != [k for k, _ in chapters]:
        raise ValueError("Periksa urutan atau kelengkapan bab")
    markers = []
    subs = []
    audio = []
    audit = []
    start = 0
    for idx, (_, g) in enumerate(chapters):
        key = g[0]["id"].split("-")[0]
        row = data[key]
        spoken = " ".join(c["spoken"] for c in g)
        if row["spoken"] != spoken:
            raise ValueError("Penyelarasan usang " + key)
        with wave.open("out/babak/" + key + ".wav", "rb") as stream:
            assert (
                stream.getnchannels() == 1
                and stream.getframerate() == 48000
                and stream.getsampwidth() == 2
            )
            x = (
                np.frombuffer(stream.readframes(stream.getnframes()), "<i2").astype(
                    np.float32
                )
                / 32768
            )
        assert abs(len(x) / 48000 - row["duration"]) < 0.02, key
        x, waktu, rate, jeda = atur(x, row, g)
        rms = np.mean(x[: len(x) // 960 * 960].reshape(-1, 960) ** 2, axis=1) ** 0.5
        active = np.where(rms > 0.007)[0]
        if len(active) == 0:
            raise ValueError("Sunyi " + key)
        gain = min(0.93 / np.max(abs(x)), 0.114 / np.median(rms[rms > 0.009]))
        cut = max(0, active[0] * 960 - 9600)
        x = x[cut : min(len(x), (active[-1] + 1) * 960 + 11040)].copy() * gain
        ramp = np.linspace(0, 1, 240)
        x[:240] *= ramp
        x[-240:] *= ramp[::-1]
        head = 30 if idx == 0 else 4
        tail = (
            145
            if idx == len(chapters) - 1
            else 55
            if key in ["pelaut", "curiga", "ragu", "malam", "hasil", "lapak", "jarak"]
            else 36
        )
        frames = head + math.ceil(len(x) / 800) + tail
        shift = head / 60 - cut / 48000
        wt = stamps(waktu, spoken.split()) + shift
        caps = stamps(waktu, " ".join(c["caption"] for c in g).split()) + shift
        groups = []
        ws = []
        desired = []
        w = h = 0
        accents = []
        for c in g:
            phrase = c["spoken"].split()
            n = len(phrase)
            m = len(c["caption"].split())
            accent = hits.get(c["id"], "@")
            j = next(
                (j for j, v in enumerate(phrase) if norm(v).startswith(accent)), n // 2
            )
            accents.append(round(wt[w + j] * 60))
            desired.append(round(wt[w] * 60) - 2)
            last = wt[w + n] if w + n < len(wt) else (frames - tail + 5) / 60
            groups.append(layout(c["caption"], caps[h : h + m], last))
            ws.append([round(wt[w] * 60), round(last * 60)])
            w += n
            h += m
        mins = [sum(r[2] for r in group) for group in groups]
        if sum(mins) > frames:
            raise ValueError(
                f"Takarir terlalu padat di {key}, ringkas {sum(mins) - frames} frame"
            )
        cuts = edges(desired, mins, 0, frames)
        delta = max((abs(a - b) for a, b in zip(desired[1:], cuts[1:])), default=0)
        for j, (c, ch) in enumerate(zip(g, groups)):
            a, b = cuts[j : j + 2]
            pre = max(0, min(b - a - mins[j], desired[j] - a))
            stop = max(a + pre + mins[j], min(b, ws[j][1] + 11))
            sub = edges([r[0] for r in ch], [r[2] for r in ch], a + pre, stop)
            for n, (_, text, _) in enumerate(ch):
                subs.append(
                    f"{len(subs) + 1}\n{timestamp(start + sub[n])} --> {timestamp(start + sub[n + 1])}\n{text}\n"
                )
            markers.append(
                dict(
                    id=c["id"],
                    start=start + a,
                    frames=b - a,
                    pre=pre,
                    voice=stop - a - pre,
                    hit=min(stop - 1, max(a + pre, accents[j])) - a,
                )
            )
        audio.append(np.pad(x, (head * 800, (frames - head) * 800 - len(x))))
        audit.append(
            dict(
                id=key,
                frames=frames,
                maxCutShift=delta,
                rate=rate,
                jeda=jeda,
                kpm=round(len(spoken.split())*3600/frames, 1),
                gain=round(float(gain), 3),
                collapsed=row["collapsedWords"],
            )
        )
        start += frames
    y = np.concatenate(audio)
    assert len(y) == start * 800
    with wave.open("out/bersih.wav", "wb") as f:
        f.setparams((1, 2, 48000, 0, "NONE", "not compressed"))
        f.writeframes(np.rint(y * 32767).astype("<i2").tobytes())
    save("src/waktu.json", markers)
    save("out/cek-suara.json", audit)
    Path("out/film.srt").write_text("\n".join(subs), encoding="utf-8")
    print(start, "frame", round(start / 60, 2), "detik", len(subs), "takarir")
    print(
        "Periksa sambungan",
        [
            (a["id"], a["maxCutShift"])
            for a in audit
            if a["maxCutShift"] > 12 or a["collapsed"]
        ],
    )


if __name__ == "__main__":
    main()
