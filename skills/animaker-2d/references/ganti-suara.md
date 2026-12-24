# Mengganti pengisi suara

Mulai dari satu pertanyaan yang benar-benar dijawab gambar. Bila naskah berisi percakapan rekaan atau selingan, coba hapus dulu. Apakah pengamatan berikutnya masih bisa dipahami? Kalau iya, langsung tunjukkan pengamatannya. Hindari menisbatkan dialog kepada tokoh sejarah tanpa sumber. Pisahkan apa yang tercatat dari kejadian yang dipentaskan untuk menjelaskan suatu gagasan.

## Dari kata ke gerak

Rekam satu bab utuh per WAV. Pertahankan pengambilan lama untuk pembanding. Transkripsikan setiap WAV yang berubah dengan penanda kata. Suara dan transkripsi berada di proyek privat. Setelah memeriksa teks, siapkan data untuk fungsi `penanda` di Observatorium.

```ts
import {createHash} from 'node:crypto'
import {readFileSync} from 'node:fs'
import {penanda} from './src/penanda'

const transkrip=JSON.parse(readFileSync('pribadi/01.json','utf8'))
const shaAktual=createHash('sha256').update(readFileSync('pribadi/01.wav')).digest('hex')
const waktu=penanda(
  [{id:'awal',transkrip,shaAktual,jedaSesudah:.45}],
  [{id:'meraih',bab:'awal',kata:1,teks:'talinya',geser:-3}],60)
console.log(waktu.aksi.meraih,waktu.frames)
```

Contoh mengandaikan kata kedua adalah *talinya*. Nomor kata mulai dari nol. Nilai negatif pada `geser` mendahulukan gerak sekian frame. Jalankan pembacaan berkas di Node sebelum membundel komposisi. Simpan hasil JSON dan gunakan frame globalnya untuk gambar serta efek. Untuk komponen di dalam `Sequence`, kurangi awal sekuens satu kali. Kode mengharapkan keluaran transkripsi berisi `duration`, `wavSha256` dan `words` dengan `word`, `start`, `end` dalam detik. Periksa variasi ejaan, ucapan bilangan dan nama secara manual. Perbaiki penyelarasan jika pemicu berpindah.

## Pengujian

- Rekam urutan sama dengan jeda berbeda. Pastikan kontak terjadi tepat di aksi yang terlihat, misalnya tangan menegang saat tali tertarik. Lalu letakkan bunyi sesuai saat kontak. Jangan paksa seluruh rekaman mengikuti panjang lama.
- Tampilkan skema dari satu sudut pandang per bidang. Bila sudut pandang berganti, beri petunjuk orientasi dan pakai variabel fisik yang sama untuk benda dan proyeksinya.
- Bangun ulang energi mulut, takarir, campuran dan rentang render. Setelah menyunting jeda di dalam bab, transkripsikan ulang hasil suntingan atau petakan ulang semua waktu kata di bagian yang berubah.
- Bandingkan keseluruhan narasi kering dengan campuran. Kalau mendengarkan dilarang, gunakan hanya pemeriksaan yang diizinkan dan nyatakan batasnya. Jika memakai model penilai, balik urutan jawaban dan laporkan bagian ketika model berubah pendapat. Angka model tidak mengukur selera penonton.
- Cocokkan seluruh teks takarir dengan naskah tutur. Jaga kelompok bilangan dan satuan tetap utuh. Tahan pertanyaan berikutnya sampai diucapkan.
- Jalankan `npm test`, lalu ikuti [uji kontinuitas](kontinuitas.md). Ganti keluaran di direktori baru. Simpan versi lama agar keputusan bisa dibatalkan.
