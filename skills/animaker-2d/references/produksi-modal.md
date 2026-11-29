# Render produksi di Modal

Starter memakai Remotion dan Chromium headless di fungsi CPU Modal. SVG, font, peta, narasi, dan iringan berasal dari proyek. Hanya berkas proyek yang diperlukan dimuat ke container. Simpan bahan pihak ketiga yang hanya menjadi rujukan di luar `public/`.

## Menjalankan

1. Dari folder episode, periksa `npm run test` dan QA linimasa. Pastikan akun Modal dan hak pakai aset sesuai dengan pekerjaan. Gunakan profil CLI milik pengguna.
2. Pasang Modal SDK di lingkungan Python. Jalur di bawah diuji dengan `modal==1.6.3`. Jika CLI belum punya token, ikuti proses login resmi. Token disimpan di konfigurasi CLI di luar proyek.
3. Buat satu frame dengan `python -m modal run modal_app.py --preview --still 180` atau animatic dengan `python -m modal run modal_app.py --preview`. Untuk master 1080p60 gunakan `python -m modal run modal_app.py`. Tambahkan `--chunks 4` untuk membagi pekerjaan pada satu profil Modal.
4. Hasil tersimpan dengan ID per run di Modal Volume `animaker-2d-output` dan diunduh ke `out/modal/<id>/`. Jika pengunduhan terputus, jalankan `python -m modal volume get animaker-2d-output <id> out/modal/<id>` untuk mengambil pekerjaan yang sudah selesai. Tangani masa simpan Volume sesuai kebutuhan.

Profil standar meminta 4 core fisik, 8 GiB memori, dan 3 pekerja render per container. Gunakan `--compute cepat` untuk 8 core fisik, 12 GiB, dan 4 pekerja jika pengujian bab menunjukkan manfaat. Satu bagian memakai satu container render. Mode paralel memakai hingga empat container gambar dan satu container untuk WAV campuran. Setelah itu, fungsi penggabung menyalin stream video secara berurutan, memasang master audio dari linimasa yang sama, dan menjalankan QA pada setiap timestamp frame. Semua fungsi bersifat sementara dengan `min_containers=0` dan `scaledown_window=2`. [Satuan CPU Modal](https://modal.com/docs/guide/resources) · [Volumes](https://modal.com/docs/guide/volumes) · [Harga](https://modal.com/pricing)

Ukur waktu per bagian dari log. Jumlahkan runtime container dikalikan CPU dan memori yang diminta, termasuk fungsi penggabungan. Paralelisme mengurangi waktu tunggu. Biaya total masih dipengaruhi cold start dan pekerjaan penggabungan. [API frame range Remotion](https://www.remotion.dev/docs/renderer/render-media#framerange)

Jika beberapa tab Chromium tersendat saat menyiapkan frame, coba profil standar. Skrip render memberi browser batas tunggu 90 detik untuk memuat sumber daya dan menyelesaikan frame. Cek log untuk memastikan aset proyek bisa diakses. [Pemecahan masalah timeout Remotion](https://www.remotion.dev/docs/timeout)

## Memilih CPU atau GPU

SVG, pengukuran audio, data peta dan geometri, encoding H.264, serta lembar cuplikan memakai CPU. Gunakan GPU pada fungsi terpisah jika uji singkat membuktikan percepatan atau kualitas untuk inferensi model yang dipilih. Untuk narasi, bandingkan pelafalan angka, nama, jeda, dan konsistensi penutur. Untuk ilustrasi, bandingkan konsistensi palet dan siluet dengan ilustrasi SVG proyek. Periksa izin checkpoint, encoder, suara, dan keluaran.

Tentukan durasi, batas biaya, ukuran batch, dan keluaran contoh sebelum memproses episode panjang. Di proyek solo, bawa WAV atau SVG yang lolos uji ke render CPU. Jalur starter mengerjakan perakitan, render, dan QA. Sintesis aset diperlakukan sebagai pekerjaan tersendiri agar bisa diganti tanpa mengubah komposisi.
