# Akting, irama tutur, dan ritme gambar

## Sebelum menggambar

Tulis pertanyaan yang bisa diuji penonton. Potong kalimat yang hanya menyuruh mereka memperhatikan layar. Catat satu dugaan, apa yang akan berubah bila dugaan itu benar, dan kapan gambar memperlihatkan hasilnya. Bila cerita berpindah zaman, sambungkan lewat pengamatan yang juga tersedia pada masa itu. Tandai ilustrasi rekaan dan nama sumber sejarah di catatan produksi.

Contoh untuk topik bunyi. Gelas yang hampir kosong dan hampir penuh berdiri berdampingan. Tokoh mengira gelas berisi banyak air selalu memberi nada lebih rendah. Pisahkan percobaan meniup dan mengetuk, karena benda yang bergetar berbeda. Biarkan penonton mengenali cara tokoh menghasilkan bunyi. Simpan pertanyaan lanjutan untuk akhir setelah dua hasil bisa dibandingkan.

## Akting yang bisa diuji

Rencanakan aksi dengan kata kerja seperti menampung, menahan, menarik, atau menggeser. Perlihatkan perubahan pada benda yang dipegang. Bila tokoh kembali, pilih aksi sesuai gagasan baru. Uji apakah pose masih bisa dibedakan ketika muka dan teks ditutup. Gerak mata mendahului raihan, bahu mengikuti perpindahan berat, lalu siku dan tangan menyelesaikan aksi. Tokoh yang menatap tempat yang sama tidak harus serempak berkedip. Saat membandingkan tempat berbeda pertahankan posisi, identitas dan warna setiap tokoh.

Gunakan satu bidang lokal untuk bahu, siku, telapak dan benda. Terapkan transformasi kamera pada induk yang sama. Contoh ini bisa dipakai di komponen React SVG dengan waktu dalam frame.

```tsx
import {genggam,lengan,transformasi,ujiLintasan} from './akting'

const pose = (f:number) => {
  const u = Math.min(1,Math.max(0,f/48))
  const p = u*u*(3-2*u)
  return lengan([20,90],[95+24*p,90-32*p],71,65,1)
}

export function Pegangan({frame}:{frame:number}) {
  const {bahu,siku,pergelangan}=pose(frame)
  const benda=genggam(pergelangan,[0,12],-8)
  return <g>
    <polyline points={[bahu,siku,pergelangan].map(p=>p.join(',')).join(' ')}
      stroke="#377574" strokeWidth="14" strokeLinejoin="round" fill="none"/>
    <g transform={transformasi(benda)}><rect x="-5" y="-24" width="10" height="48" fill="#9a6547"/></g>
    <circle cx={pergelangan[0]} cy={pergelangan[1]} r="8" fill="#eca576"/>
  </g>
}
```

Di tes Node jalankan `ujiLintasan(0,49,4,pose)`. Angka 4 berarti maksimum empat satuan lokal per frame untuk gerak khusus ini. Tentukan batas dari jarak gerak dan fps produksi. Jangan jalankan pemeriksaan melintasi potongan kamera. Bila sasaran tidak terjangkau, pindahkan bahu atau ubah sudut pandang. Untuk gerak mengarah kamera, rancang pemendekan perspektif. Pantau kapan jari berada di depan dan di belakang objek. Inkonsistensi skala dan rotasi lebih mudah dihindari dengan parameter bernama.

## Suara dan gambar

Rekam satu pikiran utuh, bukan satu berkas per kalimat. Bandingkan sambungan bab tanpa musik. Jika suara terasa cepat walaupun jeda panjang, cek juga kepadatan 10 detik terpadat dan selang awal kata. Bawakan ulang bagian yang menumpuk sebelum mengubah tempo. Kunci rekaman, turunkan waktu gerak dari kata, lalu cek [penggantian narator](ganti-suara.md). Untuk skor pilihan ganda, putar urutan jawabannya pada salinan uji identik. Jangan membandingkan cuplikan pendek dengan skor episode penuh.

Dari proyek Observatorium atau Cakrawala, dengan FFmpeg, ffprobe dan NumPy tersedia, jalankan

```sh
python scripts/audit-ritme.py out/master.mp4 cerita.txt out/ritme.json
```

Gunakan teks tutur bersih. Alat membaca setiap detik pada 160 × 90, mengukur luas piksel yang salah satu kanalnya berubah lebih dari 24, serta menandai rentang empat detik yang perubahannya di bawah 5% tiap langkah. Energi rendah diukur per 20 milidetik dengan ambang relatif 22 dB di bawah persentil ke-90. Musik dan suara latar berpengaruh. Gunakan parameter yang sama untuk semua pembanding. Nama berkas hasil harus baru.

Periksa rentang yang ditandai dengan gambar penuh. Gerak yang kecil bisa tepat saat penonton perlu membaca atau membandingkan. Jika tidak ada perubahan informasi, pangkas waktu tunggu atau tunjukkan mekanismenya. Hindari menggerakkan kamera hanya untuk menaikkan skor. Cocokkan hasil akhir dengan takarir, penanda kontak, dan sumber fakta. Simpan semua data pembanding, model karakter, profil suara, dan catatan penilaian di luar repositori publik.
