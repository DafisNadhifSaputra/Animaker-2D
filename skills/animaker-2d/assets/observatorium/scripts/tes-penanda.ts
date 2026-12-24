import assert from 'node:assert/strict'
import {penanda} from '../src/penanda'
const hash='a'.repeat(64)
const klip=(id:string,start:number)=>({
  id,shaAktual:hash,jedaSesudah:.107,
  transkrip:{duration:1.101,wavSha256:hash,words:[
    {word:'Tarik',start:0,end:.2},{word:'talinya!',start,end:1.07}
  ]}
})
const a=klip('satu',.3), b=klip('dua',.6)
const aksi={id:'tarik',bab:'dua',kata:1,teks:'Talinya',geser:-3}
const t=penanda([a,b],[aksi])
assert.equal(t.aksi.tarik,Math.round(1.808*60)-3)
assert.equal(t.frames,Math.round(2.416*60))
assert.equal(penanda([a,klip('dua',.8)],[aksi]).aksi.tarik,t.aksi.tarik+12)
assert.equal(penanda(Array.from({length:600},(_,i)=>klip(String(i),.35)),[]).frames,43488)
assert.throws(()=>penanda([{...a,shaAktual:'b'.repeat(64)}],[]),/WAV/)
assert.throws(()=>penanda([b],[{...aksi,teks:'ikat'}]),/Pemicu/)
assert.throws(()=>penanda([b],[{...aksi,geser:200}]),/luar/)
assert.throws(()=>penanda([b],[aksi,aksi]),/berulang/)
assert.throws(()=>penanda([b,b],[]),/berulang/)
assert.throws(()=>penanda([klip('uji',NaN)],[]),/kata/)
assert.throws(()=>penanda([a],[],0),/FPS/)
console.log('Penanda suara, perubahan rekaman, batas bab dan 600 klip lulus')
