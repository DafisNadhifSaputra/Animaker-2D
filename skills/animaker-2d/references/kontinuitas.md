# Uji kontinuitas di Observatorium

Periksa gambar dan rekaman yang akan ditayangkan. Simpan versi sebelumnya untuk perbandingan. Semua koordinat pijakan berlaku sebelum transformasi kamera.

## Gerak dan kontak

Impor `pijakan` dan `garisLangit` dari `src/kontinuitas.ts`. Berikut contoh gerak untuk aktor yang berangkat dari lantai datar. Satuan waktu bebas selama awal, akhir dan waktu sekarang konsisten.

```ts
const jejak = (t: number) => 300 + 30*t
const kaki = pijakan(frame/60, 0, 4, 6, jejak, 0, 9)
const lokalX = (kaki.x - jejak(Math.min(4,frame/60))) / (arah * skala)
const lokalY = -kaki.angkat / skala
```

Gunakan kaki 1 untuk sisi lain. Tambahkan lebar sikap tubuh pada posisi telapak. Saat menapak, simpan koordinat dunia dan tolak geser tanpa sebab. Saat mengambil benda, gerakkan tatapan lebih dulu, pertahankan posisi benda pada frame kontak, lalu ikuti pergelangan sampai dilepas.

`garisLangit(x,y,ujungX,mendatar,tinggi)` memakai derajat. Sudut mendatar positif searah jarum jam di layar dan tinggi positif ke atas dari garis mendatar. Untuk sumber yang sangat jauh, pertahankan selisih kedua sudut. Gambar penanda dan ujung garis pada titik hasil yang sama. Saat tinggi nol, y harus sama dengan cakrawala. Bila cahaya terhalang, bedakan arah geometris dari apa yang dapat dilihat tokoh.

## Suara dan pemotongan

Uji potongan dengan kalimat lengkap di kedua sisi. Pada jalur tutur mono Float32 skala −1 sampai +1, panggil `cekJeda(pcm,hz,awal,akhir)` dengan waktu detik hanya pada interval yang sengaja dikosongkan. Fungsi menandai energi 5 ms di atas ambang bawaan −40 dBFS. Periksa napas dan gangguan dengan telinga sebelum menghapus apa pun. Transkripsi otomatis dapat melewatkan suku kata ganda.

Lakukan dengar buta pada tingkat kenyaringan yang serupa. Bandingkan kalimat yang sama, baik dengan maupun tanpa musik. Simpan suara kanal, kunci API dan semua catatan audisi di proyek privat.

## Versi render

Jalankan `npm test`. Buat cap di awal render, lalu catat cap yang sama di setiap pekerjaan. Setiap pekerja memeriksa ulang cap sebelum menyimpan potongan. Contoh berikut dijalankan dari root proyek menggunakan Node ESM. Ganti nama berkas sesuai keluaran aktual.

```js
import {fingerprint,validasi} from './scripts/cek-master.mjs'
import {writeFileSync} from 'node:fs'
const sumber=['src','package-lock.json','naskah.json','out/film.srt','out/mix.m4a']
const cap=fingerprint(sumber)
const item=file=>({file,hash:fingerprint([file])})
// Sesudah pekerja merender. Rentang setengah terbuka, akhir tidak ikut dihitung.
if(fingerprint(sumber)!==cap) throw Error('Sumber berubah')
const bagian=[{awal:0,akhir:120,...item('out/0-120.mp4'),cap}]
const hasil={video:item('out/master.mp4'),suara:item('out/mix.m4a'),
  takarir:item('out/film.srt'),naskah:item('out/tutur.txt')}
const data={komposisi:'Uji',fps:60,frames:120,sumber,cap,bagian,hasil}
validasi(data)
writeFileSync('out/manifest.json',JSON.stringify(data,null,2))
```

`out/tutur.txt` berisi teks tayang tanpa waktu, dikunci sebelum merender. Sertakan berkas ini, font, aset lokal yang dipakai dan konfigurasi penyaji dalam daftar sumber untuk produksi. Tolak potongan terdahulu jika cap masukan berubah. Jangan memberikan cap baru kepada potongan lama.

Jalankan `npm run cek-master -- out/manifest.json` untuk memeriksa pasangan berkas dan membaca batas takarir. Jalankan juga `npm run qa -- out/master.mp4` untuk memeriksa media dan hubungannya dengan shot. Master standar memakai film.srt, master bernama lain memakai SRT senama di direktori yang sama. Periksa final pada 1×, tanpa gambar, dan tanpa suara. Validasi hash hanya membuktikan bahwa berkas belum berubah sejak dicatat.
