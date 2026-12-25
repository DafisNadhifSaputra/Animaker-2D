"""Bandingkan naskah tutur bersih dengan sekumpulan teks privat. Tidak menyimpan kutipan."""
import argparse
import json
from pathlib import Path
import re
from statistics import median


def hitung(teks):
    kata = re.findall(r"[\w'-]+", teks.casefold())
    if not kata:
        raise ValueError('Berkas kosong')
    def frekuensi(daftar):
        istilah = set(daftar.split())
        return round(1000 * sum(x in istilah for x in kata) / len(kata), 2)
    return {
        'sapaan': frekuensi('kamu kalian anda lo lu elo'),
        'kita': frekuensi('kita'),
        'pertanyaan': round(1000 * teks.count('?') / len(kata), 2),
        'kontras': frekuensi('tapi tetapi padahal justru malah'),
        'pengandaian': frekuensi('kalau kalo misal misalnya seandainya andaikan'),
        'istilahUrutan': frekuensi('pertama kedua ketiga selanjutnya berikutnya terakhir akhirnya'),
        'sapaanAwal': int(bool(set(kata[:75]) & set('kamu kalian anda lo lu elo'.split()))),
        'tanyaAwal': int(bool('?' in teks[:list(re.finditer(r"[\w'-]+",teks))[75].start()])) if len(kata)>75 else int('?' in teks),
    }


def bandingkan(teks, contoh):
    sendiri = hitung(teks)
    if not contoh:
        raise ValueError('Tambahkan teks pembanding')
    data = [hitung(x) for x in contoh]
    return {'jumlahAcuan':len(data), 'naskah':sendiri, 'acuan':data,
            'median':{k:median(d[k] for d in data) for k in sendiri},
            'catatan':'Frekuensi per 1.000 kata. sapaanAwal dan tanyaAwal bernilai 0 atau 1 untuk 75 kata awal. Tanda baca hasil ASR bisa salah.'}


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('naskah',type=Path)
    p.add_argument('hasil',type=Path)
    p.add_argument('acuan',type=Path,nargs='+')
    a=p.parse_args()
    paths=[f.resolve(strict=True) for f in [a.naskah,*a.acuan]]
    if len(set(paths))!=len(paths):
        p.error('Berkas yang sama muncul lebih dari sekali')
    data=bandingkan(paths[0].read_text('utf-8-sig'),[f.read_text('utf-8-sig') for f in paths[1:]])
    with a.hasil.open('x',encoding='utf8') as out:
        json.dump(data,out,ensure_ascii=False,indent=2)
    print('Bandingkan pembuka, dugaan, sebab dan penutup dengan membaca naskah utuh.')
