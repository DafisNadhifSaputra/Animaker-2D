import assert from 'node:assert/strict'
import {sentuh,layar,cekArah} from '../src/keterbacaan'
import {alih,lebar} from '../src/fokus'
const kiri={x:0,y:0,lebar:480,tinggi:540}
const bintang={x:334,y:211,lebar:32,tinggi:32}
const amati=(f:number)=>{
  const b=alih(lebar,{x:492,y:270,skala:1.35},f,24,130)
  return {sasaran:layar(b,bintang),penutup:[layar(b,{x:103+f*.3,y:196,lebar:95,tinggi:92})]}
}
cekArah(0,180,amati,kiri)
assert.throws(()=>cekArah(0,10,f=>({sasaran:bintang,penutup:f===8?[bintang]:[]})),/tertutup di frame 8/)
assert.throws(()=>cekArah(0,1,()=>({sasaran:{...bintang,x:452},penutup:[]}),kiri),/terpotong/)
assert.throws(()=>cekArah(3,3,amati))
assert.throws(()=>layar(lebar,{...bintang,y:NaN}))
// Lewat hanya satu frame sebelum menyentuh benda tidak boleh memicu suara.
assert.equal(sentuh(0,19,f=>[[f===4?30:Math.min(f*2,30),8],[30,8]],1,3),15)
assert.throws(()=>sentuh(0,5,()=>[[0,0],[0,0]]),/tidak tampak/)
assert.throws(()=>sentuh(0,4,()=>[[9,0],[0,0]]),/Tidak terjadi/)
assert.throws(()=>sentuh(0,6,()=>[[0,0],[NaN,0]]),/tidak sah/)
console.log('Layar terbagi dan pemicu bunyi kontak lulus.')
