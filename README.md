# Animaker 2D

Agent Skill untuk membuat video edukasi Indonesia dengan Remotion. Mulai dari pertanyaan yang bisa dijawab lewat aksi karakter, lalu susun naskah, peta atau diagram, animatic bersuara, dan hasil render. Cocok untuk sejarah, sains, dan matematika.

## Membedakan dua kejadian yang tampak serupa

Versi 0.11.0 menambahkan `DuaSisi`, percobaan visual 12 detik tentang fase dan gerhana Bulan. Amati perubahan bentuk batas gelap saat pengamat melihat sisi yang berbeda, lalu saat bayangan menutupi Bulan. Kit menyertakan uji geometri, deteksi sasaran yang terpotong atau tertutup, pemicu bunyi saat kontak dan pembanding dua suntingan berdasarkan peristiwa cerita. [Jalankan contoh dan bandingkan bab](skills/animaker-2d/references/dua-sisi.md).

## Merevisi satu bab

Versi 0.10.0 membantu mengubah uraian sejarah dan sains menjadi cerita yang berangkat dari pengamatan. Setelah sulih suara, periksa nama atau angka lalu tautkan ulang aksi dan bunyi lewat frasa di transkrip. [Contoh dan pengujian](skills/animaker-2d/references/cerita-dan-rekaman.md).

## Kamera dan alur penjelasan

Versi 0.9.0 menambahkan komposisi `Jejak` di proyek Observatorium dan Cakrawala. Geser benda mendekati lampu untuk melihat perubahan ukuran bayangannya. Kamera mengikuti benda dan layar yang sedang dibandingkan. Kit juga memuat uji batas gambar, audit gerak per bab dan pembanding naskah lokal. [Jalankan contoh dan periksa hasilnya](skills/animaker-2d/references/fokus-dan-dugaan.md).

## Akting dan ritme

Versi 0.8.0 menambahkan perhitungan siku dan titik genggam di SVG, uji loncatan sendi, serta analisis perubahan gambar dan energi suara. [Pakai contoh komponen dan periksa hasilnya](skills/animaker-2d/references/akting-ritme.md).

## Pengujian setelah menyunting

Versi 0.7.1 menghubungkan aksi dengan kata di rekaman baru. Jika naskah atau rekaman berubah, pemicu yang sudah tidak cocok akan ditandai. Ikuti [cara mengganti narator](skills/animaker-2d/references/ganti-suara.md).

Versi 0.7.0 menambahkan pijakan untuk tokoh yang berjalan, proyeksi garis pandang, uji sisa ucapan di sela rekaman dan pemeriksaan identitas berkas. Baca [petunjuk pemeriksaan](skills/animaker-2d/references/kontinuitas.md). Semua contoh memakai data rekaan.

## Cakrawala · Satu pertanyaan per episode

**Dulu, dari mana orang tahu Bumi itu bulat?** Foto yang salah sasaran membawa kita ke gagasan Anaximenes dan Plato. Sebuah koin sempat mengelabui kita. Akhirnya, dua pengamatan dalam tulisan Aristoteles memberi petunjuk tentang bentuk Bumi.

[![Bumi bulat, buktinya?](skills/animaker-2d/assets/cakrawala/sampul.png)](skills/animaker-2d/assets/cakrawala/README.md)

```sh
node skills/animaker-2d/scripts/init.mjs episode --cakrawala
cd episode
npm ci
npm test
npm run cek-pentas
npm run katalog
npm run studio
```

Episode ini memuat 60 shot, 15 bab dan 17.635 frame pada 60 fps. Durasi mengikuti rekaman. [Lihat naskah](skills/animaker-2d/assets/cakrawala/cerita.txt), [sumber sejarah](skills/animaker-2d/assets/cakrawala/SUMBER.md), dan [cara memakai ulang gerak](skills/animaker-2d/references/cakrawala.md). Kedua proyek berbagi 59 elemen lepas. Bersama cuplikan tiap episode, katalog Cakrawala memuat 119 ID dan katalog Observatorium memuat 167 ID. Studio memulai pratinjau tanpa audio. Rekaman pribadi disimpan di luar repositori.

Sesudah `npm run cek-pentas`, buka `out/pentas/index.html` untuk membandingkan posisi tangan pada sepuluh momen dari tiga gerakan. Pilih komposisi `Pentas` untuk mengubah tokoh, arah, ukuran, dan waktu saat benda dipegang atau diletakkan. Untuk menonton aksi singkat setelah instalasi, coba `npm run render -- 0 300 out/gelas.mp4 640 pindah/gelas`.

## Observatorium · produksi cerita panjang

**Bagaimana orang tahu Bumi bulat sebelum ada satelit?** Bayangan pensil di warung menghilang. Sebuah lampu meja malah membuat dua pensil di permukaan datar tampak mendukung jawaban yang keliru. Penonton ikut menyelidiki apa yang bisa disimpulkan dari dua bayangan.

[![Pensil, bayangan dan Bumi](skills/animaker-2d/assets/observatorium/sampul.png)](skills/animaker-2d/assets/observatorium/README.md)

Paket v0.10.0 menyusun delapan sesi suara menjadi 27 bab dan 108 shot. Pembuka memperlihatkan tanda tinta yang kehilangan bayangannya. Lewat kilas balik, kita melihat mengapa tanda itu ada. Ucapan mengatur kapan tangan bergerak dan kapan kamera mendekat. Versi ini memberi waktu untuk menebak sebelum jawabannya muncul. Mata tokoh melirik lebih dulu, lalu kepala dan bahunya ikut bergerak. Saat percakapan mengalir, pertahankan tempo suara aslinya. Rata-rata episode ini sekitar 146 kata per menit termasuk jeda. Putar bagian terpadat yang ditandai di `out/tempo.json` sebelum memutuskan durasi. Versi acuan berdurasi 12 menit 9 detik pada 1080p60. Buka [naskah](skills/animaker-2d/assets/observatorium/cerita.txt), [catatan ilmiah](skills/animaker-2d/assets/observatorium/SUMBER.md), [panduan cerita](skills/animaker-2d/references/observatorium.md) atau [alur produksi lengkap](skills/animaker-2d/assets/observatorium/README.md). Studio menampilkan gambar tanpa suara sampai kamu menambahkan audio sendiri. Rekaman pribadi dan master bersuara tetap di luar repo.

Di starter Observatorium, `npm run cek-adegan -- examples/adegan.json` menguji kontinuitas benda, waktu sentuh dan bunyi, serta batas label saat takarir tampil. Gunakan contoh cakram netral ini untuk menguji kontrak produksi sebelum memasang desain dan suara kanal di proyek privat. [Panduan profil kanal dan kontinuitas](skills/animaker-2d/references/kanal.md).

```sh
node skills/animaker-2d/scripts/init.mjs episode-panjang --observatorium
cd episode-panjang
npm ci
npm test
npm run qa
npm run studio
```

> Gunakan animaker-2d jalur Observatorium. Buka cerita dengan seorang pedagang yang heran kenapa bayangan pensilnya hilang. Tunjukkan dugaan yang tampak benar, beri penonton waktu menebak, lalu uji dengan lampu meja. Pastikan tangan, benda, bunyi dan penjelasan bertemu pada waktunya. Pertahankan ketidakpastian sumber kuno.

## Sunting cerita bersama gambar dan suara

Jalankan `npm run sunting` dari folder episode panjang. Buka `out/sunting.html` untuk melihat pertanyaan dan keputusan penyunting di setiap bab. Ulangi perintah setelah narasi dan video tersedia. Putar adegan lengkap, lalu coba ikuti aksinya dengan suara dimatikan. Dengarkan juga suara narator tanpa musik. Petunjuknya ada di [panduan penyuntingan](skills/animaker-2d/references/sunting.md).

## Pakai ulang tokoh, properti dan gerak

[![Pilihan tokoh, benda, adegan dan percobaan tuas](skills/animaker-2d/assets/observatorium/koleksi.png)](skills/animaker-2d/references/pustaka.md)

Di proyek panjang, jalankan `npm run katalog` dan buka `out/katalog/index.html`. Pilih satu dari 167 ID, lalu lihat geraknya di komposisi `Koleksi`. Untuk mencoba topik lain, buka `ukur/tuas`. Perhatikan jarak tiap beban ke titik tumpu dan tebak kapan batangnya mendatar. [Panduan pustaka](skills/animaker-2d/references/pustaka.md) menjelaskan kontak, arah pandang, pengujian pose serta arsip per versi.

Narasi episode ini memakai suara Puck di Gemini 3.8 Flash TTS lewat Google AI Studio. Untuk memulai dari naskah asli, ikuti [langkah rekaman dan penyelarasan](skills/animaker-2d/assets/observatorium/README.md#tutur). Setelah pencampuran, `npm run dengar` membuat pemutar lokal untuk 107 sambungan. Jangan unggah rekaman pribadi ke Git.

## Coba demo klasik

**Bagaimana dua bayangan bisa mengukur keliling Bumi?** Demo orisinal berdurasi **3 menit 26 detik**. Dua pengamat mengukur di halaman masing-masing. Hasilnya dibawa ke penampang Bumi, peta, dan satu putaran penuh. Ada latihan singkat dengan angka baru sebelum penonton kembali ke tongkat pembuka.

[Tonton atau unduh demo](demo/dua-bayangan.mp4) · [Takarir Indonesia](demo/dua-bayangan.srt) · [Lembar cuplikan](demo/lembar-cuplikan/lembar-01.jpg) · [Lembar pose karakter](demo/lembar-pose-karakter.png) · [Laporan QA](demo/qa.md)

## Pasang skill

```sh
npx skills add DafisNadhifSaputra/Animaker-2D --skill animaker-2d
```

Pilih coding agent saat diminta. Antigravity, Codex, Claude Code, Cursor, dan GitHub Copilot memakai folder skill yang sama. Jika agen belum punya fitur pemasangan, buka [SKILL.md](skills/animaker-2d/SKILL.md) dan minta agen membaca berkas itu beserta rujukannya. [Dokumentasi Agent Skills](https://agentskills.io/specification) · [CLI pemasangan](https://github.com/vercel-labs/skills)

| Host | Jalur plugin native |
| --- | --- |
| Antigravity | Dari salinan repo, gunakan `agy plugin install .` untuk paket [plugin.json](plugin.json). |
| Codex | Buka repo sebagai proyek. Paket terdaftar dalam marketplace repo `animaker-2d-marketplace`. |
| Claude Code | Jalankan `/plugin marketplace add DafisNadhifSaputra/Animaker-2D` lalu `/plugin install animaker-2d@animaker-2d-marketplace`. |

## Bikin episode dengan starter klasik

> Gunakan skill animaker-2d untuk membuat penjelasan 75 detik tentang cara kerja rem sepeda. Penontonnya siswa SMP. Buat karakter menarik tuas, perlihatkan kontak kampas dengan pelek, lalu jelaskan bagaimana geraknya melambat. Pakai palet dan ilustrasi orisinal. Mulai dari naskah bersumber dan animatic.

Kalau memakai salinan repo, buat proyek kerja dengan perintah berikut dari root. Ketika skill dipasang lewat CLI, gunakan `scripts/init.mjs` dari folder skill yang terpasang.

```sh
node skills/animaker-2d/scripts/init.mjs episode-pertama
cd episode-pertama
npm ci
npm run studio
```

Susun alur tutur dan pasangkan kata kunci dengan aksi dalam [panduan naskah dan papan adegan](skills/animaker-2d/references/naskah-dan-papan-adegan.md). Masukkan WAV dan cue sesuai [kontrak proyek](skills/animaker-2d/references/kontrak-proyek.md). Buat preview 360p sebelum merender master 1080p60 secara lokal atau di CPU Modal. [Jalur render Modal](skills/animaker-2d/references/produksi-modal.md)

Buka komposisi `CharacterCheck` di Studio sebelum menyebar satu karakter ke banyak shot. Putar pose diam, profil langkah, genggaman, dan telunjuk dari dua arah. Gunakan satu definisi rig per tokoh. `pose.hand` memberi titik kontak prop atau ujung telunjuk dalam koordinat panggung.

## Dasar desain dan aset

Demo mengaitkan satu benda dengan cara menghitung keliling. Keputusan naskah, adegan, serta titik peninjauan ada di [panduan naskah dan papan adegan](skills/animaker-2d/references/naskah-dan-papan-adegan.md), [panduan penyutradaraan](skills/animaker-2d/references/penyutradaraan.md), dan [laporan QA](demo/qa.md). Teknik yang diadaptasi, tautan sumber, dan ketentuan lisensinya tercatat dalam panduan.

Kode, panduan, dan aset orisinal memakai [MIT](LICENSE). [Kredit demo](skills/animaker-2d/assets/starter/KREDIT.md) memuat asal suara dan data peta.

## Pengujian Cakrawala dan Observatorium

- Dua proyek hasil instalasi bersih memakai mesin yang sama. Uji 7.200 posisi memeriksa titik genggaman dan batas meja untuk tiga benda, empat ukuran, dan dua arah. Saat 30 pose dirender dalam urutan terbalik, gambarnya tetap sama.
- Di mesin uji yang sama, kedua proyek menghasilkan MP4 identik untuk gerak `pindah/gelas` sepanjang 300 frame pada 640 × 360. Untuk membandingkan ulang, jalankan perintah render gelas di keduanya dan cocokkan SHA-256. Versi FFmpeg atau lingkungan yang berbeda bisa menghasilkan berkas berbeda.
- Cakrawala memeriksa 119 ID dan Observatorium memeriksa 167 ID.

- Uji rig mencakup 1.201 fase gerak dan pemutaran acak. Angka tersebut mengukur cakupan uji. Tinjau juga gerak dan bunyi di pemutar, terutama kontak tangan, kaki tumpu dan pergantian adegan.

- Pemasangan dari sumber bersih memakai CLI Agent Skills untuk Codex, Antigravity, Cursor, GitHub Copilot dan Claude Code. Uji ini memeriksa salinan skill dan pembuatan kedua jenis proyek. Aktivasi plugin native di setiap aplikasi belum diuji.
- Proyek baru lulus instalasi dependensi, pemeriksaan TypeScript, linimasa, tes kamera, gerak, geometri, QA awal, ekspor gambar dan render 120 frame pada 640×360. Folder yang berisi pekerjaan ditolak oleh pembuat proyek.
- Master produksi diperiksa terpisah. Video acuan memuat 43.762 frame. QA memeriksa jarak timestamp, paket audio dan 215 takarir. Lembar tinjauan menautkan 324 titik ke pemutar lokal. Gunakan gambar untuk meninjau keputusan artistik dan dengarkan juga audio pada kecepatan normal.

## Pengujian starter klasik

- Pemasangan Agent Skills diuji dari paket bersih dengan target Antigravity, Codex, Cursor, GitHub Copilot, dan Claude Code. Proyek yang dibuat dari skill terpasang berhasil memasang dependensi dan menjalankan tes serta QA linimasa. Paket native disediakan sesuai format tiap host. Manifest Antigravity divalidasi dengan skema resmi. Aktivasi plugin native di aplikasi masing-masing perlu diuji pada instalasi pengguna.
- Uji independen dengan topik rem sepeda menghasilkan rangkaian cuplikan 360p dari proyek baru. Uji visual mengikuti tangan yang menarik tuas, kabel, kampas, dan perubahan putaran roda.
- Tes linimasa 12 menit mencakup sambungan bab dan offset narasi. Tes negatif menolak shot yang hanya berisi zoom dan pergantian teks.
- Tes karakter memeriksa pijakan dan sudut sepatu saat melangkah pada tiga skala dan dua arah, perubahan profil ketika berjalan, serta ketepatan genggaman dan telunjuk. Lembar pose diproduksi dengan komposisi yang memakai rig demo.
- Uji diagram memeriksa hubungan antara sinar, tangen, sudut pusat, dan jumlah busur. Catatan QA memuat pemeriksaan peta, ruang takarir, serta bunyi kayu pada frame kontak. [Laporan QA demo](demo/qa.md)
- Master demo berisi 12.344 frame pada 1080p60, dengan durasi 3:25,733. Delapan shot dirender di CPU Modal. QA memeriksa setiap timestamp frame, WAV, takarir, dan rentang cue yang dipasangkan dengan aksi.
