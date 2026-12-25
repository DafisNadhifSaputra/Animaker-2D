---
name: animaker-2d
description: "Buat atau revisi video explainer edukasi 2D berbahasa Indonesia dengan Remotion. Gunakan untuk menyutradarai adegan, menggerakkan karakter yang berinteraksi dengan benda, menjelaskan konsep melalui peta atau diagram, dan menyiapkan preview, takarir, serta hasil render. Cocok untuk sejarah, sains, matematika, dan topik yang dapat didemonstrasikan lewat aksi visual."
license: MIT
metadata:
  version: "0.11.0"
  author: "Dafis Nadhif Saputra"
---

# Animaker 2D

## Saat dua hal terlihat serupa

Baca [Dua sisi](references/dua-sisi.md). Mulai dengan satu dugaan yang masuk akal. Tahan satu kondisi, ubah kondisi lainnya, lalu biarkan penonton melihat akibatnya sebelum narator menyimpulkan. Periksa arah sinar, arah pandang dan pertemuan dua bentuk di awal, saat bersentuhan dan setelah berpisah. Gunakan komposisi `DuaSisi` untuk melihat contoh dua mekanisme. Periksa apakah sasaran tertutup dengan `cekArah` dan ikat bunyi ke frame kontak dengan `sentuh` dari `src/keterbacaan.ts`. Jika rekaman berubah, cocokkan bab menurut peristiwa dengan `scripts/cocokkan-bab.py` di proyek, lalu tinjau adegan yang tertinggal. Hindari gerak berulang yang mengaburkan jawaban.

## Saat merevisi sejarah, sains atau rekaman per bab

Baca [cerita dan rekaman](references/cerita-dan-rekaman.md). Hubungkan pengamatan penonton dengan gagasan tokoh, beri ruang untuk satu dugaan, lalu perlihatkan akibat yang membedakan dua penjelasan. Verifikasi nama, angka dan negasi dari suara akhir. Pakai `sunting` untuk menautkan gerak dan efek ke frasa sesudah naskah diubah. Bandingkan dua pengambilan pada bagian cerita yang sepadan dan periksa ulang sambungan.

## Saat gambar terasa kaku atau naskah terasa seperti ceramah

Baca [panduan fokus dan dugaan](references/fokus-dan-dugaan.md). Cari bagian ketika jawaban diberikan sebelum penonton punya kesempatan menebak. Pasangkan tiap gerak baru dengan pertanyaan, tindakan atau akibat yang dapat dilihat. Bandingkan gambar dan naskah per bab. Jangan menetapkan persentase piksel berubah sebagai target kualitas. Uji batas kamera dan tindakan bergantian melalui komposisi `Jejak` dan pemeriksaan per frame.

## Saat mengubah naskah atau menyutradarai karakter

Baca [akting dan ritme](references/akting-ritme.md). Bedakan fungsi tiap kemunculan tokoh. Sebelum merekam, pastikan gambar ikut menjawab pertanyaan. Uji jangkauan, titik genggam, gerak antarsendi dan arah pandang di setiap frame aksi. Periksa transisi saat pindah tempat dan waktu. Simpan identitas kanal di luar paket publik. Bandingkan hasil dengan referensi berizin memakai ukuran dan durasi yang setara. Laporkan batas pemeriksaan dan hindari kesimpulan tentang selera berdasarkan skor otomatis.

## Dari pertanyaan ke pengamatan

Gunakan satu pertanyaan yang bisa diperiksa di layar. Potong selingan rekaan yang tidak mengubah dugaan penonton. Tunjukkan kejadian, beri orang waktu mengamati, lalu jelaskan sebabnya dengan bahasa percakapan. Saat mengganti narator, baca [penggantian suara](references/ganti-suara.md) dan ikat tindakan ke kata pada rekaman baru. Simpan semua ciri khas kanal di luar repositori.

## Memeriksa hasil suntingan

Untuk setiap penggantian suara, periksa dua detik sebelum dan sesudah sambungan pada rekaman bersih dan MP4. Dengarkan pada 1× bila diizinkan. Jika pengguna hanya mengizinkan analisis dengan alat, laporkan hasilnya secara terpisah dari uji dengar. Pisahkan batas sampel suara dari batas frame gambar. Saat terdengar pengulangan singkat, periksa apakah ada awal kata tersisa di luar daerah yang ditimpa. Jangan memotong napas hanya untuk mengejar angka kecepatan bicara.

Saat tokoh berjalan, tahan titik tumpu dalam koordinat dunia. Uji satu langkah dari kanan dan kiri. Saat mengganti sudut kamera, periksa posisi mata, tangan dan benda pada kedua sisi potongan. Turunkan garis dan penanda dari besaran yang sama. Sebelum mengumumkan master, ikuti [pemeriksaan versi, kontak, dan sambungan](references/kontinuitas.md).

## Pilih jalur produksi

Jika tujuan episode menjawab satu pertanyaan, baca [Cakrawala dan Pentas](references/cakrawala.md). Jalankan `node scripts/init.mjs /jalur/proyek-baru --cakrawala` dari direktori skill. Buka README proyek hasilnya. Mulai dengan satu kejadian, tunjukkan mengapa dugaan awal masuk akal, uji dugaan itu dan kembali ke kejadian pertama. Tentukan durasi setelah menilai ceritanya. Simpan pertanyaan yang memerlukan pembuktian lain untuk episode tersendiri. Untuk sejarah, bedakan siapa yang pernah mengusulkan, siapa yang memberi argumen, dan apa yang masih diperdebatkan sumber.

Kedua proyek memakai mesin gerak yang sama. Di Studio gunakan `Pentas` untuk menguji pemindahan benda, `Koleksi` untuk memeriksa ID, dan `Observatorium` untuk episode yang sedang dibuat. Uji ulang dengan `npm run cek-pentas` setelah mengubah rig. Periksa pose dan putar hasil dengan suara sebelum menyatakan layak terbit.

Untuk cerita panjang, sejarah yang berpindah tempat dan zaman, atau proyek dengan suara pemilik kanal, gunakan **Observatorium**. Baca [alur penyutradaraan](references/observatorium.md) dan [perintah produksi](assets/observatorium/README.md) sebelum membuat proyek. Dari direktori skill jalankan `node scripts/init.mjs /jalur/proyek-baru --observatorium`. Di proyek baru jalankan `npm ci`, `npm test`, `npm run qa`, lalu `npm run studio`. Komposisi `Observatorium` mula-mula tanpa suara. Aktifkan `suara` di Studio setelah tersedia `public/mix.m4a` yang berizin.

Mulai dengan benda yang melakukan sesuatu di depan penonton. Sisakan waktu untuk tebakan yang masuk akal. Uji tebakan itu dengan tindakan yang punya akibat, lalu kembalikan benda awal dengan makna baru. Biarkan tokoh sibuk di dunianya sendiri. Variasikan jarak kamera, irama tutur dan kepadatan gambar mengikuti informasi yang sedang terungkap. Periksa gerak, narasi, dan takarir bersama-sama. Pisahkan catatan referensi pribadi dari aset untuk distribusi.

Sebelum merender episode yang memakai avatar kanal, uji satu adegan dengan suara yang sudah dipakai sebagai identitas kanal. Mulai dari ekspresi, arah mata, dan satu interaksi benda. Gunakan avatar privat pada titik masuk dan kembali ke cerita. Beri ruang penuh untuk pengamatan ketika diagram membutuhkan perhatian. [Kontrak kontinuitas, kontak, dan takarir](references/kanal.md#uji-kontinuitas-sebelum-merender).

Untuk Observatorium, pakai `Person` dan `Walker` di `src/pemain.tsx`, `src/waktu.json` dan perintah `npm run gabung` serta `npm run qa -- out/master.mp4` setelah render lengkap. Ikuti dua panduan di atas sampai pengiriman. `npm run render` di jalur ini mengekspor gambar tanpa suara. Jangan gunakan opsi atau nama komposisi starter klasik.

Buka [pustaka produksi](references/pustaka.md) sebelum menambah aset. Jalankan `npm run katalog` dan periksa apa yang sudah tersedia. Pertahankan ID tokoh, pijakan, benda dan arah cahaya sepanjang satu aksi. Uji pose dan komposisi `Koleksi` dari kedua arah. Simpan versi proyek dengan `npm run kunci` dan cek dengan `npm run cek-kunci`.

Untuk episode baru gunakan satu suara dari profil kanal lokal yang telah dipilih pemilik. Jalankan `python scripts/profil.py /lokasi/profil.json` dari proyek privat sebelum menyiapkan rekaman. Simpan profil, karakter, gerak khas, bunyi khas dan seluruh rekaman di luar paket distribusi. Gunakan gaya kosong sebagai pembanding, kemudian uji arahan pendek. Jangan mengganti suara bila profil hilang. Baca [Panduan produksi privat](references/kanal.md). Ikuti bagian narasi di [petunjuk Observatorium](assets/observatorium/README.md). Uji percakapan dengan membaca keras-keras sebelum sintesis. Jaga bahasa penutur. Cek hasil per sesi, pisahkan bab di jeda dan dengarkan sambungan di `out/dengar.html`. Acuan gambar, rekaman dan master pribadi tetap di luar Git.

### Rancang penyuntingan sejak naskah

Baca [panduan penyuntingan dari bunyi ke gambar](references/sunting.md). Perubahan gaya berlaku pada struktur cerita, pengisi suara, penempatan fakta, adegan, akting, arah kamera, musik, efek, dan akhir cerita. Pertahankan ciri kanal sendiri. Bila ada video rujukan, pelajari cara satu gagasan berpindah ke gagasan berikutnya. Catat batas peninjauan. Simpan berkas, nama, dan adegan rujukan dalam catatan pribadi.

Tulis `sunting.tanya`, `sunting.sambung`, dan `sunting.bunyi` di setiap bab `sutradara.json`. Jalankan `npm run sunting` saat menyusun cerita dan setelah ada master. Buka `out/sunting.html`. Periksa kesinambungan di batas bab dengan tiga cara putar. Perbaiki hanya bagian yang mengganggu. Lakukan uji tontonan utuh juga. Jangan mengklaim hasil uji penonton dari skor otomatis.

### Bercerita dengan luwes

Bayangkan satu teman duduk di sampingmu. Apa yang sedang kamu tunjukkan padanya? Biarkan ia melihat keanehannya sebelum kamu menjelaskan. Baca keras-keras dan dengarkan kalimat di kedua sisi potongan. Sambung dua pikiran yang masih satu tarikan napas. Diam sebentar jika temanmu sedang mencari sesuatu di layar atau menebak jawabannya. Pertahankan jeda penutur yang sudah pas. Jumlah kata per menit berguna untuk menemukan bagian padat. Jangan menjadikannya target baca atau mengubah kecepatan semua bab.

Contohnya, saat bayangan pensil hilang, biarkan garis tinta tetap terlihat. Lirikan mengantar kita ke tempat yang kosong. Kamera baru mendekat ketika kita butuh melihat titik kecil di bawah penghapus. Pada percobaan lampu, tunjukkan satu sisi meja, tunggu hingga perbedaan terlihat, lalu pindah ke sisi satunya. Sisakan ruang untuk kelucuan kecil tanpa menambah bunyi di setiap kalimat.

Kembali ke pose terakhir jika dua shot masih satu tindakan. Pandangan boleh mendahului kepala. Biarkan bahu menyusul dan tangan menyelesaikan tugasnya. Pakai `menoleh` dari `src/gerak.ts` ketika sesuatu benar-benar menarik perhatian. Hindari mengulang gerakan di awal setiap kalimat. Lihat [cara mengarahkan reaksi](references/pustaka.md#reaksi-yang-punya-sebab).

Jalankan `npm run qa` di proyek Observatorium. Periksa `out/tempo.json` dan putar delapan bagian terpadat dengan kecepatan normal. Dengarkan batas antarbab di `out/dengar.html`. Bila semua peristiwa saling mengejar, atur ulang penekanan atau rekam lagi. Hindari memperlambat berkas MP4 jadi, menempelkan satu frame diam, atau memanjangkan jeda di tengah bilangan. Uji tanpa suara apakah penonton bisa mengikuti objek dari tindakan sampai akibat. Saat mengubah durasi, hitung ulang takarir, suara dan gambar dari sumbernya.

### Pemeriksaan wajib saat mengarahkan episode

1. Beri setiap bab satu tujuan tutur. Rangkai beberapa aksi dalam satu rekaman yang utuh. Pakai suara berizin, satu profil dan intonasi yang sesuai konteks. Jangan memasang tag emosi berbeda di setiap cut. Pertahankan warna suara dan jangan mempercepat rekaman untuk mengejar durasi. Ikuti rekaman untuk menentukan waktu gambar. Pada Observatorium, jalankan `python scripts/ujung.py` sesudah `python scripts/waktu.py`. Dengarkan semua akhir bab pada `out/ujung.wav` sambil membaca kata terakhir di naskah. Transkripsi otomatis dapat melengkapi suku kata yang terpotong.
2. Dengarkan semua sambungan dengan kalimat sebelum dan sesudahnya. Cari nada yang mendadak asing, akhir kata terpotong, jeda yang sama panjang, pertanyaan hilang, angka atau nama yang berubah. Ambil ulang sesi yang memuat bab bermasalah bila perlu. Jalankan ulang penyelarasan dan cek takarir. Nilai akustik hanya membantu memilih urutan pemeriksaan.
3. Jelaskan gerak dengan kebutuhan tokoh. Tahan benda dan tangan pada koordinat kontak yang sama. Lihat tiga frame sebelum, saat, dan sesudah sentuhan. Ikuti arah mata, berat badan, langkah, telapak dan bayangan. Untuk properti, tentukan penopang, sumber cahaya, urutan lapisan dan tempat akhir. Gunakan satu kamera untuk satu gerak. Periksa komposisi saat suara dimatikan.
4. Jadikan setiap 2–4 detik kesempatan mengungkap informasi lewat perubahan yang dapat dijelaskan. Kalau yang berubah hanya teks, zoom, atau dekorasi, tulis ulang aksinya. Hindari gerak pengisi saat penonton perlu membaca. Satu pelajaran bisa bertahan dalam satu shot yang berkembang.
5. Sebelum menyebut siap tayang, bedakan uji teknis, pemeriksaan mata dan telinga, serta hasil uji pemahaman penonton. Catat bagian yang belum diperiksa. Simpan semua sumber suara dan materi referensi pribadi di luar paket.

## Starter klasik untuk latihan pendek

Bagian berikut khusus jalur klasik. Starter memakai Node.js minimal 22.20, npm, Chrome/Chromium, FFmpeg, dan FFprobe.

### Mulai dari brief

Nyatakan pertanyaan utama yang ingin dijawab, penonton, durasi, dan apa yang bisa mereka tunjuk atau jelaskan setelah menonton. Bila sudah ada proyek Remotion, pahami struktur dan gaya yang dipakai sebelum mengubahnya. Untuk proyek baru, dari folder kerja pengguna jalankan `node /jalur/ke/skill/scripts/init.mjs nama-proyek` lalu `npm ci` di folder baru. Demo di dalam starter bisa langsung dibuka dengan `npm run studio`.

Untuk produksi, buka [panduan naskah dan papan adegan](references/naskah-dan-papan-adegan.md), [panduan penyutradaraan](references/penyutradaraan.md), dan [kontrak proyek](references/kontrak-proyek.md). Demo di starter memberi contoh hubungan aksi, ukuran, diagram, dan narasi selama 3 menit 26 detik.

### Susun cerita dan adegan

1. Cantumkan sumber untuk klaim yang akan dipakai. Bedakan fakta, perkiraan, asumsi model, dan analogi. Pertahankan angka, satuan, kutipan, istilah, serta tingkat kepastian ketika menyunting.
2. Pilih kejadian yang mengundang satu pertanyaan dan tentukan apa yang akan dilihat penonton ketika pertanyaan itu terjawab. Urutkan petunjuk supaya tiap bab menjawab atau mempersempit pertanyaan. Baca naskah lisan pada 1×. Simpan pelafalan di `spoken`, ejaan layar di `caption`, dan pakai jeda untuk angka, kejutan, atau reaksi.
3. Tulis papan adegan audio dan visual dengan satu baris tiap perubahan perhatian. Pasangkan bunyi dengan tindakan, alasan kamera bergerak, dan hal baru yang bisa dipahami. Rancang antisipasi, kontak, dan reaksi tokoh. Pertahankan satu bentuk, arah, atau bunyi di kedua sisi cut ketika berpindah skala. Kaitkan beat narasi dengan `cue` bila aksinya perlu terjadi saat baris itu terdengar.
4. Gunakan satu bahasa rupa per episode. Tentukan bentuk karakter, satu aksen yang punya arti, palet latar dan garis diagram, serta perbedaan kedalaman antarlapis. Hitung sinar, arah gerak, sudut, dan jarak diagram dari data yang sama dengan labelnya. Bedakan peta lokasi dari skema model. Tampilkan asumsi atau pembesaran di tempat penonton membutuhkannya.
5. Pasang WAV berizin dan letakkan cue berdasarkan audio yang benar-benar dipakai. Putar animatic bersuara yang mencakup bagian tersulit dan sambungan bab. Pangkas narasi yang terdengar terburu-buru sebelum mempercepatnya. Jika timing berubah, geser aksi, efek suara, dan takarir bersama-sama.

### Buat gerak yang menjelaskan

- Tinjau perhatian setiap 2–4 detik. Hitung aksi, reaksi, demonstrasi, perpindahan fokus yang mengungkap sesuatu, dan perubahan diagram. Tahan shot saat penonton perlu membaca, membandingkan, atau menebak. Catat tujuannya di `holdReason`.
- Tolak adegan yang isinya hanya pergantian teks, bullet, zoom dekoratif, stok berulang, atau ikon mengambang. Gunakan teks layar untuk label, angka, waktu, satuan, persamaan, dan takarir.
- Kunci siluet, proporsi, wajah, dan palet setiap tokoh sebelum membuat shot. Pakai definisi karakter yang sama di seluruh episode. Buat variasi lewat pose, arah pandang, dan kostum yang didefinisikan di rig.
- Gunakan `walking` pada `poseFor` untuk langkah yang menahan telapak di tanah dan memutar kepala serta badan ke arah gerak. Pilih gestur tangan sesuai aksi. Pakai `pose.hand` untuk pusat genggaman atau ujung telunjuk agar alat dan diagram bertemu di titik yang benar. Mulut mengikuti narasi saat tokoh di layar berbicara.
- Putar komposisi `CharacterCheck` di Studio pada ukuran 360p. Periksa kedua arah langkah, perubahan posisi kepala saat berhenti, telapak yang menapak, dan kontak genggaman atau telunjuk. Detailnya ada di [panduan penyutradaraan](references/penyutradaraan.md).
- Gunakan `useCurrentFrame`, `Sequence`, interpolasi, dan spring yang terikat frame. Simpan SVG, font, peta, dan audio dalam proyek. Preview dan render menggunakan scene yang sama.
- Terapkan alur naskah dan storyboard yang diadaptasi dari Educational Video Creator dan Scripting and Storyboarding. Pakai prinsip Humanizer dan Humanizer ID untuk ritme dan ketepatan tutur, Remotion untuk timing dan render, dan antislop untuk penilaian fungsi visual. Instruksi inti ada di paket ini. [Sumber dan lisensi](references/naskah-dan-papan-adegan.md#dasar-adaptasi)

### Periksa dan kirim

Jalankan `npm run test` dan `npm run qa`. Periksa pada 1× dengan suara untuk inti cerita dan artikulasi, lalu putar tanpa suara di 360p dengan takarir aktif untuk orientasi dan keterbacaan. Cek lokasi, posisi, arah, bayangan, satuan, dan batas model. Gunakan `npm run qa -- --around 180` pada MP4 untuk melihat lima frame di sekitar kontak atau cut yang perlu diperiksa. Cocokkan cue dengan ucapan dan bunyi yang sebenarnya. Catat waktu revisi dan periksa ulang.

Saat pengguna meminta keluaran video, jalankan `npm run render` lalu `npm run qa` pada MP4. Sertakan MP4, SRT, dan lembar cuplikan. Sebutkan pemeriksaan yang dilakukan dan putar bagian yang masih memerlukan penilaian manusia. Untuk episode panjang, lakukan render contoh satu bab sebelum master 1920×1080 pada 60 fps.

Jika pengguna mengizinkan komputasi Modal, ikuti [jalur produksi Modal](references/produksi-modal.md). Gunakan CPU untuk scene SVG dan pilih GPU sesuai kebutuhan model suara atau visual yang sudah diuji.
