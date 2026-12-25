# Dua hal yang kelihatan mirip

Sebelum memberi nama pada dua kejadian, cari gambar yang membuat orang bisa salah menebak. Pada fase Bulan dan gerhana, yang tampak mirip adalah sebagian permukaan Bulan yang gelap. Apa yang perlu diubah agar tepinya bisa dibedakan?

## Dari dugaan ke adegan

Tulis apa yang akan diamati, apa yang ditahan, dan satu perubahan yang bisa dilihat. Biarkan penonton menebak sebentar. Bila gambar sudah menjawab, narator cukup mengaitkan hasilnya dengan pertanyaan pertama.

| Ucapan contoh | Aksi | Yang perlu diperiksa |
| --- | --- | --- |
| “Kalau kita pindah ke sebelah sini, masih kelihatan setengah?” | Pindahkan titik pengamatan di sekitar bola yang disinari. | Arah datang cahaya tetap. Garis dari pengamat berakhir pada benda yang sama. |
| “Sekarang coba tunggu di situ.” | Hentikan gerak pengamat, lalu lewatkan penghalang di depan sumber cahaya. | Tepi bayangan mengikuti penghalang. Gerak kedua mulai setelah gerak pertama bisa dibaca. |
| “Nah, waktu gelapnya tinggal separuh, coba lihat garis di tengah.” | Pertahankan dua hasil di layar. | Pada fase setengah, batas terang dan gelap idealnya lurus. Pada gerhana sebagian, tepi umbra berbentuk busur. |

Sesuaikan contoh dengan gambar. Dalam model orbit, Bulan bergerak sementara pengamat berada di Bumi. Pada peragaan dengan lampu dan bola, pengamat boleh bergeser jika kamera memperlihatkan perpindahan tersebut. Jelaskan pergantian sudut pandang sebelum mengubah arti kiri dan kanan. Ambil satu gambar dari tiap sisi potongan. Periksa kesinambungan arah, titik sentuh tangan, posisi mata, warna benda dan arah datang cahaya.

### Contoh Remotion

Setelah inisialisasi dengan `--observatorium` atau `--cakrawala`, jalankan di dalam proyek.

```sh
npm ci
npm test
npm run studio
npm run render -- 0 720 out/dua-sisi.mp4 640 "@duasisi"
```

Pilih komposisi `DuaSisi` di Studio. Pratinjau mandiri berdurasi 12 detik, 60 fps, tanpa suara. Gunakan 1920 untuk lebar master. Keduanya mengambil gambar dari komponen yang sama. Ganti angka frame di `simulasi` dengan pemicu yang sudah dipetakan ke rekaman saat memasukkannya ke episode. Gerak awal menyoroti perubahan fase. Setelah bagian ini terbaca, umbra masuk dari kanan lalu keluar di sisi lain.

- `src/cahaya.ts` menghitung proporsi sisi terang dari sudut fase. `sisiMalam` mengembalikan path SVG untuk sisi malam. Sisi terang terletak di kanan. Nilai 0, 0,5, dan 1 ditangani khusus agar busur dengan jari-jari nol tidak terbalik.
- `umbra(r, R, jarak)` mengembalikan irisan dua cakram dengan pusat bayangan di kanan. Gunakan jarak mutlak. Cerminkan bentuk pada sumbu vertikal ketika pusat lewat ke kiri. Batasi pemakaiannya pada R ≥ r.
- `scripts/tes-cahaya.ts` membandingkan luas hasil raster dengan geometri, memeriksa arah lintasan, batas kecepatan dan jarak panah dari Bumi. Uji hitungan berjalan di seluruh frame. Uji raster berjalan tiap 15 frame dan di frame terakhir.

Gambar kecil di kiri adalah skema orbit yang dilihat dari atas. Gambar kecil di kanan adalah proyeksi pada bidang pandang. Kedua percobaan berlangsung pada waktu yang berbeda. Jarak, ukuran, dan waktu diperbesar untuk memperlihatkan mekanismenya. Warna gerhana, penumbra, dan hamburan atmosfer tidak dimodelkan. Untuk menjelaskan frekuensi gerhana, tambahkan tampak samping yang memperlihatkan kemiringan orbit. Periksa [fase Bulan menurut NASA](https://science.nasa.gov/moon/moon-phases/) dan [gerhana Bulan menurut NASA](https://science.nasa.gov/moon/eclipses/).

## Jika tangan, teks atau kamera menutupi petunjuk

Uji koordinat hasil transformasi. Contoh ini menyisakan bintang di panel kiri saat kepala bergerak. Tambahkan kotak dari properti, label, dan penanda yang berada di depan. Batasi rentang pada waktu penonton memang perlu melihat sasarannya.

```ts
import {cekArah, layar, sentuh} from './src/keterbacaan'
import {lebar} from './src/fokus'

const kiri = {x:0, y:0, lebar:480, tinggi:540}
cekArah(0,120,f=>({
  sasaran: layar(lebar,{x:336,y:165,lebar:30,tinggi:30}),
  penutup: [layar(lebar,{x:102+f/2,y:147,lebar:93,tinggi:118})]
}),kiri)

const frameKlik=sentuh(0,48,f=>[[Math.min(121+f*3,202),96],[202,96]],0,2)
```

Jika kamera bergerak, ganti `lebar` dengan keadaan kamera pada frame itu. Koordinat panel dan kotak harus memakai satu ruang layar. Hasil `sentuh` pada contoh adalah frame 27. Jari tiba pada frame itu dan tetap menyentuh sakelar pada frame 28. Gunakan `frameKlik / fps` untuk waktu bunyi. Atur satu frame untuk tumbukan cepat. Tes kotak dapat menandai ruang kosong di sudut objek miring. Periksa gambar aslinya sebelum mengubah pose. Jangan tambahkan objek yang sengaja bersentuhan ke daftar penutup.

## Periksa hasil sebelum dan sesudah revisi

Gunakan pertanyaan yang sama pada kedua suntingan. Misalnya, kapan penonton bisa menunjukkan benda yang menghalangi cahaya? Jika jawaban hanya terdengar dalam narasi, perbaiki adegan itu lebih dulu. Jika gambar sudah jelas, sisakan jeda. Jangan menggerakkan latar atau memotong kamera hanya untuk memperbesar skor.

Jalankan FFmpeg, ffprobe, Python dan NumPy secara lokal. Gunakan berkas analisis baru pada setiap percobaan.

```sh
python scripts/audit-ritme.py dulu.mp4 dulu.txt dulu.json
python scripts/audit-ritme.py kini.mp4 kini.txt kini.json
python scripts/cocokkan-bab.py dulu.json kini.json bab.json
python scripts/tes-bab.py
```

Isi `bab.json` dengan waktu mulai dalam detik. Gunakan peristiwa cerita yang sama meski naskah atau tempo berubah.

```json
[
  {"bab":"Pertanyaan", "dulu":0, "kini":0},
  {"bab":"Bola dipindah", "dulu":5.4, "kini":7.1},
  {"bab":"Bayangan melintas", "dulu":13, "kini":16.8}
]
```

`median` mengukur bagian gambar yang berubah antara sampel berjarak satu detik. `tanpaLonjakan` mengabaikan pasangan dengan perubahan di atas 45 persen. Ambang itu juga bisa menghapus gerakan yang bermakna. `tenang` mencatat detik awal rentang yang berisi minimal empat pasangan berturut-turut di bawah 5 persen. Waktu ini untuk mencari adegan yang perlu ditinjau. Bab yang terlalu singkat akan menghasilkan `null`. Jangan membandingkan hasil dari ukuran gambar, metode kompresi, atau jarak waktu yang berlainan.

### Suara dan suntingan

Tandai kata tempat tindakan harus terbaca. Pisahkan bunyi sentuhan dari awal gerak. Misalnya, tangan bergerak mendahului kata “nyalakan”, sakelar berbunyi saat jari menyentuhnya dan cahaya baru muncul setelah itu. Periksa sebelum dan sesudah tiap sambungan tanpa musik, lalu bersama musik dan efek. Jika ada kalimat terasa terburu-buru, hitung juga panjang frasa dan sela napasnya. Uji hasil rekaman utuh sebelum mengubah tempo per frasa. Hindari memaksakan perubahan tempo jika artikulasi jadi patah.

Jika memakai model untuk menilai gaya tutur, bandingkan pengambilan pada bagian cerita yang sama. Balik urutan opsi jawaban, simpan kedua nilai dan periksa bagian yang paling lemah. Tulis apakah ada uji dengar. Minta penguji menceritakan kembali sebab kejadian tanpa diarahkan. Simpan identitas suara, jawaban penguji, video kanal dan potongan referensi di proyek privat.
