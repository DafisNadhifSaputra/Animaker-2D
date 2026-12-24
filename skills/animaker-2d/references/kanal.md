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
