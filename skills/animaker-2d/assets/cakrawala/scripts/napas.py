"""Beri mata waktu mengikuti aksi. Hanya sunyi di batas frasa yang boleh diperpanjang."""

import subprocess
import numpy as np

SR = 48000
# Durasi total yang diperlukan untuk melihat akibat atau menjawab. Jika penutur
# sudah berhenti cukup lama, pertahankan rekaman persis seperti semula.
TAHAN = {"senter-4":1.00,"lengkung-2":.84,"atas-2":.86}
LAJU = {}

def regang(x, rate):
    if rate == 1:
        return x.copy()
    # atempo mempertahankan tinggi nada. Tambahkan bantalan agar ujung tak terpotong.
    pad = 5760
    raw = subprocess.run(
        [
            "ffmpeg",
            "-v",
            "error",
            "-f",
            "f32le",
            "-ar",
            str(SR),
            "-ac",
            "1",
            "-i",
            "pipe:0",
            "-af",
            f"atempo={rate}",
            "-f",
            "f32le",
            "pipe:1",
        ],
        input=np.pad(x, pad).astype("<f4").tobytes(),
        capture_output=True,
        check=True,
    ).stdout
    y = np.frombuffer(raw, "<f4")
    a, n = round(pad / rate), round(len(x) / rate)
    if len(y) < a + n:
        raise ValueError("Peregangan memotong akhir rekaman")
    return y[a : a + n].copy()


def atur(x, row, shots, tahan=None, laju=None):
    # Tanpa perintah eksplisit, jangan membuat semua kalimat sama panjang.
    tahan = TAHAN if tahan is None else tahan
    laju = LAJU if laju is None else laju
    rate = laju.get(row.get("id", ""), 1.0)
    if not 0.9 <= rate <= 1.0:
        raise ValueError("Periksa pengambilan ulang sebelum mengubah tempo lebih jauh")
    y = regang(x, rate)
    batas = []
    words = row["words"]
    target = [t for shot in shots for t in shot["spoken"].split()]
    if len(target) != len(words):
        # Tokenisasi berbeda. Jangan menyisipkan hening berdasarkan indeks yang salah.
        return (
            y,
            [dict(w, start=w["start"] / rate, end=w["end"] / rate) for w in words],
            rate,
            [],
        )
    j = 0
    for shot in shots[:-1]:
        j += len(shot["spoken"].split())
        kiri, kanan = words[j - 1]["end"], words[j]["start"]
        jeda = (kanan - kiri) / rate
        if jeda < 0.15 or not shot["spoken"].endswith((".", "!", "?")):
            continue
        target = tahan.get(shot["id"], 0)
        ekstra = min(1.58, target) - jeda
        if ekstra < 0.05:
            continue
        a = int((kiri / rate + 0.035) * SR)
        b = int((kanan / rate - 0.035) * SR)
        opts = np.arange(max(a, 960), min(b, len(y) - 960), 240)
        if not len(opts):
            continue
        rms = np.array([np.sqrt(np.mean(y[t - 960 : t + 960] ** 2)) for t in opts])
        quiet = int(np.argmin(rms + 0.0003 * abs(opts - (a + b) / 2) / (b - a)))
        if rms[quiet] > 0.002:
            continue
        batas.append((j, int(opts[quiet]), round(ekstra * SR)))
    for _, pos, length in reversed(batas):
        ramp = np.linspace(0, 1, 240)
        y[pos - 240 : pos] *= ramp[::-1]
        y[pos : pos + 240] *= ramp
        y = np.concatenate((y[:pos], np.zeros(length, dtype="f"), y[pos:]))
    timings = []
    for i, w in enumerate(words):
        offset = sum(length for at, _, length in batas if at <= i) / SR
        timings.append(
            dict(w, start=w["start"] / rate + offset, end=w["end"] / rate + offset)
        )
    return y, timings, rate, [(i, round(k / SR, 3)) for i, _, k in batas]
