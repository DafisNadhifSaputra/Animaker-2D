# Menyutradarai explainer edukasi 2D

| Temuan | Keputusan saat membuat shot | Cara menilai |
| --- | --- | --- |
| *Staging*, antisipasi, timing, dan aksi susulan membantu penonton membaca niat serta bobot tindakan. Prinsipnya berasal dari animasi karakter. [Lasseter, SIGGRAPH 1987](https://users.cs.northwestern.edu/~animation/Lasseter_1987.pdf) | Letakkan aksi penting di bidang yang bersih. Gambar pose sebelum menyentuh, saat kontak, dan saat benda merespons. Selaraskan badan dan telapak. | Matikan suara. Minta penonton menunjuk kapan benda mulai bergerak dan siapa yang menggerakkannya. |
| Pada riset multimedia, narasi dan gambar membantu penonton membangun model mental ketika informasi terkait diberikan berdekatan. Penambahan materi yang tak relevan menambah beban. [Mayer & Moreno 2003](https://doi.org/10.1207/S15326985EP3801_6) | Singkirkan teks yang mengulang kalimat narator. Warnai garis yang dibahas dan tampilkan label dekat objek pada saat yang sama. Bagi proses menjadi tahap bermakna. | Setelah melihat shot, penonton harus bisa menjelaskan penyebab hasilnya dan menerapkannya pada satu contoh baru. |
| Sudut pandang, komposisi, skala, dan orientasi merupakan bahasa cerita. Urutkan kejadian dengan akibat yang bisa dilihat. [Pixar in a Box](https://www.khanacademy.org/humanities/hass-storytelling/storytelling-pixar-in-a-box/ah-piab-story-structure) | Mulai pada tindakan atau pertanyaan. Beri kemiripan bentuk, arah, atau warna di kedua sisi cut ketika pindah ke diagram. Kembali ke benda pembuka saat jawaban terbentuk. | Putar dengan suara dan tanpa suara. Pada setiap cut, periksa apakah mata mendarat pada objek terkait. |
| Animasi Remotion mengikuti frame dan konfigurasi komposisi. [Dokumentasi Remotion](https://www.remotion.dev/docs/animating-properties) | Pakai `useCurrentFrame()`, `interpolate()`, `spring()`, dan `Sequence`. Atur sumber daya dari berkas proyek. Simpan angka dan label rumus di lapisan yang mudah diubah. | Bandingkan frame yang sama dari dua render, dan cek sambungan dua shot. |
| YouTube Studio memperlihatkan intro, puncak, dan penurunan perhatian dari pengamatan penonton. [YouTube Analytics](https://support.google.com/youtube/answer/9314415) | Setelah ada penayangan, periksa penurunan perhatian berulang pada pembuka, angka, atau transisi tertentu. Perbaiki shot berdasarkan isi dan temuan observasi. | Sebelum publikasi, gunakan uji pemahaman kecil. Retensi dan pemahaman dilaporkan sebagai ukuran yang berbeda. |

Rentang 2–4 detik adalah standar kerja Animaker untuk memeriksa perubahan perhatian. Riset pembelajaran di atas mendukung pengurutan dan pengarahan fokus. Rentang angka itu dipilih untuk workflow video, bukan hasil uji yang menjamin pemahaman atau retensi.

## Keputusan sebelum membuat gambar

1. Tulis jawaban video dalam satu kalimat, lalu tentukan apa yang berubah di layar agar jawaban itu bisa dipercaya. Untuk rumus, mulai dengan objek atau hubungan ruang. Untuk peristiwa sejarah, tentukan waktu, tempat, dan batas bukti.
2. Isi pertanyaan, sumber, naskah, cue, dan tahap visual di kontrak proyek. Minta peninjauan fakta yang masih meragukan sebelum memoles narasi atau mengunci takarir.
3. Tentukan karakter dan bentuk yang khas untuk episode. Untuk demo, siluet Mira dan Arif, arsitektur berpasir, aksen koral, serta lingkaran gelap membentuk identitas. Saat pakai peta atau ilustrasi baru, uji apakah garis konseptual tetap mudah diikuti.
4. Buat animatic bersuara dengan ketukan narasi dan bunyi penting. Cek di kecepatan 1×, dari preview 360p. Ulangi bagian yang gagal sebelum merender episode utuh.

## Penyuntingan narasi dan suara

- Baca naskah lisan dengan kecepatan normal. Pindahkan informasi latar yang tidak dibutuhkan, pakai kata kerja konkret, dan jawab pertanyaan ketika penonton sudah melihat petunjuknya. Jaga ragam tutur tanpa meratakan semua kalimat. Prinsip ritmenya diadaptasi dari [Humanizer](https://github.com/blader/humanizer).
- Simpan `spoken` dan `caption`. Contohnya `tujuh koma dua derajat` dibaca, sedangkan `7,2°` tampil di diagram dan takarir. Gunakan satuan, nilai, rentang, dan modalitas yang sama. Tandai fakta yang perlu konfirmasi. Prinsip penyuntingan dan integritas data diadaptasi dari [Humanizer ID](https://github.com/apissaj/humanizer-id).
- Petakan *cue* narasi ke gerak, ruang kosong di antara frasa, dan SFX. Simpan musik pada tingkat yang masih memberi ruang bagi konsonan. Gunakan bunyi untuk dampak atau perpindahan fokus yang terdengar di adegan.

## Jaga bentuk karakter antarshot

1. Kunci satu siluet rambut, satu bentuk wajah, warna dasar, dan proporsi untuk tiap tokoh. Pakai satu definisi `Actor` di `src/art/rig.tsx`, lalu atur `scale`, `facing`, dan pose pada tiap shot. Masukkan definisi yang sama ke dua slot `checkedActors` di `CharacterCheck.tsx` untuk membandingkan pose di Studio.
2. Jadikan berdiri tegak sebagai pose awal. Mata dapat bergerak sedikit sebelum kepala mengarah. Gunakan tekukan lutut saat ada alasan fisik, seperti mengangkat kaki atau merendah untuk melihat benda. Gunakan pose dan ekspresi yang dapat dikenali pada 360p.
3. Masukkan titik `reach` dalam koordinat panggung dan gunakan `reachWeight` untuk masuk atau keluar dari gestur secara bertahap. Gambar benda yang dipegang dari `pose.hand` sampai jari melepaskan. Setelah tongkat menapak, pertahankan titik tancap dan biarkan tangan bergerak sendiri.
4. Tinjau minimal awal, tengah, dan akhir satu langkah, lalu frame sebelum, saat, dan sesudah kontak. Periksa mata, mulut, bahu, kedua telapak, dan posisi benda. Untuk narator di luar layar, pilih reaksi mata dan tubuh. Masukkan amplitudo pada `speech` saat tokoh di layar mengucapkan kalimatnya.

## Gerbang kualitas

- **Fungsi visual.** Catat alasan satu fokus per beat. Hilangkan panel, ikon, badge, sapuan, dan gerak yang tujuannya sekadar mengisi halaman. Prinsip tujuan visual dan pemeriksaan sebelum kirim diadaptasi dari [antislop](https://github.com/miqdadbadjuber/anti-slop).
- **Akting.** Telapak tetap di tanah selama menapak dan tangan bertemu benda pada titik kontak. Tokoh tetap dikenali dari siluet dan palet ketika kamera atau arah pandang berubah. Cek awal, tengah, dan akhir aksi pada komposisi episode.
- **Ketepatan.** Uji arah panah, sudut, satuan, peta, pengecualian, dan posisi label. Hubungkan setiap klaim utama ke sumber. Pada demo, 800 km adalah contoh dan 40.000 km adalah hasil perkiraan.
- **Keterbacaan.** Lihat lembar cuplikan dan putar adegan tanpa suara, lalu pakai suara. Periksa apakah tindakan, angka, dan label terbaca pada 360p. Beberapa jeda yang disengaja bisa lebih baik daripada memotong penjelasan terlalu cepat.
- **Pemahaman.** Tanyakan dua hal setelah satu kali putar. Untuk demo, “Mengapa panjang bayangannya berbeda?” dan “Kalau satu busur 9° dan panjangnya 1.000 km, bagaimana mencari kelilingnya?” Nilai jawaban sebelum mengklaim peningkatan terhadap referensi.
- **Hak pakai.** Cocokkan daftar aset dengan isi hasil render. Ikuti [kredit dan kebijakan aset](kredit.md). Lembar cuplikan yang dibagikan harus diambil dari episode yang baru dibuat.
