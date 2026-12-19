import React from 'react'
import {C, T, Trace, e, fps, at, type P} from './panggung'
import {Person, Cup, costumes} from './pemain'
import {Kendi} from './pelabuhan'
import {Orange} from './kota'
import {halus,menoleh} from './gerak'

export type Benda = 'kendi'|'jeruk'|'gelas'
export type Arah = -1|1
export type Aksi = {
  tokoh:number; arah:Arah; benda:Benda; x:number; lantai:number; skala:number
  mulai:number; pegang:number; tiba:number; lepas:number
}
export const contoh:Aksi={tokoh:3,arah:1,benda:'kendi',x:327,lantai:456,skala:1.78,mulai:29,pegang:87,tiba:173,lepas:209}
const tinggi = {kendi:17,jeruk:16,gelas:19}
const titik=(a:P,b:P,u:number)=>at(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u)
function cek(a:Aksi) {
 const {mulai,pegang,tiba,lepas,skala,arah,tokoh}=a
 if(![mulai,pegang,tiba,lepas,tokoh].every(Number.isSafeInteger)||mulai<0||!(mulai<pegang&&pegang<tiba&&tiba<lepas)
   ||!(skala>0)||![skala,a.x,a.lantai].every(Number.isFinite)||!(arah===1||arah===-1)
   ||tokoh<0||tokoh>=costumes.length||!Object.hasOwn(tinggi,a.benda))throw Error('Periksa urutan, arah, tokoh dan ukuran aksi')
}
export function lacak(a:Aksi,f:number){
 cek(a)
 if(!Number.isSafeInteger(f)||f<0)throw Error('Frame aksi tidak sah')
 const {mulai,pegang,tiba,lepas,arah,skala:s}=a
 const dunia=(x:number,y:number)=>at(a.x+x*s*arah,a.lantai+y*s)
 const meja=a.lantai-53*s
 const tinggiPegang=tinggi[a.benda]
 const dekat=dunia(44,-53-tinggiPegang), jauh=dunia(74,-53-tinggiPegang)
 const k=halus((f-pegang)/(tiba-pegang))
 const naik=12*16*k*k*(1-k)*(1-k)
 const benda=titik(dekat,jauh,k)
 benda.y-=naik*s
 const r=halus((f-mulai)/(pegang-mulai))
 const lepasPenuh=halus((f-lepas)/(lepas-tiba))
 const tangan=titik(titik(dunia(15,-54),benda,r),dunia(17,-56),lepasPenuh)
 return {meja,benda,tangan,alas:benda.y+tinggiPegang*s,naik,
   condong:4*r+9*k-13*lepasPenuh,menggenggam:f>=pegang&&f<=lepas}
}

export function PindahBenda({aksi:a,frame}:{aksi:Aksi;frame:number}){
 const g=lacak(a,frame), t=frame/fps, s=a.skala
 const lihat=menoleh(t-a.mulai/fps+.24,1,.7)
 return <>
   <Person x={a.x} y={a.lantai} t={t} id={a.tokoh} s={s} dir={a.arah} turn={.54+.12*e(frame,a.mulai,a.pegang)}
     lean={g.condong} pose="carry" action={0} tanggap={lihat} down={.72}
     pin={{at:g.tangan,weight:1}}/>
   <g transform={`translate(${a.x} ${g.meja}) scale(${a.arah*s} ${s})`}>
     <path d="M35 4V53M88 4V53" stroke={C.wood} strokeWidth="7"/>
     <rect x="24" y="0" width="77" height="6" rx="1.5" fill={C.clay}/>
     <ellipse cx={(g.benda.x-a.x)/s*a.arah} cy="0" rx={15+g.naik/5} ry="2.6" opacity={.26-.008*g.naik} fill={C.ink}/>
   </g>
   <g transform={T(g.benda.x,g.alas,s)}>
     {a.benda==='kendi'?<Kendi x={0} y={0} s={.49} bayangan={false}/>:a.benda==='jeruk'?<Orange y={-16} s={16/96}/>:<g transform={`scale(${a.arah} 1)`}><Cup s={.33}/></g>}
   </g>
   <g transform={`translate(${g.tangan.x} ${g.tangan.y}) scale(${s*a.arah} ${s})`}>
     <Trace d="M-7 2Q2 8 8 1" color={costumes[a.tokoh][0]} w={9}/>
   </g>
 </>
}
export function lambaian(t:number) {
 return at(57+6*Math.sin(9*t+.63), -126+2.4*Math.cos(9*t))
}
