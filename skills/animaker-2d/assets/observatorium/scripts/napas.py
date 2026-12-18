"""Beri mata waktu mengikuti aksi. Hanya sunyi di batas frasa yang boleh diperpanjang."""

import subprocess
import numpy as np

SR = 48000
# Detik tambahan sesudah aksi, dipilih dari isi naskah. Tak pernah menyisipkan
# jeda antara angka dan satuan, atau memutus ucapan untuk mencocokkan gambar.
TAHAN = {
    "pesan-3": 0.36,
    "lapak-3": 0.38,
    "tanah-2": 0.30,
    "datar-2": 0.25,
    "gerhana-2": 0.37,
    "koin-2": 0.42,
    "bintang-3": 0.23,
    "pelaut-2": 0.37,
    "kota-3": 0.23,
    "jejak-3": 0.25,
    "sumur-2": 0.33,
    "curiga-3": 0.46,
    "lampu-2": 0.4,
    "lampu-3": 0.29,
    "jauh-2": 0.32,
    "tegak-2": 0.42,
    "jiplak-2": 0.45,
    "ruas-1": 0.35,
    "ruas-3": 0.53,
    "jarak-3": 0.34,
    "stadia-1": 0.31,
    "stadia-3": 0.42,
    "ragu-1": 0.34,
    "ragu-2": 0.26,
    "hasil-2": 0.44,
    "hasil-3": 0.48,
    "pulang-2": 0.27,
    "tidore-3": 0.28,
    "pontianak-2": 0.44,
    "penutup-3": 0.40,
}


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


def atur(x, row, shots):
    # Kecepatan mengalir sepanjang bab. Bagian tenang mempertahankan laju aslinya.
    n = len(row["spoken"].split())
    kpm = n * 60 * SR / len(x)
    rate = round(max(0.90, min(1.0, 1 - max(0, kpm - 130) * 0.0035)), 3)
    if rate > 0.99:
        rate = 1.0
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
        ekstra = TAHAN.get(shot["id"], 0.22 if shot["spoken"].endswith("?") else 0.12)
        ekstra = min(ekstra, 1.58 - jeda)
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
