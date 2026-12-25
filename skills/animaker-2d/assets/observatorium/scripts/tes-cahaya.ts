import assert from 'node:assert/strict'
import {Resvg} from '@resvg/resvg-js'
import {sisiMalam,fraksiTerang,umbra} from '../src/cahaya'
import {durasiDuaSisi,simulasi} from '../src/dua-sisi'
import {raster} from './svg'

// Hitung luas dari alpha hasil render. Ini juga memeriksa arah arc SVG.
function luas(d:string){
  if(!d)return 0
  const p=new Resvg(`<svg width="320" height="320" viewBox="-160 -160 320 320" xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).render().pixels
  let alpha=0
  for(let i=3;i<p.length;i+=4)alpha+=p[i]
  return alpha/(255*Math.PI*150**2)
}
for(const v of [0,.1,.25,.4,.5,.52,.75,.94,1]){
  assert.ok(Math.abs(luas(sisiMalam(150,v))-(1-v))<.003,'Luas sisi malam keliru pada '+v)
}
assert.equal(fraksiTerang(0),1)
assert.equal(fraksiTerang(Math.PI),0)
assert.equal(umbra(150,300,450),'')
assert.ok(luas(umbra(150,300,150))>.997)
assert.ok(Math.abs(luas(umbra(150,150,150))-(2/3-Math.sqrt(3)/(2*Math.PI)))<.003)
assert.throws(()=>sisiMalam(2,1.01))
assert.throws(()=>umbra(2,1,0))
assert.throws(()=>umbra(1,4,-1))
assert.throws(()=>fraksiTerang(NaN))
assert.throws(()=>simulasi(durasiDuaSisi))
let q=simulasi(0)
for(let f=0;f<durasiDuaSisi;f++){
  const s=simulasi(f)
  assert.ok(Math.abs(Math.hypot(s.pos.x,s.pos.y)-86)<1e-7)
  assert.ok(Math.hypot(s.pos.x-q.pos.x,s.pos.y-q.pos.y)<1.5)
  assert.ok(Math.abs(q.jarak-s.jarak)<.027)
  if(f<=258)assert.ok(s.pos.terang<=q.pos.terang && s.jarak===q.jarak)
  assert.ok(s.jarak<=q.jarak)
  if(f>=302 && f<=514)assert.equal(s.pos.terang,q.pos.terang)
  if(s.pos.x<0)assert.ok(s.pos.y+14 < -16,'Unjuk arah cahaya melintasi pengamat')
  const d=umbra(111,277.5,111*Math.abs(s.jarak))
  assert.ok(!/NaN|Infinity/.test(d))
  if(f%15===0 || f===durasiDuaSisi-1)assert.equal(raster(f,320,'@duasisi').height,180)
  q=s
}
assert.ok(q.jarak < -1.5,'Harus keluar dari sisi lain')
console.log('DuaSisi lulus. Luas fase, kontak, orbit dan urutan dua percobaan diperiksa.')
