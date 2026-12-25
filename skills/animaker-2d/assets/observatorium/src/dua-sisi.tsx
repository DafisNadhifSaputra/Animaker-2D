import React from 'react'
import {pandangan,sisiMalam,umbra} from './cahaya'
import {e} from './panggung'

export const durasiDuaSisi=720
export function simulasi(f:number){
  if(!Number.isInteger(f)||f<0||f>=durasiDuaSisi)throw RangeError('Frame di luar komposisi')
  // Kedua percobaan sengaja bergiliran. Di akhir, bandingkan dengan luas terang sebanding.
  const a=.48+1.71*e(f,40,258)-.62*e(f,558,674)
  // Koordinat bertanda menjaga arah lintasan saat melintasi pusat.
  const jarak=3.9-6.33*e(f,302,690)
  return {pos:pandangan(a,86),jarak}
}
const kuning='#ffc564', kertas='#fff0c3',air='#73e0cf',malam='#1b2544',tembaga='#c66c43'
function Cakram({path,warna,balik=false}:{path:string;warna:string;balik?:boolean}){
  return <>
    <circle r="133" fill="#0a1428" stroke="#486278" strokeWidth="3"/>
    {[...Array(48)].map((_,i)=><path key={i} d={i%6?'M0 -129v5':'M0 -131v11'} transform={'rotate('+i*7.5+')'} stroke={i%6?'#718193':warna} strokeWidth={i%6?2:4}/>)}
    <circle r="111" fill={kertas}/>
    <path d="M-105-31Q-56 69 98 48A110 110 0 0 1-105-31" fill="#fcd697"/>
    <path d="M-78-40Q-98 17-46 32L-31 11-49 3-35-23ZM15-87L55-77 38-43 20-49Z" fill="#e7af75"/>
    <circle cx="35" cy="52" r="17" fill="#e7af75"/>
    <circle cx="66" cy="24" r="7" fill="#e7af75"/>
    {path&&<path transform={balik?"scale(-1 1)":undefined} d={path} fill={malam} fillOpacity=".95"/>}
    <circle r="111" stroke={warna} strokeWidth="2" fill="none"/>
  </>
}
export function DuaSisi({f,width=1920}:{f:number;width?:number}){
  const {pos,jarak}=simulasi(f)
  const ux=246,uy=407
  const u=ux+pos.x,v=uy+pos.y
  const bayangX=717+jarak*31
  return <svg width={width} height={width*9/16} viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg"
    fontFamily="Nunito" fontWeight={900} textAnchor="middle" strokeLinecap="round" strokeLinejoin="round">
    <rect width="960" height="540" fill="#102139"/>
    <path d="M480 44V489" stroke="#43667d" strokeDasharray="3 10" strokeWidth="2"/>
    <path d="M16 488Q230 427 418 475T942 462V540H16Z" fill="#18324a"/>
    <text x={ux} y="42" fill={air} fontSize="30">Fase Bulan</text>
    <text x="717" y="42" fill={kuning} fontSize="30">Gerhana Bulan</text>
    <g transform="translate(246 193)"><Cakram path={sisiMalam(111,pos.terang)} warna={air}/></g>
    <g transform="translate(717 193)"><Cakram path={umbra(111,2.5*111,Math.abs(jarak)*111)} warna={kuning} balik={jarak<0}/></g>
    {/* Skema pertama dilihat dari kutub. Di kanan ada sumber cahaya jauh. */}
    <g transform="translate(0 22)">
     <path d="M160 407A86 86 0 0 1 332 407" stroke="#728d90" fill="none" strokeDasharray="4 5" strokeWidth="2"/>
     <path d={'M246 407L'+u+' '+v} fill="none" stroke={air} strokeWidth="3"/>
     <circle cx={ux} cy={uy} r="15" fill="#28b1ad" stroke={air} strokeWidth="2"/>
     <path d="M246 392A15 15 0 0 0 246 422Z" fill={malam}/>
     {[0,1,2].map(i=><path key={i} d={'M411 '+(v-14+i*14)+'H'+(u+21)+'l7-5m-7 5 7 5'} fill="none" stroke={kuning} strokeWidth="2"/>)}
     <circle cx={u} cy={v} r="12" fill={kertas}/>
     <path d={'M'+u+' '+(v-12)+'a12 12 0 0 0 0 24Z'} fill="#50577a"/>
    </g>
    {/* Skema kedua sudah berada pada bidang pandang. */}
    <g transform="translate(0 402)">
     <path d="M547 0H914" stroke="#658094" strokeDasharray="5 8" strokeWidth="2"/>
     <circle cx="717" r="31" fill={kertas}/>
     <circle cx={bayangX} r="77.5" fill={tembaga} fillOpacity=".42" stroke={kuning} strokeWidth="2"/>
     <g transform="translate(717 0)">{Math.abs(jarak)<3.5&&<path transform={jarak<0?"scale(-1 1)":undefined} d={umbra(31,77.5,Math.abs(jarak)*31)} fill={malam}/>}<circle r="31" stroke={kertas} strokeWidth="1.5" fill="none"/></g>
    </g>
    <text x={ux} y="510" fontSize="24" fill={kertas}>Sudut pandang berubah</text>
    <text x="717" y="510" fontSize="24" fill={kertas}>Bayangan Bumi melintas</text>
  </svg>
}
