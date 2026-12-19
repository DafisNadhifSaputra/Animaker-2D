import {lacak,contoh} from '../src/pentas'
import { proyeksi,jatuh,normal } from '../src/cakrawala'
import { urutanMeja } from '../src/sunting'
import { remap } from '../src/Frame'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { cari, Kartu, koleksi, pemeran } from '../src/koleksi'
import { plan, Frame } from '../src/Frame'
import { costumes } from '../src/pemain'
import { gores, jam, keDunia, keTangan, putar, wajah, langkah, lintas, menoleh } from '../src/gerak'
import { muatan, tiba } from '../src/pelabuhan'
import { busur, meridianAt } from '../src/ukur-busur'
import { lengan } from '../src/tuas'
import { raster } from './svg'
const dekat = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b)
const kontrak = JSON.parse(readFileSync('src/kontrak-v0.6.json', 'utf8'))
assert.equal(new Set(koleksi.map((b) => b.id)).size, koleksi.length)
assert.equal(Object.keys(pemeran).length, costumes.length)
for (const [nama, i] of Object.entries(kontrak.pemeran)) assert.equal(pemeran[nama as keyof typeof pemeran], i)
for (const id of kontrak.elemen) assert.equal(cari(id).id, id)
assert.equal(koleksi.filter((b) => b.jenis === 'Shot').length, plan.length)
assert.throws(() => cari('tokoh/salah'))
assert.throws(() => renderToStaticMarkup(<Kartu id="benda/kendi" frame={-1} />))
assert.throws(() =>
  lintas(0, [
    [1, 1],
    [1, 3],
  ]),
)
assert.throws(() => busur(0, 0, 1, 30, 20))
assert.throws(() => keTangan({ x: 0, y: 0, s: 0, sudut: 1, dir: -1, bob: 1 }, { x: 0, y: 0 }))
for (let i = 0; i <= 1200; i++) {
  const u = i / 1200
  for (const dir of [-1, 1]) {
    const tubuh = {
      x: 256 + 110 * u,
      y: 445,
      s: 0.41 + u * 2,
      dir,
      sudut: 22 * u - 10,
      bob: 1.5 * Math.sin(u * 10),
    }
    const hit = { x: 311, y: 327 + u * 23 }
    const balik = keDunia(tubuh, keTangan(tubuh, hit))
    dekat(balik.x, hit.x)
    dekat(balik.y, hit.y)
  }
  const pena = gores(u),
    v = putar({ x: 62, y: 62 }, pena.sudut)
  dekat(pena.tangan.x + v.x, pena.ujung.x)
  dekat(pena.tangan.y + v.y, pena.ujung.y)
  if (pena.tinta > 0 && pena.tinta < 1) {
    dekat(pena.garis.x, pena.ujung.x)
    dekat(pena.garis.y, pena.ujung.y)
  }
  const f = wajah(u, 0, 0)
  assert.ok(f.near < f.lip && f.lip < f.far)
  if (u >= 0.88) dekat(f.jauh, 0)
  if (i) {
    const prev = wajah(u - 1 / 1200, 0, 0)
    assert.ok(Math.abs(prev.near - f.near) < 0.1 && Math.abs(prev.lip - f.lip) < 0.1)
  }
  const d = 58 * 3 * u
  for (const phase of [0, 0.5]) {
    const p = langkah(d, phase),
      q = langkah(d + 0.001, phase)
    if (p.q < 0.519) {
      dekat(p.x, q.x + 0.001)
      dekat(p.y, 0)
    }
    assert.ok(p.y <= 0)
    assert.ok(Math.abs(p.x - q.x) < 0.003)
  }
  const k = muatan(u)
  if (k.tegangan < 1) {
    dekat(k.y, 448)
    dekat(k.x, 360)
  }
  assert.ok(k.y <= 448)
  const m = meridianAt(u)
  dekat((m.x / 58) ** 2 + (m.y / 155) ** 2, 1)
  const tuas = lengan(u)
  dekat(tuas.b.y - tuas.a.y, Math.sin((tuas.derajat * Math.PI) / 180) * (tuas.kiri + tuas.kanan))
  assert.ok(tuas.selisih >= 0)
  if (u >= 0.78) {
    dekat(tuas.a.y, tuas.b.y)
    dekat(tuas.kiri, tuas.kanan * 2)
  }
}
dekat(tiba(1, 0.15, 0.9, 4) - tiba(0, 0.15, 0.9, 4), 4 * 58)
dekat(jam(1.6).bayang, 0)
assert.ok(jam(0.2).bayang < 0 && jam(3).bayang > 0)
for (const item of koleksi) {
  const { frames, id, mulai } = item
  for (const frame of [0, Math.floor(frames / 2), frames - 1]) {
    const image = renderToStaticMarkup(<Kartu frame={frame} id={id} />)
    assert.doesNotMatch(image, /NaN|Infinity|undefined/)
    if (mulai !== undefined) assert.equal(image, renderToStaticMarkup(<Frame frame={frame + mulai} />))
    else assert.equal(image, renderToStaticMarkup(<Kartu frame={frame} id={id} />))
  }
}
for (const id of ['tokoh/danau', 'aksi/bongkar', 'ukur/tuas', 'shot/'+plan[0].id]) {
  const gambar = raster(81, 320, id).asPng()
  raster(2, 320, id)
  assert.deepEqual(gambar, raster(81, 320, id).asPng())
}
console.log(koleksi.length + ' ID, 1.201 fase gerak dan putar ulang acak lulus')

// Fase reaksi bersifat lokal. Belum ada gerak badan ketika mata baru melirik.
const diam = menoleh(-1, 1)
for (const t of [0, 1.52, 9]) {
  for (const nilai of Object.values(menoleh(t, -1))) dekat(nilai, 0)
}
assert.ok(menoleh(.07,1).pandang > 0)
dekat(menoleh(.07,1).dagu, diam.dagu)
assert.ok(menoleh(.16,1).dagu > 0)
dekat(menoleh(.16,1).condong, diam.condong)
assert.ok(menoleh(.43,1).condong > 0)
for (let f=0; f<100; f++) {
  const t=f/60, a=menoleh(t,1), b=menoleh(t,-1)
  dekat(a.dagu, -b.dagu)
  dekat(a.condong, -b.condong)
  assert.ok(Math.abs(a.pandang)<=1.000001 && Math.abs(a.dagu)<6.4)
  // Telapak dan benda yang dipegang tetap punya titik acuan yang sama.
  for (const dir of [-1,1]) {
    const tubuh={x:245,y:465,s:1.8,dir,bob:.79*Math.sin(t),sudut:a.condong}
    const titik={x:245+dir*73,y:336}
    const u=keDunia(tubuh,keTangan(tubuh,titik))
    dekat(u.x,titik.x)
    dekat(u.y,titik.y)
  }
}
console.log('Urutan tatapan, kepala, bahu, genggaman dan kembali tenang lulus')

// Pengait pembuka, kilas balik dan kontak. Gunakan frame lokal persis seperti Frame.
function ukurMeja(i:number, f:number) {
  const c=plan[i]
  return urutanMeja({i,k:'warung',clock:(c.start+f)/60,t:f/60,
    seconds:c.frames/60,h:c.hit/c.frames,u:remap(c,f)})
}
if(plan[0].id==='warung-1'){
  for(let i=0;i<4;i++){
    const c=plan[i]
    for(let f=0;f<c.frames;f++){
      const q=ukurMeja(i,f)
      assert.ok(Object.values(q).every(Number.isFinite))
      assert.ok(q.zoom>=1 && q.zoom<2.4)
      // Posisi pensil tidak boleh terpotong saat kamera menyorot jejak.
      assert.ok(Math.abs((q.pusat-545)*q.zoom)<420 && Math.abs((q.tinggi-396)*q.zoom)<245)
    }
  }
  dekat(ukurMeja(1,plan[1].hit).z,.58)
  dekat(ukurMeja(2,plan[2].hit).z,1.28)
  for(let i=1;i<3;i++){
    const kiri=ukurMeja(i,plan[i].frames-1), kanan=ukurMeja(i+1,0)
    for(const k of ['z','zoom','pusat','tinggi'] as const)dekat(kiri[k],kanan[k])
  }
}
console.log('Kamera, bidang pandang, sentuhan dan kedua sambungan meja lulus')


for(let i=0;i<=1000;i++) {
 const x=i/1000, arah=normal(76*x-38,191)
 dekat(Math.hypot(arah.x,arah.y),191)
 const l=jatuh(x)
 assert.ok(l.lebar<=462.0001 && l.kecil<=442.0001)
 const k=proyeksi(1+1.9*x)
 assert.ok(k.ratio>=.099999 && k.ratio<=1)
}
dekat(proyeksi(1).ratio,1)
dekat(proyeksi(2.8).ratio,.1)
assert.ok(jatuh(.57).kecil>jatuh(.57).lebar)
console.log("Lintasan kertas, perbandingan koin dan arah tegak lulus")

for(const arah of [-1,1] as const)
 for(const skala of [.6,1,1.78,2.2])
  for(const benda of ['kendi','gelas','jeruk'] as const)
   for(let f=0;f<300;f++){
    const a={...contoh,arah,skala,benda}
    const g=lacak(a,f)
    if(g.menggenggam){dekat(g.benda.x,g.tangan.x);dekat(g.benda.y,g.tangan.y)}
    if(f<=a.pegang||f>=a.tiba)dekat(g.alas,g.meja)
    assert.ok(g.alas<=g.meja+1e-6)
   }
assert.throws(()=>lacak({...contoh,pegang:contoh.tiba},12))
console.log('7.200 posisi benda dan telapak lulus')
