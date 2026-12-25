"""Bandingkan dua suntingan berdasarkan kejadian yang sama walau durasinya bergeser."""
from pathlib import Path
from statistics import median
import argparse
import json
import math


def bab(skor, awal, akhir):
    # Sampel fps=1 berasal dari sekitar titik tengah detiknya. Singkirkan
    # pasangan lintas batas dan kedua detik tepi jika batas tidak bulat.
    a, b = math.ceil(awal), math.floor(akhir)
    if b - a < 2:
        return dict(pasangan=0, median=None, tanpaLonjakan=None, tenang=[], besar=0)
    data = skor[a:b-1]
    kecil = [v for v in data if v <= 45]
    return dict(pasangan=len(data), median=median(data),
                tanpaLonjakan=median(kecil) if kecil else None,
                tenang=[t for t in range(a, b-4)
                        if max(skor[t:t+4]) < 5 and (t == a or skor[t-1] >= 5)],
                besar=sum(v > 45 for v in data))


def banding(dulu, kini, peta):
    if not isinstance(peta, list) or not peta:
        raise ValueError('Isi peta bab terlebih dahulu')
    hasil = []
    nama = set()
    for entri in peta:
        judul = entri['bab'].strip()
        if not judul or judul in nama:
            raise ValueError('Beri tiap kejadian nama unik')
        nama.add(judul)
        hasil.append(dict(bab=judul))
    for sisi, data in [('dulu', dulu), ('kini', kini)]:
        a = data['perubahanPerDetik']
        if not a or any(type(x) not in (int, float) or not 0 <= x <= 100 for x in a):
            raise ValueError('Luas harus berada di antara 0 dan 100 persen')
        awal = [v[sisi] for v in peta]
        if awal[0] != 0 or any(type(t) not in (int, float) or not 0 <= t < len(a)+1 for t in awal):
            raise ValueError('Awal bab harus dari nol dan berada dalam rentang video')
        for baris, x, y in zip(hasil, awal, awal[1:] + [len(a)+1]):
            if y <= x:
                raise ValueError('Awal bab harus berurutan pada kedua video')
            baris[sisi] = dict(mulai=x, akhir=y, **bab(a, x, y))
    return hasil


def baca(path):
    return json.loads(path.read_text('utf-8-sig'))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for field in ['dulu', 'kini', 'peta']:
        parser.add_argument(field, type=Path)
    args = parser.parse_args()
    print(json.dumps(banding(baca(args.dulu), baca(args.kini), baca(args.peta)),
                     ensure_ascii=False, indent=2, allow_nan=False))
