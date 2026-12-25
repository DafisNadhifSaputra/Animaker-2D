/** Ruang panggung 960 x 540. Pertahankan seluruh sasaran, termasuk tepi bendanya. */
export type Kotak = {x:number; y:number; lebar:number; tinggi:number}
export type Bidang = {x:number; y:number; skala:number}
export const lebar:Bidang={x:480,y:270,skala:1}
const batas=(x:number,a:number,b:number)=>Math.max(a,Math.min(x,b))
export function bingkai(kotak:Kotak[],ingin=1.5,jarak=30):Bidang {
  if(!kotak.length || !Number.isFinite(ingin) || ingin<1 || !Number.isFinite(jarak) || jarak<0)
    throw Error('Periksa sasaran, skala, dan batas aman')
  for(const {x,y,lebar,tinggi} of kotak){
    if(![x,y,lebar,tinggi].every(Number.isFinite) || lebar<=0 || tinggi<=0 ||
      x<jarak || y<jarak || x+lebar>960-jarak || y+tinggi>540-jarak)
      throw Error('Sasaran keluar dari batas aman panggung')
  }
  const kiri=Math.min(...kotak.map(k=>k.x))-jarak
  const kanan=Math.max(...kotak.map(k=>k.x+k.lebar))+jarak
  const atas=Math.min(...kotak.map(k=>k.y))-jarak
  const bawah=Math.max(...kotak.map(k=>k.y+k.tinggi))+jarak
  const skala=Math.min(ingin,960/(kanan-kiri),540/(bawah-atas))
  return {x:batas((kiri+kanan)/2,480/skala,960-480/skala),
    y:batas((atas+bawah)/2,270/skala,540-270/skala),skala}
}
export function alih(a:Bidang,b:Bidang,f:number,mulai:number,tiba:number):Bidang {
  if(![f,mulai,tiba].every(Number.isFinite)||tiba<=mulai)throw Error('Waktu kamera tidak sah')
  const u=batas((f-mulai)/(tiba-mulai),0,1)
  const p=u*u*u*(10+u*(-15+6*u))
  // Interpolasi ukuran jendela dunia agar sisi panggung tidak pernah terbuka.
  return {x:a.x+(b.x-a.x)*p,y:a.y+(b.y-a.y)*p,skala:1/((1-p)/a.skala+p/b.skala)}
}
export function proyeksi(b:Bidang,x:number,y:number){
  return {x:480+(x-b.x)*b.skala,y:270+(y-b.y)*b.skala}
}
