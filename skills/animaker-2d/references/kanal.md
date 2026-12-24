# Produksi dengan profil kanal lokal

Buat proyek baru di luar Git. Di folder yang terpisah dari skill dan proyek, simpan JSON berisi tiga nilai. Ganti nama contoh dengan hasil audisi. Gaya boleh kosong.

```json
{"model":"gemini-3.8-flash-tts","voice":"Puck","style":""}
```

Jalankan `python scripts/profil.py /lokasi/profil.json` di proyek baru sebelum `python scripts/studio.py`. Pertahankan pengaturan arsip lama. Jika profil gagal dimuat, hentikan sintesis. Jangan mengganti suara diam-diam. Bandingkan dua rekaman tanpa musik dengan teks dan kenyaringan setara. Periksa kata penting yang terdengar berbeda dari transkripsi.

Setiap bab di cerita.txt memuat judul dengan ID unik, lalu satu atau lebih baris tutur. Urutan gerak dan aksi dalam sutradara.json mengikuti urutan baris. Format empat baris pada contoh lama tetap berlaku untuk adegannya. Saat mengganti jumlah frasa, sesuaikan pengarah adegan dan pemicu suara contoh yang memakai ID tetap. Format naskah tidak otomatis membuat aset atau mengubah animasi lama.

Tulis apa yang belum diketahui penonton di akhir satu adegan dan tindakan yang akan menjawabnya. Bila dua adegan bisa ditukar tanpa mengubah cerita, uji penggabungan. Perlihatkan dugaan yang masuk akal sebelum memperlihatkan hasil. Tinjau tanpa suara dan tanpa gambar secara terpisah.

Pisahkan durasi ujaran dari gerak dan kamera. Pakai frame global untuk aksi lintas frasa. Di sekitar sentuhan, bandingkan posisi tangan, benda dan awal bunyi. Bedakan tubuh dan reaksi dalam siluet, meski aksesori dan warna ditutup. Uji audio per frasa dan di setiap sambungan. Catat apa yang didengar langsung dan apa yang hanya diukur.

Distribusikan mesin dan contoh netral saja. Simpan identitas artistik, karakter, gestur, riwayat audisi, musik, efek dan berkas keluaran di luar Git. Uji pemasangan bersih serta pemulihan cadangan privat secara terpisah.

## Pemeriksaan sebelum render panjang

Jalankan `python scripts/cek-ucapan.py --sessions out/studio/selaras.json` sesudah `python scripts/waktu.py` bila memakai starter Observatorium dan tiga berkas masukan tersedia. Bila penyelarasan dilakukan per bab, hilangkan opsi `--sessions` atau arahkan ke JSON yang memuat `lines` dengan transkripsi `asr`. Skrip mencocokkan jumlah sampel dengan frame, mencatat kepadatan tutur, dan menandai perubahan transkripsi untuk didengar ulang. Bentuk baku, ejaan angka, serta istilah yang dilafalkan dapat menghasilkan selisih yang wajar.

Tinjau gambar pada awal dan akhir setiap aksi. Jika percobaan memakai cahaya, catat posisi lampu, bidang penerima, sumbu rotasi, dan apa yang terlihat sebelum serta sesudah tindakan. Pakai diagram sesudah penonton melihat akibatnya. Saat berpindah sudut, jaga posisi benda dan arah geraknya. Periksa juga benda kecil yang tersisa setelah tangan mengambil sesuatu. Benda utuh, remah, dan bekas sentuhan punya keadaan yang berbeda.

Simpan suara utama, ambience, musik, dan efek sebagai sumber terpisah. Potong efek dari kejadian yang dapat diverifikasi, sejajarkan transiennya dengan sentuhan, lalu ukur hasil mix setelah encoding. Dengarkan pertanyaan atau nama penting tanpa musik dan ulangi dengan mix. Letakkan ruang hening sesuai kebutuhan adegan. Audit durasi dan level tidak menyatakan intonasi atau pemahaman penonton lulus.

## Transkripsi dari komputer lokal

Jalankan `scripts/transcribe_gemini.py` dengan Python. Skrip memakai Gemini Transcribe 1 dari Google AI Studio dalam mode verbatim dan menghasilkan JSON berisi kata serta timestamp. Komputer lokal mengirim WAV ke Gemini API melalui HTTPS. Inference berlangsung di layanan Google.

Baca kunci dari `GEMINI_API_KEY` yang tersedia pada sesi shell. Simpan kunci di penyimpanan rahasia milik pengguna. Jangan taruh di contoh, Git, argumen proses, atau nama berkas.

```text
python scripts/transcribe_gemini.py out/studio/sesi01.wav out/studio/sesi02.wav out/studio/sesi03.wav --language id-ID --out out/studio/gemini-transcribe.json
python scripts/cek-ucapan.py --sessions out/studio/gemini-transcribe.json --reference out/studio/studio.json
```

Sesuaikan daftar WAV dengan jumlah sesi. Untuk deteksi bahasa otomatis, hilangkan `--language`. Bila satu WAV melebihi batas inline 14 MB pada skrip, bagi di jeda yang wajar. Transkripsi independen berguna untuk mendeteksi kata yang hilang atau salah ucap. Periksa perubahan naskah atau timing sebelum memasukkan timestamp ASR ke proyek yang gambarnya sudah dirender.

[Panduan transkripsi Gemini](https://aistudio.google.com/docs/transcribe) · [Pengelolaan kunci API](https://aistudio.google.com/docs/api-key)

## Menilai tempo dan bunyi lewat Colab CLI

Untuk pemeriksaan audio tambahan, sediakan `narasi.flac` dan `campuran.flac` 16 kHz mono dengan durasi yang sama. Skrip `scripts/cek-dialog.py FOLDER --join DETIK` menjalankan Dialog DCN 1 1.7B dan pYIN pada runtime GPU. Ulangi `--join` untuk setiap sambungan yang ingin diperiksa. Kode dan bobot Dialog DCN 1 berlisensi Apache 2.0. Skrip menggunakan FP16 dengan head FP32 pada T4. Untuk GPU dengan compute capability minimal 8.0, gunakan BF16.

Buat runtime dengan `colab new --gpu T4 -s audit-narasi`, lalu gunakan `colab upload` untuk skrip dan dua FLAC. Pasang paket dari repo resmi PolyAI beserta librosa. Jalankan skrip melalui `colab exec`, unduh `dialog-dcn.json`, lalu tutup runtime dengan `colab stop -s audit-narasi`. Buat runtime CPU terpisah untuk render SVG. Jalankan engine yang sama dengan `npm ci` dan `npm run render` pada salinan proyek.

Skor per jendela dipakai untuk menemukan bagian yang terdengar cepat, datar, atau memiliki gangguan. Periksa penyebabnya pada audio mentah dan campuran sebelum mengubah rekaman.

[Dialog DCN 1](https://github.com/PolyAI-LDN/dialog-dcn-1)
