# Proyek episode Animaker 2D

Jalankan `npm ci` dan `npm run studio` untuk membuka demo dua bayangan. Node.js 22.20 atau lebih baru diperlukan. Pasang FFmpeg dan FFprobe untuk render dan QA.

```sh
npm run test
npm run qa
npm run render -- --preview
npm run qa -- --preview
```

Komposisi memakai `src/episode.json` sebagai linimasa. Ganti WAV narasi dan cue, daftarkan scene baru dalam `src/scenes/index.tsx`, lalu isi catatan hak pakai audio. `npm run render` membuat master 1080p60. Jika memakai akun Modal, jalankan `python -m modal run modal_app.py` dengan versi SDK yang diuji, `modal==1.6.3`.

Sebelum memakai karakter di banyak shot, putar `CharacterCheck` di Studio. Komposisi itu memperlihatkan pose tegak, langkah, genggaman, dan telunjuk dari dua arah. Ambil satu frame dengan `npm run render -- --rig-check --still 148 --preview`.

Hasil render berisi MP4 dan SRT di `out/`. QA mendekode seluruh gambar dan audio MP4, lalu menambahkan lembar cuplikan, `aktivitas.json`, dan `qa.md`. Putar master utuh untuk menilai gerak, sambungan, dan kejelasan narasi. Lihat [kredit aset demo](KREDIT.md).
