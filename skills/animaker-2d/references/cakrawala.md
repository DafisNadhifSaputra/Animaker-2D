# Satu pertanyaan, dua cara memeriksa

## Menentukan durasi

Awali dengan satu hal yang bisa dijawab penonton sesudah menonton. Bandingkan dua jalan cerita sebelum menetapkan durasi. Di Cakrawala, versi awal bergerak terlalu cepat dari dugaan Bumi pipih ke nama-nama filsuf. Sisipan kunci dan kertas memberi alasan mengapa bentuk Bumi dulu dibahas bersama pertanyaan tentang apa yang menopangnya. Perumpamaan bola kulit mengembalikan arah cerita ke foto di pembuka. Menghitung ukuran planet membutuhkan pertanyaan baru, jadi simpan itu sebagai topik terpisah.

Baca draf dengan suara lantang. Potong bagian yang sekadar mengulang. Tambah waktu ketika benda belum selesai bergerak, dugaan penonton belum sempat terbentuk, atau sumber sejarah perlu konteks. Catat dampak setiap tambahan pada jawaban akhir. Ukur durasi sesudah rekaman, termasuk waktu penonton mengamati.

## Panduan pengambilan

Minta penutur memainkan satu situasi dengan seorang teman. Di awal ia menunggu hasil jepretan. Di tengah ia sempat yakin bahwa koin memecahkan masalah. Di akhir ia akhirnya masuk foto. Pertahankan suara penutur. Beri ruang untuk rasa heran berubah jadi penasaran. Jika nada terdengar seperti berita, ambil ulang satu kejadian dengan benda yang bisa dibayangkan penutur. Jangan meratakan tempo seluruh bab untuk mengejar satu angka.

Dengarkan bagian sebelum dan sesudah sisipan. Cek nama diri dengan ejaan dan konteks. Periksa kembali batas kata yang ditandai ASR. Untuk sesi dengan batas audio, hitung ukuran semua masukan yang telah dikirim, hentikan sebelum batas dan gunakan pemeriksaan lokal atau Modal untuk bagian sisanya. Catat perbedaan antara uji teknis dan bagian yang benar-benar didengarkan.

## Gunakan gerak yang sudah diuji

Di Studio buka komposisi `Pentas`. Parameter `aksi` berisi indeks tokoh, arah, posisi kaki, skala, pilihan benda dan empat waktu dalam frame. Arah `1` menghadap kanan. Arah `-1` menghadap kiri. Posisi `x` dan `lantai` merujuk koordinat bidang 960 × 540. Atur posisi agar tangan, kepala, dan meja aman di bingkai. Judul, label, dan latar ditentukan oleh adegan pemanggil.

Contoh adegan baru tentang cara benda yang bulat dan berdasar datar berhenti di meja. Pasang di dalam SVG yang sudah memiliki `Defs`. Kedua tokoh mulai di waktu berbeda. Sisakan durasi sampai tangan kembali.

```tsx
import { PindahBenda, contoh } from './pentas'
import { fps, type Shot } from './panggung'

export function DiMeja(q: Shot) {
  const frame = Math.round(q.t * fps)
  return <>
    <PindahBenda frame={frame} aksi={{...contoh,
      tokoh: 0, benda: 'jeruk', x: 155, skala: 1.48}}/>
    <PindahBenda frame={Math.max(0,frame-42)} aksi={{...contoh,
      tokoh: 1, arah: -1, benda: 'gelas', x: 804, skala: 1.48}}/>
  </>
}
```

`lacak(aksi,frame)` menghitung satu koordinat untuk pusat genggaman. Saat mengangkat, posisi jari dan benda terikat. Saat benda sudah tiba, tangan menunggu sebentar sebelum lepas. Jika menambah properti, tentukan dulu jarak genggaman ke alas dan letakkan asal gambar di alas. Periksa bayangan, genggaman dan batas meja. Tambah ID di `src/elemen.tsx`, perbarui kontrak kompatibilitas dengan nama versi baru dan jalankan `npm test` serta `npm run cek-pentas`.

```sh
npm run render -- 0 300 out/kendi.mp4 640 pindah/kendi
npm run render -- 0 300 out/gelas.mp4 640 pindah/gelas
npm run render -- 0 300 out/jeruk.mp4 640 pindah/jeruk
```

Pilih `--cakrawala` untuk cerita satu pertanyaan. Pilih `--observatorium` bila perlu contoh peta dan pengukuran. Keduanya menggunakan sumber gerak yang sama. Nama `shot/` bergantung pada episode. Lihat ID pada katalog hasil proyek masing-masing. Jangan menyalin koordinat dari cerita sebelumnya bila posisi kamera atau ukuran objek berubah.

## Apa yang diuji

Uji posisi memeriksa koordinat genggaman dan tinggi alas pada 300 frame, tiga benda, dua arah, dan empat skala. Uji raster membandingkan 30 pose yang dirender dua kali dengan urutan berbeda. Sesudah `npm run cek-pentas`, buka `out/pentas/index.html`. Geser dari kontak pertama ke titik tertinggi. Cek apakah bayangan tertinggal di meja. Saat benda mendarat, pastikan tangan masih menggenggam sebelum kembali. Uji itu tidak mendeteksi semua persilangan garis, maksud emosi, atau kesalahan ilmiah. Putar gerak yang menyentuh benda pada kecepatan normal dan seperempat kecepatan. Lihat apa yang terjadi sebelum dan sesudah kontak. Bandingkan dengan kalimat yang diucapkan.
