# Render produksi di Modal

Starter memakai Remotion dan Chromium headless di fungsi CPU Modal. SVG, font, peta, narasi, dan iringan berasal dari proyek. Hanya berkas proyek yang diperlukan dimuat ke container. Simpan bahan pihak ketiga yang hanya menjadi rujukan di luar `public/`.

## Menjalankan

1. Dari folder episode, periksa `npm run test` dan QA linimasa. Pastikan akun Modal dan hak pakai aset sesuai dengan pekerjaan. Gunakan profil CLI milik pengguna.
2. Pasang `modal==1.6.4` di lingkungan Python. Jika CLI belum punya token, ikuti proses login resmi. Token disimpan di konfigurasi CLI di luar proyek.
3. Buat satu frame dengan `python -m modal run modal_app.py --preview --still 180` atau animatic dengan `python -m modal run modal_app.py --preview`. Master 1080p60 menggunakan `python -m modal run modal_app.py`.
4. Hasil tersimpan dengan ID per run di Modal Volume `animaker-2d-output` dan diunduh ke `out/modal/<id>/`. Jika pengunduhan terputus, jalankan `python -m modal volume get animaker-2d-output <id> out/modal/<id>` untuk mengambil pekerjaan yang sudah selesai. Tangani masa simpan Volume sesuai kebutuhan.

Profil standar meminta 4 core fisik, 8 GiB memori, dan 3 pekerja render. Gunakan `--compute cepat` untuk 8 core fisik, 12 GiB, dan 6 pekerja ketika hasil uji bab menunjukkan kebutuhan itu. Kedua profil memakai satu container maksimal, `min_containers=0`, `scaledown_window=2`, dan batas waktu empat jam. Master, QA, dan lembar cuplikan memakai proyek dan aset yang sama. Jalankan sebagai app sementara via `modal run`. [Satuan CPU Modal](https://modal.com/docs/guide/resources) · [Volumes](https://modal.com/docs/guide/volumes) · [Harga](https://modal.com/pricing)

Jika beberapa tab Chromium tersendat saat menyiapkan frame, coba profil standar. Skrip render memberi browser batas tunggu 90 detik untuk memuat sumber daya dan menyelesaikan frame. Cek log untuk memastikan aset proyek bisa diakses. [Pemecahan masalah timeout Remotion](https://www.remotion.dev/docs/timeout)

## Memilih CPU atau GPU

SVG, pengukuran audio, data peta dan geometri, encoding H.264, serta lembar cuplikan memakai CPU. Gunakan GPU pada fungsi terpisah jika uji singkat membuktikan percepatan atau kualitas untuk inferensi model yang dipilih. Untuk narasi, bandingkan pelafalan angka, nama, jeda, dan konsistensi penutur. Untuk ilustrasi, bandingkan konsistensi palet dan siluet dengan ilustrasi SVG proyek. Periksa izin checkpoint, encoder, suara, dan keluaran.

Tentukan durasi, batas biaya, ukuran batch, dan keluaran contoh sebelum memproses episode panjang. Di proyek solo, bawa WAV atau SVG yang lolos uji ke render CPU. Jalur starter mengerjakan perakitan, render, dan QA. Sintesis aset diperlakukan sebagai pekerjaan tersendiri agar bisa diganti tanpa mengubah komposisi.
