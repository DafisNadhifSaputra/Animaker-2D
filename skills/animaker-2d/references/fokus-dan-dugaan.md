# Menyutradarai perhatian penonton

## Membaca naskah

Untuk tiap bab, tulis apa yang sudah diketahui penonton, apa yang mungkin mereka tebak, aksi yang bisa menguji tebakan itu, dan akibat yang memicu kalimat selanjutnya. Tulis satu contoh jawaban keliru yang masuk akal. Bila terpaksa mengarang kebingungan agar percakapan berjalan, periksa ulang pertanyaannya.

Contoh tentang bayangan. Dua penghalang tampak sama tinggi. Yang satu dipindah mendekati lampu. Minta penonton menebak sebelum menggesernya. Biarkan ujung bayangan bergerak. Tunjukkan dua sinar yang menyinggung benda. Baru setelah itu perkenalkan perbandingan segitiga. Jika memakai satu penghalang, biarkan penggaris pada layar mengingat tinggi awalnya atau kembalikan benda ke tempat semula.

Bila ada acuan lokal berizin, baca pembuka, pergantian gagasan dan akhir setiap transkrip. Pisahkan bagian sponsor dan versi ganda sebelum mengambil median. Uji penanda sederhana dari proyek Observatorium atau Cakrawala.

```sh
python scripts/bedah-tutur.py cerita.txt out/gaya.json rujukan/a.txt rujukan/b.txt
```

Buat folder out lebih dulu. Beri satu berkas teks bersih UTF-8 per judul. Urutan baris acuan di JSON mengikuti urutan argumen. Skrip menghitung sapaan langsung, kata “kita”, pengandaian, kontras, istilah urutan, dan tanda tanya per 1.000 kata. Dua nilai terakhir yang berakhiran Awal menunjukkan ada atau tidaknya ciri itu dalam 75 kata pertama. Baca kembali konteksnya. Pertanyaan bisa muncul di tengah penjelasan ketika penonton mendeteksi kejanggalan. Mengganti semua kata baku atau memaksakan humor di tiap bab mudah membuat suara menjadi seragam. Hindari mengambil frasa khas, tokoh, lelucon atau urutan adegan kreator lain. Simpan transkrip, data acuan, suara dan aset identitas di luar repo.

## Merancang aksi

1. Tautkan ke waktu kata yang benar-benar terdengar. Saat dua pihak disebut bergantian, bedakan waktu reaksi, tumpuan dan arah pandang keduanya. Gerakkan tangan pertama sambil memberi kesempatan pihak kedua memperhatikan hasilnya.
2. Saat penonton membandingkan dua benda, pertahankan sumbu dan jarak relatif. Gerakkan kamera hanya bila sasaran berubah atau sudut pandang baru membuka informasi. Biarkan gambar menetap saat penonton membaca.
3. Untuk beralih dari pandangan satu tokoh ke pandangan bersama, pertahankan titik kontak sebagai poros. Putar panggung beserta garis bantu dan objeknya. Tempatkan judul dan satuan di bidang layar. Jika sebuah objek keluar bingkai saat perpindahan, periksa apakah itu sengaja dan apakah akibatnya masih terlihat.
4. Tarik posisi tangan, tepi benda, titik singgung, proyeksi, dan tanda ukur dari koordinat yang sama. Uji sebelum, selama, dan setelah kontak. Jika memindahkan waktu satu kata, periksa juga awal antisipasi dan akhir ayunan. Keduanya bisa berada di segmen render sebelah.
5. Nilai gerak tambahan dengan mematikan lapisannya. Jika pesan tetap sama, pertahankan hanya detail yang memberi konteks ruang, suasana atau reaksi yang terbaca. Hindari goyangan kamera, zoom bolak-balik, partikel dan kedip yang ditambahkan untuk mengejar angka.

## Contoh yang bisa dijalankan

Di Studio pilih komposisi `Jejak`. Sebuah lampu titik, satu penghalang dan layar membentuk dua segitiga sebangun. Separuh jarak dari lampu membuat tinggi bayangan berlipat dua. Dalam 600 frame, kamera membingkai benda dan layar, membuka pandangan ke sumber cahaya, mengikuti hasilnya lalu kembali agar percobaan bisa diuji ulang. Contoh ini sengaja tanpa narasi. Untuk menghitung hasilnya, lihat `src/jejak.tsx`. Gunakan `bingkai` untuk menampung satu atau beberapa kotak sasaran, `alih` untuk berpindah, dan `proyeksi` untuk memeriksa titik pada layar 960 × 540. Ukuran kotak termasuk seluruh benda dan batas yang ingin dijaga. Periksa lagi objek yang bergerak di tengah lintasan.

```sh
npm test
node --import tsx scripts/render.tsx 0 600 out/jejak.mp4 640 @jejak
```

## Menilai hasil

Saat master bersuara sudah siap, tambahkan detik mulai tiap bab di akhir perintah audit. Sesuaikan angka dengan video. Minimal dua sampel per bab.

```sh
python scripts/audit-ritme.py out/master.mp4 cerita.txt out/ritme.json --bab 0 18 43
```

Bandingkan dua versi dengan naskah, durasi dan jalur audio sama. Gunakan metode pengambilan gambar, kompresi dan resolusi identik. Setiap bab melaporkan jumlah perbandingan di bawah 5%, di atas 45%, median semua pasangan, dan median setelah perubahan besar disisihkan. Jika seluruh perubahan besar, nilai kedua kosong. Perpindahan antarbab dikeluarkan dari tabel bab. Skor keseluruhan tetap menghitungnya. Angka ini peka terhadap luas subjek, tekstur dan pergantian gambar. Gerakan kecil pada jari bisa mengajarkan lebih banyak daripada perubahan seluruh layar.

Untuk tiap rentang yang ditandai, catat waktu, dugaan awal, perubahan yang terlihat dan pertanyaan yang masih sulit dijawab. Putar tanpa suara untuk menguji keterbacaan aksi. Bila pengguna membatasi analisis audio, ikuti batas tersebut. Minta penonton baru menjelaskan kembali mekanismenya sebelum mengklaim peningkatan pemahaman.
