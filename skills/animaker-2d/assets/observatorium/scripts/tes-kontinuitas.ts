import assert from 'node:assert/strict'
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {cekJeda,fingerprint,validasi} from './cek-master.mjs'
import {pijakan, garisLangit} from '../src/kontinuitas'

for (const arah of [1,-1]) for(const kaki of [0,1] as const) {
  let last:number|undefined
  const posisi=(t:number)=>arah*120*(1-Math.cos(t*Math.PI/4))
  for(let f=0;f<=240;f++){
    const q=pijakan(f/60,0,4,8,posisi,kaki)
    if(q.menapak && last!==undefined) assert.ok(Math.abs(last-q.x)<1e-6)
    last=q.menapak?q.x:undefined
    if(f===0||f===240) assert.equal(q.x,posisi(f/60))
  }
}
for(const h of [-9,0,12]){
  const g=garisLangit(24,148,544,-4,h)
  assert.equal(Math.sign(g.cakrawala-g.y),Math.sign(h))
}
const pcm=new Float32Array(1000)
cekJeda(pcm,1000,.4,.5)
pcm.fill(.09,445,500)
assert.throws(()=>cekJeda(pcm,1000,.4,.5),/Sisa bunyi/)
const root=mkdtempSync(join(tmpdir(),'adegan-'))
try{
  const save=(file:string,data:string)=>writeFileSync(join(root,file),data)
  save('naskah','Tahan talinya.')
  save('takarir','1\n00:00:00,000 --> 00:00:01,000\nTahan talinya.')
  for(const file of ['sumber','video','suara','bagian'])save(file,file)
  const cap=fingerprint(['sumber'],root)
  const item=(file:string)=>({file,hash:fingerprint([file],root)})
  const data={komposisi:'Uji',frames:60,fps:60,sumber:['sumber'],cap,
    bagian:[{...item('bagian'),awal:0,akhir:60,cap}],
    hasil:Object.fromEntries(['video','suara','takarir','naskah'].map(k=>[k,item(k)]))}
  assert.equal(validasi(data,root).takarir,1)
  assert.throws(()=>validasi({...data,bagian:[{...data.bagian[0],cap:'lama'}]},root),/versi berbeda/)
  save('takarir','Versi lama')
  assert.throws(()=>validasi(data,root),/Versi takarir/)
  save('sumber','Ubah posisi')
  assert.throws(()=>validasi(data,root),/Masukan berubah/)
}finally{rmSync(root,{recursive:true})}
console.log('Pijakan, garis, sisa ucapan dan pasangan master lulus.')
