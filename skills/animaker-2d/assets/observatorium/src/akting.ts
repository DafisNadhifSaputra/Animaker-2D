/** Semua titik lokal sebelum transformasi kamera. Sumbu positif y ke bawah. */
export type Titik = readonly [number, number]
export interface Bidikan {
  x:number
  y:number
  skala:number
  derajat:number
}
function sah(...n:number[]) {
  if (!n.every(Number.isFinite)) throw RangeError('Koordinat tidak berhingga')
}
export function transformasi({x,y,skala,derajat}:Bidikan) {
  sah(x,y,skala,derajat)
  if (skala<=0) throw RangeError('Skala harus positif')
  return 'translate('+x+' '+y+') rotate('+derajat+') scale('+skala+')'
}

export function lengan(bahu:Titik, target:Titik, atas:number, bawah:number, arah:1|-1) {
  sah(...bahu,...target,atas,bawah)
  const dx=target[0]-bahu[0],dy=target[1]-bahu[1]
  const d=Math.hypot(dx,dy)
  if (Math.abs(arah)!==1 || atas<=0 || bawah<=0 || d<=Math.abs(atas-bawah) || d>=atas+bawah)
    throw RangeError('Sasaran di luar jangkauan atau siku terkunci')
  const x=(atas*atas-bawah*bawah+d*d)/(2*d)
  const y=arah*Math.sqrt(Math.max(0,atas*atas-x*x))
  const siku:Titik=[bahu[0]+(dx*x-dy*y)/d,bahu[1]+(dy*x+dx*y)/d]
  return {bahu,siku,pergelangan:target}
}

/** Tempel titik pegangan lokal pada telapak walau benda diputar atau diskalakan. */
export function genggam(telapak:Titik, pegangan:Titik, derajat:number, skala=1):Bidikan {
  sah(...telapak,...pegangan,derajat,skala)
  if(skala<=0)throw RangeError('Skala harus positif')
  const a=derajat*Math.PI/180, c=skala*Math.cos(a), s=skala*Math.sin(a)
  return {x:telapak[0]-c*pegangan[0]+s*pegangan[1],
          y:telapak[1]-s*pegangan[0]-c*pegangan[1],skala,derajat}
}

/** Satu aksi kontinu. Ulangi pemeriksaan dari nol setelah setiap cut. */
export function ujiLintasan(awal:number,akhir:number,batas:number,
  pose:(frame:number)=>ReturnType<typeof lengan>) {
  if(!Number.isSafeInteger(awal)||!Number.isSafeInteger(akhir)||awal<0||akhir<=awal||
    !Number.isFinite(batas)||batas<=0)throw RangeError('Rentang atau batas tidak sah')
  let prev:ReturnType<typeof lengan>|undefined
  let maksimum=0
  for(let f=awal;f<akhir;f++){
    const p=pose(f)
    for(const id of ['bahu','siku','pergelangan'] as const){
      const [x,y]=p[id]
      sah(x,y)
      if(prev) {
        const jarak=Math.hypot(x-prev[id][0],y-prev[id][1])
        maksimum=Math.max(maksimum,jarak)
        if(jarak>batas)throw Error(id+' meloncat pada frame '+f)
      }
    }
    prev=p
  }
  return maksimum
}
