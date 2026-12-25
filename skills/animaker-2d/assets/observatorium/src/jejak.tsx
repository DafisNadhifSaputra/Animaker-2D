import React from 'react'
import {camera,e} from './panggung'
import {alih,bingkai,lebar} from './fokus'

export const durasiJejak=600
export const lampu=120,layar=814,tinggi=88
const sasaran=bingkai([{x:260,y:190,lebar:335,tinggi:160},{x:804,y:159,lebar:57,tinggi:222}],1.46)
const hasil=bingkai([{x:704,y:102,lebar:157,tinggi:336}],1.6)
// Geser satu penghalang. Kedua sinar batas, bayangan dan tanda ukur memakai koordinat yang sama.
export function keadaan(f:number) {
 const x=560-220*e(f,138,246)+220*e(f,424,513)
 const bayang=tinggi*(layar-lampu)/(x-lampu)
 const lihat=alih(lebar,sasaran,f,38,115)
 const uji=alih(lihat,lebar,f,120,172)
 const lihatHasil=alih(uji,hasil,f,253,321)
 const bidik=alih(lihatHasil,lebar,f,342,409)
 return {x,bayang,bidik}
}
export function Jejak({f,width=1920}:{f:number;width?:number}) {
 const {x,bayang,bidik}=keadaan(f)
 const a=270-bayang/2,b=270+bayang/2
 const petunjuk=e(f,89,125)*(1-e(f,131,168))
 return <svg width={width} height={width*9/16} viewBox="0 0 960 540" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
   <rect width="960" height="540" fill="#183841"/>
   <g transform={camera(bidik.x,bidik.y,bidik.skala)}>
    <path d="M120 270L814 70V470Z" fill="#ffd666" fillOpacity=".46"/>
    <path d={'M'+x+' 226L814 '+a+'V'+b+'L'+x+' 314Z'} fill="#10242e"/>
    <path d="M72 254h24v32H72Z" fill="#b3624b"/>
    <circle cx="120" cy="270" r="20" fill="#ffd47b"/>
    <circle cx="120" cy="270" r="5" fill="#fff3bf"/>
    <path d="M814 68V472" stroke="#f8daa3" strokeWidth="19"/>
    <path d={'M814 '+a+'V'+b} stroke="#724653" strokeWidth="19" strokeLinecap="butt"/>
    {[a,b].map((y,i)=><path key={i} d={'M120 270L814 '+y} stroke="#fff4c1" strokeWidth="3"/>)}
    <path d={'M'+x+' 226v88'} stroke="#f27e55" strokeWidth="14" strokeLinecap="butt"/>
    <g opacity={petunjuk} transform={'translate('+(515-91*petunjuk)+' 198)'}>
     <path d="M0 0h-66l14 -12m-14 12 14 12" stroke="#97efd3" strokeWidth="6" fill="none"/>
    </g>
    <path d={'M838 '+a+'h16m-8 0V'+b+'m-8 0h16'} stroke="#a9efcd" strokeWidth="4" fill="none"/>
   </g>
 </svg>
}
