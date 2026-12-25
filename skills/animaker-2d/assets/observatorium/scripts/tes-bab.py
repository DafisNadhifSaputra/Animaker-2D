import runpy
from pathlib import Path
import unittest

banding = runpy.run_path(str(Path(__file__).with_name('cocokkan-bab.py')))['banding']
a = dict(perubahanPerDetik=[3, 3, 2, 3, 90, 30, 60])
b = dict(perubahanPerDetik=[12, 4, 8, 1, 2, 1, 1, 97, 50, 60])
peta = [dict(bab='Dugaan', dulu=0, kini=0), dict(bab='Akibat', dulu=5, kini=8)]


class TesBab(unittest.TestCase):
    def test_jangan_hitung_potongan_antarbab(self):
        dulu, kini = banding(a, b, peta)
        self.assertEqual(dulu['dulu']['pasangan'], 4)
        self.assertEqual(dulu['kini']['pasangan'], 7)
        self.assertEqual(dulu['dulu']['besar'], 0)
        self.assertEqual(dulu['kini']['tenang'], [3])
        self.assertEqual(kini['dulu']['median'], 45)
        self.assertEqual(kini['dulu']['tanpaLonjakan'], 30)
        self.assertIsNone(kini['kini']['tanpaLonjakan'])

    def test_bab_pendek(self):
        z = banding(a, b, [peta[0], dict(bab='Satu detik', dulu=6.9, kini=9.1)])
        self.assertIsNone(z[1]['dulu']['median'])
        self.assertEqual(z[1]['kini']['pasangan'], 0)

    def test_tolak_data_keliru(self):
        for salah in [[], peta[::-1], peta+[peta[0]], [peta[0], dict(bab='X', dulu=0, kini=1)]]:
            with self.assertRaises(ValueError):
                banding(a, b, salah)
        with self.assertRaises(ValueError):
            banding(dict(perubahanPerDetik=[float('nan')]), b, peta[:1])


if __name__ == '__main__':
    unittest.main()
