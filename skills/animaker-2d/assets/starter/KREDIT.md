# Kredit aset demo

Ilustrasi, karakter, naskah, dan iringan ditulis untuk Animaker 2D. Iringan dan efek suara dibuat dari osilator serta noise dengan seed tetap oleh `scripts/demo-score.mjs`. Aset demo disediakan dengan paket. Gunakan catatan lisensi MIT pada proyek saat mendistribusikan ulang berkas orisinal.

| Aset atau komponen | Asal dan lisensi |
| --- | --- |
| `public/episode/narasi.wav` | Naskah orisinal, dibaca suara bawaan Maya dari [Ekam/Libra-TTS](https://huggingface.co/Ekam/Libra-TTS/tree/a29b9e64155bffd08966f180502ca412cb358c92), Apache-2.0. Bahasa `id`, gaya `warm`. Ucapan disusun per baris, jeda dan waktu dicocokkan ke adegan. Bobot dan mesin tidak disertakan. |
| `public/episode/iringan.wav` | Komposisi, sapuan, bunyi kayu, dan nada orisinal Animaker 2D, MIT. |
| `src/art/egypt-map.json` | Turunan vektor fisik Natural Earth v5.1.2 pada skala 1:50m, domain publik. Peta dipotong dan disederhanakan untuk menunjukkan posisi saat ini. [Ketentuan Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) |
| Bricolage Grotesque dan DM Sans | Fontsource, SIL Open Font License 1.1. Berkas pemberitahuan tersedia di paket masing-masing. |
| Remotion | Pustaka animasi dan render dengan [ketentuan Remotion](https://www.remotion.dev/pricing). Paket starter berlisensi MIT. |

Peragaan metode Eratosthenes merujuk pada [NOAA JetStream](https://www.noaa.gov/jetstream/global/learning-lesson-shadow-knows-i) dan [Geodesy for the Layman](https://geodesy.noaa.gov/PUBS_LIB/Geodesy4Layman/geo4lay.pdf). Dua set merupakan rekonstruksi editorial. Nilai 800 km adalah input contoh. Penampang menganggap kedua kota segaris utara–selatan dan sinar sejajar, dengan Matahari tepat di atas Aswan. Peta menampilkan kedua kota pada posisi modern.
