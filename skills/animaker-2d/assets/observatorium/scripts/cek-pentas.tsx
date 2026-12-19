import {createHash} from 'node:crypto'
import {writeFileSync, mkdirSync} from 'node:fs'
import {raster} from './svg'
import {contoh} from '../src/pentas'
import assert from 'node:assert/strict'
const hash=(data:Uint8Array)=>createHash('sha256').update(data).digest('hex')
mkdirSync('out/pentas',{recursive:true})
const daftar=['kendi','gelas','jeruk']
const frames=[0,contoh.pegang-3,contoh.pegang,contoh.pegang+3,Math.round((contoh.pegang+contoh.tiba)/2),contoh.tiba-3,contoh.tiba,contoh.tiba+3,contoh.lepas,260]
const tahap=['Awal','Menjangkau','Kontak pertama','Mulai terangkat','Titik tertinggi','Mendekati meja','Menyentuh meja','Masih digenggam','Mulai lepas','Tangan kembali']
for(const nama of daftar){
  const id='pindah/'+nama
  const ulang=new Map<number,string>()
  for(const frame of frames) {
    const data=raster(frame,480,id).asPng()
    ulang.set(frame,hash(data))
    writeFileSync('out/pentas/'+nama+'-'+frame+'.png',data)
  }
  for(const frame of [...frames].reverse()) assert.equal(hash(raster(frame,480,id).asPng()),ulang.get(frame))
}
console.log('30 pose pada tiga benda identik meski urutan render dibalik')

// Pose diskret untuk inspeksi kontak. Pemutaran real-time ada di Studio.
writeFileSync('out/pentas/index.html',`<!doctype html>
<html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pentas · Periksa genggaman</title>
<style>
*{box-sizing:border-box}body{margin:auto;max-width:1460px;padding:4vw;background:#fcf7eb;color:#143b4b;font:17px/1.5 system-ui}
h1{font-size:clamp(28px,4vw,54px);letter-spacing:-.045em;margin:0}p{max-width:68ch}
section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:14px}
figure{margin:0}figcaption{text-transform:capitalize;font-weight:700}img{display:block;border-radius:12px;width:100%;aspect-ratio:16/9}
button{background:#143b4b;color:white;padding:11px 17px;border:0;border-radius:10px;font:inherit;cursor:pointer}
button:disabled{opacity:.45}nav{display:flex;align-items:center;gap:16px;flex-wrap:wrap}
input{min-width:110px;flex:1;accent-color:#b54927}output{display:block;font-weight:800;margin:16px 0;font-size:1.3rem}
</style><h1>Kapan tangannya lepas?</h1>
<p>Geser untuk membandingkan sepuluh pose pada setiap benda. Amati celah di atas meja, arah sedotan, dan bayangan yang tertinggal di meja. Klik gambar untuk membukanya.</p>
<nav><button id="mundur">← Sebelumnya</button><input aria-label="Pilih pose" id="pose" type="range" min="0" max="${frames.length-1}" value="4"><button id="maju">Berikutnya →</button></nav>
<output aria-live="polite" id="status"></output>
<section>${daftar.map(n=>'<figure><a><img data-id="'+n+'"></a><figcaption>'+n+'</figcaption></figure>').join('')}</section>
<p>Jarak waktu antarpose berbeda. Untuk melihat gerak utuh, jalankan <code>npm run studio</code> lalu buka <strong>Pentas</strong>.</p>
<script>
const frames=${JSON.stringify(frames)}, tahap=${JSON.stringify(tahap)}
const pilih=id=>document.getElementById(id), p=pilih('pose')
function tampil(){
 const i=Number(p.value),f=frames[i]
 pilih('mundur').disabled=i===0
 pilih('maju').disabled=i===frames.length-1
 pilih('status').textContent=tahap[i]+' · frame '+f
 for(const img of document.images){
   img.parentElement.href=img.src=img.dataset.id+'-'+f+'.png'
   img.alt=img.dataset.id+' · '+tahap[i]
 }
}
p.oninput=tampil
pilih('mundur').onclick=()=>{p.stepDown();tampil()}
pilih('maju').onclick=()=>{p.stepUp();tampil()}
tampil()
</script></html>`)
console.log('Buka out/pentas/index.html untuk membandingkan pose')
