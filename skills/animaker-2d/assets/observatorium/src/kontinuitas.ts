// Posisi diparameterkan terhadap waktu. Pakai arah bertanda pada lintasan tubuh.
export function pijakan(t:number, mulai:number, akhir:number, jumlah:number,
  jejak:(t:number)=>number, kaki:0|1, tinggi=10) {
  if(![t,mulai,akhir,tinggi].every(Number.isFinite)||akhir<=mulai||
    !Number.isInteger(jumlah)||jumlah<2||tinggi<0) throw Error('Parameter langkah tidak sah')
  const u=Math.max(0,Math.min(jumlah,jumlah*(t-mulai)/(akhir-mulai)))
  const k=2*Math.floor((u+kaki)/2)-kaki
  const posisi=(j:number)=>jejak(mulai+(akhir-mulai)*(j<=0?0:j>=jumlah-1?1:(j+.5)/jumlah))
  const q=Math.max(0,u-k-1)
  const s=q*q*(3-2*q)
  const x=posisi(k)*(1-s)+posisi(k+2)*s
  return {x,angkat:tinggi*Math.sin(Math.PI*s),menapak:q===0||q===1}
}

// Arah paralel untuk sumber jauh, dalam koordinat layar dengan y positif ke bawah.
export function garisLangit(x:number,y:number,ujungX:number,mendatar:number,tinggi:number) {
  if(![x,y,ujungX,mendatar,tinggi].every(Number.isFinite)||ujungX<=x||
     Math.abs(mendatar)>=90||Math.abs(mendatar-tinggi)>=90) throw Error('Sudut atau rentang tidak sah')
  const akhir=(sudut:number)=>y+(ujungX-x)*Math.tan(sudut*Math.PI/180)
  return {x:ujungX,y:akhir(mendatar-tinggi),cakrawala:akhir(mendatar),terhalang:tinggi<0}
}
