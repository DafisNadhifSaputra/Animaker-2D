# Menyunting percakapan dan peristiwa

Agen yang mengerjakan satu episode bertanggung jawab atas apa yang terdengar dan terlihat sepanjang cerita. Tulis satu dugaan yang masuk akal bagi orang yang baru mengenal topiknya. Tentukan apa yang bisa membuat dia berubah pikiran. Pakai bahan rujukan untuk mempelajari keputusan penyuntingnya. Buat ilustrasi, lelucon, dan urutan pengungkapan sendiri.

## Dari bahan mentah ke urutan cerita

1. Inventaris semua sumber. Pisahkan duplikat. Catat apa yang benar-benar diputar, apa yang diukur, serta ketidakpastian pembacaan. Tandai saat sebuah benda mengubah dugaan penonton. Catat ujaran, aksi, jarak kamera dan suara lingkungan yang berhubungan dengan momen itu. Jangan menyalin cuplikan atau merek ke hasil.
2. Buat dua calon pembuka. Misalnya, tunjukkan bekas sambungan pada kapal, atau mulai dari tukang kayu yang mengganti satu papan. Pilih yang menimbulkan pertanyaan paling jelas setelah sekali dengar. Jangan menambahkan misteri palsu. Jika memulai dari akibat, sisakan petunjuk yang akan dikenali penonton ketika kembali ke awal.
3. Tentukan apa yang diketahui tokoh dan apa yang baru diketahui penonton. Dalam biografi, tunjukkan pekerjaannya dan konsekuensi sebuah keputusan. Tandai rekonstruksi. Dalam sejarah, bedakan catatan pelaku dari kesaksian yang muncul jauh kemudian. Dalam sains, sisipkan percobaan yang memungkinkan dugaan awal keliru. Dalam matematika, pertahankan satu bentuk dan satuan ketika pindah ke simbol.
4. Tutup dengan tindakan yang sekarang bisa dicoba. Hindari daftar kesimpulan yang mengulang seluruh episode. Potong ajakan yang merusak akhir cerita.

## Arah baca dan keputusan gambar

Baca satu paragraf kepada seorang teman. Tandai kata tempat suara berubah karena tokoh menyadari hal baru. Kalimat “Kok, di sana bayangannya panjang?” membutuhkan dua foto yang dapat dibandingkan. Kata “panjang” boleh muncul setelah mata menemukan perbedaannya. Bunyi balasan cukup sekali. Jangan tambahkan teks untuk mengulang kalimat lisan.

Jaga satu penutur, satu jarak mikrofon dan satu profil suara per episode. Variasikan tekanan pada hal yang berbeda. Bawa rasa penasaran lewat kalimat tanya yang wajar. Jika suku kata berubah saat sambungan, periksa ujaran sebelum dan sesudahnya. Potong di jeda yang bersih atau ambil ulang satu pikiran utuh. Periksa makna, arah sebab, negasi, pelafalan, nama dan angka sesudah mengubah susunan rekaman. Jangan merakit kutipan orang sungguhan sehingga maknanya berubah.

Untuk tiap bab, isi objek `sunting` dalam `sutradara.json`. Contoh topik tuas berikut bisa diterapkan di proyek baru.

```json
{
  "tanya": "Kalau petinya terlalu berat, kenapa kita malah menggeser batu?",
  "sambung": "Tahan posisi peti. Ikuti batu yang bergeser, kemudian lihat ujung papan terangkat.",
  "bunyi": "Gesekan berhenti saat batu diam. Sisakan satu napas sebelum papan mulai berderit."
}
```

Putar aksinya tanpa suara. Benda yang berat harus menekan tumpuan. Kaki berhenti sebelum badan menoleh. Tunjuk dengan arah jari yang berpotongan dengan objek tujuan. Bila terjadi kesalahan, benahi titik kontak, urutan lapisan atau pose dahulu. Hindari menyembunyikannya dengan cut cepat. Untuk banyak tokoh, bedakan siluet, arah pandang, dan waktu reaksi. Penonton di kursi bisa bergerak sendiri, kursinya tetap.

## Sambungan, warna, ruang dan bunyi

- Untuk menyambung ruang, sisakan satu posisi atau arah gerak yang dapat diikuti. Contoh di `src/sunting.tsx` memakai tepi kertas saat berpindah dari catatan ke peta. Jika tak ada kaitan antarbenda, potong langsung pada perubahan pikiran.
- Saat tempat berubah, coba perdengarkan sedikit suasananya lebih dulu. Ini disebut J-cut. Biarkan bunyi tempat lama selesai di atas gambar baru bila itu membantu menyambung peristiwa, atau L-cut. Jangan menerapkannya di setiap pergantian.
- Di suatu tempat, pilih satu warna perhatian. Kurangi kontras objek jauh. Jaga teks di atas bidang yang stabil dan periksa pada lebar 640 piksel. Beri ruang untuk takarir. Hindari partikel, gerakan latar, dan zoom yang bersaing dengan gerakan utama.
- Hubungkan bunyi ke frame sentuhan, bukan ke awal kalimat. Pukulan kedua boleh lebih pelan. Gunakan pengulangan motif musik untuk menandai kembalinya benda lama. Sesekali biarkan penonton mendengar ruang tanpa musik.
- Sesudah mengubah suara, hitung ulang `src/waktu.json`, takarir, komposisi dan campuran. Jika hanya ilustrasi yang berubah dan durasi identik, render ulang rentang yang terdampak, termasuk kedua sisi transisi.

## Uji dari kursi penonton

Jalankan `npm run sunting`. Sebelum render, pemain menyediakan panduan per bab. Jika ada `out/bersih.wav` dan `out/master.mp4`, jalankan lagi untuk mengaktifkan ketiga cara putar. Putar tiap sambungan beserta 1,6 detik konteks di kedua sisi jika tersedia. Cocokkan juga kata pemicu dan benda pada `out/tinjauan.html`.

| Cara putar | Cari masalah spesifik | Tindakan |
|---|---|---|
| Narasi saja | Intonasi berganti mendadak, fakta bertumpuk, gurauan terasa dipaksakan | Pertahankan bahasa penutur. Sunting satu pikiran. Ulangi uji angka dan nama. |
| Tanpa suara | Objek berpindah sendiri, sudut pandang salah, kamera mendahului petunjuk | Bekukan kamera, peragakan sebabnya, lalu periksa tiga frame sebelum dan sesudah kontak. |
| Gambar dan suara | Jawaban bocor lewat takarir, musik menutup kata, label tertinggal | Atur kemunculan per frasa dan dengarkan sambungannya pada 1×. |

Tonton master secara berurutan. Mintalah penonton yang belum mengenal topik menjelaskan apa yang berubah dan kenapa. Catat titik bingung beserta waktu. Jika belum ada penonton uji, tulis batas pemeriksaan itu. Setelah terbit, tinjau [retensi audiens YouTube](https://support.google.com/youtube/answer/9314415?hl=id) bersama gambar dan narasi pada waktu yang sama. Pengulangan bisa menandakan minat atau kebingungan. Bandingkan dengan jawaban penonton sebelum menyimpulkan.

Pertimbangan untuk bahasa percakapan dan penanda perhatian mengikuti [panduan Vanderbilt](https://www.vanderbilt.edu/brightspace/2016/04/04/considerations-for-effectively-creating-educational-videos/). Jumlah bab, kecepatan narasi dan pilihan gerak adalah keputusan penyunting episode ini.
