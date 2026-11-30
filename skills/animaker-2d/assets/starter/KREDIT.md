# Kredit aset demo

Ilustrasi, karakter, naskah, dan iringan ditulis untuk Animaker 2D. Iringan dan efek suara dibuat dari osilator serta noise dengan seed tetap oleh `scripts/demo-score.mjs`. Aset demo disediakan dengan paket. Gunakan catatan lisensi MIT pada proyek saat mendistribusikan ulang berkas orisinal.

| Aset atau komponen | Asal dan lisensi |
| --- | --- |
| `public/episode/narasi.wav` dan `public/episode/pemantik.wav` | Suara sintetis dirancang dari deskripsi penutur dewasa bahasa Indonesia dalam [VoxCPM2](https://huggingface.co/openbmb/VoxCPM2/tree/7936080b41163874f38610f46f438e2c0757f9fd). Penanda suara dibuat khusus untuk demo. Ucapan disusun per baris dan dicocokkan ke adegan. Kode dan checkpoint VoxCPM2 memakai Apache-2.0 dan tersedia terpisah. |
| `public/episode/iringan.wav` | Komposisi, sapuan, bunyi kayu, dan nada orisinal Animaker 2D, MIT. |
| `src/art/egypt-map.json` | Turunan vektor fisik Natural Earth v5.1.2 pada skala 1:50m, domain publik. Peta dipotong dan disederhanakan untuk menunjukkan posisi saat ini. [Ketentuan Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) |
| Bricolage Grotesque dan DM Sans | Fontsource, SIL Open Font License 1.1. Berkas pemberitahuan tersedia di paket masing-masing. |
| Remotion | Pustaka animasi dan render dengan [ketentuan Remotion](https://www.remotion.dev/pricing). Paket starter berlisensi MIT. |

Peragaan metode Eratosthenes merujuk pada [NOAA JetStream](https://www.noaa.gov/jetstream/global/learning-lesson-shadow-knows-i) dan [Geodesy for the Layman](https://geodesy.noaa.gov/PUBS_LIB/Geodesy4Layman/geo4lay.pdf). Dua set merupakan rekonstruksi editorial. Nilai 800 km adalah input contoh. Penampang menganggap kedua kota segaris utara–selatan dan sinar sejajar, dengan Matahari tepat di atas Aswan. Peta menampilkan kedua kota pada posisi modern.

Eratosthenes digambar secara ilustratif dan pengamat Syene merupakan tokoh rekaan. Biografi dan bahasa rupa merujuk pada [MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Eratosthenes/) dan [koleksi Musei Capitolini](https://capitolini.info/scu00737/?lang=en). Pilihan material pakaian dan tembikar merujuk pada [The Met](https://www.metmuseum.org/art/collection/search/545872), [Art Institute of Chicago](https://doi.org/10.53269/9780865593213/105), dan [temuan keramik Tell el-Timai](https://www.journals.uchicago.edu/doi/10.5615/bullamerschoorie.376.0199).
