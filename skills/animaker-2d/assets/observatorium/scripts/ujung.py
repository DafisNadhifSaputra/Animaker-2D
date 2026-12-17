"""Audisi semua akhir bab pada audio kering 48 kHz. Jalankan setelah waktu.py."""
import argparse
import json
import wave
from pathlib import Path

import numpy as np

SR = 48000
FRAME = 800
BLOCK = 96  # 2 ms


def akhir(pcm):
    """Tandai penurunan sangat cepat pada energi suara. Plosif juga bisa terjaring."""
    data = np.frombuffer(pcm, dtype="<i2").astype(np.float64) / 32768
    if len(data) < 8 * BLOCK:
        raise ValueError("Bab terlalu pendek untuk diperiksa")
    rms = np.sqrt(np.mean(np.pad(data, (0, -len(data) % BLOCK)).reshape(-1, BLOCK) ** 2, axis=1))
    aktif = np.flatnonzero(rms > .011)
    if not aktif.size:
        raise ValueError("Narasi sunyi atau terlalu pelan")
    k = int(aktif[-1]) + 1
    # Urutan dengar, bukan skor kenaturalan. Cek juga jika audio hidup sampai tepi.
    energi = float(rms[max(0, k - 7):max(1, k - 2)].mean())
    ekor = float(rms[max(0, k - 2):k].mean())
    curiga = energi > .07 or ekor > .05 or len(rms) - k < 4
    return min(k * BLOCK, len(data)), curiga


def periksa(sumber, rencana, tujuan):
    daftar = json.loads(rencana.read_text(encoding="utf8"))
    if not daftar or len({bab["id"] for bab in daftar}) != len(daftar):
        raise ValueError("Bab kosong atau ID ganda")
    tujuan.mkdir(parents=True, exist_ok=True)
    klip, laporan = [], []
    offset = total = 0
    with wave.open(str(sumber), "rb") as wav:
        if (wav.getframerate(), wav.getsampwidth(), wav.getnchannels()) != (SR, 2, 1):
            raise ValueError("Perlu narasi PCM16 mono 48 kHz tanpa musik")
        if sum(x["frames"] for x in daftar) * FRAME != wav.getnframes():
            raise ValueError("Durasi rekaman dan linimasa berbeda")
        for bab in daftar:
            wav.setpos(offset)
            n = bab["frames"] * FRAME
            akhir_bunyi, tanda = akhir(wav.readframes(n))
            pos = offset + akhir_bunyi
            awal = max(0, pos - 3 * SR)
            wav.setpos(awal)
            bagian = wav.readframes(pos - awal + SR)
            # Lunakkan tepi salinan audisi saja. Ujung kata diperiksa tanpa perubahan.
            x = np.frombuffer(bagian, dtype="<i2").copy()
            m = min(480, pos - awal, len(x) - (pos - awal))
            if m > 0:
                tepi = np.linspace(0., 1., m)
                x[:m] = x[:m] * tepi
                x[-m:] = x[-m:] * tepi[::-1]
            bagian = x.tobytes()
            laporan.append(dict(bab=bab["id"], detik=round(pos / SR, 3),
                                dengarDi=round(total / SR, 3), periksaDulu=tanda))
            klip.extend((bagian, bytes(SR // 2)))  # seperempat detik antarcuplikan
            total += len(bagian) // 2 + SR // 4
            offset += n
    with wave.open(str(tujuan / "ujung.wav"), "wb") as wav:
        wav.setparams((1, 2, SR, 0, "NONE", ""))
        wav.writeframes(b"".join(klip))
    (tujuan / "ujung.json").write_text(json.dumps(laporan, indent=2, ensure_ascii=False) + "\n", encoding="utf8")
    print("Dengarkan", len(laporan), "akhir bab di", tujuan / "ujung.wav")
    for row in laporan:
        if row["periksaDulu"]:
            print("Cek penurunan mendadak", row["bab"], row["detik"], "detik")
    return laporan


def uji():
    t = np.arange(SR) / SR
    vokal = (np.sin(2 * np.pi * 160 * t) * 7000)
    vokal[t >= .7] = 0
    assert akhir(vokal.astype("<i2").tobytes())[1]
    vokal *= np.clip((.7 - t) / .1, 0, 1)
    assert not akhir(vokal.astype("<i2").tobytes())[1]
    try:
        akhir(bytes(SR * 2))
    except ValueError:
        pass
    else:
        raise AssertionError("Rekaman tanpa suara lolos")
    print("Lulus untuk bunyi terpotong, peluruhan wajar, dan rekaman sunyi.")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--wav", type=Path, default=Path("out/bersih.wav"))
    cli.add_argument("--folder", type=Path, default=Path("out"))
    cli.add_argument("--uji", action="store_true")
    args = cli.parse_args()
    if args.uji:
        uji()
    else:
        periksa(args.wav, Path("out/cek-suara.json"), args.folder)
