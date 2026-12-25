import {proyeksi, type Bidang, type Kotak} from './fokus'
import type {Titik} from './akting'

function rentang(a:number,b:number){
  if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||a<0||b<=a)
    throw RangeError('Rentang harus berisi setidaknya satu frame')
}
function kotak(k:Kotak){
  if(![k.x,k.y,k.lebar,k.tinggi].every(Number.isFinite)||k.lebar<=0||k.tinggi<=0)
    throw RangeError('Batas gambar tidak sah')
  return k
}
export function layar(b:Bidang,k:Kotak):Kotak{
  if(!(b.skala>0))throw RangeError('Skala kamera tidak sah')
  kotak(k)
  const p=proyeksi(b,k.x,k.y)
  return kotak({...p,lebar:k.lebar*b.skala,tinggi:k.tinggi*b.skala})
}
const kanan=(k:Kotak)=>k.x+k.lebar
const bawah=(k:Kotak)=>k.y+k.tinggi
type Bingkai={sasaran:Kotak,penutup:Kotak[]}
export function cekArah(awal:number,akhir:number,baca:(f:number)=>Bingkai,
  bidang:Kotak={x:0,y:0,lebar:960,tinggi:540}){
  rentang(awal,akhir)
  kotak(bidang)
  for(let f=awal;f<akhir;f++){
    const {sasaran:s,penutup}=baca(f)
    kotak(s)
    if(s.x<bidang.x||s.y<bidang.y||kanan(s)>kanan(bidang)||bawah(s)>bawah(bidang))
      throw Error('Sasaran terpotong di frame '+f)
    for(const k of penutup){
      kotak(k)
      if(s.x<kanan(k)&&k.x<kanan(s)&&s.y<bawah(k)&&k.y<bawah(s))
        throw Error('Sasaran tertutup di frame '+f)
    }
  }
}

// Jadwalkan satu foley pada awal kontak. Perlu ada pendekatan yang terlihat lebih dulu.
export function sentuh(awal:number,akhir:number,baca:(f:number)=>[Titik,Titik],
                      jarak=2,tahan=2){
  rentang(awal,akhir)
  if(!Number.isFinite(jarak)||jarak<0||!Number.isSafeInteger(tahan)||tahan<1)
    throw RangeError('Periksa jarak atau lama kontak')
  let jumlah=0
  for(let f=awal;f<akhir;f++){
    const [[x,y],[a,b]]=baca(f)
    const d=Math.hypot(x-a,y-b)
    if(!Number.isFinite(d))throw Error('Titik tidak sah di frame '+f)
    if(f===awal&&d<=jarak)throw Error('Awal kontak tidak tampak')
    jumlah=d<=jarak?jumlah+1:0
    if(jumlah===tahan)return f+1-tahan
  }
  throw Error('Tidak terjadi kontak yang cukup lama')
}
