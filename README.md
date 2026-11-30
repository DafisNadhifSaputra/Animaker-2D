# Animaker 2D

Agent Skill untuk membuat video edukasi Indonesia dengan Remotion. Mulai dari pertanyaan yang bisa dijawab lewat aksi karakter, lalu susun naskah, peta atau diagram, animatic bersuara, dan hasil render. Cocok untuk sejarah, sains, dan matematika.

## Coba demo

**Bagaimana dua bayangan bisa mengukur keliling Bumi?** Demo orisinal berdurasi **3 menit 26 detik**. Eratosthenes memeriksa bayangan di Aleksandria. Di Syene, seorang pengamat dalam peragaan mendapatkan hasil yang berbeda. Panjang bayangan mengantar penonton ke segitiga, peta modern, dan satu potongan keliling Bumi. Ada jeda untuk mencoba angka baru sebelum kembali ke ujung bayangan.

[Tonton atau unduh demo](demo/dua-bayangan.mp4) · [Takarir Indonesia](demo/dua-bayangan.srt) · [Lembar cuplikan](demo/lembar-cuplikan/lembar-01.jpg) · [Uji wajah dan kerumunan](demo/uji-wajah-dan-kerumunan.mp4) · [Lembar pose karakter](demo/lembar-pose-karakter.png) · [Laporan QA](demo/qa.md)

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

## Bikin episode

> Gunakan skill animaker-2d untuk membuat penjelasan 75 detik tentang cara kerja rem sepeda. Penontonnya siswa SMP. Buat karakter menarik tuas, perlihatkan kontak kampas dengan pelek, lalu jelaskan bagaimana geraknya melambat. Pakai palet dan ilustrasi orisinal. Mulai dari naskah bersumber dan animatic.

Kalau memakai salinan repo, buat proyek kerja dengan perintah berikut dari root. Ketika skill dipasang lewat CLI, gunakan `scripts/init.mjs` dari folder skill yang terpasang.

```sh
node skills/animaker-2d/scripts/init.mjs episode-pertama
cd episode-pertama
npm ci
npm run studio
```

Susun alur tutur dan pasangkan kata kunci dengan aksi dalam [panduan naskah dan papan adegan](skills/animaker-2d/references/naskah-dan-papan-adegan.md). Untuk sintesis narasi di Modal, starter menyediakan VoxCPM2 serta penyelarasan kata dengan Whisper large-v3-turbo dan stable-ts. Masukkan WAV dan cue sesuai [kontrak proyek](skills/animaker-2d/references/kontrak-proyek.md). Buat preview 360p sebelum merender master 1080p60. [Jalur produksi suara dan gambar](skills/animaker-2d/references/produksi-modal.md)

Buka komposisi `CharacterCheck` di Studio sebelum menyebar satu karakter ke banyak shot. Putar pose diam, profil langkah, genggaman, dan telunjuk dari dua arah. Gunakan satu definisi rig per tokoh. `pose.hand` memberi titik kontak prop atau ujung telunjuk dalam koordinat panggung.

`HeadTurnCheck` memperlihatkan perubahan wajah dari tampak depan ke profil. Untuk shot ramai, gunakan `Crowd` bagi figur latar dan rig `Character` bagi tokoh yang memegang peran. `CrowdCheck` memperagakan satu tokoh utama di depan 120 figur dengan posisi serta waktu reaksi yang berbeda.

## Dasar desain dan aset

Demo mengaitkan satu benda dengan cara menghitung keliling. Keputusan naskah, adegan, serta titik peninjauan ada di [panduan naskah dan papan adegan](skills/animaker-2d/references/naskah-dan-papan-adegan.md), [panduan penyutradaraan](skills/animaker-2d/references/penyutradaraan.md), dan [laporan QA](demo/qa.md). Teknik yang diadaptasi, tautan sumber, dan ketentuan lisensinya tercatat dalam panduan.

Kode, panduan, dan aset orisinal memakai [MIT](LICENSE). [Kredit demo](skills/animaker-2d/assets/starter/KREDIT.md) memuat asal suara dan data peta.

## Pengujian

- Pemasangan Agent Skills diuji dari paket bersih dengan target Antigravity, Codex, Cursor, GitHub Copilot, dan Claude Code. Proyek yang dibuat dari skill terpasang berhasil memasang dependensi dan menjalankan tes serta QA linimasa. Paket native disediakan sesuai format tiap host. Manifest Antigravity divalidasi dengan skema resmi. Aktivasi plugin native di aplikasi masing-masing perlu diuji pada instalasi pengguna.
- Uji rem sepeda dari proyek baru merender 630 frame pada 360p60 dengan narasi dan takarir. Uji visual mengikuti tangan yang menarik tuas, kabel, kampas, dan perubahan putaran roda.
- Tes linimasa 12 menit mencakup sambungan bab dan offset narasi. Tes negatif menolak shot yang hanya berisi zoom dan pergantian teks.
- Tes karakter memeriksa pijakan dan sudut sepatu saat melangkah pada tiga skala dan dua arah, peralihan antara tampak depan dan profil, serta ketepatan genggaman dan telunjuk. Lembar pose memakai rig yang sama dengan demo.
- Uji diagram memeriksa hubungan antara sinar, tangen, sudut pusat, dan jumlah busur. Catatan QA memuat pemeriksaan peta, ruang takarir, serta bunyi kayu pada frame kontak. [Laporan QA demo](demo/qa.md)
- Master demo berisi 12.344 frame pada 1080p60, dengan durasi 3:25,733. CPU Modal menjalankan render. QA membaca semua frame dan audio, memeriksa waktu frame dan cue, serta menandai rentang dengan sedikit perubahan gambar untuk peninjauan. Tonton master utuh untuk menilai akting, kejelasan narasi, dan kesinambungan.
