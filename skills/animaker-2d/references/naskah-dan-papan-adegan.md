# Naskah tutur dan papan adegan

## Dari pertanyaan ke jawaban

1. Tulis apa yang akan bisa dijelaskan penonton dalam satu kalimat. Pilih kejadian yang membuat pertanyaan itu masuk akal. Misalnya, dua tongkat setinggi sama memberi bayangan berbeda.
2. Urutkan petunjuk sebagai tindakan dan akibat. Tunjukkan perubahan yang mendukung setiap klaim. Dalam demo, ukur panjang, temukan sudut, pindahkan sudut ke pusat, hitung keliling, lalu uji cara yang sama dengan angka baru.
3. Tetapkan satu hubungan yang harus dibaca per langkah. Ketika pindah dari halaman ke segitiga, pertahankan arah sinar, kaki tongkat, dan ujung bayangan. Saat berpindah dari busur ke rumus, gunakan aksen warna dan posisi lingkaran yang sudah dikenali.
4. Kembali ke benda pembuka ketika jawaban sudah bisa dipahami. Akhiri dengan hasil yang terlihat, reaksi tokoh, atau pertanyaan baru yang benar-benar timbul dari peragaan. Potong rekap jika gambar sudah menyampaikan hal yang sama.

| Topik | Pertanyaan dan peragaan awal | Bukti atau batas yang perlu terlihat |
| --- | --- | --- |
| Sejarah | Siapa yang dapat melewati satu pelabuhan ketika rutenya berubah? Ikuti satu kapal dan satu benda yang diperdagangkan. | Tahun dan sumber pada peta, arah perjalanan, serta perbedaan antara catatan sejarah dan adegan rekaan. |
| Sains | Mengapa dua tongkat yang sama punya bayangan berbeda? Tunjukkan kaki tongkat dan posisi cahaya. | Arah sinar, posisi pengukuran, dan asumsi ketika pengamatan diganti dengan model. |
| Matematika | Kapan dua potongan bisa mengisi satu putaran? Mulai dengan satu busur yang bisa diulang. | Besar setiap bagian, satuan, kesetaraan operasi, dan satu kasus yang bisa dicoba sendiri. |

## Sunting untuk telinga

- Pindahkan kata kerja dan objek ke depan. Sebagai contoh, ucapkan “Ikuti sinar sampai ke ujung bayangan. Muncul satu garis miring.” Simpan rincian lokasi atau waktu sampai pendengar memerlukannya.
- Baca dengan suara normal sambil melihat animatic. Ulangi bagian yang terasa seperti sedang membaca makalah. Pakai “kita” atau ajakan seperti “coba” ketika penonton memang bisa mengamati atau menghitung. Sisakan ruang sesudah pertanyaan.
- Pertahankan isi faktual saat mengganti diksi. `spoken` bisa memakai “sekitar dua belas koma enam sentimeter” dan `caption` memakai “sekitar 12,6 sentimeter”. Gunakan ejaan nama pada sumber untuk takarir. Untuk naskah panjang, simpan daftar pelafalan nama, tahun, satuan, dan simbol yang berulang.
- Bentuk keakraban lewat pengamatan yang wajar dan reaksi tokoh. Jika satu lelucon atau ilustrasi menarik mata dari gagasan utama, coba potong lalu putar kembali shot. Musik tipis membantu ketika penonton sedang menghitung atau membaca rumus.

## Rancang suara dan gambar berdampingan

Tulis tabel pendek ketika menyusun episode. Pindahkan baris yang disetujui ke `src/episode.json`. Frame akhir dihitung dari rekaman yang dipakai di episode.

| Hal yang harus dipahami | Audio dan kata pemicu | Gambar, tindakan, serta arah kamera |
| --- | --- | --- |
| Tongkat menghasilkan bayangan terukur | “Lihat bayangan di kaki tongkat ini.” Ketukan kayu dipicu kontak fisik sebelumnya. | Tangan berhenti saat tongkat menapak. Perhatian beralih ke ujung bayangan lewat satu garis pendek di tanah. |
| Satu sudut menghubungkan pengukuran dengan keliling | “Sudut tadi muncul lagi di pusat Bumi.” | Garis tegak menyambung ke pusat. Aksen pada sudut di ujung tongkat muncul lagi antara dua jari-jari. |
| Cara yang sama berlaku untuk input lain | “Panjangnya seribu kilometer. Berapa kelilingnya?” Jeda sebelum jawaban. | Pertahankan lingkaran dari perhitungan sebelumnya. Tandai potongan 10°, beri jeda, lalu isi lingkaran dengan 36 potongan. |

Pada setiap baris, tulis satu fokus, apa yang berubah, dan apa pemicunya. Pakai `cue` dari ID naskah jika beat mesti terjadi di dalam rentang ucapan itu. Cue menandai satu baris, jadi cocokkan waktu kata penting dari WAV saat fine cut. Untuk ketukan benda seperti kayu atau klik alat, catat kontak sebagai pemicu dan jadwalkan bunyi pada frame yang sama. Setelah pergeseran narasi, cocokkan posisi takarir dan durasi shot.

## Tinjau versi kasar

- Putar satu bab rumit, termasuk masuk dan keluarnya, pada 1×. Cek apakah urutan aksi sudah cukup jelas untuk menjawab pertanyaan. Matikan audio dan pastikan penonton masih bisa mengikuti perpindahan perhatian.
- Tonton lagi dengan suara. Dengarkan jeda, pelafalan, artikel yang berulang, dan SFX yang menutupi konsonan. Ulangi atau rekam ulang frasa yang sulit ditangkap. Pergeseran fokus harus jatuh ketika pemirsa punya alasan melihatnya.
- Untuk adegan yang menunggu pengukuran atau tebakan, biarkan pembanding tetap terlihat. Tahan kamera selama benda sedang dibaca. Gunakan `holdReason` agar jedanya punya tujuan yang jelas ketika ditinjau.
- Saat fine cut, buka lembar QA dan deret frame di sekitar kontak atau cut. Periksa arah jalan dan tatapan, objek yang tiba-tiba bergeser, satuan dan pembulatan, label yang berimpit, rupa pada 360p, serta sinkronisasi dengan audio. Nyatakan hasil yang sudah diperiksa saat menyerahkan video.

## Dasar adaptasi

Praktik di atas ditulis untuk Animaker 2D. Tabel merangkum teknik yang dipilih dari repositori publik. Agen dapat menjalankan skill dengan starter ini.

| Skill dan lisensi sumber | Penerapan di Animaker 2D |
| --- | --- |
| Educational Video Creator · MIT | Tentukan jawaban dan draf tutur sebelum frame dipoles. Periksa alur konkret ke abstrak. [Panduan naskah](https://github.com/skindhu/skind-skills/blob/main/skills/educational-video-creator/references/script-and-narration.md) · [Lisensi](https://github.com/skindhu/skind-skills/blob/main/LICENSE) |
| Scripting and Storyboarding · MIT | Pakai tabel audio dan visual sebelum mengunci shot. Tentukan perpindahan fokus dan kebutuhan aset pada animatic. [Skill](https://github.com/social-media-skills/skills/blob/main/skills/scripting-and-storyboarding/SKILL.md) · [Lisensi](https://github.com/social-media-skills/skills/blob/main/LICENSE) |
| explainer-video-skill · MIT | Peragakan konsep lewat aksi dan perubahan prop. Pakai naskah terkoreksi dan waktu audio yang terukur untuk SRT. [Skill](https://github.com/lubomier/explainer-video-skill/blob/main/explainer-video/SKILL.md) · [Lisensi](https://github.com/lubomier/explainer-video-skill/blob/main/LICENSE) |
| Humanizer dan Humanizer ID · MIT | Baca ulang untuk ritme dan pangkas diksi generik. Pertahankan fakta, angka, dan tingkat kepastian ketika merapikan bahasa Indonesia. [Humanizer](https://github.com/blader/humanizer) · [Humanizer ID](https://github.com/apissaj/humanizer-id) |
| antislop · MIT | Pastikan gerak, label, dan bunyi punya fungsi yang bisa disebut pada titik peninjauan. [Repositori](https://github.com/miqdadbadjuber/anti-slop) |
| Remotion Agent Skills dan dokumentasi | Gunakan frame sebagai sumber timing, durasi komposisi untuk batas cue, serta kontrol volume dan perenderan di Remotion. Periksa ketentuan penggunaan runtime. [Agent Skills](https://www.remotion.dev/docs/agents/skills) · [Timing](https://www.remotion.dev/docs/timing) · [Volume](https://www.remotion.dev/docs/audio/volume) · [Lisensi](https://www.remotion.dev/pricing) |

- Eksperimen Mayer dan rekan menemukan manfaat bahasa percakapan pada penerapan pengetahuan dalam animasi yang diuji. Gunakan diksi lisan sebagai pilihan editorial dan periksa responsnya pada topik serta penonton sendiri. [Mayer dkk. 2004](https://tecfa.unige.ch/tecfa/teaching/methodo/Mayer2004.pdf)
- Kajian segmentasi mendukung pembagian bermakna dan waktu pemrosesan. Tahan peragaan pada bagian sulit. Tempo pilihan editor tetap diuji lewat animatic. [Rey dkk. 2019](https://doi.org/10.1007/s10648-018-9456-4)
- Penelitian tentang detail pengalih perhatian memberi alasan untuk memangkas materi dekoratif yang bersaing dengan konsep utama. Cek apakah label, musik, dan humor memperjelas sebab atau membantu orientasi. [Sundararajan dan Adesope 2020](https://doi.org/10.1007/s10648-020-09522-4)
