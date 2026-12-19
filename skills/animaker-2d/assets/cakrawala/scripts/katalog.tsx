import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
import { koleksi } from '../src/koleksi'
import { raster } from './svg'
import { fps } from '../src/panggung'
const { version } = JSON.parse(readFileSync('package.json', 'utf8'))
const folder = 'out/katalog'
mkdirSync(folder + '/pose', { recursive: true })
const xml = (s: string) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const data = koleksi.map(({ gambar, ...b }, i) => {
  if (!/^[a-z0-9-]+\/[a-z0-9-]+$/.test(b.id)) throw Error('ID tidak aman ' + b.id)
  const pose = [0.09, 0.53, 0.93].map((u, j) => {
    const f = Math.round(u * (b.frames - 1))
    const file = 'pose/' + i + '-' + j + '.png'
    writeFileSync(folder + '/' + file, raster(f, 288, b.id).asPng())
    return { file, frame: f }
  })
  return { ...b, pose }
})
const jenis = [...new Set(data.map((b) => b.jenis))]
writeFileSync(folder + '/index.json', JSON.stringify({ version, fps, items: data }, null, 2))
writeFileSync(
  folder + '/index.html',
  `<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Animaker 2D · Koleksi ${version}</title><style>
*{box-sizing:border-box} body{background:#fcf7eb;color:#183348;font:16px/1.52 system-ui;margin:0}main,header{max-width:1350px;margin:auto;padding:24px}
header{padding-bottom:0}small{font-weight:800;color:#8e422b}h1{font-size:clamp(30px,4.8vw,60px);letter-spacing:-.04em;line-height:1.05;margin:12px 0}
aside{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:22px}select,input{font:inherit;max-width:100%;padding:10px;color:inherit;border-radius:9px;border:1px solid #aab8b0;background:white}
input{flex:1;min-width:175px}section{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(min(100%,510px),1fr))}
article{box-shadow:0 2px 0 #c4d3d2;background:#fff;border-radius:16px;padding:18px;min-width:0}h2{font-size:22px;margin:3px 0 0}article p{margin:4px 0 14px}
.strip{display:grid;gap:3px;grid-template-columns:repeat(3,1fr)}img{width:100%;display:block;border-radius:4px;aspect-ratio:16/9}
code{display:block;font-size:13px;background:#eef4f3;padding:8px;border-radius:6px;overflow-wrap:anywhere;margin-top:9px}summary{cursor:pointer;margin-top:12px}
</style><header><small>ANIMAKER 2D　/　v${version}　·　${fps} fps</small><h1>Koleksi adegan dan gerak</h1>
<p>Klik salah satu pose untuk memperbesar gambar. Untuk melihat gerak utuh, buka komposisi <b>Koleksi</b> di Remotion Studio dan isi properti <b>id</b>.</p></header><main>
<aside><input type="search" id="q" aria-label="Cari" placeholder="Cari tokoh, properti, aksi atau shot…"><select aria-label="Kategori" id="k"><option value="">Semua kategori</option>${jenis.map((c) => '<option>' + xml(c) + '</option>').join('')}</select><output></output></aside>
<section>${data
    .map(
      (
        b,
      ) => `<article data-k="${xml(b.jenis)}"><small>${xml(b.jenis)}　/　${b.frames} frame</small><h2>${b.id}</h2><p>${xml(b.guna)}</p>
<div class="strip">${b.pose.map((p) => `<a href="${p.file}"><img loading="lazy" alt="${b.id} pada frame ${p.frame}" src="${p.file}"></a>`).join('')}</div>
<details><summary>Pakai di proyek</summary><p>src/${xml(b.sumber.split('/')[0])}.tsx · ${xml(b.sumber.split('/')[1])}</p>
<code>import { ${b.jenis === 'Shot' ? 'Kartu' : 'Elemen'} } from './${b.jenis === 'Shot' ? 'koleksi' : 'elemen'}'<br>&lt;${b.jenis === 'Shot' ? 'Kartu' : 'Elemen'} id="${b.id}" frame={frame} /&gt;</code>
<p>${b.jenis === 'Shot' ? 'Pakai di komposisi tersendiri di luar Frame.' : 'Letakkan di dalam SVG dengan Defs.'} Frame lokal 0–${b.frames - 1}.</p>
<code>npm run render -- 0 ${b.frames} out/${b.id.replace('/', '-')}.mp4 640 ${b.id}</code></details></article>`,
    )
    .join('')}</section></main>
<script>const q=document.querySelector('#q'),k=document.querySelector('#k');function pilih(){let n=0;for(const a of document.querySelectorAll('article')){a.hidden=!!((k.value&&k.value!==a.dataset.k)||!a.textContent.toLowerCase().includes(q.value.trim().toLowerCase()));if(!a.hidden)n++}document.querySelector('output').textContent=n+' pilihan'}q.oninput=k.onchange=pilih;pilih()</script></html>`,
)
const contoh = [
  'shot/potret-1',
  'shot/kulit-3',
  'shot/atas-2',
  'tokoh/papirus',
  'bawa/phone',
  'jalan/kiri',
  'benda/perahu',
  'satwa/kucing',
  'benda/kendi',
  'benda/peti',
  'benda/jeruk',
  'ukur/meridian',
]
const contohSvg = contoh
  .map((id, i) => {
    const entri = data.find((c) => c.id === id)!
    const media = readFileSync(folder + '/' + entri.pose[i === 2 ? 2 : 1].file).toString('base64')
    return `<image x="${8 + (i % 3) * 296}" y="${8 + Math.floor(i / 3) * 170}" width="288" height="162" href="data:image/png;base64,${media}"/>`
  })
  .join('')
const halaman = new Resvg(
  `<svg xmlns="http://www.w3.org/2000/svg" width="896" height="688"><rect width="896" height="688" fill="#143b4b"/>${contohSvg}</svg>`,
)
writeFileSync(folder + '/contoh.png', halaman.render().asPng())
console.log('Katalog v' + version + ', ' + data.length + ' entri di ' + folder + '/index.html')
