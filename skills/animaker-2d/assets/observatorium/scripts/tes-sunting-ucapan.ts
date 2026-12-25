import assert from 'node:assert/strict'
import {sunting,type Pemicu} from '../src/sunting-ucapan'

const klip=(teks:string,durasi=4)=>[{
  id:'tali',shaAktual:'b'.repeat(64),jedaSesudah:0,
  transkrip:{duration:durasi,wavSha256:'b'.repeat(64),words:teks.split(' ').map((word,j)=>({
    word,start:.25*j,end:.25*j+.18
  }))}
}]
const acuan=klip('Mira, tarik tuas. Tarik lagi!')
const cek=[{bab:'tali',harus:'Mira'}]
const aksi:Pemicu={id:'bunyi',bab:'tali',frasa:'tarik lagi',fokus:1,gerak:-4,bunyi:2}
const awal=sunting(acuan,cek,[aksi])
assert.deepEqual(awal.isyarat.bunyi,{kata:4,frame:60,gerak:56,bunyi:62})
const baru=sunting(klip('Mira, tarik tuas. Nah, tarik lagi!'),cek,[aksi])
assert.deepEqual(baru.isyarat.bunyi,{kata:5,frame:75,gerak:71,bunyi:77})
assert.equal(sunting(acuan,cek,[{...aksi,frasa:'Tarik',fokus:0,urutan:2}],30).isyarat.bunyi.frame,23)
assert.throws(()=>sunting(klip('Mila tarik tuas. Tarik lagi.'),cek,[aksi]),/Tinjau/)
assert.throws(()=>sunting(acuan,cek,[{...aksi,frasa:'tarik'}]),/ambigu/)
assert.throws(()=>sunting(acuan,cek,[{...aksi,bunyi:180}]),/luar bab/)
assert.throws(()=>sunting(acuan,cek,[{...aksi,gerak:-61}]),/luar bab/)
assert.throws(()=>sunting(acuan,cek,[{...aksi,frasa:'tarik terus'}]),/tidak ditemukan/)
assert.throws(()=>sunting(acuan,cek,[{...aksi,fokus:2}]),/luar frasa/)
assert.throws(()=>sunting(acuan,cek,[aksi,aksi]),/berulang/)
assert.throws(()=>sunting(acuan,[{...cek[0],jumlah:2}],[]),/Tinjau/)
assert.throws(()=>sunting(acuan,[{bab:'hilang',harus:'Mira'}],[]),/tidak ditemukan/)
assert.throws(()=>sunting([{...acuan[0],shaAktual:'c'.repeat(64)}],cek,[]),/WAV/)
sunting(klip('Butuh 300 gram'),[{bab:'tali',harus:'tiga ratus gram',varian:['300 gram']}],[])
assert.throws(()=>sunting(klip('Butuh 30 gram'),[{bab:'tali',harus:'tiga ratus gram',varian:['300 gram']}],[]),/Tinjau/)
console.log('Pemeriksaan nama, angka, urutan kata, gerak dan efek suara lulus.')
