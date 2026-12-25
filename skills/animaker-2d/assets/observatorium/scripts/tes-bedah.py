"""Jalankan dengan python scripts/tes-bedah.py dari folder proyek."""
from pathlib import Path
import runpy
import unittest

folder=Path(__file__).parent
babak=runpy.run_path(str(folder/'audit-ritme.py'))['babak']
bandingkan=runpy.run_path(str(folder/'bedah-tutur.py'))['bandingkan']

class UjiBedah(unittest.TestCase):
    def test_batas_bab(self):
        # Lompatan 99 di detik 2 ke 3 tidak boleh memengaruhi median kedua bab.
        a,b=babak([1,10,99,50,67,99],[0,3])
        self.assertEqual(a['median'],5.5)
        self.assertEqual(a['diBawahLima'],1)
        self.assertIsNone(b['medianTanpaPerubahanBesar'])
        self.assertEqual(b['pasangan'],3)
        for buruk in ([],[1],[0,0],[0,1],[0,7],[0,2,4,3]):
            with self.assertRaises(ValueError):
                babak([10]*6,buruk)

    def test_naskah(self):
        data=bandingkan('Apa kamu tahu?', ['Sebabnya apa?', 'Kalian lihat?'])
        self.assertEqual(data['naskah']['sapaanAwal'],1)
        self.assertEqual(data['median']['sapaanAwal'],.5)
        jauh=bandingkan(('ini '*75)+'kamu?', ['Kita?'])['naskah']
        self.assertEqual(jauh['tanyaAwal'],0)
        self.assertEqual(jauh['sapaanAwal'],0)
        with self.assertRaises(ValueError):bandingkan('?', ['abc'])

if __name__=='__main__':unittest.main()
