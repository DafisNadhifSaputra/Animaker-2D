# QA — Bagaimana dua bayangan bisa mengukur keliling Bumi?

Linimasa 12344 frame, 8 shot, 63 beat bermakna, 39 cue.
MP4 1920×1080, 60 fps. Setiap timestamp frame sesuai linimasa. Audio -16.01 LUFS dan -2.32 dBTP.

- Dua beat berjarak 1.7 detik di frame 202. Cek keterbacaan.
- Dua beat berjarak 1.7 detik di frame 511. Cek keterbacaan.
- Dua beat berjarak 1.6 detik di frame 8853. Cek keterbacaan.
- Dua beat berjarak 1.6 detik di frame 11481. Cek keterbacaan.

## Pemeriksaan demo

- **Produksi.** Semua gambar 1920×1080 dirender di CPU Modal. Empat bagian video dan satu WAV dari komposisi yang sama digabung, lalu cuplikan pembuka yang diperbaiki menggantikan frame 500–1.199. Penyambungan memakai salinan stream. FFprobe memeriksa ulang 12.344 timestamp frame dan aliran audio master.
- **Akting dan posisi.** Deret frame 202 dan 615 memperlihatkan dua tongkat menapak. Deret 886 memperlihatkan label panjang bayangan di bawah area karakter. Sebelum dan sesudah frame 2.820, bidang ukur mempertahankan titik tumpu dan posisi tongkat.
- **Diagram.** Tinggi 1 m dan bayangan sekitar 12,6 cm berasal dari segitiga contoh. Pada penampang, dua sudut menggunakan arah sinar yang sama. Peta modern dan input model 800 km ditampilkan pada bidang berbeda. Latihan 10° dan 1.000 km menghasilkan 36.000 km untuk lingkaran contoh.
- **Keterbacaan.** Frame terpilih dari delapan shot ditinjau pada 640×360 dengan takarir aktif. Rumus bagi keluar sebelum perkalian masuk. Latihan menyediakan jeda sekitar tiga detik setelah pertanyaan.
- **Audio.** Transkripsi otomatis membantu memeriksa nama, satuan, dan hasil hitungan. Takarir mengikuti naskah dan waktu WAV. Penilaian prosodi oleh pendengar dan respons penonton masih perlu diuji langsung.
- **Paket.** Dari folder kosong, inisialisasi starter, pemasangan dependensi, 13 tes, QA linimasa, dan render satu frame dengan takarir berhasil.

## Titik tinjau

| Waktu | Shot | Fokus | Perubahan | Pemicu | Cue suara | Cuplikan |
| --- | --- | --- | --- | --- | --- | --- |
| 00:00:00.000 | halaman | Mira dan tongkat | Mira membawa tongkat ke titik pengamatan. | langkah | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 1 |
| 00:00:03.367 | halaman | kaki tongkat | Tongkat berhenti saat menapak. | bunyi kayu | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 2 |
| 00:00:05.100 | halaman | ujung bayangan | Garis tanah menandai panjang yang hendak dibandingkan. | lihat bayangan | lihat | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 3 |
| 00:00:08.517 | halaman | halaman kedua | Perbandingan membuka lokasi dengan cahaya yang berbeda. | di tempat lain | hilang | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 4 |
| 00:00:10.250 | halaman | tongkat di halaman kedua | Tongkat sama tinggi menghasilkan bayangan hampir nol. | bunyi kayu | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 5 |
| 00:00:13.150 | halaman | dua kaki tongkat | Dua penunjuk memberi jalan baca yang sama pada kedua sisi. | bayangannya beda | beda | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 6 |
| 00:00:16.750 | halaman | wajah dan bahu | Kedua tokoh melepaskan perhatian dari tanah ketika narasi mengaitkan pengamatan dengan Bumi. | perbedaan kecil | cara | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 7 |
| 00:00:20.000 | dua-tongkat | dua tongkat dan latar tempat | Pengamatan beralih ke peragaan metode yang dikaitkan dengan Eratosthenes. | awal peragaan | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 8 |
| 00:00:25.750 | dua-tongkat | tongkat kanan | Kamera mulai menempatkan Syene di pusat perhatian. | pergeseran lokasi | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 9 |
| 00:00:28.550 | dua-tongkat | tangan Arif | Arah telunjuk menuntun mata ke Matahari di atas tongkat. | penyebutan lokasi | aswan | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 10 |
| 00:00:31.750 | dua-tongkat | sinar hampir tegak | Sinar turun di dekat tongkat Syene dan bayangan tinggal sedikit. | Matahari siang | zenit | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 11 |
| 00:00:35.150 | dua-tongkat | perbandingan sisi kiri dan kanan | Tangan turun dan kamera kembali ke posisi yang memperlihatkan kedua permukaan. | selesai membahas Syene | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 12 |
| 00:00:37.717 | dua-tongkat | bayangan di sisi kiri | Mira mengarahkan tangan ke bayangan Aleksandria. | Aleksandria | aleksandria | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 13 |
| 00:00:41.100 | dua-tongkat | tongkat dan tanah | Kamera bergerak mendekati siluet tongkat dan ujung bayangan. | gerak pandang tokoh | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 14 |
| 00:00:44.050 | dua-tongkat | cahaya yang menyentuh ujung bayangan | Tiga sisi peragaan berubah menjadi segitiga yang bisa diukur. | garis miring | arah-ukur | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 15 |
| 00:00:47.000 | ukur | garis miring dan tongkat | Gambar diisolasi menjadi segitiga dengan skala yang sama pada dua sumbu. | potong dari peragaan | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 16 |
| 00:00:50.150 | ukur | kaki tongkat | Sudut siku-siku memperjelas posisi bidang ukur. | segitiga siku-siku | segitiga | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 17 |
| 00:00:53.200 | ukur | sisi tegak | Garis ukur mengikuti tinggi tongkat satu meter. | tinggi tongkat | tinggi | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 18 |
| 00:00:57.400 | ukur | sisi di tanah | Penanda menghubungkan kaki tongkat dengan ujung bayangan. | di tanah | panjang | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 19 |
| 00:01:00.933 | ukur | rentang bayangan | Kurung ukuran menegaskan kedua titik yang sedang diukur. | ujung bayangan | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 20 |
| 00:01:03.617 | ukur | ukuran yang terbaca | Ukuran bayangan muncul sebagai 12,6 cm pada contoh. | dua belas koma enam | contoh-ukur | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 21 |
| 00:01:07.950 | ukur | ujung tongkat | Busur kecil muncul di pertemuan tongkat dan sinar. | sudut di atas | sudut-atas | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 22 |
| 00:01:11.650 | ukur | sudut dari garis tegak | Garis penunjuk mengaitkan simbol sudut dengan tempatnya pada segitiga. | ujung garis penunjuk | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 23 |
| 00:01:14.050 | ukur | angka 7,2° | Label sudut siap dipakai lagi pada penampang Bumi. | simpan angka | angka-sudut | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 24 |
| 00:01:17.000 | dalam-bumi | tongkat di permukaan bola | Diagram menempatkan dua tongkat di dua titik pada penampang. | potong ke penampang | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 25 |
| 00:01:20.100 | dalam-bumi | arah sinar | Garis-garis datang dengan arah sejajar pada model. | sinar yang sampai | paralel | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 1 |
| 00:01:23.100 | dalam-bumi | permukaan melengkung | Titik pengamatan direnggangkan secara skematis sehingga arah tegak masing-masing terlihat. | permukaan melengkung | lengkung | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 2 |
| 00:01:26.600 | dalam-bumi | dua batang dan label kota | Penonton dapat membandingkan arah batang dengan latar yang sama. | akhir pembesaran | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 3 |
| 00:01:29.000 | dalam-bumi | tiang diperpanjang | Dua garis putus-putus mengikuti perpanjangan batang menuju pusat. | diperpanjang ke bawah | jari-jari | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 4 |
| 00:01:32.350 | dalam-bumi | titik pusat | Titik pusat punya label ketika dua jari-jari bertemu. | akhir tarikan garis | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 5 |
| 00:01:35.150 | dalam-bumi | tiang di Aswan | Sinar model bertumpuk dengan garis tegak di Aswan. | tepat sejajar | sejajar | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 6 |
| 00:01:39.500 | dalam-bumi | dua busur kecil | Sudut yang sama diberi penanda di tongkat dan di pusat. | muncul lagi | pindah | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 7 |
| 00:01:43.500 | dalam-bumi | kedua penanda sudut | Tahan posisi label agar persamaan sudut bisa dibaca sebelum busur luar muncul. | jeda setelah kesetaraan | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 8 |
| 00:01:47.200 | dalam-bumi | busur di permukaan | Aksen menghubungkan dua lokasi melalui bagian keliling di antara jari-jari. | sepotong keliling | busur | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 9 |
| 00:01:51.000 | jarak | kedua titik di peta | Letak Aswan dan Aleksandria muncul dengan arah utara. | potong ke peta | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 10 |
| 00:01:54.300 | jarak | pesisir utara | Tanda lokasi Aleksandria menguat saat letaknya disebut. | pesisir utara | peta | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 11 |
| 00:01:57.500 | jarak | garis arah | Garis skematis di peta berjalan dari Aswan ke arah Aleksandria. | anggap segaris | model | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 12 |
| 00:02:00.700 | jarak | ujung garis arah | Arah utara–selatan selesai terbaca sebelum pindah ke model lingkaran. | akhir tarikan garis | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 13 |
| 00:02:04.000 | jarak | lengkungan pada model | Lingkaran membuka ruang untuk satu panjang busur contoh. | jarak contoh | jarak | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 14 |
| 00:02:07.650 | jarak | jarak di lingkaran | Angka 800 km tetap ditempatkan pada model. | panjang busur | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 15 |
| 00:02:10.150 | jarak | potongan berpindah ke busur | Ujung garis peta berpindah menjadi batas dari potongan 7,2°. | satu potong | satu-potong | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 16 |
| 00:02:13.850 | jarak | dua jari-jari | Label sudut menuntun dari potongan pertama ke ukuran satu putaran. | akhiri label sudut | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 17 |
| 00:02:16.900 | jarak | lingkaran penuh | Garis luar bertumbuh mengitari bentuk yang sama sampai 360°. | satu putaran penuh | berapa-potong | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 18 |
| 00:02:19.000 | keliling | lingkaran penuh | Satu potongan ditandai di lingkaran yang punya total 360°. | sambungan lingkaran | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 19 |
| 00:02:24.700 | keliling | pembagian sudut | Dua sudut masuk ke sisi kiri sehingga satuan dan pembaginya terlihat. | mulai perhitungan | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 20 |
| 00:02:27.550 | keliling | potongan menumpuk | Lingkaran terisi bagian-bagian sama besar sambil dihitung. | bagian-bagian yang bertambah | bagi | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 21 |
| 00:02:29.100 | keliling | angka 50 | Busur menutup dan hasil pembagian muncul dekat diagram. | ketuk hitungan | bagi | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 22 |
| 00:02:32.350 | keliling | satu busur | Satu bagian ditandai kembali dengan label panjang 800 km. | setiap bagian | panjang-potong | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 23 |
| 00:02:35.717 | keliling | operasi kali | Pembagian memberi tempat untuk perkalian setelah formula pertama keluar. | satu panjang dikalikan | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 24 |
| 00:02:40.500 | keliling | hasil perkiraan | Keliling sekitar 40.000 km muncul dengan angka besar. | nada hasil | kali | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 25 |
| 00:02:44.300 | keliling | batas model | Catatan tentang asumsi dan contoh masuk setelah angka utama selesai dibaca. | perkiraan | perkiraan | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 1 |
| 00:02:49.000 | uji | potongan contoh baru | Lingkaran tetap dikenali saat nilai model diganti. | potong ke latihan | — | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 2 |
| 00:02:52.200 | uji | busur 10° | Garis sudut ditarik untuk memperlihatkan potongan yang berbeda. | sepuluh derajat | latihan | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 3 |
| 00:02:55.500 | uji | panjang potongan | Ukuran 1.000 km muncul di samping sudutnya. | seribu kilometer | latihan-jarak | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 4 |
| 00:02:58.650 | uji | bagian yang masih kosong | Potongan disorot lembut saat penonton punya waktu menebak. | jeda untuk menghitung | — | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 5 |
| 00:03:02.200 | uji | pembagian 360 oleh 10 | Bagian-bagian sama besar melengkapi lingkaran. | bagi sepuluh | jawab-bagi | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 6 |
| 00:03:05.150 | uji | 36 potongan | Lingkaran lengkap menjawab banyak potongan. | tiga puluh enam bagian | jawab-bagi | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 7 |
| 00:03:08.250 | uji | perkalian dengan seribu | Hasil bagi berubah fungsi menjadi jumlah yang dikalikan dengan jarak. | kalikan dengan seribu | jawab-kali | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 8 |
| 00:03:11.350 | uji | hasil 36.000 km | Keliling contoh ditulis setelah perhitungan dan terpisah dari perkiraan Bumi. | nada hasil | jawab-kali | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 9 |
| 00:03:13.000 | pulang | tongkat di halaman | Kaki tongkat mengembalikan penonton ke benda dari pembuka. | potong ke halaman | — | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 10 |
| 00:03:16.100 | pulang | ujung bayangan | Bayangan diberi garis singkat ketika karakter menunjuk ke sekitarnya. | cuma sepanjang ini | kembali | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 11 |
| 00:03:19.100 | pulang | garis yang meninggalkan tanah | Garis terangkat menjadi lengkungan sebagai pengingat hubungan yang baru dihitung. | satu putaran | jawaban | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 12 |
| 00:03:22.650 | pulang | lengkungan dan wajah tokoh | Gerak kamera menutup peragaan dan kedua tokoh memandang dari benda ke hasil. | akhir lengkungan | — | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 13 |

- [Deret sekitar frame 202](lembar-cuplikan/sekitar-202.jpg)
- [Deret sekitar frame 615](lembar-cuplikan/sekitar-615.jpg)
- [Deret sekitar frame 886](lembar-cuplikan/sekitar-886.jpg)
- [Deret sekitar frame 2820](lembar-cuplikan/sekitar-2820.jpg)

## Jeda yang disengaja

- 00:00:20.000 — Pertahankan perbandingan sambil nama dan konteks waktunya diucapkan.
- 00:00:53.200 — Sisakan waktu untuk membaca tinggi tongkat sebelum meletakkan garis kedua pada tanah.
- 00:01:03.617 — Biarkan angka 12,6 cm terbaca sampai narator mengalihkan mata ke sudut.
- 00:01:35.150 — Pertahankan tumpang tindih sinar dan garis tegak Aswan untuk membandingkan arah sebelum sudut pindah.
- 00:02:19.000 — Tahan angka 360° selama narasi menetapkan jumlah sudut satu putaran.
- 00:02:35.717 — Beri waktu untuk membaca dua faktor sebelum hasilnya terlihat.
- 00:02:44.300 — Tahan hasil dan batas model hingga potong ke latihan.

Putar pada 1× dengan dan tanpa suara. Catat waktu jika aksi, sinkronisasi, label atau transisi belum terbaca.
