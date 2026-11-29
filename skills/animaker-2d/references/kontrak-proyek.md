# Kontrak proyek Animaker 2D

Gunakan Node.js 22.20 atau lebih baru dan FFmpeg serta FFprobe di PATH. Chrome/Chromium diperlukan untuk Studio dan render. Remotion dapat menyiapkan browser headless bila perlu. `ANIMAKER_CHROME` boleh diisi dengan path executable browser yang sudah ada.

## Berkas yang diedit untuk episode baru

| Lokasi di starter | Isi |
| --- | --- |
| `src/episode.json` | Judul dan pertanyaan, sumber fakta, naskah Indonesia, cue takarir, fokus kamera, shot, dan beat. |
| `src/scenes/` | Scene React. Daftarkan kunci `scene` baru di `src/scenes/index.tsx`. `useCurrentFrame()` di dalam scene dihitung dari awal shot. |
| `src/art/` | Rig, kamera 2D, ilustrasi set, peta luring, dan bentuk SVG. Tukar palet, kostum, dan properti sesuai identitas cerita. |
| `public/episode/` | Narasi WAV dan, bila ada, iringan WAV. Masukkan lokasi relatif terhadap `public/` pada `voice` dan `bed`. Catat izin pakainya di `audioRights`. |

Satu komposisi menggabungkan scene dalam urutan `shots`. `frames` adalah panjang shot pada 60 fps. `beats[].at` adalah frame relatif ke awal shot dan `cues[].start/end` adalah frame absolut. Awal termasuk dalam rentang dan akhir adalah batas eksklusif. Durasi episode adalah jumlah `shots[].frames`. Saat menyisipkan shot, hitung ulang cue absolut yang berada sesudahnya.

| Bidang | Kontrak |
| --- | --- |
| `sources[{id,title,url}]` dan `claims[{id,text,sources}]` | Klaim faktual merujuk minimum satu sumber lewat ID. |
| `script[{id,spoken,caption,claims}]` | Baris lisan, teks layar, dan referensi ke klaim terkait. Pertanyaan atau kalimat transisi boleh tanpa klaim. |
| `cues[{line,start,end}]` | Satu cue per baris, berurutan dan tanpa tumpang tindih. Tambah ID jika baris perlu dipotong. |
| `shots[{id,scene,frames,focus,camera,beats}]` | Taruh maksud kamera dan objek yang paling penting pada shot. |
| `beats[{at,kind,attention,change,trigger,cue?,holdReason?}]` | `kind` berisi `aksi`, `reaksi`, `demonstrasi`, `fokus`, `diagram`, `teks`, atau `dekorasi`. Bila ada `cue`, isinya ID pada `cues[].line` dan frame absolut beat wajib berada di dalam rentang ucapan itu. Isi `holdReason` ketika perhatian sengaja ditahan lebih dari empat detik. |

Contoh aksi pada frame 180 dari awal shot.

```json
{
  "at": 180,
  "kind": "aksi",
  "attention": "Tangan yang menahan tongkat",
  "change": "Tangan dan tongkat berhenti bersama ketika ujung mengenai tanah",
  "trigger": "Bunyi ketukan kayu"
}
```

## Perintah

| Perintah | Hasil |
| --- | --- |
| `npm ci` | Memasang paket dari lockfile. |
| `npm run studio` | Linimasa editable, preview, dan pilihan `captions`. |
| `npm run render -- --rig-check --still 148 --preview` | `out/rig-148.png` dari komposisi `CharacterCheck`, untuk melihat pose berdiri, profil langkah, genggaman, dan telunjuk. |
| `npm run render -- --preview` | `out/preview.mp4` pada 640×360, tetap 60 fps. |
| `npm run render -- --preview --still 180` | `out/frame-180.png` pada frame yang diminta. Cocok untuk memeriksa komposisi. |
| `npm run render` | `out/episode.mp4` pada 1920×1080, 60 fps, H.264/BT.709, AAC 48 kHz stereo. |
| `npm run render -- --captions` | Menyertakan takarir sebagai bagian gambar. SRT tetap tersedia. |
| `npm run qa` | Memeriksa data, WAV, cue, dan master jika sudah dirender. Membuat `out/episode.srt`, `out/qa.md`, dan lembar cuplikan setelah ada video. Pakai `-- --preview` untuk mengaudit MP4 preview. |
| `npm run qa -- --around 180` | Memeriksa MP4 dan menambah deret frame 174, 179, 180, 181, serta 186 ke lembar QA. Ulangi `--around` untuk beberapa titik kontak atau cut. |

Envelope suara diturunkan dari RMS WAV. Jalankan QA setelah mengganti WAV agar `src/amplitude.json` terbarui. Render juga memperbaruinya. Envelope mengatur ducking. Kirim nilai `speech` ke karakter ketika dia berbicara di dalam adegan. Untuk mengunci kata yang memicu gerak, cocokkan cue terhadap WAV secara visual atau dengan forced alignment lalu periksa hasilnya.

Untuk bab baru, uji batas frame `from - 1`, `from`, dan `end - 1`. Cek judul bab, audio, dan posisi objek di sambungan. Pakai data frame yang sama untuk animasi, takarir, lembar tinjau, dan hasil render.
