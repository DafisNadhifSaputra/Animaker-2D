// Proyeksi ortografis sebuah bola. Sisi yang disinari berada di kanan layar.
// Seluruh koordinat lokal berpusat di (0, 0). Sudut diukur dalam radian.
function radius(r:number) {
  if (!Number.isFinite(r) || r <= 0) throw RangeError('Jari-jari harus positif')
}
const lingkaran=(r:number)=>`M0 -${r}A${r} ${r} 0 1 1 0 ${r}A${r} ${r} 0 1 1 0 -${r}Z`

export function fraksiTerang(sudut:number) {
  if (!Number.isFinite(sudut) || sudut<0 || sudut>Math.PI) throw RangeError('Sudut fase di luar 0 sampai pi')
  return (1+Math.cos(sudut))/2
}

export function sisiMalam(r:number,terang:number) {
  radius(r)
  if (!Number.isFinite(terang) || terang<0 || terang>1) throw RangeError('Fraksi harus di antara 0 dan 1')
  if(terang===0)return lingkaran(r)
  if(terang===1)return ''
  const lengkung=1-2*terang
  const tepi=Math.abs(lengkung)<1e-8 ? `L0 -${r}` :
    `A${r*Math.abs(lengkung)} ${r} 0 0 ${lengkung>0?0:1} 0 -${r}`
  return `M0 -${r}A${r} ${r} 0 0 0 0 ${r}${tepi}Z`
}

// Irisan cakram dengan bayangan bundar yang lebih besar. Pusat bayangan di (jarak, 0).
export function umbra(r:number,R:number,jarak:number) {
  radius(r)
  radius(R)
  if(R<r || !Number.isFinite(jarak) || jarak<0)throw RangeError('Periksa ukuran dan jarak pusat bayangan')
  if(jarak>=R+r)return ''
  if(jarak<=R-r)return lingkaran(r)
  const x=(jarak*jarak+r*r-R*R)/(2*jarak)
  const y=Math.sqrt(Math.max(0,r*r-x*x))
  return `M${x} -${y}A${r} ${r} 0 ${x<0?1:0} 1 ${x} ${y}A${R} ${R} 0 0 1 ${x} -${y}Z`
}

// Pada potongan orbit, arah cahaya tetap. Mata pengamat berada di (0,0).
export function pandangan(a:number,r:number){
  radius(r)
  return {terang:fraksiTerang(a),x:-r*Math.cos(a),y:-r*Math.sin(a)}
}
