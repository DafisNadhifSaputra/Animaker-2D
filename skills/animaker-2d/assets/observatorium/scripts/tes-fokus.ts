import assert from 'node:assert/strict'
import {alih,bingkai,lebar,proyeksi} from '../src/fokus'
import {keadaan,durasiJejak,layar,lampu,tinggi} from '../src/jejak'
import {raster} from './svg'
const benda=[{x:40,y:51,lebar:150,tinggi:126},{x:663,y:225,lebar:228,tinggi:210}]
const k=bingkai(benda,2)
assert(k.skala<2)
assert.throws(()=>bingkai([]))
assert.throws(()=>bingkai([{...benda[0],x:2}]))
assert.throws(()=>alih(k,lebar,1,2,2))
for(let f=0;f<durasiJejak;f++){
 const b=alih(lebar,k,f,10,150)
 for(const p of benda){
  const a=proyeksi(b,p.x,p.y),c=proyeksi(b,p.x+p.lebar,p.y+p.tinggi)
  assert(a.x>=29.99 && a.y>=29.99 && c.x<=930.01 && c.y<=510.01)
 }
 const {x,bayang,bidik}=keadaan(f)
 assert(Math.abs(bayang*(x-lampu)-tinggi*(layar-lampu))<.00001)
 assert(bidik.x-480/bidik.skala>=-1e-6 && bidik.x+480/bidik.skala<=960.00001)
 assert(bidik.y-270/bidik.skala>=-1e-6 && bidik.y+270/bidik.skala<=540.00001)
 const tip=proyeksi(bidik,854,270+bayang/2)
 assert(tip.y<540 && tip.x<960)
 if(f%30===0)assert(raster(f,640,'@jejak').asPng().length>500)
}
assert.equal(keadaan(0).bayang,keadaan(599).bayang)
assert.equal(keadaan(0).bayang*2,keadaan(280).bayang)
console.log('Jejak lulus di 600 frame dan 20 hasil raster.')
