# Animaker 2D

Agent Skill untuk membuat video edukasi Indonesia dengan Remotion. Mulai dari pertanyaan yang bisa dijawab lewat aksi karakter, lalu susun naskah, peta atau diagram, animatic bersuara, dan hasil render. Cocok untuk sejarah, sains, dan matematika.

## Coba demo

**Bagaimana dua bayangan bisa mengukur keliling Bumi?** Dua pengamat mengukur di halaman masing-masing, lalu membawa hasilnya ke penampang, peta, dan satu putaran penuh.

[Tonton atau unduh demo](demo/dua-bayangan.mp4) · [Takarir Indonesia](demo/dua-bayangan.srt) · [Lembar cuplikan](demo/lembar-cuplikan.jpg) · [Lembar pose karakter](demo/lembar-pose-karakter.png) · [Laporan QA](demo/qa.md)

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

Masukkan narasi WAV dan cue adegan sesuai [kontrak proyek](skills/animaker-2d/references/kontrak-proyek.md). Preview tersedia pada 360p. Master 1080p60 dapat dirender lokal atau di CPU Modal. [Jalur render Modal](skills/animaker-2d/references/produksi-modal.md)

Buka komposisi `CharacterCheck` di Studio sebelum menyebar satu karakter ke banyak shot. Putar pose diam, profil langkah, genggaman, dan telunjuk dari dua arah. Gunakan satu definisi rig per tokoh. `pose.hand` memberi titik kontak prop atau ujung telunjuk dalam koordinat panggung.

## Dasar desain dan aset

[Studi semua delapan video](skills/animaker-2d/references/studi-referensi.md) menguraikan keputusan adegan dengan penanda waktu. [Panduan penyutradaraan](skills/animaker-2d/references/penyutradaraan.md) menghubungkan temuan dengan riset animasi, pembelajaran multimedia, dan uji pemahaman. Kerja editorial mengadaptasi Remotion, Humanizer, Humanizer ID, dan antislop.

Kode, panduan, dan aset orisinal memakai [MIT](LICENSE). [Kredit demo](skills/animaker-2d/assets/starter/KREDIT.md) memuat asal suara dan data peta. Video rujukan tetap berada di folder privat pengguna.

## Pengujian

- Pemasangan Agent Skills diuji dari paket bersih dengan target Antigravity, Codex, Cursor, GitHub Copilot, dan Claude Code. Proyek yang dibuat dari skill terpasang berhasil memasang dependensi dan menjalankan tes serta QA linimasa. Paket native disediakan sesuai format tiap host. Manifest Antigravity divalidasi dengan skema resmi. Aktivasi plugin native di aplikasi masing-masing perlu diuji pada instalasi pengguna.
- Uji independen dengan topik rem sepeda menghasilkan rangkaian cuplikan 360p dari proyek baru. Uji visual mengikuti tangan yang menarik tuas, kabel, kampas, dan perubahan putaran roda.
- Tes linimasa 12 menit mencakup sambungan bab dan offset narasi. Tes negatif menolak shot yang hanya berisi zoom dan pergantian teks.
- Tes karakter memeriksa pijakan dan sudut sepatu saat melangkah pada tiga skala dan dua arah, perubahan profil ketika berjalan, serta ketepatan genggaman dan telunjuk. Lembar pose diproduksi dengan komposisi yang memakai rig demo.
- Uji diagram memeriksa hubungan antara sinar, tangen, sudut pusat, dan jumlah busur. Catatan QA memuat pemeriksaan peta, ruang takarir, serta bunyi kayu pada frame kontak. [Laporan QA demo](demo/qa.md)
- Master demo 75 detik berisi 4.500 frame pada 1080p60. Keenam shot dirender di CPU Modal dan diperiksa pada tingkat frame.
