import {execFileSync} from 'node:child_process'
import {readFileSync, existsSync, writeFileSync, mkdirSync} from 'node:fs'
import {validateStory, validatePlan} from './verifikasi.mjs'
import assert from 'node:assert/strict'
const muat = p => JSON.parse(readFileSync(p,'utf8'))
const plan = muat('src/waktu.json')
const cerita = muat('sutradara.json')
const naskah = muat('naskah.json').script
validateStory(plan, cerita)
const total = validatePlan(plan,naskah)
const data = cerita.map(({bab,fokus,temuan,sunting},n)=>{
  const seg = plan.filter(x=>x.id.startsWith(bab+'-'))
  for(const k of ['tanya','sambung','bunyi']) assert.ok(sunting?.[k]?.trim(), bab+' memerlukan '+k)
  const akhir = seg.at(-1).start+seg.at(-1).frames
  return {bab,fokus,temuan,...sunting,mulai:seg[0].start/60,akhir:akhir/60,
    tutur:naskah.filter(x=>x.id.startsWith(bab+'-')).map(t=>t.caption).join(' ')}
})
assert.equal(data.at(-1).akhir,total/60)
// Cegah potongan dari naskah lama ikut masuk ketika bab diganti atau dipangkas.
const ada = f => {
  if (!existsSync(f)) return false
  const durasi = Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',f],{encoding:'utf8'}))
  assert.ok(Number.isFinite(durasi) && Math.abs(durasi-total/60)<.05, 'Durasi berbeda. Periksa '+f)
  return true
}
const options = {video:ada('out/master.mp4'),suara:ada('out/bersih.wav')}
const html=readFileSync('scripts/sunting.html','utf8').replace('__EPISODE__',()=>JSON.stringify({data,options}).replaceAll('<','\\u003c'))
mkdirSync('out',{recursive:true})
writeFileSync('out/sunting.html',html)
console.log(data.length+' bab terhubung. Buka out/sunting.html. Video '+options.video+', narasi '+options.suara)
