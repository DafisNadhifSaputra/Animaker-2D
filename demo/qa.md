# QA — Bagaimana dua bayangan bisa mengukur keliling Bumi?

Linimasa 12344 frame, 8 shot, 63 beat bermakna, 39 cue.
MP4 1920×1080, 60 fps. Setiap timestamp frame sesuai linimasa. Audio -16.01 LUFS dan -2.32 dBTP.

- Dua beat berjarak 1.7 detik di frame 202. Cek keterbacaan.
- Dua beat berjarak 1.7 detik di frame 511. Cek keterbacaan.
- Dua beat berjarak 1.6 detik di frame 8853. Cek keterbacaan.
- Dua beat berjarak 1.6 detik di frame 11481. Cek keterbacaan.

## Pemindaian seluruh master

Semua 12344 frame dan audio master didekode. [Aktivitas](aktivitas.json) mencatat perubahan RGB per detik dari 12332 pasangan frame berjarak 0,2 detik.
Pada detik tipikal, perubahan terbesar mengenai 1.48% area gambar (128 × 72, selisih kanal ≥ 16/255).
Periksa rentang di bawah saat menonton utuh. Jeda membaca dan berpikir dapat menjelaskan bidang yang tenang.
- 00:00:14.000–00:00:20.000 · puncak perubahan tiap detik di bawah 0,5%.
- 00:00:21.000–00:00:25.000 · puncak perubahan tiap detik di bawah 0,5%.
- 00:01:08.000–00:01:12.000 · puncak perubahan tiap detik di bawah 0,5%.
- 00:01:41.000–00:01:46.000 · puncak perubahan tiap detik di bawah 0,5%.
- 00:02:42.000–00:02:49.000 · puncak perubahan tiap detik di bawah 0,5%.


## Pemeriksaan demo v0.1.2

- **Penyutradaraan.** Adegan ukur mengikuti mistar sampai menyentuh bidang ukur. Penampang meja menunjukkan arah dua batang sebelum garis diperpanjang ke pusat. Penunjuk peta bergerak dari selatan ke utara. Roda peraga memperlihatkan satu putaran, satu bagian busur dan contoh baru sebelum hitungan dilanjutkan. Jeda antaradegan tokoh terpanjang pada bagian tengah turun dari 146 menjadi 23,2 detik.
- **Gambar.** Master dirender dalam empat rentang frame pada CPU Modal. Master dan bentuk tinjauan 640×360 dengan takarir memuat masing-masing 12.344 frame. Lembar tinjauan 360p mencakup setiap detik dari pembuka sampai penutup. Deret kontak memperlihatkan dua tongkat, mistar, penanda peta dan tuas roda.
- **Isi dan sinkronisasi.** Geometri, posisi kota, operasi hitung, cue dan asal WAV diperiksa. Perbandingan gelombang narasi sumber dan AAC final pada seluruh 39 cue menemukan pergeseran terbaik 0 ms dengan resolusi pencarian 0,5 ms. Whisper large-v3-turbo memproses master utuh dan membaca 40.000 km serta 1.000 km sesuai naskah pada dua bagian yang ditandai model base. Penilaian pelafalan tetap menjadi bagian dari uji dengar.
- **Paket.** Pemasangan bersih Agent Skills untuk lima target dan inisialisasi dari skill terpasang berhasil. Empat belas tes serta QA linimasa lulus. Contoh terpisah tentang rem sepeda juga dirender utuh menjadi 630 frame dengan suara dan takarir.
- **Status penayangan.** Pemindaian dan uji teknis selesai. Penilaian kealamian serta daya tarik oleh penonton pada penayangan lengkap bersuara menunggu penilai.

## Titik tinjau

| Waktu | Shot | Fokus | Perubahan | Pemicu | Cue suara | Cuplikan |
| --- | --- | --- | --- | --- | --- | --- |
| 00:00:00.000 | halaman | Mira dan tongkat | Mira membawa tongkat ke titik pengamatan. | langkah | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 1 |
| 00:00:03.367 | halaman | kaki tongkat | Tongkat berhenti saat menapak. | bunyi kayu | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 2 |
| 00:00:05.100 | halaman | ujung bayangan | Cut mengikuti perhatian Mira ke kaki tongkat. Garis menandai ujung bayangan. | lihat bayangan | lihat | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 3 |
| 00:00:08.517 | halaman | halaman kedua | Perbandingan membuka lokasi dengan cahaya yang berbeda. | di tempat lain | hilang | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 4 |
| 00:00:10.250 | halaman | tongkat di halaman kedua | Tongkat sama tinggi menghasilkan bayangan hampir nol. | bunyi kayu | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 5 |
| 00:00:13.150 | halaman | dua kaki tongkat | Dua penunjuk memberi jalan baca yang sama pada kedua sisi. | bayangannya beda | beda | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 6 |
| 00:00:16.750 | halaman | wajah dan bahu | Kedua tokoh melepaskan perhatian dari tanah ketika narasi mengaitkan pengamatan dengan Bumi. | perbedaan kecil | cara | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 7 |
| 00:00:20.000 | dua-tongkat | dua tongkat dan latar tempat | Pengamatan beralih ke peragaan metode yang dikaitkan dengan Eratosthenes. | awal peragaan | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 8 |
| 00:00:26.000 | dua-tongkat | tongkat kanan | Cut memusatkan tongkat Syene ketika lokasi itu disebut. | pergeseran lokasi | aswan | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 9 |
| 00:00:28.550 | dua-tongkat | tangan Arif | Arah telunjuk menuntun mata ke Matahari di atas tongkat. | penyebutan lokasi | aswan | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 10 |
| 00:00:31.750 | dua-tongkat | sinar hampir tegak | Sinar turun di dekat tongkat Syene dan bayangan tinggal sedikit. | Matahari siang | zenit | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 11 |
| 00:00:35.150 | dua-tongkat | perbandingan sisi kiri dan kanan | Arif menurunkan tangannya. Pijakan dan arah sinar tetap terlihat. | selesai membahas Syene | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 12 |
| 00:00:37.717 | dua-tongkat | bayangan di sisi kiri | Mira mengarahkan tangan ke bayangan Aleksandria. | Aleksandria | aleksandria | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 13 |
| 00:00:41.100 | dua-tongkat | tongkat dan tanah | Kamera bergerak mendekati siluet tongkat dan ujung bayangan. | gerak pandang tokoh | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 14 |
| 00:00:44.050 | dua-tongkat | cahaya yang menyentuh ujung bayangan | Tiga sisi peragaan berubah menjadi segitiga yang bisa diukur. | garis miring | arah-ukur | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 15 |
| 00:00:47.000 | ukur | garis miring dan tongkat | Gambar diisolasi menjadi segitiga dengan skala yang sama pada dua sumbu. | potong dari peragaan | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 16 |
| 00:00:50.083 | ukur | kaki tongkat | Tanda siku-siku memperjelas hubungan tongkat dan tanah. | segitiga siku-siku | segitiga | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 17 |
| 00:00:53.000 | ukur | sisi tegak | Di meja ukur, Mira mengikuti tanda dari ujung atas ke kaki tongkat sebelum tinggi dibaca. | tinggi tongkat | tinggi | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 18 |
| 00:00:57.000 | ukur | sisi di tanah | Potong dekat saat Mira membawa mistar menuju kaki tongkat. | di tanah | panjang | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 19 |
| 00:00:59.800 | ukur | rentang bayangan | Mistar berhenti. Tanda nol sejajar dengan kaki tongkat dan ujung bayangan jatuh pada skala yang sama. | ketukan mistar | panjang | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 20 |
| 00:01:03.617 | ukur | ukuran yang terbaca | Angka 12,6 cm muncul di samping mistar dan penunjuk ujung bayangan. | dua belas koma enam | contoh-ukur | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 21 |
| 00:01:07.950 | ukur | ujung tongkat | Kembali ke segitiga. Warna yang sama mengalihkan mata dari ujung bayangan ke sudut di puncak. | sudut di atas | sudut-atas | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 22 |
| 00:01:11.650 | ukur | sudut dari garis tegak | Garis penunjuk mengaitkan simbol sudut dengan tempatnya pada segitiga. | ujung garis penunjuk | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 23 |
| 00:01:14.050 | ukur | angka 7,2° | Label sudut siap dipakai lagi pada penampang Bumi. | simpan angka | angka-sudut | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 24 |
| 00:01:17.000 | dalam-bumi | tongkat di permukaan bola | Diagram menempatkan dua tongkat di dua titik pada penampang. | potong ke penampang | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 25 |
| 00:01:20.900 | dalam-bumi | model di meja | Potong ke model fisik. Tiga garis sinar tetap sejajar selama permukaan berubah. | sinar yang sampai | paralel | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 1 |
| 00:01:23.100 | dalam-bumi | permukaan melengkung | Batang skematis mengikuti arah tegak setempat pada penampang yang dibesarkan. | permukaan melengkung | lengkung | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 2 |
| 00:01:26.600 | dalam-bumi | dua batang dan label kota | Arif menunjuk permukaan untuk memperlihatkan bahwa dua batang tidak lagi sejajar. | akhir pembesaran | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 3 |
| 00:01:29.000 | dalam-bumi | tiang diperpanjang | Penampang memperpanjang dua batang menuju pusat. Kamera mengikuti arah garis. | diperpanjang ke bawah | jari-jari | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 4 |
| 00:01:32.350 | dalam-bumi | titik pusat | Titik pusat punya label ketika dua jari-jari bertemu. | akhir tarikan garis | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 5 |
| 00:01:35.150 | dalam-bumi | tiang di Aswan | Sinar model bertumpuk dengan garis tegak di Aswan. | tepat sejajar | sejajar | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 6 |
| 00:01:39.500 | dalam-bumi | dua busur kecil | Sudut yang sama diberi penanda di tongkat dan di pusat. | muncul lagi | pindah | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 7 |
| 00:01:43.500 | dalam-bumi | kedua penanda sudut | Tahan posisi label agar persamaan sudut bisa dibaca sebelum busur luar muncul. | jeda setelah kesetaraan | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 8 |
| 00:01:47.200 | dalam-bumi | busur di permukaan | Aksen menghubungkan dua lokasi melalui bagian keliling di antara jari-jari. | sepotong keliling | busur | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 9 |
| 00:01:51.000 | jarak | Arif dan Aswan | Arif mengarahkan telunjuk ke Aswan sebelum rute skematis bergerak ke utara. | potong ke peta | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 10 |
| 00:01:54.300 | jarak | pesisir utara | Kamera mengikuti jalur menuju titik Aleksandria di pesisir. | pesisir utara | peta | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 11 |
| 00:01:57.500 | jarak | garis arah | Tulisan mengaitkan garis modern dengan asumsi segaris pada model. | anggap segaris | model | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 12 |
| 00:02:00.700 | jarak | ujung garis arah | Kamera melonggarkan pandangan dan mempertahankan posisi kedua kota menjelang perpindahan. | akhir tarikan garis | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 13 |
| 00:02:04.000 | jarak | lengkungan pada model | Lingkaran membuka ruang untuk satu panjang busur contoh. | jarak contoh | jarak | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 14 |
| 00:02:07.650 | jarak | jarak di lingkaran | Angka 800 km tetap ditempatkan pada model. | panjang busur | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 15 |
| 00:02:10.150 | jarak | potongan berpindah ke busur | Ujung garis peta berpindah menjadi batas dari potongan 7,2°. | satu potong | satu-potong | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 16 |
| 00:02:13.850 | jarak | dua jari-jari | Label sudut menuntun dari potongan pertama ke ukuran satu putaran. | akhiri label sudut | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 17 |
| 00:02:16.900 | jarak | lingkaran penuh | Garis luar bertumbuh mengitari bentuk yang sama sampai 360°. | satu putaran penuh | berapa-potong | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 18 |
| 00:02:19.000 | keliling | tuas dan roda | Arif menarik tuas untuk memperagakan satu putaran. | sambungan lingkaran | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 19 |
| 00:02:24.700 | keliling | pembagian sudut | Dua sudut masuk ke sisi kiri sehingga satuan dan pembaginya terlihat. | mulai perhitungan | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 20 |
| 00:02:27.550 | keliling | potongan menumpuk | Lingkaran terisi bagian-bagian sama besar sambil dihitung. | bagian-bagian yang bertambah | bagi | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 21 |
| 00:02:29.100 | keliling | angka 50 | Busur menutup dan hasil pembagian muncul dekat diagram. | ketuk hitungan | bagi | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 22 |
| 00:02:32.350 | keliling | satu busur di roda meja | Satu bagian ditandai pada roda, di samping kartu dengan panjang 800 km. | setiap bagian | panjang-potong | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 23 |
| 00:02:35.717 | keliling | operasi kali | Kembali ke lingkaran utuh. Pembagian memberi tempat untuk perkalian dengan jarak contoh. | satu panjang dikalikan | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 24 |
| 00:02:40.500 | keliling | hasil perkiraan | Keliling sekitar 40.000 km muncul dengan angka besar. | nada hasil | kali | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 25 |
| 00:02:44.300 | keliling | batas model | Catatan tentang asumsi dan contoh masuk setelah angka utama selesai dibaca. | perkiraan | perkiraan | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 1 |
| 00:02:49.000 | uji | Mira dan roda meja | Mira menarik tuas untuk membuka potongan contoh yang lebih lebar. | potong ke latihan | — | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 2 |
| 00:02:52.200 | uji | busur 10° | Busur contoh baru bertahan pada roda dengan penanda 10°. | sepuluh derajat | latihan | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 3 |
| 00:02:55.500 | uji | panjang potongan | Kartu panjang busur 1.000 km muncul dekat roda. | seribu kilometer | latihan-jarak | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 4 |
| 00:02:58.650 | uji | bagian yang masih kosong | Satu potongan tersisa pada penampang ketika penonton diberi waktu menghitung. | jeda untuk menghitung | — | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 5 |
| 00:03:02.200 | uji | pembagian 360 oleh 10 | Bagian-bagian sama besar melengkapi lingkaran. | bagi sepuluh | jawab-bagi | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 6 |
| 00:03:05.150 | uji | 36 potongan | Lingkaran lengkap menjawab banyak potongan. | tiga puluh enam bagian | jawab-bagi | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 7 |
| 00:03:08.250 | uji | perkalian dengan seribu | Hasil bagi berubah fungsi menjadi jumlah yang dikalikan dengan jarak. | kalikan dengan seribu | jawab-kali | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 8 |
| 00:03:11.350 | uji | hasil 36.000 km | Keliling contoh ditulis setelah perhitungan dan terpisah dari perkiraan Bumi. | nada hasil | jawab-kali | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 9 |
| 00:03:13.000 | pulang | tongkat di halaman | Kaki tongkat mengembalikan penonton ke benda dari pembuka. | potong ke halaman | — | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 10 |
| 00:03:16.100 | pulang | ujung bayangan | Bayangan diberi garis singkat ketika karakter menunjuk ke sekitarnya. | cuma sepanjang ini | kembali | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 11 |
| 00:03:19.100 | pulang | bayangan dan lingkaran | Kamera menarik keluar dari bayangan dan lingkaran skema mengingatkan penonton pada satu putaran yang sudah dihitung. | satu putaran | jawaban | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 12 |
| 00:03:22.650 | pulang | tokoh dan hasil ukur | Tokoh bereaksi pada peragaan. Angka dan batas model menutup jawaban. | akhir lengkungan | — | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 13 |

- [Deret sekitar frame 202](lembar-cuplikan/sekitar-202.jpg)
- [Deret sekitar frame 615](lembar-cuplikan/sekitar-615.jpg)
- [Deret sekitar frame 886](lembar-cuplikan/sekitar-886.jpg)
- [Deret sekitar frame 2820](lembar-cuplikan/sekitar-2820.jpg)
- [Deret sekitar frame 3588](lembar-cuplikan/sekitar-3588.jpg)
- [Deret sekitar frame 6776](lembar-cuplikan/sekitar-6776.jpg)
- [Deret sekitar frame 8412](lembar-cuplikan/sekitar-8412.jpg)

## Jeda yang disengaja

- 00:00:20.000 — Pertahankan perbandingan sambil nama dan konteks waktunya diucapkan.
- 00:00:53.000 — Sisakan waktu untuk membaca tinggi tongkat sebelum meletakkan garis kedua pada tanah.
- 00:01:03.617 — Biarkan angka 12,6 cm terbaca sampai narator mengalihkan mata ke sudut.
- 00:01:35.150 — Pertahankan tumpang tindih sinar dan garis tegak Aswan untuk membandingkan arah sebelum sudut pindah.
- 00:02:19.000 — Satu putaran dibaca dari gerak penanda sampai kembali ke posisi awal.
- 00:02:35.717 — Beri waktu untuk membaca dua faktor sebelum hasilnya terlihat.
- 00:02:44.300 — Tahan hasil dan batas model hingga potong ke latihan.

Putar seluruh master pada 1× dengan suara, lalu tanpa suara di 360p dan takarir aktif. Catat waktu jika aksi, sinkronisasi, label atau transisi belum terbaca. Tulis siapa yang meninjau dan simpan statusnya sebagai belum ditinjau sampai penayangan selesai.
