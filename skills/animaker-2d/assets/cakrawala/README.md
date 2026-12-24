# Cakrawala · Dari mana orang dulu tahu Bumi bulat?

Satu foto gagal mengantar kita ke dua pertanyaan yang saling terkait. Mengapa orang pernah membayangkan permukaan yang pipih? Pengamatan apa yang membuat model bola lebih meyakinkan? Batas cerita adalah bentuk Bumi. Simpan cara mengukur kelilingnya untuk episode lain.

## Jalankan

Gunakan Node 22.20 atau lebih baru, npm, FFmpeg, FFprobe, dan Python 3.11–3.12. Dari folder hasil `init.mjs --cakrawala` jalankan perintah ini.

```sh
npm ci
npm test
npm run cek-pentas
npm run qa
npm run sunting
npm run katalog
npm run studio
```

Komposisi `Observatorium` memutar 60 shot dalam 15 bab. Acuan berdurasi 17.635 frame pada 60 fps atau sekitar 4 menit 54 detik. `Pentas` menguji interaksi di meja. Buka `out/pentas/index.html` untuk membandingkan pose. `Koleksi` memutar satu entri sesuai ID. Studio mula-mula tanpa audio. Buka `out/katalog/index.html` untuk melihat 59 unsur lepas dan 60 adegan. Bedakan jumlah cuplikan dengan jumlah aset. Tinjau `out/sunting.html` dan ulangi `npm run sunting` setelah ada suara dan master.

## Episode berbeda

Mulai dari pertanyaan tunggal dan satu peristiwa kecil. Tulis cerita di `cerita.txt`, satu atau lebih baris tiap bab, lalu sesuaikan `sutradara.json`. Contoh ini menggunakan empat baris per bab. Sesuaikan kode adegan dan pemicu musik bila jumlah baris berubah. Satu aksi boleh melewati beberapa baris. Sistem tidak memutuskan durasi cerita dari jumlah baris. Atur `batas` di `suara-studio.json` dan gunakan kalimat yang benar-benar cocok untuk topiknya.

Gunakan komponen di `src/pentas.tsx` atau `src/elemen.tsx`. Hubungkan bab ke adegan buatanmu di `src/cakrawala.tsx`. Ubah pemicu kata di `scripts/waktu.py`, gerak yang bertepatan di `src/Frame.tsx`, serta `src/kamera.ts`. Ubah suara peristiwa di `modal_musik.py` sesuai nama shot baru. Periksa kembali tes adegan, daftar contoh di `scripts/katalog.tsx`, sampul, sumber, dan deskripsi. Pertahankan ID aset lama. Jangan memaksakan adegan gerhana ke subjek lain.

## Suara

Paket menyediakan arahan dan naskah lisan. Rekaman pribadi disimpan terpisah. Gunakan lingkungan Python terisolasi. Pastikan akses Modal CLI terkonfigurasi dan periksa sisa kredit sebelum mengirim pekerjaan. Gunakan hanya rekaman yang memiliki izin.

```sh
python -m pip install -r requirements.txt
python scripts/naskah.py
python scripts/studio.py
```

Di [Google AI Studio](https://aistudio.google.com/generate-speech), gunakan penutur pada profil pilihan. Puck adalah contoh awal. Sebelum menyiapkan sesi, jalankan `python scripts/profil.py /lokasi/profil.json` di salinan privat untuk mengimpor model, suara, dan arahan dari profil lokal. Pakai `out/studio/arahan.txt` di kolom gaya dan isi tiap sesi di kolom tutur. Simpan WAV `sesi01.wav` sampai `sesi03.wav` di folder pribadi yang sejajar dengan proyek. Versi publik mengelompokkan materi dalam tiga bagian berurutan agar mudah diambil ulang. Versi produksi dibuat dari satu pengambilan utama dan satu sisipan sejarah yang disunting. Hasil sintesis baru dapat memiliki nada, jeda dan durasi berbeda.

```sh
python scripts/studio.py --impor ../pribadi
python -m modal run modal_alignment.py --episode out/studio/studio.json --takes out/studio --out out/studio/selaras.json
python scripts/pisah.py
python scripts/waktu.py
python scripts/ujung.py
python -m modal run modal_musik.py
npm run dengar
npm run qa
```

Salin `out/mix.m4a` ke `public/mix.m4a` di proyek pribadi untuk mengaktifkan prop `suara` di Studio. Untuk mendengar cara penutur menyambung dua gagasan, buka `out/dengar.html`. Periksa terutama Anaximenes, Miletos, Pythagoras dan Parmenides. Pengenalan ucapan bisa salah mengeja nama yang diucapkan dengan benar. Jangan menyimpulkan pelafalan hanya dari transkrip.

## Render

Pratinjau ringan tanpa suara dapat dibuat dengan `npm run render -- 0 120 out/awal.mp4 640`. Untuk master, jalankan perintah berikut dari proyek yang sudah punya audio. Ganti `obs-0123456789` dengan ID hasil perintah pertama. Biarkan semua sumber tetap selama proses.

```sh
python -m modal run modal_gambar.py --no-download
python -m modal run modal_periksa.py --run obs-0123456789
python scripts/pulihkan.py obs-0123456789
python scripts/pilih.py obs-0123456789
python scripts/lembar.py final-parts
npm run gabung
npm run qa -- out/master.mp4
npm run sunting
npm run sampul
npm run kunci -- --audio
npm run cek-kunci
```

Hasil utama ada di `out/master.mp4` dan `out/film.srt`. Tinjau juga `out/tinjauan.html`, `out/qa.md` dan `SUMBER.md`. Ganti penanda bab deskripsi bila waktu rekaman berubah. Arsip pribadi menyimpan campuran dan takarir bersama sumber, tanpa WAV mentah, kunci akses atau berkas video. Simpan WAV terpisah bila ingin menyunting lagi.

Uji waktu dan posisi tidak menilai kejelasan cerita. Setelah menonton, minta seseorang menjelaskan kenapa sebuah koin sempat mengecoh mereka dan apa yang berubah ketika berpindah tempat.
