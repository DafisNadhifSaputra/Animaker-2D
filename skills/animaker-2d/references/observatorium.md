# Observatorium · Menyutradarai cerita panjang

Baca [perintah produksi](../assets/observatorium/README.md) sebelum mengubah proyek. Gunakan sumber di dalam salinan kerja. Simpan naskah, keputusan gambar dan alasan perubahan yang bisa diteruskan penyunting berikutnya.

## Mulai dari peristiwa yang mengusik

“Pensilnya masih di situ. Mejanya juga. Tapi bayangannya ke mana?” Mulai pada bekas tinta di dekat pensil. Biarkan penonton mencari sebelum kilas balik menunjukkan ujung pena menyentuh meja. Foto balasan dari kota lain mengubah pertanyaan kecil itu menjadi cara memperkirakan ukuran Bumi. Di akhir, kita kembali ke pensil yang sama dan penonton bisa mencoba mengamatinya sendiri. Lihat [alur sunting](sunting.md).

Buat jalan cerita yang berbeda untuk setiap topik. Sebelum menulis durasi, jawab ini dalam satu paragraf.

1. Siapa yang sedang melakukan apa? Apa yang membuat kegiatannya terhenti?
2. Dugaan mana yang wajar diambil penonton dari gambar itu? Peristiwa apa yang bisa membantahnya?
3. Apa yang harus diukur atau diperiksa? Apakah ada sumber yang memberi hasil berbeda?
4. Apa yang sekarang bisa dilakukan tokoh dengan benda pembuka?

Contoh lain untuk pecahan. Dua saudara sama-sama mendapat setengah martabak. Seorang protes. Geser kotaknya hingga berimpit, tunjukkan bahwa martabaknya beda ukuran. Sekarang potong dua martabak yang sama besar dan susun dua potong seperempat di atas satu potong setengah. Baru tulis 2/4 = 1/2. Akhiri saat si adik minta tambahan dan keduanya memeriksa ukuran kotak lebih dulu.

Untuk biografi, beri tokoh keputusan dan konsekuensi yang terdokumentasi. Untuk sejarah, bedakan sumber sezaman, penuturan belakangan, dan rekonstruksi. Hindari mengarang kutipan atau mengubah keyakinan satu penulis menjadi keyakinan semua orang. Untuk sains, tunjukkan hal yang sengaja diubah dan hal yang tetap. Catat pembesaran, pendekatan dan batas analogi saat diperlukan.

## Suara seseorang yang sedang bercerita

- Tuliskan versi lisan. Ucapkan sambil membayangkan satu teman di sebelahmu. Hilangkan pengantar yang bisa dibuang tanpa mengubah apa pun. Jika kalimat sulit diucapkan dalam satu napas, coba pindahkan satu informasi ke gambar.
- Arahkan tiap baris dengan satu niat konkret. Mencari sesuatu, ragu pada temuan sendiri, menahan jawaban, mengoreksi, atau mengajak mencoba. Variasikan sesuai adegan. Jangan memberi setiap paragraf pertanyaan retoris, desahan, atau kata seru.
- Ganti “mari kita pelajari fenomena berikut” dengan tindakan seperti “Coba geser gelasnya.” Humor boleh muncul dari hasil tindakan. Sesudah pertanyaan, coba sisipkan jeda yang cukup untuk menjawab dalam hati. Putar ulang bersama gambar.
- Gunakan `spoken` untuk pelafalan dan `caption` untuk ejaan layar. Dengarkan nama, negasi, besaran, satuan, dan batas kepastian. Pertahankan “sekitar” dan “menurut” ketika diperlukan. Ulangi satu bab yang terdengar dipaksakan, lalu dengar sambungan dengan kedua tetangganya pada 1×.
- Jaga warna suara dengan satu rekaman acuan berizin. Buat beberapa take hanya untuk bab yang membutuhkannya. Bandingkan pertanyaan, bagian cepat, istilah sulit dan penutup. Pilih penuturan yang terasa menyambung. Catat model, seed, hasil transkripsi dan pilihan secara privat.

Satu bab bisa memuat empat shot dan satu aliran ucapan. Coba dengarkan akhir pertanyaan bersama awal jawaban tanpa melihat layar. Jika penuturnya terasa berganti, periksa acuan, transkrip, cara mengambil napas dan pilihan take. Hindari pemampatan suara untuk mengejar durasi lama. Geser titik potong gambar. Saat menilai pergantian latar, kembalikan musik setelah penekanan selesai.

## Arahkan mata dengan gerak

Di warung, ujung pena memberi tanda di meja. Ketika gelas datang, bayangan telah menyusut sementara tanda tetap di tempatnya. Tokoh membungkuk untuk mencari. Saat waktu bergeser, bayangan keluar di sisi lain. Catat posisi pena, arah sinar, jarak kedua tanda, dan kapan mata tokoh boleh beralih ke sana. Uji peristiwa seperti ini pada tiap topik dengan benda yang relevan.

Gunakan kamera lokal bila komponen sudah melacak suatu objek. Tambahkan kunci di `src/kamera.ts` hanya untuk adegan lain. Pada sosok berjalan, samakan arah wajah dengan tujuan, ayunkan lengan berlawanan dengan kaki, dan pastikan kaki penopang tidak meluncur. Di kerumunan, ubah laju berdasarkan jarak tempuh dan skala. Pertimbangkan apa yang masuk akal untuk zaman dan tempatnya.


Isi `sutradara.json` sebelum menggambar. Tiap bab berisi empat shot di kit ini. Panjang shot mengikuti tutur. Catat fokus, temuan, empat jenis gerak dan empat aksi yang berbeda. Pecah atau sambungkan bab sesuai alur. Rencana kerja per shot memuat kata pemicu, tangan atau benda yang bergerak, hasilnya, dan apa yang akan terbawa ke gambar selanjutnya.

- Dalam 2–4 detik usahakan muncul perubahan yang menambah informasi. Tangan masuk, ujung benda menyentuh meja, lalu tokoh menyadari akibatnya. Saat membandingkan angka atau bayangan kecil, beri waktu membaca. Tulis alasannya saat meninjau bagian yang tenang.
- Larang deret slide, teks yang membacakan ulang narasi, judul layar penuh sebagai pengganti aksi, transisi acak, dan zoom berulang tanpa tujuan. Jika layar masih bisa diganti dengan satu foto sepanjang penjelasan, tulis ulang aksinya. Uji dengan mematikan suara.
- Biarkan tokoh menjalani pekerjaan di zamannya. Pakai siluet, pakaian, alat dan lokasi yang sesuai. Beri tokoh latar tujuan sendiri. Hindari kerumunan dengan arah, skala, jarak langkah dan waktu kedip seragam. Pertahankan kontras dan ruang di depan gerak utama.
- Gunakan `Person` untuk diam, menoleh atau memegang benda. Pertahankan `id`, arah `dir` dan proporsi. `turn` mengatur profil bersama-sama dengan mata dan mulut. Saat profil penuh, jangan menambah mata atau hidung terpisah. Periksa arah pandang sebelum tangan menjangkau. Untuk jalan, gunakan `Walker` atau gerakkan akar dari jarak yang sama dengan `go`. Kaki tumpu tetap di tanah. Uji kiri dan kanan, dekat dan jauh. Nilai `mouth` hanya untuk tokoh yang berbicara di layar. Narator di luar gambar tidak menggerakkan mulut seluruh kerumunan.
- Pindahkan fokus melalui benda yang sama. Ujung pensil menjadi ujung tongkat. Permukaan jeruk menjadi penampang. Garis cahaya berakhir di ujung bayangan dari perhitungan yang sama. Pertahankan arah gerak dan posisi objek di kedua sisi potongan. Gerakkan kamera di `src/kamera.ts` ketika penonton perlu menemukan detail atau menilai skala. Periksa juga kamera di dalam adegan karena uji batas otomatis hanya mencakup kamera luar.
- Cek urutan lapisan, benda yang tembus tangan, pergelangan putus, kaki meluncur, perubahan wajah, benda melayang dan label tertutup. Periksa tiga frame sebelum dan sesudah kontak. Ukur gerak dari frame absolut atau lokal. Gunakan `clock` untuk aksi yang berlanjut melintasi cut. Hindari waktu sistem, CSS transition, dan angka acak tanpa seed.
- Pilih satu arti untuk tiap aksen. Kurangi elemen yang bersaing dengan benda utama. Pertahankan musik di bawah ujaran. Beri bunyi singkat pada kontak yang bermakna. Sisakan ruang untuk bunyi lingkungan dan hening. Coba dengarkan dengan pengeras suara ponsel.

## Kapan dianggap selesai

1. Cocokkan setiap pernyataan penting dengan sumber. Hitung ulang diagram dan angka. Tandai siapa yang mengajukan dugaan dan bagian yang masih diperdebatkan.
2. Tinjau pembuka, perkembangan gagasan, pembuktian dan penutup. Periksa apakah penonton punya alasan untuk mengikuti langkah berikutnya. Jangan memaksakan panjang episode atau tempo yang sama untuk semua topik.
3. Jalankan tes dan dekode hasil. Tinjau setiap titik bertanda di `out/tinjauan.html`. Putar pada kecepatan normal dengan suara dan tanpa suara. Periksa 360p, termasuk takarir dan tepi gambar. Pisahkan laporan pengujian otomatis, tinjauan gambar, audio, dan uji penonton. Sebutkan jika ada tahap yang belum dilakukan.
4. Minta penonton menceritakan kembali dugaan awal, apa yang mematahkannya dan mengapa jawaban akhir masuk akal. Catat detik mereka kehilangan arah. Jangan menjanjikan daya tarik berdasarkan kecepatan bicara, kemiripan gaya, atau statistik piksel.
5. Simpan sumber berizin, keluaran, dan rekaman pribadi di tempat yang terpisah. Pelajari teknik umum dari referensi. Ciptakan tokoh, lelucon, naskah, storyboard, palet dan bunyi sendiri. Jangan membawa cuplikan, transkrip atau identitas kreator lain ke dalam paket. Tolak aset tanpa izin penggunaan yang sesuai, bobot NC untuk produksi komersial, dan audio yang status klaimnya belum jelas. Lisensi kreator dengan batas omzet boleh dipakai selama seluruh syaratnya terpenuhi. Periksa hak distribusi secara terpisah.

## Dasar penyuntingan

Gunakan [penelitian tentang gaya percakapan dalam pelajaran multimedia](https://doi.org/10.1037/0022-0663.96.2.389) dan [tinjauan tentang koherensi, penandaan dan kedekatan waktu](https://www.cambridge.org/core/books/cambridge-handbook-of-multimedia-learning/principles-for-reducing-extraneous-processing-in-multimedia-learning/F29A19FCD34C542806F736E0661C05F5) untuk merancang uji. Sasaran 2–4 detik merupakan pedoman penyuntingan proyek. Sesuaikan dengan kesulitan penjelasan dan hasil uji pemahaman.
