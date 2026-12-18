"""Uji sintetik untuk tempo, pemetaan waktu dan larangan memotong suara."""

from napas import SR, atur
import numpy as np


def contoh():
    t = np.arange(4 * SR) / SR
    nada = (0.12 * np.sin(2 * np.pi * 220 * t)).astype("f")
    c = [
        dict(id=f"uji-{j}", spoken=s)
        for j, s in enumerate(["Bisa?", "Tujuh koma", "dua derajat.", "Betul."], 1)
    ]
    w = [
        dict(word=v, start=a, end=b)
        for v, a, b in [
            ("Bisa?", 0.1, 0.5),
            ("Tujuh", 1, 1.3),
            ("koma", 1.32, 1.55),
            ("dua", 2, 2.3),
            ("derajat.", 2.32, 2.6),
            ("Betul.", 3, 3.7),
        ]
    ]
    row = dict(spoken=" ".join(x["spoken"] for x in c), words=w)
    _, _, rate, breath = atur(nada.copy(), row, c)
    assert rate == 1 and not breath, (
        "Jangan potong bunyi walau penanda menyebut ada jeda"
    )
    x = nada.copy()
    for a, b in [(0.5, 1), (1.55, 2), (2.6, 3)]:
        x[round(a * SR) : round(b * SR)] = 0
    y, local, rate, pauses = atur(x.copy(), row, c)
    assert [p[0] for p in pauses] == [1, 5], "Jeda di tengah angka"
    assert abs(local[3]["start"] - (2 + pauses[0][1])) < 0.0001
    assert len(y) == len(x) + sum(round(k * SR) for _, k in pauses)
    fast = dict(
        spoken=row["spoken"],
        words=[dict(z, start=z["start"] / 2, end=z["end"] / 2) for z in w],
    )
    y, _, rate, _ = atur(x[::2].copy(), fast, c)
    assert 0.9 <= rate < 1 and len(y) > 2 * SR
    assert 435 < np.argmax(np.abs(np.fft.rfft(y, n=SR))) < 445, "Tinggi nada berubah"
    print("Lulus untuk tinggi nada, transisi, angka, domain waktu dan jeda.")


if __name__ == "__main__":
    contoh()
