# Observatorium

Buka warung, lihat pensil, lalu coba jelaskan mengapa bayangannya bisa hilang. Versi acuan bergerak dari warung ke peta kuno, peristiwa langit, pelabuhan, percobaan di meja, lalu kembali ke warung. Sumber visual lengkap tersedia untuk 27 bab, 108 shot, 43.762 frame pada 60 fps. Narasinya ada di [cerita.txt](cerita.txt), alasan tiap adegan di [sutradara.json](sutradara.json), dan dasar ilmiahnya di [SUMBER.md](SUMBER.md).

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

Jalankan `npm run katalog`, kemudian buka `out/katalog/index.html`. Di Studio, pilih `Koleksi` untuk menguji tokoh dan properti. Jalankan `npm run pose` untuk memeriksa gerak. Setelah versi gambar disetujui, gunakan `npm run kunci` lalu `npm run cek-kunci`. Pilihan `npm run kunci -- --audio` menyertakan campuran dan takarir untuk arsip pribadi. Simpan juga WAV asli dan hasil penyelarasan secara terpisah.

## 2 · Buat topik sendiri

1. Tentukan kejadian pembuka, dugaan, pengujian, dan apa yang berubah saat kembali ke lokasi semula. Kumpulkan rujukan sebelum menulis. Pisahkan ilustrasi sejarah, penuturan sumber, dan model yang disederhanakan.
2. Setiap blok `cerita.txt` memakai judul `# idbab` dan empat baris tutur. Gunakan huruf kecil ASCII atau angka untuk ID, sisipkan satu baris kosong antarblok. Buat satu entri `sutradara.json` tiap bab. Isi `bab`, `fokus`, `temuan`, empat `aksi` dan empat `gerak`. Daftar kategori ada di `scripts/verifikasi.mjs`. Jangan menandai slide sebagai peragaan agar lolos tes.
3. Sesuaikan ejaan layar dan pelafalan dalam `scripts/naskah.py`. Sesuaikan kata pemicu, jeda dan penekanan dalam `scripts/waktu.py` serta `accents` di `src/Frame.tsx`. Periksa setiap pemicu yang jatuh pada perkiraan waktu. Tentukan durasi dari narasi yang dipilih.
4. Tulis komponen SVG baru untuk topik baru dan pasangkan tiap ID di `Story` dalam `src/Frame.tsx`. Ubah kunci kamera di `src/kamera.ts` dan bunyi yang merujuk ID lama di `modal_musik.py`. Edit sampul di `scripts/sampul.tsx`. Mengganti naskah saja tidak mengganti ilustrasi. Tambahkan uji isi khusus topik ke `scripts/test.ts`.
5. `src/pemain.tsx` mengatur tokoh, arah pandang, kedip, pijakan dan properti. `src/panggung.tsx` memuat warna, jalur garis, waktu dan proyeksi. `src/kedai.tsx`, `kota.tsx`, `museum.tsx`, `langit.tsx`, `samudra.tsx`, `layar.tsx`, `percobaan.tsx` dan `ukur.tsx` memuat adegan. Peta bekerja luring. Hindari animasi CSS, permintaan jaringan, dan API browser di `Frame`. Render CPU memakai komponen SVG yang sama melalui React dan resvg. Periksa perbedaan rasterisasi teks dengan Studio.
6. Buat tiap episode di folder tersendiri. Jadwal, render lama dan pemicu lama dapat terlihat valid meskipun isinya sudah berbeda. Arsipkan pekerjaan sebelumnya sebelum membangun ulang.

<a id="tutur"></a>

## 3 · Narasi, waktu, dan suara

Siapkan Python 3.12, FFmpeg dan Modal CLI di lingkungan virtual. Periksa akun, saldo dan izin pemrosesan. Setiap `modal run` menggunakan sumber daya akun aktif. Simpan referensi suara dan transkripnya di luar proyek. Jangan unggah materi pribadi ke repositori.

```sh
python -m pip install -r requirements.txt
python scripts/naskah.py
python scripts/rekaman.py
python scripts/uji_napas.py
```

`naskah.json` menyimpan pelafalan dan takarir per shot. `paragraf.json` menyatukan empat kalimat atau kelompok kalimat menjadi satu rekaman per bab. Setelah menyunting `cerita.txt`, buat kembali keduanya. Rekaman langsung dapat ditempatkan di `out/babak/<idbab>.wav` dalam format PCM16 mono 48 kHz. Dengan rekaman langsung, lewati sintesis berikut.

### Narasi episode panjang lewat Google AI Studio

Pakai naskah tutur yang sudah dibaca nyaring. Potong di tempat orang betul-betul berhenti bicara. Pertahankan pertanyaan pendek, kekhasan penutur, angka, satuan dan kata seperti “nyaris”. Bagian “Pensilnya masih di situ. Mejanya juga.” memberi waktu untuk mencari bayangan. Jangan mengubahnya menjadi uraian panjang. Perbaiki salah ucap di jalur tutur, lantas periksa takarirnya.

1. Jalankan `python scripts/studio.py`. Lihat `out/studio/baca.txt` dan delapan berkas sesi. `suara-studio.json` mengatur batas sesi menurut ID bab terakhir. Sesuaikan saat cerita berubah. Gunakan folder kerja baru bila teks atau profil berubah.
2. Di [Generate Speech](https://aistudio.google.com/generate-speech) pilih satu pembicara, `Gemini 3.8 Flash TTS` dan `Puck`. Tempel isi `out/studio/arahan.txt` ke Style Description. Masukkan hanya isi `sesi01.txt` ke blok ucapan. Dengarkan awal, pertanyaan dan akhir kalimat. Periksa model, suara, arahan dan isi lagi di setiap sesi. Unduh WAV ke folder pribadi dengan nama `sesi01.wav` sampai `sesi08.wav`. Jangan sertakan nomor sesi dalam teks yang dibacakan.
3. Kirim hanya naskah yang boleh diproses layanan tersebut. Periksa [kuota dan ketentuan pemakaian](https://ai.google.dev/gemini-api/docs/pricing#gemini-3.8-flash-tts). Bila perlu biaya baru, hentikan proses sebelum beralih paket. Jangan unggah bahan pribadi, contoh suara atau kunci API ke repo.
4. Impor semua sesi sekali. Pemeriksaan hash mendeteksi berkas ganda atau berubah setelah penyelarasan. Profil mencatat pilihan yang dinyatakan operator. WAV unduhan tidak membuktikan nama model atau identitas penutur.

```sh
python scripts/studio.py --impor ../pribadi
python -m modal run modal_alignment.py --episode out/studio/studio.json --takes out/studio --out out/studio/selaras.json
python scripts/compare.py out/studio/selaras.json
python scripts/pisah.py
```

Penyelarasan mengikuti naskah. Untuk rekaman panjang, deteksi jeda di antara kalimat membatasi rentang yang harus diselaraskan sekaligus. Jika sebuah kata mendapat durasi nol, `pisah.py` memeriksa apakah transkripsi bebas memuat kata yang sama di waktu berdekatan. Koreksi yang lolos dicatat sebagai `sumber: ASR` dan dihitung di `dariASR`. Dengarkan kembali kasus yang ditandai. Transkripsi bebas membantu menemukan nama atau suku kata yang keliru. Cocokkan dengan audio sesungguhnya. Pemisah menyimpan rentang sampel di `out/babak/catatan-studio.json`. Dengarkan batas yang ditandai. Untuk pengambilan ulang, ganti sesi yang gagal di folder pribadi, arsipkan `out/studio` dan `out/babak` di luar proyek, lalu ulangi dari langkah pertama. Setelah selesai, lanjut ke **Waktu dan pemeriksaan suara**.

### Jalur alternatif untuk proyek lama dengan VoxCPM2

Gunakan bagian ini hanya untuk proyek yang sudah memakai profil tersebut. Untuk WAV narator langsung, lanjut ke **Sinkronisasi jalur alternatif**. Jangan mencampur sesi dari dua jalur.

Dengarkan potongan asli sampai akhir. Pakai seorang penutur yang mengizinkan pemakaian ini. Transkrip harus sama dengan ucapan sebenarnya. Pertahankan intonasi alami ketika bernapas, bertanya, dan menekankan suatu kata. Rekam ulang acuan yang dipotong di tengah bunyi.

```sh
python -m modal run modal_suara.py --reference ../pribadi/acuan.wav --transcript ../pribadi/teks.txt --lines warung,kota,hasil --seed 221 --out out/audisi
```

Dengarkan pergantian dari pertanyaan ke nama kota lalu ke bilangan. Kalau hasilnya cocok, pertahankan profil yang sama sepanjang episode. Jika ada rekaman intonasi yang lebih hidup dari orang yang sama, tambahkan `--guide ../pribadi/tutur.wav` di seluruh perintah sintesis. Dalam mode ini `--transcript` berisi ucapan di berkas **guide**. Periksa kembali audisi. Panduan [VoxCPM](https://github.com/OpenBMB/VoxCPM#usage) menjelaskan dua peran WAV ini. Gunakan folder keluaran baru untuk setiap percobaan.

```sh
python -m modal run modal_suara.py --reference ../pribadi/acuan.wav --transcript ../pribadi/teks.txt --seed 221
```

### Sinkronisasi jalur alternatif

```sh
python -m modal run modal_alignment.py --episode paragraf.json --takes out/babak --out out/ucapan.json
python scripts/compare.py
```

Dengarkan hasil dengan naskah. ASR bisa menuliskan singkatan, tahun dan angka secara berbeda. Periksa setiap nama dan angka, termasuk batas kepastian seperti “sekitar”. Pastikan pertanyaan yang menjadi alasan adegan berikutnya ikut terucap. Periksa semua kata berdurasi nol di `out/ucapan.json`, terutama pemicu gerak. Jika sebuah bab gagal, misalnya `koin`, ganti seluruh rekamannya. Ubah naskah bila perlu, jalankan lagi `python scripts/naskah.py` dan simpan kandidat secara terpisah.

```sh
python -m modal run modal_suara.py --reference ../pribadi/acuan.wav --transcript ../pribadi/teks.txt --lines koin --seed 519 --out out/ulang
python -m modal run modal_alignment.py --takes out/ulang --out out/ulang.json
python scripts/compare.py out/ulang.json
```

Sesudah mendengarkan dan memilih kandidat, terapkan lewat `python scripts/pilih_suara.py ulang koin`. Perintah ini memeriksa profil model, acuan, teks dan durasi, lalu menyimpan cadangan di `out/sebelum-ulang`. Untuk narasi langsung, perbarui WAV sendiri dan jalankan lagi penyelarasan semua bab. Setiap penggantian harus diikuti penghitungan waktu.

### Waktu dan pemeriksaan suara

```sh
python scripts/waktu.py
python scripts/ujung.py
```

Dengarkan `out/ujung.wav` sebelum menyusun musik. Tiap cuplikan memuat tiga detik menjelang akhir ucapan dan satu detik setelahnya, jika tersedia. Gunakan `dengarDi` di `out/ujung.json` untuk mencari cuplikan dan `detik` untuk mencari bunyi terakhir di episode. Mulai dari entri `periksaDulu`, lalu dengarkan sisanya. Vokal terputus bisa tetap terbaca lengkap oleh ASR. Konsonan letup juga bisa memicu penanda. Bila satu suku kata hilang, ambil ulang bab itu, perbarui penyelarasan dan periksa lagi. Gunakan `python scripts/ujung.py --uji` untuk menguji detektornya.

```sh
python -m modal run modal_musik.py
node -e "require('node:fs').copyFileSync('out/mix.m4a','public/mix.m4a')"
npm run dengar
npm test
npm run qa
```

Satu frame memuat 800 sampel pada 48 kHz. `scripts/waktu.py` menempatkan cut mengikuti ucapan. Dengarkan percakapan utuh sebelum mengatur jeda. Simpan rekaman aslinya. Di `scripts/napas.py`, `TAHAN` memuat lama jeda total yang diinginkan dalam detik per ID shot. Bila penutur sudah memberi jeda yang cukup, sistem membiarkannya. Sistem hanya menambah selisihnya di bagian hening antarkalimat. `LAJU` memuat keputusan untuk rekaman tertentu saja. FFmpeg `atempo` menjaga tinggi nada, tetapi peregangan tetap bisa memengaruhi timbre. Jika terdengar dipaksakan, ambil ulang.

Untuk episode atau pengambilan baru, kosongkan `TAHAN` dan `LAJU` terlebih dahulu, termasuk bila memakai kembali ID lama. Atur hanya momen yang mengganggu setelah didengarkan. Periksa hasil dengan `python scripts/uji_napas.py`. Pada episode ini 17 dari 27 bab mempertahankan kecepatan asli. Ada 31 tambahan jeda pendek, misalnya untuk menebak jumlah potongan. Tempo bicara tiap bab boleh berbeda. Perbarui pemetaan kata, musik, gambar dan takarir setiap kali rekaman berubah.

Baca `out/cek-suara.json` untuk melihat laju, titik jeda dan pergeseran cut setiap bab. `npm run qa` menghasilkan `out/tempo.json` dengan jumlah kata dan waktu layar tiap shot, tiap bab, dan seluruh episode. Kecepatan ini menyertakan jeda. Periksa delapan shot terpadat pada kecepatan 1×. Takarir dibatasi 18 karakter per detik, dua baris dan 37 karakter per baris. Jika takarir terlalu padat, ringkas teks layar atau ambil ulang. Periksa `out/cek-suara.json`, `out/film.srt` dan `out/mix.m4a`. Dengarkan pergantian antarshot di `out/dengar.html`. Setelah campuran disalin ke `public/mix.m4a`, aktifkan prop `suara` di Studio. Periksa ulang setiap kontak di dekat kata pemicu. Jika batas bab berubah, render ulang bagian terdampak dan semua rentang yang bergeser.

Opsional, jalankan `python -m modal run modal_timbre.py` untuk menandai sambungan yang perlu didengarkan. Tambahkan `--previous ../episode-lama` untuk pembanding dengan `out/bersih.wav` dan `src/waktu.json`. Di `out/kontinuitas.json`, `all` merangkum kemiripan kosinus antarpotongan suara, `between` hanya pergantian bab, dan `fixed` memakai jendela enam detik. `review` mencantumkan sambungan dengan nilai terendah. [SpeechBrain ECAPA-TDNN](https://huggingface.co/speechbrain/spkrec-ecapa-voxceleb) berlisensi Apache 2.0. Hasil ini dipengaruhi durasi, fonem dan kualitas rekaman. Jangan menafsirkannya sebagai persentase kealamian, kepastian identitas, atau bukti selera penonton. Embedding dihitung di memori dan tidak ikut di laporan.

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

Jika versi sebelumnya masih ada di folder lain, jalankan `python scripts/bandingkan.py ../episode-lama` dari proyek baru. Buka `out/bandingkan.html`. Kedua folder memerlukan `out/master.mp4` dan `src/waktu.json`. Tombol A dan B mengikuti ID aksi yang sama pada waktu yang berbeda. Bandingkan sambungan pada kecepatan normal, lalu putar keduanya tanpa suara untuk mengecek tatapan, gerak dan kontak benda. Jika struktur naskah berubah, pastikan pasangan yang ditampilkan masih membahas hal yang sama. Pemutar memakai jalur relatif ke dua master lokal.

Buka `out/tinjauan.html` setelah penggabungan. Klik cuplikan, putar dari awal aksi, lalu cek beberapa frame di sekitar kontak dan transisi. Bandingkan kartu waktu dengan audio. Tinjau bagian bergerak sedikit di `out/mutu.json` dan baca `out/qa.md`. Pemeriksaan opsional `python -m modal run modal_irama.py` membandingkan frame pada 30 fps. Perubahan warna dan kamera ikut terhitung. Jangan menganggap hasilnya sebagai skor cerita.

Master akhir di `out/master.mp4` berisi gambar H.264 1920×1080 60 fps BT.709 dan audio AAC stereo 48 kHz. Takarir `out/film.srt` terpisah. Lakukan pemutaran dengan suara, pemutaran senyap dengan takarir, dan pemeriksaan istilah secara manual sebelum menerbitkan.

## Lisensi dan privasi

Lisensi MIT mencakup karya orisinal paket. Tinjau [ketentuan Remotion](https://www.remotion.dev/pricing) sesuai ukuran tim, [Nunito](https://github.com/google/fonts/tree/main/ofl/nunito) di bawah OFL, [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) dalam domain publik, [VoxCPM2](https://huggingface.co/openbmb/VoxCPM2) di bawah Apache 2.0 dan [Whisper](https://github.com/openai/whisper) di bawah MIT. Izin menggunakan suara dan aset merupakan pemeriksaan tersendiri. Jangan ikut menerbitkan WAV acuan, transkripnya, berkas konfigurasi pribadi, atau materi pihak lain. Periksa isi staging area sebelum setiap push.

## Ruang sunting

Di `sutradara.json`, sertakan objek `sunting` untuk tiap bab. Isi `tanya` dengan pertanyaan pemandu, `sambung` dengan petunjuk fokus visual, dan `bunyi` dengan arahan musik atau narasi. Jalankan `npm run sunting` sebelum membuat animatic dan sesudah setiap perubahan master. Buka `out/sunting.html`. Ketersediaan `out/master.mp4` dan `out/bersih.wav` menentukan cara putar yang aktif. FFprobe memeriksa durasi bila media tersedia. Rekaman berbeda yang kebetulan sama panjang tetap perlu dicek manual.

Dalam episode ini, pengambilan gambar dimulai dari akibat lalu kembali ke asal tanda tinta. Kontak pena dan gelas mengikuti `warung-2` dan `warung-3`. Gunakan `aksi/pembawa`, `aksi/terbang` dan `transisi/lembar` di katalog untuk meninjau gerak lepas. Saat memindahkan aset, sesuaikan pencahayaan, arah dan lintasannya. Sampul, cerita, daftar kontak, dan musik contoh perlu disesuaikan untuk topik baru.
