import {penanda} from './penanda'

type Sesi = Parameters<typeof penanda>[0]
export type Pemicu = {
  id:string
  bab:string
  frasa:string
  /** kata ke berapa di dalam frasa, mulai dari nol */
  fokus?:number
  /** bila frasa berulang, pilih kemunculan mulai dari satu */
  urutan?:number
  /** positif setelah kata, negatif untuk antisipasi */
  gerak?:number
  bunyi?:number
}
export type Istilah = {bab:string;harus:string;varian?:string[];jumlah?:number}

function kata(s:string) {
  return s.normalize('NFC').toLowerCase().replace(/^\p{P}+|\p{P}+$/gu,'')
}
function potong(frasa:string) {
  const bagian=frasa.trim().split(/\s+/u).map(kata)
  if(bagian.some(x=>!x))throw Error('Frasa kosong atau tanda baca terpisah')
  return bagian
}
function cari(teks:string[],isi:string){
  const pola=potong(isi)
  const posisi:number[]=[]
  for(let i=0;i<=teks.length-pola.length;i++){
    if(pola.every((x,j)=>x===kata(teks[i+j])))posisi.push(i)
  }
  return posisi
}

/** Jalankan setelah sulih suara atau perubahan naskah, dengan SHA aktual dari WAV.
 * Penanda tidak menebak nama atau angka. Varian hanya berlaku untuk istilah yang disetujui. */
export function sunting(sesi:Sesi,istilah:Istilah[],pemicu:Pemicu[],fps=60){
  const r=penanda(sesi,[],fps)
  const bab=new Map(Object.entries(r.bab))
  const wajib=(id:string)=>{
    const b=bab.get(id)
    if(!b)throw Error('Bab tidak ditemukan '+id)
    return b
  }
  for(const i of istilah){
    const b=wajib(i.bab)
    const daftar=[i.harus,...(i.varian??[])]
    const ketemu=new Set(daftar.flatMap(s=>cari(b.teks,s)))
    const n=i.jumlah??1
    if(!Number.isSafeInteger(n)||n<1||ketemu.size!==n)
      throw Error('Tinjau transkripsi dan suara di '+i.bab+' untuk '+i.harus+' ('+ketemu.size+' kemunculan)')
  }
  const hasil=new Map<string,{kata:number;frame:number;gerak:number;bunyi?:number}>()
  for(const p of pemicu){
    if(!p.id.trim()||hasil.has(p.id))throw Error('ID kosong atau berulang')
    const b=wajib(p.bab)
    const lokasi=cari(b.teks,p.frasa)
    if(p.urutan===undefined && lokasi.length>1) throw Error('Frasa ambigu '+p.id)
    const ke=p.urutan??1
    if(!Number.isSafeInteger(ke)||ke<1||ke>lokasi.length)throw Error('Frasa tidak ditemukan '+p.id)
    const pusat=p.fokus??0
    if(!Number.isSafeInteger(pusat)||pusat<0||pusat>=potong(p.frasa).length)throw Error('Kata fokus di luar frasa')
    const index=lokasi[ke-1]+pusat
    const frame=b.kata[index]
    function geser(n:number){
      if(!Number.isSafeInteger(n)||frame+n<b.awal||frame+n>=b.akhir)
        throw Error('Gerak atau bunyi di luar bab '+p.id)
      return frame+n
    }
    hasil.set(p.id,{kata:index,frame,gerak:geser(p.gerak??0),...(p.bunyi===undefined?{}:{bunyi:geser(p.bunyi)})})
  }
  return {...r,isyarat:Object.fromEntries(hasil)}
}
