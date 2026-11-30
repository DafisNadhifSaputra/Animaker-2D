# QA — Bagaimana dua bayangan bisa mengukur keliling Bumi?

Linimasa 12344 frame, 8 shot, 64 beat bermakna, 39 cue.
MP4 1920×1080, 60 fps. Setiap timestamp frame sesuai linimasa. Audio -16.5 LUFS dan -1.44 dBTP.

- Dua beat berjarak 1.7 detik di frame 202. Cek keterbacaan.
- Dua beat berjarak 1.7 detik di frame 511. Cek keterbacaan.
- Dua beat berjarak 1.6 detik di frame 8853. Cek keterbacaan.
- Dua beat berjarak 1.6 detik di frame 11481. Cek keterbacaan.

## Pemindaian seluruh master

Semua 12344 frame dan audio master didekode. [Aktivitas](aktivitas.json) mencatat perubahan RGB per detik dari 12332 pasangan frame berjarak 0,2 detik.
Pada detik tipikal, perubahan terbesar mengenai 1.89% area gambar (128 × 72, selisih kanal ≥ 16/255).
Periksa rentang di bawah saat menonton utuh. Jeda membaca dan berpikir dapat menjelaskan bidang yang tenang.
- 00:01:08.000–00:01:12.000 · puncak perubahan tiap detik di bawah 0,5%.
- 00:01:41.000–00:01:46.000 · puncak perubahan tiap detik di bawah 0,5%.
- 00:02:42.000–00:02:49.000 · puncak perubahan tiap detik di bawah 0,5%.


## Pemeriksaan v0.1.3

- **Peragaan sejarah.** Eratosthenes membawa tongkat dan memeriksa bayangan di Aleksandria. Nama tampil penuh pada 22,70 detik, berdekatan dengan awal penyebutan pada 22,69 detik menurut penyelarasan kata. Pengamat Syene ialah tokoh rekaan. Wajah dan kostum Eratosthenes dibuat secara ilustratif.
- **Gerak.** Uji pijakan memeriksa dua arah dan tiga skala. Titik genggam tepat saat kedua tongkat menapak. Penanda batu di penutup mencapai posisi sasaran dengan kedua kaki menapak. Siluet, mata, mulut, dan janggut memakai putaran kepala yang sama.
- **Kerumunan.** Klip 360p memuat 270 frame gerak kepala dan 240 frame adegan dengan 120 figur latar. Uji terpisah memeriksa 240 frame adegan kerumunan pada 1080p60 di CPU Modal.
- **Gambar.** CPU Modal merender master dan empat rentang yang memuat peragaan. Bagian diagram di tengah dipakai kembali dari gambar yang sudah dirender. QA mendekode master gabungan dan memeriksa seluruh timestamp.
- **Narasi.** VoxCPM2 memakai satu suara sintetis dari WAV pemantik buatan proyek. Tahap awal menghasilkan 39 baris di NVIDIA L40S. Tiga baris disintesis ulang setelah pemeriksaan ucapan. Musik, langkah, kontak kayu, dan efek lain dibuat dari kode proyek.
- **Sinkronisasi.** Whisper large-v3-turbo dan stable-ts memeriksa 39 cue dan 348 kata. 2 kata pendek masih memiliki interval nol dan tidak dipakai sebagai pemicu. Perbandingan gelombang narasi dan AAC menemukan selisih 0,0 ms pada jendela bersuara di seluruh cue yang diperiksa. [Bukti narasi](narasi-qa.json)
- **Paket.** Tujuh belas tes lulus, termasuk transisi depan ke profil, kontak tangan, dan pergeseran offset pada linimasa 12 menit.
- **Status penayangan.** Pemeriksaan teknis dan tinjauan cuplikan selesai. Kealamian suara serta daya tarik episode masih memerlukan penayangan utuh oleh penonton.

## Titik tinjau

| Waktu | Shot | Fokus | Perubahan | Pemicu | Cue suara | Cuplikan |
| --- | --- | --- | --- | --- | --- | --- |
| 00:00:00.000 | halaman | langkah pengamat Aleksandria dan posisi tongkat | Pengamat melambat saat mencapai titik ukur sambil menahan tongkat. | langkah | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 1 |
| 00:00:03.367 | halaman | kaki tongkat | Tongkat berhenti saat menapak. | bunyi kayu | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 2 |
| 00:00:05.100 | halaman | ujung bayangan | Pengamat membungkuk. Kamera mengikuti tangannya ke kaki tongkat dan ujung bayangan. | lihat bayangan | lihat | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 3 |
| 00:00:08.517 | halaman | halaman kedua | Perbandingan membuka lokasi dengan cahaya yang berbeda. | di tempat lain | hilang | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 4 |
| 00:00:10.250 | halaman | tongkat di halaman kedua | Tongkat sama tinggi menghasilkan bayangan hampir nol. | bunyi kayu | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 5 |
| 00:00:13.150 | halaman | dua kaki tongkat | Dua penunjuk memberi jalan baca yang sama pada kedua sisi. | bayangannya beda | beda | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 6 |
| 00:00:16.750 | halaman | kedua titik ukur | Para pengamat sudah bangkit dan perbedaan bayangan tetap terbaca di kedua lokasi. | selisih kecil | cara | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 7 |
| 00:00:20.000 | dua-tongkat | Eratosthenes dan tongkat di Aleksandria | Kamera memperlihatkan kembali tongkat dari dekat ketika Eratosthenes mendekatkan tangan ke bayangan. | awal peragaan | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 8 |
| 00:00:22.700 | dua-tongkat | Eratosthenes dan ujung bayangan | Nama Eratosthenes muncul saat gerak tangannya berhenti di dekat ujung bayangan. | Eratosthenes | sejarah | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 9 |
| 00:00:26.000 | dua-tongkat | tongkat kanan | Cut memusatkan tongkat Syene ketika lokasi itu disebut. | pergeseran lokasi | aswan | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 10 |
| 00:00:28.550 | dua-tongkat | telapak pengamat di Syene | Pengamat menaungi mata dengan telapak sambil memeriksa kaki tongkat. | penyebutan lokasi | aswan | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 11 |
| 00:00:31.750 | dua-tongkat | sinar hampir tegak | Sinar turun di dekat tongkat Syene dan bayangan tinggal sedikit. | Matahari siang | zenit | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 12 |
| 00:00:35.150 | dua-tongkat | perbandingan sisi kiri dan kanan | Pengamat menurunkan tangan dan menekuk lutut untuk mengecek tanah di kaki tongkat. | selesai membahas Syene | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 13 |
| 00:00:37.717 | dua-tongkat | bayangan di sisi kiri | Eratosthenes merendahkan badan dan mengikuti bayangan sampai ke ujungnya. | Aleksandria | aleksandria | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 14 |
| 00:00:41.100 | dua-tongkat | tongkat dan tanah | Kamera bergerak mendekati siluet tongkat dan ujung bayangan. | gerak pandang tokoh | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 15 |
| 00:00:44.050 | dua-tongkat | cahaya yang menyentuh ujung bayangan | Tiga sisi peragaan berubah menjadi segitiga yang bisa diukur. | garis miring | arah-ukur | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 16 |
| 00:00:47.000 | ukur | garis miring dan tongkat | Gambar diisolasi menjadi segitiga dengan skala yang sama pada dua sumbu. | potong dari peragaan | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 17 |
| 00:00:50.083 | ukur | kaki tongkat | Tanda siku-siku memperjelas hubungan tongkat dan tanah. | segitiga siku-siku | segitiga | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 18 |
| 00:00:53.000 | ukur | sisi tegak | Di meja ukur, Eratosthenes mengikuti tanda dari ujung atas ke kaki tongkat sebelum tinggi dibaca. | tinggi tongkat | tinggi | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 19 |
| 00:00:57.000 | ukur | sisi di tanah | Potong dekat saat tangan menggeser mistar menuju kaki tongkat. | di tanah | panjang | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 20 |
| 00:00:59.800 | ukur | rentang bayangan | Mistar berhenti. Tanda nol sejajar dengan kaki tongkat dan ujung bayangan jatuh pada skala yang sama. | ketukan mistar | panjang | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 21 |
| 00:01:03.617 | ukur | ukuran yang terbaca | Angka 12,6 cm muncul di samping mistar dan penunjuk ujung bayangan. | dua belas koma enam | contoh-ukur | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 22 |
| 00:01:07.950 | ukur | ujung tongkat | Kembali ke segitiga. Warna yang sama mengalihkan mata dari ujung bayangan ke sudut di puncak. | sudut di atas | sudut-atas | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 23 |
| 00:01:11.650 | ukur | sudut dari garis tegak | Garis penunjuk mengaitkan simbol sudut dengan tempatnya pada segitiga. | ujung garis penunjuk | — | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 24 |
| 00:01:14.050 | ukur | angka 7,2° | Label sudut siap dipakai lagi pada penampang Bumi. | simpan angka | angka-sudut | [lembar 1](lembar-cuplikan/lembar-01.jpg) · sel 25 |
| 00:01:17.000 | dalam-bumi | tongkat di permukaan bola | Diagram menempatkan dua tongkat di dua titik pada penampang. | potong ke penampang | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 1 |
| 00:01:20.900 | dalam-bumi | model di meja | Potong ke model fisik. Tiga garis sinar tetap sejajar selama permukaan berubah. | sinar yang sampai | paralel | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 2 |
| 00:01:23.100 | dalam-bumi | permukaan melengkung | Batang skematis mengikuti arah tegak setempat pada penampang yang dibesarkan. | permukaan melengkung | lengkung | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 3 |
| 00:01:26.600 | dalam-bumi | dua batang dan label kota | Model meja menahan satu batang tegak pada setiap titik permukaan. Arah kedua batang berbeda. | akhir pembesaran | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 4 |
| 00:01:29.000 | dalam-bumi | tiang diperpanjang | Penampang memperpanjang dua batang menuju pusat. Kamera mengikuti arah garis. | diperpanjang ke bawah | jari-jari | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 5 |
| 00:01:32.350 | dalam-bumi | titik pusat | Titik pusat punya label ketika dua jari-jari bertemu. | akhir tarikan garis | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 6 |
| 00:01:35.150 | dalam-bumi | tiang di Aswan | Sinar model bertumpuk dengan garis tegak di Aswan. | tepat sejajar | sejajar | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 7 |
| 00:01:39.500 | dalam-bumi | dua busur kecil | Sudut yang sama diberi penanda di tongkat dan di pusat. | muncul lagi | pindah | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 8 |
| 00:01:43.500 | dalam-bumi | kedua penanda sudut | Tahan posisi label agar persamaan sudut bisa dibaca sebelum busur luar muncul. | jeda setelah kesetaraan | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 9 |
| 00:01:47.200 | dalam-bumi | busur di permukaan | Aksen menghubungkan dua lokasi melalui bagian keliling di antara jari-jari. | sepotong keliling | busur | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 10 |
| 00:01:51.000 | jarak | titik Aswan di peta modern | Lingkaran kecil menandai Aswan sebelum garis arah bergerak ke utara. | potong ke peta | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 11 |
| 00:01:54.300 | jarak | pesisir utara | Kamera mengikuti jalur menuju titik Aleksandria di pesisir. | pesisir utara | peta | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 12 |
| 00:01:57.500 | jarak | garis arah | Tulisan mengaitkan garis modern dengan asumsi segaris pada model. | anggap segaris | model | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 13 |
| 00:02:00.700 | jarak | ujung garis arah | Kamera melonggarkan pandangan dan mempertahankan posisi kedua kota menjelang perpindahan. | akhir tarikan garis | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 14 |
| 00:02:04.000 | jarak | lengkungan pada model | Lingkaran membuka ruang untuk satu panjang busur contoh. | jarak contoh | jarak | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 15 |
| 00:02:07.650 | jarak | jarak di lingkaran | Angka 800 km tetap ditempatkan pada model. | panjang busur | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 16 |
| 00:02:10.150 | jarak | potongan berpindah ke busur | Ujung garis peta berpindah menjadi batas dari potongan 7,2°. | satu potong | satu-potong | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 17 |
| 00:02:13.850 | jarak | dua jari-jari | Label sudut menuntun dari potongan pertama ke ukuran satu putaran. | akhiri label sudut | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 18 |
| 00:02:16.900 | jarak | lingkaran penuh | Garis luar bertumbuh mengitari bentuk yang sama sampai 360°. | satu putaran penuh | berapa-potong | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 19 |
| 00:02:19.000 | keliling | penanda pada tepi model lingkaran | Penanda bergerak mengelilingi model dan kembali ke titik awal. | sambungan lingkaran | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 20 |
| 00:02:24.700 | keliling | pembagian sudut | Dua sudut masuk ke sisi kiri sehingga satuan dan pembaginya terlihat. | mulai perhitungan | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 21 |
| 00:02:27.550 | keliling | potongan menumpuk | Lingkaran terisi bagian-bagian sama besar sambil dihitung. | bagian-bagian yang bertambah | bagi | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 22 |
| 00:02:29.100 | keliling | angka 50 | Busur menutup dan hasil pembagian muncul dekat diagram. | ketuk hitungan | bagi | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 23 |
| 00:02:32.350 | keliling | satu busur di roda meja | Satu bagian ditandai pada roda, di samping kartu dengan panjang 800 km. | setiap bagian | panjang-potong | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 24 |
| 00:02:35.717 | keliling | operasi kali | Kembali ke lingkaran utuh. Pembagian memberi tempat untuk perkalian dengan jarak contoh. | satu panjang dikalikan | — | [lembar 2](lembar-cuplikan/lembar-02.jpg) · sel 25 |
| 00:02:40.500 | keliling | hasil perkiraan | Keliling sekitar 40.000 km muncul dengan angka besar. | nada hasil | kali | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 1 |
| 00:02:44.300 | keliling | batas model | Catatan tentang asumsi dan contoh masuk setelah angka utama selesai dibaca. | perkiraan | perkiraan | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 2 |
| 00:02:49.000 | uji | satu potongan baru di lingkaran meja | Jari-jari dan busur membuka potongan contoh yang lebih lebar. | potong ke latihan | — | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 3 |
| 00:02:52.200 | uji | busur 10° | Busur contoh baru bertahan pada roda dengan penanda 10°. | sepuluh derajat | latihan | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 4 |
| 00:02:55.500 | uji | panjang potongan | Kartu panjang busur 1.000 km muncul dekat roda. | seribu kilometer | latihan-jarak | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 5 |
| 00:02:58.650 | uji | bagian yang masih kosong | Satu potongan tersisa pada penampang ketika penonton diberi waktu menghitung. | jeda untuk menghitung | — | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 6 |
| 00:03:02.200 | uji | pembagian 360 oleh 10 | Bagian-bagian sama besar melengkapi lingkaran. | bagi sepuluh | jawab-bagi | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 7 |
| 00:03:05.150 | uji | 36 potongan | Lingkaran lengkap menjawab banyak potongan. | tiga puluh enam bagian | jawab-bagi | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 8 |
| 00:03:08.250 | uji | perkalian dengan seribu | Hasil bagi berubah fungsi menjadi jumlah yang dikalikan dengan jarak. | kalikan dengan seribu | jawab-kali | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 9 |
| 00:03:11.350 | uji | hasil 36.000 km | Keliling contoh ditulis setelah perhitungan dan terpisah dari perkiraan Bumi. | nada hasil | jawab-kali | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 10 |
| 00:03:13.000 | pulang | tongkat di halaman | Kaki tongkat mengembalikan penonton ke benda dari pembuka. | potong ke halaman | — | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 11 |
| 00:03:16.100 | pulang | ujung bayangan | Bayangan diberi garis singkat ketika karakter menunjuk ke sekitarnya. | cuma sepanjang ini | kembali | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 12 |
| 00:03:19.100 | pulang | bayangan dan lingkaran | Kamera menarik keluar dari bayangan dan lingkaran skema mengingatkan penonton pada satu putaran yang sudah dihitung. | satu putaran | jawaban | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 13 |
| 00:03:22.650 | pulang | tokoh dan hasil ukur | Tokoh bereaksi pada peragaan. Angka dan batas model menutup jawaban. | akhir lengkungan | — | [lembar 3](lembar-cuplikan/lembar-03.jpg) · sel 14 |

- [Deret sekitar frame 202](lembar-cuplikan/sekitar-202.jpg)
- [Deret sekitar frame 306](lembar-cuplikan/sekitar-306.jpg)
- [Deret sekitar frame 615](lembar-cuplikan/sekitar-615.jpg)
- [Deret sekitar frame 886](lembar-cuplikan/sekitar-886.jpg)
- [Deret sekitar frame 1362](lembar-cuplikan/sekitar-1362.jpg)
- [Deret sekitar frame 1713](lembar-cuplikan/sekitar-1713.jpg)
- [Deret sekitar frame 2820](lembar-cuplikan/sekitar-2820.jpg)
- [Deret sekitar frame 3588](lembar-cuplikan/sekitar-3588.jpg)
- [Deret sekitar frame 6776](lembar-cuplikan/sekitar-6776.jpg)
- [Deret sekitar frame 8412](lembar-cuplikan/sekitar-8412.jpg)
- [Deret sekitar frame 11801](lembar-cuplikan/sekitar-11801.jpg)

## Jeda yang disengaja

- 00:00:53.000 — Sisakan waktu untuk membaca tinggi tongkat sebelum meletakkan garis kedua pada tanah.
- 00:01:03.617 — Biarkan angka 12,6 cm terbaca sampai narator mengalihkan mata ke sudut.
- 00:01:35.150 — Pertahankan tumpang tindih sinar dan garis tegak Aswan untuk membandingkan arah sebelum sudut pindah.
- 00:02:19.000 — Satu putaran dibaca dari gerak penanda sampai kembali ke posisi awal.
- 00:02:35.717 — Beri waktu untuk membaca dua faktor sebelum hasilnya terlihat.
- 00:02:44.300 — Tahan hasil dan batas model hingga potong ke latihan.

Putar seluruh master pada 1× dengan suara, lalu tanpa suara di 360p dan takarir aktif. Catat waktu jika aksi, sinkronisasi, label atau transisi belum terbaca. Tulis siapa yang meninjau dan simpan statusnya sebagai belum ditinjau sampai penayangan selesai.
