---
name: animaker-2d
description: "Buat atau revisi video explainer edukasi 2D berbahasa Indonesia dengan Remotion. Gunakan untuk menyutradarai adegan, menggerakkan karakter yang berinteraksi dengan benda, menjelaskan konsep melalui peta atau diagram, dan menyiapkan preview, takarir, serta hasil render. Cocok untuk sejarah, sains, matematika, dan topik yang dapat didemonstrasikan lewat aksi visual."
license: MIT
metadata:
  version: "0.1.0"
  author: "Dafis Nadhif Saputra"
---

# Animaker 2D

Starter memakai Node.js minimal 22.20, npm, Chrome/Chromium, FFmpeg, dan FFprobe.

## Mulai dari brief

Nyatakan pertanyaan utama yang ingin dijawab, penonton, durasi, dan apa yang bisa mereka tunjuk atau jelaskan setelah menonton. Bila sudah ada proyek Remotion, pahami struktur dan gaya yang dipakai sebelum mengubahnya. Untuk proyek baru, dari folder kerja pengguna jalankan `node /jalur/ke/skill/scripts/init.mjs nama-proyek` lalu `npm ci` di folder baru. Demo di dalam starter bisa langsung dibuka dengan `npm run studio`.

Untuk produksi, baca [panduan penyutradaraan](references/penyutradaraan.md) dan [kontrak proyek](references/kontrak-proyek.md). Buka [studi kedelapan referensi](references/studi-referensi.md) untuk memilih teknik shot, lalu terapkan tekniknya pada ilustrasi, narasi, dan audio yang hak pakainya jelas.

## Susun cerita dan adegan

1. Cantumkan sumber untuk klaim yang akan dipakai. Bedakan fakta, perkiraan, asumsi model, dan analogi. Pertahankan angka, satuan, kutipan, istilah, serta tingkat kepastian ketika menyunting.
2. Tulis naskah lisan. Mulai dengan benda yang bisa dibayangkan, tindakan, atau pertanyaan konkret. Baca dengan suara normal. Tulis versi pelafalan (`spoken`) dan versi layar (`caption`) secara terpisah, dengan arti yang sama. Bagi narasi menjadi baris pendek mengikuti nafas dan perubahan fokus.
3. Pasangkan setiap perubahan gagasan dengan aksi atau perubahan keadaan yang terlihat. Catat fokus, aksi, alasan kamera bergerak, dan cue. Rancang antisipasi, gerak, kontak, dan reaksi saat tokoh menyentuh alat atau menunjuk diagram. Gunakan arah gerak, bentuk, atau bunyi yang berlanjut di kedua sisi cut bila membantu orientasi.
4. Gunakan satu bahasa rupa per episode. Tentukan bentuk karakter, satu aksen yang punya arti, palet latar dan garis diagram, serta perbedaan kedalaman antarlapis. Hitung sinar, arah gerak, sudut, dan jarak diagram dari data yang sama dengan labelnya. Bedakan peta lokasi dari skema model. Tampilkan asumsi atau pembesaran di tempat penonton membutuhkannya.
5. Pasang WAV milik pengguna dan cue yang diperiksa dari audio. Buat satu animatic bersuara sebelum merapikan seluruh episode. Jika timing kalimat berubah, geser juga aksi, cue SFX dan takarir.

## Buat gerak yang menjelaskan

- Targetkan beat bermakna setiap 2–4 detik. Aksi, reaksi, demonstrasi, perpindahan fokus yang mengungkap informasi, dan perubahan diagram bisa dihitung. Untuk jeda yang lebih panjang, tuliskan apa yang harus sempat diamati penonton.
- Tolak adegan yang isinya hanya pergantian teks, bullet, zoom dekoratif, stok berulang, atau ikon mengambang. Gunakan teks layar untuk label, angka, waktu, satuan, persamaan, dan takarir.
- Kunci siluet, proporsi, wajah, dan palet setiap tokoh sebelum membuat shot. Pakai definisi karakter yang sama di seluruh episode. Buat variasi lewat pose, arah pandang, dan kostum yang didefinisikan di rig.
- Gunakan `walking` pada `poseFor` untuk langkah yang menahan telapak di tanah dan memutar kepala serta badan ke arah gerak. Pilih gestur tangan sesuai aksi. Pakai `pose.hand` untuk pusat genggaman atau ujung telunjuk agar alat dan diagram bertemu di titik yang benar. Mulut mengikuti narasi saat tokoh di layar berbicara.
- Putar komposisi `CharacterCheck` di Studio pada ukuran 360p. Periksa kedua arah langkah, perubahan posisi kepala saat berhenti, telapak yang menapak, dan kontak genggaman atau telunjuk. Detailnya ada di [panduan penyutradaraan](references/penyutradaraan.md).
- Gunakan `useCurrentFrame`, `Sequence`, interpolasi, dan spring yang terikat frame. Simpan SVG, font, peta, dan audio dalam proyek. Preview dan render menggunakan scene yang sama.
- Gunakan prinsip Remotion untuk timeline dan render, Humanizer untuk ritme dan penghilangan kalimat generik, Humanizer ID untuk diksi Indonesia dan integritas fakta, serta antislop untuk menilai fungsi visual dan hasil akhir. Bagian relevan dapat dibaca dari upstream bila pluginnya tersedia. Alur di atas cukup untuk bekerja secara mandiri. Lihat [lisensi dan kredit](references/kredit.md).

## Periksa dan kirim

Jalankan `npm run test` dan `npm run qa`. Periksa setiap shot dalam preview 360p tanpa suara, lalu dengan suara pada 1×. Cocokkan fakta, angka, satuan, posisi dan arah, cahaya serta bayangan, sambungan adegan, keterbacaan, dan waktu narasi, takarir, serta efek suara. Catat waktu untuk temuan dan ulangi uji bagian yang diperbaiki. Gunakan tugas pemahaman yang sama jika membandingkan dua video dengan penonton.

Saat pengguna meminta keluaran video, jalankan `npm run render` lalu `npm run qa` pada MP4. Sertakan MP4, SRT, dan lembar cuplikan. Sebutkan pemeriksaan yang dilakukan dan putar bagian yang masih memerlukan penilaian manusia. Untuk episode panjang, lakukan render contoh satu bab sebelum master 1920×1080 pada 60 fps.

Jika pengguna mengizinkan komputasi Modal, ikuti [jalur produksi Modal](references/produksi-modal.md). Gunakan CPU untuk scene SVG dan pilih GPU sesuai kebutuhan model suara atau visual yang sudah diuji.
