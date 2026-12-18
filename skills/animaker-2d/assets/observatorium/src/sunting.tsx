import React from 'react'
import { C, T, e, clip, sin, pi, mix, type Shot } from './panggung'
import { halus, lintas } from './gerak'

// Waktu lokal cuplikan. 0..1 menulis, 1..2 gelas, 2..3 memeriksa, 3..4 mundur.
// Onset ucapan bisa berubah saat penutur mengambil ulang rekaman.
export function urutanMeja(q: Shot) {
  const {i,u,t,h,seconds}=q
  const dari = t - h*seconds
  if (i===0) return {
    z: 2.08+ .32*e(u,.09,.68)-.33*e(u,.69,.98),
    pusat: 496-56*e(u,.24,.53)+31*e(u,.6,.9),
    tinggi: 315+12*e(u,.13,.6),
    zoom: 1.26-.19*e(u,.21,.58)+.15*e(u,.7,1),
    waktu: 0, lihat:0,
  }
  if(i===1) return {z:u,pusat:471,tinggi:327+18*e(u,.15,.65),zoom:1.22+.21*e(u,.11,.55)-.23*e(u,.74,1),waktu:0,lihat:0}
  if(i===2){
    const batas=Math.max(.01,Math.min(.97,h*seconds/Math.max(1/60,seconds-1/60)))
    const v=clip((u-batas)/(1-batas))
    const z = u<batas? 1+.28*(u/batas):1.28+1.72*v
    const zoom = lintas(v,[[0,1.20],[.19,1.05],[.36,1.08],[.63,2.30],[.80,2.30],[1,1.69]])
    return {z,pusat:471+57*e(v,.35,.63)-32*e(v,.8,1),tinggi:345-55*e(v,0,.18)+82*e(v,.33,.64)-24*e(v,.8,1),zoom,waktu:dari,lihat:v}
  }
  return {z:3+u,pusat:496-33*e(u,0,.73),tinggi:348-77*e(u,0,.73),zoom:1.69-.67*e(u,0,.73),waktu:0,lihat:1}
}

// Kawanan bergerak mengikuti arus udara yang sama. Sayap tidak mengepak serempak.
export function Kawanan({t,x,y,s=1}:{t:number;x:number;y:number;s?:number}){
  return <g transform={T(x,y,s)}>
    {[0,1,2].map((n)=>{
      const f=t*5.4+2*n, k=5.4*sin(f)+3
      return <path key={n} transform={T(-n*29,8*sin(.97*t+n)+n*8,1-.12*n)}
        d={`M-12 ${-k}Q-5 ${-k-2} 0 0Q6 ${-k-2} 13 ${-k}`}
        stroke={C.ink} strokeWidth="2.5" fill="none" opacity=".55"/>
    })}
  </g>
}
// Tudung lensa dari pinggir lembaran, hanya saat berpindah dari arsip ke lokasi.
// Dua sisi berbagi satu waktu, sehingga tidak ada satu frame kosong di tengah.
export function TepiHalaman({d}:{d:number}){
  const a=halus((d+.34)/.7)
  if (a<=0||a>=1) return null
  const x=mix(1550,-670,a)
  return <g transform={T(x,270,1,-9)}>
    <path d="M-579 -660H615V660H-579Z" fill={C.ink} opacity=".2"/>
    <path d="M-562 -660H562V660H-562Z" fill={C.cream}/>
    <path d="M-562 -660H562V660H-562Z" fill="url(#linen)"/>
    <path d="M-550 -660V660M540 -660V660" stroke={C.tan} strokeWidth="7"/>
    <path d="M-502 80Q-325 -45 -235 -175T147 -41Q245 39 453 -110" stroke={C.lake} strokeWidth="21" fill="none"/>
    <circle cx="-235" cy="-175" r="14" fill={C.wine}/><circle cx="147" cy="-41" r="14" fill={C.wine}/>
  </g>
}
export function Pindah({q}:{q:Shot}) {
  if(q.k==='jejak'&&(q.i===1||q.i===2))
    return <TepiHalaman d={q.i===1?q.t-q.seconds:q.t}/>
  return null
}
