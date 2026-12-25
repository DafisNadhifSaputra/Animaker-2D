# Dari pengamatan ke cerita

## Saat bagian sejarah terasa seperti kuliah

Mulai dari sesuatu yang bisa dikenal penonton dari tempat ia berdiri. Perlihatkan kendala praktisnya. Perkenalkan nama, tempat dan waktu ketika penonton sudah punya alasan untuk peduli. Pisahkan sumber yang menyebut sebuah gagasan dari gambaran kita sendiri mengenai bagaimana orang memperoleh gagasan itu. Jangan menyisipkan peristiwa, motif pribadi, ucapan, atau penemuan pertama tanpa bukti.

Contoh latihan tentang pengukuran waktu. Tunjukkan dua kota yang jamnya berbeda dan sebuah kereta yang harus berangkat tepat waktu. Sebelum memberi tahun penerapan waktu standar, beri penonton kesempatan menentukan jam mana yang akan dipakai di jadwal. Cari catatan primer tentang jaringan kereta dan kota yang dipilih sebelum menyebut detail sejarahnya.

## Saat penjelasan ilmiah tersendat

1. Catat hal yang berubah di layar. Apa yang sebelumnya diduga penonton? Jika dua keadaan mirip, perlambat perbandingannya.
2. Tulis satu kalimat percakapan yang mengungkap dugaan itu. Bila akibatnya sudah mudah diprediksi, uji dengan keadaan yang memberi hasil berbeda. Jangan menumpuk pertanyaan hanya agar terdengar santai.
3. Perlihatkan mekanisme yang menjelaskan perbedaan tadi. Masukkan istilah baru ketika acuannya terlihat. Setelah itu kembalikan benda pertama untuk menguji apakah penonton bisa menjelaskan kejadian awal.
4. Pastikan hubungan sebab dan akibat benar pada setiap sudut kamera. Pertahankan dua sudut pandang bila penonton harus membandingkan apa yang terjadi dengan apa yang terlihat. Tandai ilustrasi dan skala yang diperbesar.

## Mengganti rekaman tanpa mengacaukan adegan lain

Pisahkan rekaman pada jeda yang sudah diperiksa. Simpan pengambilan sebelumnya. Pertahankan satu suara berizin, jarak mikrofon dan tingkat energi yang terasa sekeluarga. Gunakan arahan singkat sesuai niat tiap bagian. Satu kalimat dapat berubah dari penasaran menjadi ragu tanpa berganti karakter.

Catat ejaan nama, tanggal, satuan, arah, kata negasi, dan jumlah kemunculannya. Periksa transkripsi setelah penyuntingan. Ketika hasil ASR meragukan, cocokkan dengan rekaman yang terverifikasi atau ambil ulang satu frasa lengkap. Jangan menyamarkan perubahan fakta dengan mengganti tulisan takarir. Sertakan varian hanya jika pengucapannya sudah diverifikasi. Periksa pula jika istilah salah ikut muncul di samping istilah benar.

Di proyek Observatorium atau Cakrawala, `src/sunting-ucapan.ts` menambahkan pencarian frasa pada fungsi `penanda`. Setiap sesi berisi ID, transkripsi kata dengan waktu lokal, SHA-256 WAV aktual dan jeda. Lihat [contoh input](ganti-suara.md). Validasi sebelum menyusun animasi.

```ts
import {sunting} from './src/sunting-ucapan'

const hasil = sunting(sesi, [
  {bab: 'stasiun', harus: 'tiga puluh menit', varian: ['30 menit']},
], [
  {id: 'angkat', bab: 'stasiun', frasa: 'angkat tuas', gerak: -5},
  {id: 'kunci', bab: 'stasiun', frasa: 'sampai terkunci', fokus: 1, bunyi: 1},
], 60)
const mulaiLengan = hasil.isyarat.angkat.gerak
const klik = hasil.isyarat.kunci.bunyi
```

`fokus` adalah indeks kata dalam frasa dari nol. Bila satu frasa muncul berulang, tentukan `urutan` mulai satu. Pergeseran gerak dan bunyi dihitung dalam frame relatif terhadap kata fokus. Cocokkan bunyi dengan waktu kontak sesungguhnya. Jika waktu berubah, buat ulang takarir, volume mulut, gerak, efek dan waktu bab. Periksa segmen sebelum dan sesudah titik sambung. Jalankan `npm test`.

## Membandingkan pengambilan

Gunakan ID adegan dan batas kalimat untuk membandingkan dua versi dengan durasi berbeda. Misalnya, potong dari awal pertanyaan sampai awal jawaban berikutnya di tiap versi. Catat durasi keduanya. Perbandingan 25 detik ke-4 bisa mengenai dua topik berbeda. Ukur narasi bersih dan campuran akhir terpisah. Catat perubahan teks dan tingkat kesulitan yang berbeda. Skor model hanya membantu menentukan bagian yang perlu diperiksa lagi.

Simpan profil suara, kunci API, bahan sumber, teks kanal, rekaman, dan versi hasil di ruang privat. Ikuti izin pengguna mengenai pemutaran dan analisis audio. Jika uji dengar tidak diizinkan, laporkan batas itu.
