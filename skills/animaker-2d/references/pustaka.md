# Pustaka produksi yang bisa dipakai ulang

## Mulai dari keputusan tokoh

Tokoh membawa peti karena ingin memindahkan barang ke dermaga. Setelah peti menyentuh tanah, barulah tali kendur. Penonton bisa menebak apa yang akan terjadi, lalu memeriksa tebakannya. Kalau satu properti bisa dihapus tanpa mengubah tindakan, tempat, lelucon atau bukti, coba lihat versi tanpanya.

Sebelum menggambar, tulis satu baris per tindakan. Contohnya, “Seorang anak menandai ujung bayangan. Begitu dia kembali melihat meja, bayangan memendek. Garis tintanya masih di situ.” Pisahkan gerak yang harus terlihat dari kalimat yang harus didengar. Tandai titik kontak, kata pemicu, bunyi, serta apa yang tertinggal di akhir shot.

Periksa tiga hal berikut pada setiap bab.

- **Tujuan.** Apa yang dicoba tokoh? Mengapa penonton perlu tahu hasilnya? Apa yang bisa mereka tebak?
- **Bukti.** Tunjukkan perubahan sebelum memberinya nama. Bila angka muncul, kedua ujung jarak atau dua besaran pembanding harus bisa ditemukan kembali.
- **Irama.** Mulai dengan jarak 2–4 detik antara perubahan bermakna. Beri waktu ekstra bila penonton perlu menelusuri peta atau menghitung. Pastikan ada alasan yang bisa dijelaskan. Kedip, zoom, goyangan daun dan teks berganti saja tidak cukup.

Gunakan prinsip koherensi, penandaan dan kedekatan waktu dari [Fiorella dan Mayer](https://doi.org/10.1017/9781108894333.019) untuk menguji apakah penonton mendapat petunjuk yang dibutuhkan tepat waktu. Angka 2–4 detik adalah titik awal penyutradaraan di kit ini. Sesuaikan dengan adegan.

## Ambil bagian yang tepat

Dari direktori skill, buat proyek sekali dengan `node scripts/init.mjs cerita-baru --observatorium`. Di proyek itu jalankan `npm ci`, `npm run katalog` dan `npm run studio`. Buka `out/katalog/index.html` di peramban, atau baca `out/katalog/index.json` dari agen. Pilih komposisi `Koleksi` dan isi prop `id`. [calculateMetadata](https://www.remotion.dev/docs/calculate-metadata) menyesuaikan durasi dengan pilihan. Gunakan `Observatorium` untuk film.

| Kebutuhan | ID contoh | Pemakaian |
| --- | --- | --- |
| Identitas tetap | `tokoh/papirus` | Gunakan `pemeran.papirus` pada `Person` dan `Walker`. Tentukan busana, tempat, masa, arah dan benda bawaan di awal. |
| Gerak lepas | `pose/wonder`, `jalan/kiri`, `bawa/scroll` | Bandingkan siluet tenang, puncak dan pelepasan. |
| Benda | `benda/peti`, `benda/kendi`, `benda/jeruk` | Pasang titik tengah alas peti dan kendi di penopang. Putar jeruk pada pusatnya. |
| Dunia | `latar/siang`, `latar/tepi`, `satwa/kucing` | Tentukan arah angin, cahaya, jarak ke kamera dan bidang tumpu. |
| Aksi utuh | `aksi/bongkar`, `aksi/meja` | Salin prinsip kontak atau urutan sebab dan akibat. Sesuaikan tempat dan motivasinya. |
| Pembuktian | `ukur/meridian`, `ukur/tuas` | Pakai satu fungsi geometri untuk benda, titik, label dan pengujian. |
| Shot acuan | `shot/warung-1` | Putar di `Koleksi`. Untuk mengutip shot utuh dari kode, gunakan `Kartu` dalam komposisi terpisah. |

Semua koordinat di bawah memakai SVG 960 × 540, sumbu y ke bawah, 60 fps. Nomor frame untuk elemen mulai dari nol dan berakhir satu sebelum panjang. `Elemen` dari `src/elemen.tsx` menggambar satu preset, tanpa latar otomatis. Panggil di dalam SVG yang sudah memiliki satu `Defs`. Hindari mengimpor `Kartu` atau `Frame` ke dalam adegan milik film yang sama karena akan terjadi rekursi. Untuk menyusun ulang properti dengan ukuran atau titik pijak khusus, pakai komponen aslinya.

```tsx
// src/Perjalanan.tsx · masukkan di dalam Story untuk shot pilihan.
import { Person, Walker } from './pemain'
import { pemeran } from './elemen'
import { Peti, Kendi } from './pelabuhan'
import { Town } from './kota'
import { e, type Shot } from './panggung'

export function Perjalanan({ t, u, clock }: Shot) {
  return <>
    <Town t={clock} ancient />
    <Peti x={690} y={450} />
    <Kendi x={690} y={378} s={0.83} />
    <Person id={pemeran.ombak} t={clock} x={808} y={450} dir={-1}
      pose="point" turn={0.72} action={e(u, 0.24, 0.47)} />
    <Walker id={pemeran.papirus} t={t} x={65} y={497} s={1.25}
      speed={52} prop="scroll" />
  </>
}
```

Batas contoh di atas sekitar tujuh detik agar pejalan belum melewati peti. Untuk mengganti lama jalan, tentukan lintasan dari posisi awal dan akhir. Jika langkah dipercepat, hitung kembali langkah dari jarak tempuh. Satu kali melangkah dengan kaki yang sama menempuh 58 unit lokal. `Walker` mengalikan jarak dengan skala dan arah. Untuk berhenti, gunakan `tiba` di `src/pelabuhan.tsx`. Gunakan waktu global `clock` untuk angin, arus dan napas yang melintasi cut. Pakai waktu lokal `t` untuk aksi baru. Dalam animasi yang berlanjut ke shot berikut, hitung fase dari satu waktu mulai yang disimpan.

### Wajah, tangan, kaki dan kerumunan

- `wajah` menggeser mata, mulut, pipi dan telinga menurut satu putaran. Saat profil, mata jauh tertutup. Gunakan `dir` untuk arah badan dan `turn` antara 0 dan 1 untuk putaran kepala. Saat berjalan, biarkan arah profil mengikuti jalur. Bila melirik, tetapkan apa yang dilihat dan kapan pandangan kembali.
- `pin.at` adalah koordinat dunia sebelum kamera. Pakai `keTangan` untuk mengembalikannya ke koordinat tokoh dan `keDunia` untuk mengecek hasil. Dekatkan badan bila target terlalu jauh. Cek bahu, siku dan arah genggaman selama pelepasan. `gores` mengubah satu lintasan menjadi titik tangan, ujung pena, dan jejak di meja.
- Saat telapak menapak, posisinya terhadap tanah tetap. Saat terangkat, periksa lutut, tumit dan jari. Lihat contoh [Animation Mentor tentang karakter langkah](https://www.animationmentor.com/blog/tutorial-animating-sneak-walk-cycle-with-personality/). Periksa arah ayunan tangan berlawanan dengan kaki di sisi yang sama. Saat membawa barang, berat dan posisi barang menentukan ayunan.
- Di kerumunan, beri tiap kelompok pekerjaan, jalur dan waktu kedatangan. Tempatkan orang jauh lebih kecil dan lebih tinggi di bidang tanah. Hindari pasangan berjalan tembus, dua siluet berhimpit terlalu lama, properti modern di masa lampau, dan semua orang menoleh pada frame yang sama.
- Untuk setiap tokoh utama simpan peran, ID, warna, arah, tinggi relatif, benda bawaan, tempat masuk dan tujuan keluar. Untuk variasi baru, tambahkan ID di akhir daftar. Pertahankan nomor pemain lama. Nama peran mengunci tampilan. Periksa kecocokan sejarah dan konteks secara terpisah.

### Reaksi yang punya sebab

Putar adegan tanpa suara. Jika tidak jelas apa yang dilihat tokoh, beri petunjuk lewat arah mata atau letak benda. Gerakan ini opsional. Saat orang sedang mengamati hasil hitungan, diam sering lebih wajar.

```tsx
import { menoleh } from './gerak'
import { Person } from './pemain'
import type { Shot } from './panggung'

export function Perhatikan({ q }: { q: Shot }) {
  // Perubahan muncul di bawah garis mata saat kata pemicu terdengar.
  const sejak = q.t - q.h * q.seconds
  return <Person id={2} t={q.clock} x={304} y={460} s={1.6}
    pose="wonder" turn={0.48} action={0.52}
    tanggap={menoleh(sejak, 1, 0.76)} />
}
```

`menoleh(detikSejakPemicu, arahVertikal, intensitas)` menggerakkan tatapan, dagu, alis dan bahu bergantian. Gunakan −1 untuk atas dan 1 untuk bawah. `dir` tetap menentukan sisi tubuh. Pakai `q.clock` untuk napas dan kedip. Jika reaksi melewati cut, ambil selisih `q.clock` terhadap waktu pemicu absolut di kedua shot. Jangan mulai ulang tangan dan arah mata saat baru berpindah kalimat. Saat berjalan, arah mengikuti langkah. Berhenti dulu bila tokoh perlu menengok.

Untuk mengecek rasa tutur, dengarkan satu pertanyaan beserta kalimat sebelum dan sesudahnya. Apakah kamu sempat melihat buktinya? Kalau sudah, jangan tambah jeda. Kalau angka kedua menyusul sebelum kamu sempat membandingkan, tahan gambar dan periksa rekamannya. Ulangi sekali tanpa audio. Perhatikan apa yang berubah dan kapan tokoh menyadarinya.

### Bukti melalui benda

`ukur/tuas` menggunakan peti dan kendi dari pelabuhan. Misalkan berat wadah penyangga diabaikan dan batang seimbang di tengah. Kendi 1 kg digantung dua satuan dari poros. Geser peti 2 kg dari dua satuan ke satu satuan. Kedua momen setimbang karena 1 × 2 = 2 × 1 pada gravitasi yang sama. Kedua beban menggantung vertikal. Kemiringan sebelum setimbang adalah peragaan dengan sudut terbatas. Jangan mengambil percepatan atau waktu osilasi dari gambar ini. Dasar fisika dapat dilihat di [OpenStax, contoh kesetimbangan statis](https://openstax.org/books/university-physics-volume-1/pages/12-2-examples-of-static-equilibrium).

Contoh kalimat untuk mencoba pembawaan lisan, “Coba tebak, yang mana yang turun? Nah, petinya dua kali lebih berat. Sekarang kita geser sedikit. Lho, sekarang sejajar? Perhatiin jaraknya ke tengah.” Hindari meniru pembuka atau slogan kanal tertentu. Baca keras dan ubah kalimat bila terdengar seperti membaca soal.

## Periksa sebelum dipakai lagi

1. Jalankan `npm test`, lalu `npm run pose -- warung-1 kota-2 ruas-2 hasil-3`. Ganti ID jika menulis episode lain. Lihat awal, tengah, akhir, dan tiga frame di kedua sisi pemicu. Buka `out/pose/index.json`. Tambahkan frame yang tepat untuk sentuhan yang jatuh di luar pemicu tutur.
2. Render gerak pendek pada 360p. Contoh `npm run render -- 0 480 out/tuas.mp4 640 ukur/tuas`. Putar normal, matikan suara, lalu putar ulang dengan suara. Tanyakan pada penonton apa yang berubah sebelum menunjukkan angkanya. Koreksi dulu bila jawabannya keliru.
3. Dengarkan kalimat dari satu bab ke bab berikutnya. `npm run dengar` memerlukan campuran pribadi. Di `out/dengar.html`, bandingkan tiap sambungan dengan pembuka. Unduh keputusan sebelum menutup. Ambil ulang sesi terkait jika perubahan timbre mencolok. Selaraskan kembali seluruh waktu yang terdampak. Jangan meratakan semua jeda atau nada demi mengejar angka.
4. Jalankan pemeriksaan master dalam README. Buka semua peringatan, termasuk gerak kecil. Catat apa yang masih berjalan di dalamnya, apakah informasi perlu ditahan dan apakah alasan itu terdengar pada kalimat yang tepat. Tes program tidak menilai selera atau membuktikan kealamian.

## Menambah aset dan menerbitkan versi

Simpan sumber orisinal di `src`, daftarkan satu contoh yang bisa dimainkan di `src/elemen.tsx`, lalu tambah tes pada `scripts/pustaka.tsx`. `src/kontrak-v0.4.json` adalah patokan kompatibilitas rilis awal pustaka. Jangan mengubah patokan untuk menyembunyikan ID yang hilang. Untuk perubahan tak kompatibel, beri ID baru, simpan alias lama dan jelaskan migrasinya. Saat mengubah gambar, periksa juga shot yang memakai komponen itu. Setiap perubahan perlu catatan tentang apa yang berubah, alasan, dan cara mengujinya.

Jalankan `npm run kunci` di proyek saat versi disetujui. Alat membuat arsip baru menurut hash di `out/arsip`. `npm run cek-kunci` membandingkan arsip terakhir dan sumber aktif. Untuk memeriksa versi lama saja, berikan foldernya sesudah `--`. Pulihkan dengan menyalin seluruh direktori arsip ke direktori baru, jalankan `npm run cek-kunci`, `npm ci`, lalu `npm test`. Arsip menyimpan kode, skrip, data, naskah, dependensi terkunci, versi alat dan sidik SHA-256. Simpan satu salinan di luar folder kerja. Versi FFmpeg, arsitektur CPU dan rasterizer bisa memengaruhi hasil enkode.

Untuk salinan pribadi dengan audio, jalankan `npm run kunci -- --audio` setelah menyiapkan `public/mix.m4a` dan `out/film.srt` dari master yang sudah diperiksa. Saat memulihkan, salin juga `public/mix.m4a` ke `out/mix.m4a` sebelum penggabungan. Arsip tidak menyimpan model, kunci layanan, WAV mentah, pengaturan akun, paket node_modules, potongan render atau master. Simpan rekaman mentah, sesi musik dan izin pemakaian secara pribadi. Jangan unggah arsip pribadi atau contoh dari pihak lain ke repositori. Tinjau sendiri setiap berkas baru di `src` dan `scripts`.

Dari root checkout lengkap, jalankan `node skills/animaker-2d/scripts/versi.mjs`. Bila akan merilis revisi, gunakan `--naik X.Y.Z` dengan versi yang lebih tinggi. Perintah menyelaraskan manifest, metadata skill, versi paket dan README. Periksa diff, perbarui catatan rilis, uji dari proyek bersih, lalu terbitkan tag baru setelah persetujuan pemilik. Jangan pindahkan tag lama. Perintah ini berjalan atas permintaan dan tidak menjadwalkan publikasi.
