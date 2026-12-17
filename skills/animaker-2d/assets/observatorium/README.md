# Observatorium

Buka warung, lihat pensil, lalu coba jelaskan mengapa bayangannya bisa hilang. Versi acuan bergerak dari warung ke peta kuno, peristiwa langit, pelabuhan, percobaan di meja, lalu kembali ke warung. Sumber visual lengkap tersedia untuk 27 bab, 108 shot, 44.040 frame pada 60 fps. Narasinya ada di [cerita.txt](cerita.txt), alasan tiap adegan di [sutradara.json](sutradara.json), dan dasar ilmiahnya di [SUMBER.md](SUMBER.md).

Kode dan gambar orisinal memakai MIT. Rekaman, transkrip acuan suara, dan master pribadi disimpan terpisah. Komposisi dapat dilihat tanpa akun cloud dan tanpa suara. Durasi berubah bila kamu mengganti narasi dan menyusun ulang waktunya.

## 1 · Coba secara lokal

Dari folder skill, jalankan `node scripts/init.mjs /jalur/proyek-baru --observatorium`. Perintah selanjutnya dijalankan dari folder proyek baru. Siapkan Node.js 22.20 atau lebih baru, npm, FFmpeg dan FFprobe di PATH.

```sh
npm ci
npm test
npm run qa
npm run still -- warung-1 lampu-1 tegak-2
npm run sampul
npm run render -- 0 120 out/uji.mp4 640
npm run studio
```

`npm ci` menyiapkan font dan lisensinya di `public/`. Pilih komposisi `Observatorium` di Remotion Studio. Gunakan skala kecil untuk menyunting. Lihat hasil uji dua detik di `out/uji.mp4`, gambar di `out/stills/`, dan sampul di `out/sampul.png`. Format render gambar adalah `awal akhir berkas lebar` dengan akhir eksklusif dan lebar 640, 960 atau 1920. Render gambar saja memang senyap. Jalankan master melalui bagian 4.

## 2 · Buat topik sendiri

1. Tentukan kejadian pembuka, dugaan, pengujian, dan apa yang berubah saat kembali ke lokasi semula. Kumpulkan rujukan sebelum menulis. Pisahkan ilustrasi sejarah, penuturan sumber, dan model yang disederhanakan.
2. Setiap blok `cerita.txt` memakai judul `# idbab` dan empat baris tutur. Gunakan huruf kecil ASCII atau angka untuk ID, sisipkan satu baris kosong antarblok. Buat satu entri `sutradara.json` tiap bab. Isi `bab`, `fokus`, `temuan`, empat `aksi` dan empat `gerak`. Daftar kategori ada di `scripts/verifikasi.mjs`. Jangan menandai slide sebagai peragaan agar lolos tes.
3. Sesuaikan ejaan layar dan pelafalan dalam `scripts/naskah.py`. Sesuaikan kata pemicu, jeda dan penekanan dalam `scripts/waktu.py` serta `accents` di `src/Frame.tsx`. Periksa setiap pemicu yang jatuh pada perkiraan waktu. Tentukan durasi dari narasi yang dipilih.
4. Tulis komponen SVG baru untuk topik baru dan pasangkan tiap ID di `Story` dalam `src/Frame.tsx`. Ubah kunci kamera di `src/kamera.ts` dan bunyi yang merujuk ID lama di `modal_musik.py`. Edit sampul di `scripts/sampul.tsx`. Mengganti naskah saja tidak mengganti ilustrasi. Tambahkan uji isi khusus topik ke `scripts/test.ts`.
5. `src/pemain.tsx` mengatur tokoh, arah pandang, kedip, pijakan dan properti. `src/panggung.tsx` memuat warna, jalur garis, waktu dan proyeksi. `src/kota.tsx`, `museum.tsx`, `langit.tsx`, `samudra.tsx`, `layar.tsx`, `percobaan.tsx` dan `ukur.tsx` memuat adegan. Peta bekerja luring. Hindari animasi CSS, permintaan jaringan, dan API browser di `Frame`. Render CPU memakai komponen SVG yang sama melalui React dan resvg. Periksa perbedaan rasterisasi teks dengan Studio.
6. Buat tiap episode di folder tersendiri. Jadwal, render lama dan pemicu lama dapat terlihat valid meskipun isinya sudah berbeda. Arsipkan pekerjaan sebelumnya sebelum membangun ulang.

## 3 · Narasi, waktu, dan suara

Gunakan Python 3.12 dalam lingkungan virtual. Perintah `modal run` mengirim data yang dibutuhkan ke akun Modal aktif dan mengonsumsi komputasi. Periksa akun, izin pemrosesan dan saldo. Jalankan `python -m modal setup` hanya bila CLI belum terhubung. Jangan menyimpan token dalam proyek. Untuk produksi tanpa sintesis, sediakan rekaman sendiri di `out/voice/<idbab>-1.wav` hingga `-4.wav`, mono PCM16 48 kHz. Pengaturan waktu dan mixing di bawah tetap memakai Modal.

```sh
python -m pip install -r requirements.txt
python scripts/naskah.py
python scripts/lihat.py
```

Perintah terakhir merangkai still yang sudah dibuat di langkah 1 ke `out/periksa.jpg`. Untuk menguji suara, simpan WAV dan transkrip persisnya di luar proyek. Pakai satu pembicara berizin. Tes dulu beberapa baris dan dengarkan. Perintah kedua membuat satu kandidat untuk setiap baris.

```sh
python -m modal run modal_suara.py --reference ../pribadi/acuan.wav --transcript ../pribadi/teks.txt --lines warung-1,kota-3,hasil-3 --out out/audisi
python -m modal run modal_suara.py --reference ../pribadi/acuan.wav --transcript ../pribadi/teks.txt
python -m modal run modal_alignment.py --episode naskah.json --takes out/voice --out out/ucapan.json
python scripts/compare.py
```

Bandingkan ASR dengan ujaran asli. Periksa nama, angka, negasi, bagian yang terpotong dan bunyi antarbaris. Jika perlu, ulangi sintesis memakai `--lines lampu-1,ruas-3 --seed 208 --out out/kandidat`. Salin hanya WAV pilihan ke `out/retake/`. Jalankan alignment dengan `--takes out/retake --out out/ulang.json` dan `python scripts/compare.py out/ulang.json`. Hanya baris yang cocok di `ulang.json` menggantikan versi awal. Selaraskan kembali setelah mengganti WAV. Tanpa revisi, biarkan `ulang.json` tidak ada.

```sh
python scripts/waktu.py
python -m modal run modal_musik.py
npm test
npm run qa
```

Dengarkan `out/mix.m4a`. Salin ke `public/mix.m4a` dan aktifkan prop `suara` di Studio. `src/waktu.json` memuat awal, panjang, durasi tutur, pemicu dan jeda dalam frame. Satu frame berisi 800 sampel pada 48 kHz. Lihat `out/cek-suara.json` dan `out/film.srt`. Jika perlu mempertahankan slot lama untuk satu perbaikan, gunakan `python scripts/waktu.py --kunci --pemicu lampu-1` sebelum membuat ulang mixing. Dengarkan ujung kata. Terima ulang pengambilan bila tempo atau jedanya terasa janggal. Perubahan pemicu dapat mengharuskan render ulang gambar terkait.

## 4 · Render CPU dan pemeriksaan

Uji satu bab terlebih dahulu. Jalur produksi membagi gambar menjadi rentang 2.400 frame, menjalankan maksimal enam container CPU dan menyimpan hasil di Volume `animaker-2d-output`. Model suara dan alignment meminta L4 atau L40S, cache bobot terpisah di `animaker-2d-audio-models`. Fungsi memakai `min_containers=0` dan `scaledown_window=2`. Periksa pemakaian sebelum melanjutkan. Jangan mengirim berkas pribadi lewat folder `src/`.

```sh
python -m modal run modal_gambar.py --test --width 640
python -m modal run modal_gambar.py --no-download
```

Ganti `obs-0123456789` di bawah dengan ID yang dicetak **render penuh**. Jika koneksi putus, pertahankan folder `out/obs-…` dan jalankan lagi perintah unduh atau pemeriksaan. Unduhan yang lulus pemeriksaan jumlah frame dilewati.

```sh
python scripts/pulihkan.py obs-0123456789
python -m modal run modal_periksa.py --run obs-0123456789
python scripts/pilih.py obs-0123456789
python scripts/lembar.py final-parts
npm run gabung
npm run qa -- out/master.mp4
```

Untuk memperbaiki satu rentang, gunakan `python -m modal run modal_gambar.py --select 0-2400 --no-download`. Unduh dan periksa ID revisi. Lalu panggil `python scripts/pilih.py ID_DASAR ID_REVISI`. Rentang harus persis sama dan waktunya harus tetap cocok. Jalankan ulang `lembar.py`, `npm run gabung -- --ganti` dan QA. Simpan salinan lama sebelum memakai `--ganti`. Jika durasi bergeser, buat ulang semua bagian yang terdampak.

Buka `out/tinjauan.html` setelah penggabungan. Klik cuplikan, putar dari awal aksi, lalu cek beberapa frame di sekitar kontak dan transisi. Bandingkan kartu waktu dengan audio. Tinjau bagian bergerak sedikit di `out/mutu.json` dan baca `out/qa.md`. Pemeriksaan opsional `python -m modal run modal_irama.py` membandingkan frame pada 30 fps. Perubahan warna dan kamera ikut terhitung. Jangan menganggap hasilnya sebagai skor cerita.

Master akhir di `out/master.mp4` berisi gambar H.264 1920×1080 60 fps BT.709 dan audio AAC stereo 48 kHz. Takarir `out/film.srt` terpisah. Lakukan pemutaran dengan suara, pemutaran senyap dengan takarir, dan pemeriksaan istilah secara manual sebelum menerbitkan.

## Lisensi dan privasi

Lisensi MIT mencakup karya orisinal paket. Tinjau [ketentuan Remotion](https://www.remotion.dev/pricing) sesuai ukuran tim, [Nunito](https://github.com/google/fonts/tree/main/ofl/nunito) di bawah OFL, [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) dalam domain publik, [VoxCPM2](https://huggingface.co/openbmb/VoxCPM2) di bawah Apache 2.0 dan [Whisper](https://github.com/openai/whisper) di bawah MIT. Izin menggunakan suara dan aset merupakan pemeriksaan tersendiri. Jangan ikut menerbitkan WAV acuan, transkripnya, berkas konfigurasi pribadi, atau materi pihak lain. Periksa isi staging area sebelum setiap push.
