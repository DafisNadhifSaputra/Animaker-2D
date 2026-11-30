---
name: animaker-2d
description: "Buat atau revisi video explainer edukasi 2D berbahasa Indonesia dengan Remotion. Gunakan untuk menyutradarai adegan, menggerakkan karakter yang berinteraksi dengan benda, menjelaskan konsep melalui peta atau diagram, dan menyiapkan preview, takarir, serta hasil render. Cocok untuk sejarah, sains, matematika, dan topik yang dapat didemonstrasikan lewat aksi visual."
license: MIT
metadata:
  version: "0.1.3"
  author: "Dafis Nadhif Saputra"
---

# Animaker 2D

Starter memakai Node.js minimal 22.20, npm, Chrome/Chromium, FFmpeg, dan FFprobe.

## Mulai dari brief

Nyatakan pertanyaan utama yang ingin dijawab, penonton, durasi, dan apa yang bisa mereka tunjuk atau jelaskan setelah menonton. Bila sudah ada proyek Remotion, pahami struktur dan gaya yang dipakai sebelum mengubahnya. Untuk proyek baru, dari folder kerja pengguna jalankan `node /jalur/ke/skill/scripts/init.mjs nama-proyek` lalu `npm ci` di folder baru. Demo di dalam starter bisa langsung dibuka dengan `npm run studio`.

Untuk produksi, buka [panduan naskah dan papan adegan](references/naskah-dan-papan-adegan.md), [panduan penyutradaraan](references/penyutradaraan.md), dan [kontrak proyek](references/kontrak-proyek.md). Demo di starter memberi contoh hubungan aksi, ukuran, diagram, dan narasi selama 3 menit 26 detik.

## Susun cerita dan adegan

1. Cantumkan sumber untuk klaim yang akan dipakai. Bedakan fakta, perkiraan, asumsi model, dan analogi. Pertahankan angka, satuan, kutipan, istilah, serta tingkat kepastian ketika menyunting.
2. Pilih kejadian yang mengundang satu pertanyaan dan tentukan apa yang akan dilihat penonton ketika pertanyaan itu terjawab. Urutkan petunjuk supaya tiap bab menjawab atau mempersempit pertanyaan. Baca naskah lisan pada 1×. Simpan pelafalan di `spoken`, ejaan layar di `caption`, dan pakai jeda untuk angka, kejutan, atau reaksi.
3. Tulis papan adegan audio dan visual dengan satu baris tiap perubahan perhatian. Pasangkan bunyi dengan tindakan, alasan kamera bergerak, dan hal baru yang bisa dipahami. Rancang antisipasi, kontak, dan reaksi tokoh. Pertahankan satu bentuk, arah, atau bunyi di kedua sisi cut ketika berpindah skala. Kaitkan beat narasi dengan `cue` bila aksinya perlu terjadi saat baris itu terdengar.
4. Gunakan satu bahasa rupa per episode. Tentukan bentuk karakter, satu aksen yang punya arti, palet latar dan garis diagram, serta perbedaan kedalaman antarlapis. Hitung sinar, arah gerak, sudut, dan jarak diagram dari data yang sama dengan labelnya. Bedakan peta lokasi dari skema model. Tampilkan asumsi atau pembesaran di tempat penonton membutuhkannya.
5. Pasang WAV berizin dan letakkan cue berdasarkan audio yang benar-benar dipakai. Untuk sintesis di Modal, gunakan VoxCPM2 dengan satu suara orisinal, lalu periksa hasilnya dengan Whisper large-v3-turbo dan forced alignment stable-ts. Pakai naskah yang disetujui untuk takarir. Putar animatic bersuara yang mencakup bagian tersulit dan sambungan bab. Ambil ulang baris yang terlalu cepat atau geser aksi, SFX, dan takarir bersama-sama. [Produksi suara dan render](references/produksi-modal.md)

## Buat gerak yang menjelaskan

- Tinjau perhatian setiap 2–4 detik. Hitung aksi, reaksi, demonstrasi, perpindahan fokus yang mengungkap sesuatu, dan perubahan diagram. Tahan shot saat penonton perlu membaca, membandingkan, atau menebak. Catat tujuannya di `holdReason`.
- Saat penjelasan mengandalkan peta atau diagram dalam waktu lama, cari titik di mana tokoh bisa melakukan langkah yang sedang dijelaskan. Peragakan kontak dan akibatnya, lalu sambungkan benda atau garis itu ke diagram. Pada demo, mistar menyentuh bidang ukur dan garis ukur menjadi petunjuk untuk menemukan sudut.
- Tolak adegan yang isinya hanya pergantian teks, bullet, zoom dekoratif, stok berulang, atau ikon mengambang. Gunakan teks layar untuk label, angka, waktu, satuan, persamaan, dan takarir.
- Kunci siluet, proporsi, wajah, dan palet setiap tokoh sebelum membuat shot. Pakai definisi karakter yang sama di seluruh episode. Pakai satu sudut putar untuk siluet, posisi mata, dan mulut. Cek tampak depan, serong, dan profil, lalu cek gerak di antara ketiganya. Pada rig starter, mata jauh keluar dari pandangan sebelum hidung terbentuk di tepi profil.
- Untuk sejarah, tentukan tempat, rentang waktu, dan peran tokoh. Pilih potongan pakaian, bahan, alas kaki, alat, serta arsitektur dari sumber yang relevan. Jika tokoh sejarah penting bagi cerita, perlihatkan tindakannya ketika namanya disebut dan pertahankan ciri wajah serta kostumnya. Catat yang diperagakan secara ilustratif, termasuk tokoh pendukung rekaan dan alat rekonstruksi. Tampilkan label dan satuan modern sebagai lapisan penjelasan.
- Beri setiap tokoh tugas dan tujuan pandang di dalam adegan. Pakai antisipasi sebelum langkah atau sentuhan, perpindahan berat pada pijakan, dan gerak susulan setelah alat ditaruh. Pada demo, Eratosthenes dan pengamat Syene bekerja di kota masing-masing. Kamera mengikuti tangan dan bayangan, lalu meninggalkan tokoh ketika diagram menjadi pusat penjelasan.
- Gunakan `walking` pada `poseFor` untuk langkah yang menahan telapak di tanah dan memutar kepala serta badan ke arah gerak. Pilih gestur tangan sesuai aksi. Pakai `pose.hand` untuk pusat genggaman atau ujung telunjuk agar alat dan diagram bertemu di titik yang benar. Mulut mengikuti narasi saat tokoh di layar berbicara.
- Putar `HeadTurnCheck` dan `CharacterCheck` di Studio pada ukuran 360p. Periksa kedua arah noleh dan langkah, perubahan posisi kepala saat berhenti, telapak yang menapak, dan kontak genggaman atau telunjuk.
- Untuk shot ramai, pakai `Crowd` bagi figur latar dan `Character` bagi tokoh yang bicara, berjalan dekat kamera, atau menyentuh benda. Variasikan kostum, jarak, dan waktu reaksi sesuai isi shot. Gunakan `CrowdCheck` untuk mengecek contoh 120 figur. [Panduan penyutradaraan](references/penyutradaraan.md)
- Gunakan `useCurrentFrame`, `Sequence`, interpolasi, dan spring yang terikat frame. Simpan SVG, font, peta, dan audio dalam proyek. Preview dan render menggunakan scene yang sama.
- Terapkan alur naskah dan storyboard yang diadaptasi dari Educational Video Creator dan Scripting and Storyboarding. Pakai prinsip Humanizer dan Humanizer ID untuk ritme dan ketepatan tutur, Remotion untuk timing dan render, dan antislop untuk penilaian fungsi visual. Instruksi inti ada di paket ini. [Sumber dan lisensi](references/naskah-dan-papan-adegan.md#dasar-adaptasi)

## Periksa dan kirim

1. Jalankan `npm run test`. Untuk keluaran video, render master 1920×1080 pada 60 fps, lalu jalankan `npm run qa -- --video /jalur/ke/master.mp4`. QA memeriksa setiap timestamp frame, mendekode seluruh gambar, memeriksa WAV, AAC dan loudness, lalu menulis SRT, lembar cuplikan dan aktivitas per detik.
2. Nilai master utuh pada 1× dengan suara, lalu tinjau seluruh linimasa di 360p dengan takarir aktif dan suara dimatikan. Catat waktu ketika pijakan, kontak, arah pandang, label, peta, angka, asumsi, cut, pelafalan atau efek suara perlu dibetulkan. `--around 180` menambah frame di sekitar satu kontak atau cut. Pakai bersama pemindaian dan penayangan utuh.
3. Bila brief menyertakan video pembanding, periksa versi lengkap masing-masing secara lokal. Bandingkan ritme, kejelasan, dan fungsi tindakan dari awal sampai akhir. Gunakan teknik yang relevan untuk adegan orisinal. Catat bukti kemiripan sebelum meminta penonton membandingkan daya tarik. Tulis status penayangan bersuara secara eksplisit jika masih menunggu penilai.
4. Setelah setiap revisi, uji lagi master hasil akhir. Sertakan MP4, SRT, laporan QA, lembar cuplikan dan daftar revisi yang sudah dibuktikan. Uji render satu bab sebagai pemeriksaan awal pada episode panjang.

Jika pengguna mengizinkan komputasi Modal, ikuti [jalur produksi Modal](references/produksi-modal.md). Gunakan CPU untuk scene SVG dan pilih GPU sesuai kebutuhan model suara atau visual yang sudah diuji.
