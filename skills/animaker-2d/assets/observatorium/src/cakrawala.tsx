import {lambaian} from './pentas'
import React from 'react'
import {C,T,clip,cos,sin,pi,e,hash,list,Label,mix,Trace,pop,rad,polar,Sky,wash,camera,Sun,waves, type Shot} from './panggung'
import {Person, Walker} from './pemain'
import {Palm,Town,Orange,Boat} from './kota'
import {Kucing,Pot} from './kedai'
import {Gerhana} from './langit'
import {Cinema, Moon} from './museum'
import {Semut} from './percobaan'
import {menoleh,halus,lintas} from './gerak'
import {Kawanan,TepiHalaman} from './sunting'

// Tepi bayangan dibatasi cakram Bulan. Geometri garis penunjuk dan batas gelap sama.
export function Bulan({x,y,r,p=.74,ring=0,id="bulan"}:{x:number;y:number;r:number;p?:number;ring?:number;id?:string}){
  const dx=-344+187*p
  return <g transform={T(x,y,r/100)}>
    <defs><clipPath id={id}><circle r="100"/></clipPath></defs>
    <circle r="159" fill="url(#glow)" opacity=".33"/>
    <circle r="102" fill={C.cream}/>
    <g clipPath={`url(#${id})`}>
      <circle r="100" fill={C.ivory}/>
      <path d="M-100 -7Q-16 140 100 -20V120H-100Z" fill={C.sand} opacity=".25"/>
      {list(18).map(i=><circle key={i} cx={89*sin(i*7.91)} cy={94*cos(2.37*i)} r={4+14*hash(i+5)} fill={C.sand} opacity=".36"/>)}
      <circle cx={dx} cy="38" r="244" fill={C.rose} opacity=".28"/>
      <circle cx={dx} cy="38" r="234" fill={C.wine} opacity=".76"/>
      <circle cx={dx} cy="38" r="227" fill={C.night} opacity=".68"/>
      <circle cx={dx} cy="38" r="234" fill="none" stroke={C.sun} strokeWidth="2" opacity={ring}/>
    </g>
  </g>
}

export function Atap({t,tinggi=0}:{t:number;tinggi?:number}){
  return <g transform={T(0,tinggi)}>
    {list(13).map(i=>{
      const x=i*94-88, y=367-79*hash(i+9)
      return <g key={i} transform={T(x,y)}>
        <path d="M-49 0V183H50V0L-6 -29Z" fill={i%3?C.ink:C.dusk}/>
        <path d="M-54 3L-7 -37H7L56 4H45L-5 -25L-52 9Z" fill={C.hole}/>
        {list(3).map(j=><rect key={j} x={-33+j*24} y="21" width="14" height="24" rx="3" fill={hash(i*3+j)>.46?C.cream:C.night} opacity={.73+.07*sin(.9*t+i)}/>)}
      </g>
    })}
  </g>
}
export function Malam({t,foto=false}:{t:number;foto?:boolean}){
  return <>
    <Sky kind="malam" stars t={t}/><Bulan x={687} y={155} r={96} p={.72}/>
    <Atap t={t}/>
    <path d="M0 395H960V540H0Z" fill={C.dark}/>
    <path d="M0 410H960V540H0" fill={C.bruise}/>
    {list(9).map(j=><path key={j} d={`M${93*j+100} 410l${53*(j-4)} 151`} stroke={C.ink} strokeWidth="3" opacity=".54"/>)}
    <path d="M0 326H960M0 337H960" stroke={C.dark} strokeWidth="7"/>
    {list(10).map(j=><path key={j} d={`M${j*112} 330v79`} stroke={C.dark} strokeWidth="8"/>)}
    <path d="M-70 -19Q205 127 496 -16" stroke={C.dark} fill="none" strokeWidth="4"/>
    {[35,116,199,289,374,455].map((x,i)=>{
      const u=(x+70)/566
      return <g key={i} transform={T(x, -19+292*u*(1-u)+3*u*u,1,5*sin(1.8*t+i))}>
        <circle cy="20" r="44" fill="url(#glow)" opacity=".38"/><rect x="-6" y="0" width="12" height="13" rx="2" fill={C.navy}/>
        <circle cy="18" r="8" fill={C.cream}/>
      </g>
    })}
    <Pot t={t} x={889} y={429} s={1.08}/>
    <g transform={T(-32,184,.77)}><Kucing t={t} look={foto?1:e(t,1.2,1.74)}/></g>
  </>
}
function Potret({u,t,akhir=false}:{u:number;t:number;akhir?:boolean}){
  const masuk=e(u,0,.19), dekat=akhir?0:e(u,1.04,1.75)
  return <g transform={T(480,277+172*(1-masuk),.74+.26*masuk+.43*dekat,(-7+7*masuk)+sin(t*1.57)*.67)}>
    <rect x="-193" y="-235" width="386" height="470" rx="35" fill={C.dark} stroke={C.glass} strokeWidth="4"/>
    <defs><clipPath id="jepretan"><rect x="-177" y="-213" width="354" height="396" rx="19"/></clipPath></defs>
    <g clipPath="url(#jepretan)">
      <rect x="-180" y="-215" width="360" height="401" fill={wash('malam')}/>
      {list(40).map(i=><circle key={i} cx={326*hash(i+11)-164} cy={336*hash(i*11)-216} fill={C.ivory} r={1+hash(i)}/>)}
      {akhir?<g transform={T(-341,-186,.61)}>
        <Malam t={2.7} foto/><Person x={452} y={467} s={1.77} t={2.7} pose="wave" wrist={lambaian(.71)} turn={.16} action={1}/>
      </g>:<>
        <Bulan x={0} y={-34} r={114+28*dekat} p={.72} ring={e(u,.53,.83)-e(u,1.31,1.58)}/>
        {u<.96&&<g transform={T(-96,89,pop(u,.52,.8)*(1-e(u,.88,.96)),-7)}><path d="M0 0Q-24 -60 18 -113l-4 22m4 -22l-23 9" fill="none" stroke={C.gold} strokeWidth="6"/></g>}
      </>}
    </g>
    <path d="M-41 207H41" stroke={C.white} strokeWidth="6"/>
    <path d="M-377 504L-250 154Q-236 123 -212 132L-180 68Q-160 46 -147 63Q-129 78 -158 132L-178 208Q-139 227 -159 277L-218 540Z" fill={C.skin}/>
  </g>
}
function Teras(q:Shot){
  const {i,u,clock:t}=q
  if(i===0)return <>
    <Malam t={t}/>
    <Person x={410} y={464} t={t} s={1.75} turn={.18+.25*e(u,.12,.45)} pose="wave" wrist={{x:36+(lambaian(t).x-36)*e(u,.09,.38),y:-50+(lambaian(t).y+50)*e(u,.09,.38)}} action={e(u,.13,.44)} tanggap={menoleh(q.t-.26,-1,.82)}/>
    <g transform={T(181,540-142*e(u,.05,.45),1,-13+10*e(u,.12,.53))}>
      <rect x="-62" y="-106" width="124" height="216" rx="22" fill={C.dark} stroke={C.mint} strokeWidth="5"/>
      <rect x="-50" y="-88" width="100" height="164" rx="11" fill={wash('malam')}/>
      <Bulan id="lens" x={19} y={-43} r={24}/><circle r="12" cy="94" fill={C.ivory}/>
      <path d="M-70 178Q-95 57 -69 29Q-56 18 -51 40L-51 87Q-12 84 5 133L15 250H-81" fill={C.peach}/>
    </g>
    <rect width="960" height="540" fill={C.white} opacity={e(u,.858,.887)-e(u,.888,1)}/>
  </>
  if(i===1)return <>
    <Malam t={t}/>
    <Person x={419} y={566} t={t} s={2.33} turn={.59-.48*e(u,.08,.3)+.48*e(u,.65,.89)}
     tanggap={menoleh(q.t-.25,-1)} down={.68} pose="wonder" action={e(u,.02,.15)-.8*e(u,.75,1)}
     wrist={{x:55,y:-98+22*e(u,.18,.39)-18*e(u,.73,.95)}} prop="phone"/>
    <Label x={276} y={112} size={94} r={-9} color={C.gold} s={pop(u,.13,.33)*(1-e(u,.6,.87))}>?</Label>
  </>
  return <><Sky kind="ruang" stars t={t}/><Potret u={i-2+u} t={t}/></>
}
function Orbit({q}:{q:Shot}){
  const {i,u,clock:t}=q
  if(i===0)return <><Sky kind="malam" stars t={t}/><Bulan x={480+106*e(u,.41,.95)} y={239} r={203-64*e(u,.4,.97)} p={.72+.15*e(u,.2,.96)}/>
    <Label x={221} y={254} size={41} s={e(u,.42,.71)}>Gerhana Bulan</Label></>
  if(i===1)return <Gerhana {...q} i={0} t={t} u={.55+.45*u}/>
  if(i===2)return <><Sky kind="ruang" stars t={t}/><g transform={T(460,770-473*e(u,.43,.94),1-.86*e(u,.43,.94))}>
    <circle cy={0} r="435" fill={C.lake}/><path d="M-238 -361Q-86 -443 69 -423L120 -319L-28 -239L-88 -297Z" fill={C.leaf}/>
    <Person x={0} y={-434} t={t} s={1.02} pose="wave" wrist={lambaian(t)} action={e(u,.1,.35)} />
    </g></>
  return <><Sky kind="malam" t={t} stars/>
    <Bulan x={486+108*e(u,.38,.72)} y={216} r={180} p={.82} ring={e(u,.14,.54)}/>
    <Atap t={t} tinggi={151-32*e(u,.59,.96)}/>
    <path d="M0 480H298L386 540H0Z" fill={C.dusk}/>
    <path d="M0 479H298L306 485H0Z" fill={C.wine}/>
    <path d="M89 503H232M52 526H126M277 517H306" stroke={C.ink} strokeWidth="4" strokeLinecap="round" opacity=".5"/>
    <Person t={t} x={190} y={518} s={1.64} id={3} turn={.52+.42*e(u,.28,.72)} down={-.73} pose="wonder" action={e(u,.38,.77)} />
  </>
}
function Pita({x,y,text,p,w=300}:{x:number;y:number;text:string;p:number;w?:number}){
  if(p<=0)return null
  return <g transform={T(x,y+14*(1-p),.96+.04*p)} opacity={p}>
    <rect x={-w/2} y="-32" width={w} height="60" rx="11" fill={C.navy}/>
    <Label x={0} y={9} size={30}>{text}</Label>
  </g>
}
export function Laut({t}:{t:number}){
  return <>
    <Sky kind="siang" t={t}/>
    <Sun x={718} y={142} r={61}/>
    <path d="M-30 191Q40 187 97 179Q154 126 199 178Q234 164 288 188Z M442 113q44 -17 58 -9q39 -27 69 0q71 0 101 14" fill={C.white} opacity=".59"/>
    <Kawanan t={t} x={1310*((.25+t*.047)%1)-150} y={88}/>
    {waves(t,274,11)}
    {list(17).map(j=><path key={j} d={`M${713+25*sin(j*5+t)} ${290+13*j}h${(16+4*j)*sin(j*6.5+t)}`}
      stroke={C.sun} strokeWidth="5" strokeOpacity=".53"/>)}
    <Boat x={154+54*sin(.32*t)} y={310} s={.59} t={t}/>
    <path d="M-3 475L277 433L703 433L963 475V550H-3Z" fill={C.wood}/>
    <path d="M0 481H960M0 505H960" stroke={C.clay} strokeWidth="10"/>
    {[78,886].map(x=><g key={x} transform={T(x,478)}><rect x="-17" width="34" y="-119" height="120" rx="5" fill={C.wood}/>
      <path d="M-23 -94H23M-23 -83H23" stroke={C.sand} strokeWidth="10"/></g>)}
  </>
}
function Yunani(q:Shot){
  const {i,u,clock:t}=q
  if(i<2)return <>
    <Laut t={t}/>

    {i===1&&<>
      <Trace d="M370 274H874" p={e(u,.08,.88)} len={505} color={C.ivory} w={4}/>
      <g transform={T(370+504*e(u,.08,.88),274,1-e(u,.92,1),34)}>
        <path d="M0 0L-9 -26V-135H9V-26Z" fill={C.gold}/><path d="M0 0L-9 -26H9" fill={C.cream}/><path d="M0 0L-4 -10H4" fill={C.ink}/>
      </g>
    </>}
    <Person id={0} back x={261} y={496} t={t} s={1.44} pose="look" action={e(i+u,.14,.54)} lean={-3}/>
  </>
  const z=i-2+u, close=e(z,.5,1.27)
  return <>
    <Town t={t} ancient people agora/>
    <rect width="960" height="540" fill={C.night} opacity={.57*close}/>
    <Person id={3} x={219} y={486} t={t} s={1.76} turn={.8-.39*e(z,.54,.96)} pose="point" action={e(z,.4,1.05)} tanggap={menoleh(q.t-.51,1,.7)}/>
    <Pita x={222} y={89} text="Anaximenes" p={e(z,.9,1.14)} w={244}/>
    <g transform={T(625,289+80*(1-close),close)}>
      <path d="M-208 0V34a208 37 0 0 0 416 0V0Z" fill={C.clay}/>
      <ellipse rx="208" ry="37" fill={C.lake} stroke={C.sand} strokeWidth="7"/>
      <path d="M-167 -5L-94 -20L19 -18L61 8L-54 25L-124 15ZM79 -8L116 -18L150 -2L99 9Z" fill={C.lime}/>
      {[-1,0,1].map(j=><g key={j} transform={T(j*120,118-9*sin(3*t+j),e(z,1.48+.09*j,1.79+.09*j))}>
        <path d="M0 28V-24L-12 -10M0 -24L12 -10" fill="none" stroke={C.glass} strokeWidth="6"/>
      </g>)}
      <Label x={0} y={-85} size={29} shadow>Gagasan Bumi pipih</Label>
    </g>
  </>
}

function Arsip(q:Shot){
  const {i,u,clock:t}=q
  if(i===0)return <>
    <Sky kind="papan" t={t} stars/>
    <g transform={T(485,266,1,12*sin(q.t*1.4))}>
      <ellipse rx={151} ry={34+117*e(u,.12,.67)} fill={C.lake}/>
      <ellipse rx={144} ry={24+60*e(u,.12,.67)} fill="none" stroke={C.glass} strokeDasharray="6 9" strokeWidth="3"/>
      <Label x={0} y={42} size={136} color={C.ivory} s={pop(u,.46,.76)}>?</Label>
    </g></>
  const z=i-1+u, cari=e(z,1.16,1.74)
  return <><Sky kind="ruang" t={t}/><rect width="960" height="540" fill="url(#linen)"/>
    {[0,1].map(n=>{
      const a=e(z,.08+.47*n,.37+.47*n)
      return <g key={n} transform={T(264+429*n,295+514*(1-a)-32*cari-520*e(z,2.02+n*.13,2.53+n*.13),1,(n?4:-5)*(1-cari))}>
        <rect x="-164" y="-210" width="328" height="373" fill={C.cream} rx="11"/>
        <rect x="-178" y="-221" width="356" height="28" fill={C.sand} rx="12"/>
        <circle cy="-65" r="103" fill={n?C.navy:C.sea}/>
        <Person id={n?7:4} x={0} y={26} s={.92} dir={n?-1:1} t={t+n} pose="wonder" action={.87*cari} turn={.34+.24*cari}/>
        <Label x={0} y={84} size={36} color={C.ink}>{n?'Parmenides':'Pythagoras'}</Label>
        {list(3).map(j=><path key={j} d={`M-105 ${106+j*12}h${135+54*hash(j+n)}`} stroke={C.clay} strokeWidth="4" opacity=".47"/>)}
      </g>})}
    {i===3&&<g transform={T(480,271+470*(1-e(u,.28,.73)),1,-4+5*e(u,.34,.88))}>
      <rect x="-180" y="-161" width="360" height="322" fill={C.ivory}/>
      <rect x="-194" y="-166" width="388" height="24" rx="9" fill={C.tan}/>
      <rect x="-194" y="140" width="388" height="24" rx="9" fill={C.tan}/>
      <Label x={0} y={-60} size={36} color={C.wine}>De Caelo</Label>
      {list(5).map(n=><path key={n} d={`M-117 ${-13+25*n}h${(211+29*hash(n))*e(u,.45+.045*n,.71+.045*n)}`} stroke={C.wood} strokeWidth="5"/>)}
    </g>}
    <Pita x={480} y={465} w={462} p={cari*(1-e(z,2,2.27))} text="Siapa duluan? Belum pasti."/>
    <TepiHalaman d={(z-3)*4}/>
  </>
}
function Naskah(q:Shot){
  const {u,clock:t}=q
  return <><Town ancient t={t} agora/><rect width="960" height="540" fill={C.dark} opacity=".46"/>
    <Person x={226} y={499} t={t} s={1.85} id={8} pose="point" tunjuk={-22} turn={.36+.38*e(u,.25,.58)} action={e(u,.34,.79)} down={-.44}/>
    <Pita x={217} y={66} p={e(u,.08,.38)} w={298} text="Aristoteles"/>
    <g transform={T(664,278,.93+.07*e(u,.06,.88),-3+3*e(u,.11,.92))}>
      <rect x="-214" y="-190" width="428" height="378" fill={C.cream}/>
      {[-190,184].map(y=><rect key={y} x="-226" y={y-14} width="452" height="28" rx="12" fill={C.tan}/>)}
      <Label x={0} y={-124} size={29} color={C.ink}>Abad ke-4 SM</Label>
      <circle r="91" fill={C.night}/><Bulan x={0} y={0} r={75} p={.33+.45*e(u,.26,.9)}/>
      <Label x={0} y={142} size={27} color={C.wine}>De Caelo · II.14</Label>
    </g></>
}

function Bioskop(q:Shot){
  const {i,u,clock:t}=q
  if(i===0)return <><Naskah {...q}/><TepiHalaman d={q.t}/></>
  if(i===3)return <Gerhana {...q} i={0} t={t}/>
  const z=i-1+u
  const d=lintas(z,[[0,0],[.36,0],[1.38,4],[1.65,4.06],[2,6.18]])
  return <><Cinema {...q} i={2} t={d}/><g transform={T(0,0)}>
    <path d="M0 0H960V540H0Z" fill={C.night} opacity=".06"/>
    <g transform={T(401,98,pop(z,1.02,1.22)*(1-e(z,1.61,1.89)),-8)}>
      <path d="M-93 -29H90Q105 -26 101 -4L95 29H40L23 54L21 28H-96Z" fill={C.ivory}/>
      <Label x={0} y={10} color={C.ink} size={32}>Aduh...</Label>
    </g></g></>
}
function Gumpal({x,y,k=1,r=0}:{x:number;y:number;k?:number;r?:number}){
 return <g transform={T(x,y,1,r)}>
   <path d={`M${-86+61*k} ${-58+40*k}L${-17+10*k} ${-58+33*k}L${86-64*k} ${-58+41*k}L${86-58*k} ${26-25*k}L${86-66*k} ${58-36*k}L${6-8*k} ${58-30*k}L${-86+63*k} ${58-42*k}Z`} fill={C.ivory}/>
   <path d="M-18 -16L8 -9L-4 10L13 21M-3 8L-18 6L-7 23M20 -12L9 0L21 4" stroke={C.sand} strokeWidth="3.2" opacity={.75*k} fill="none"/>
 </g>
}
export const jatuh=(q:number)=>{const a=clip(q/.52),b=clip(q)
  return {kecil:136+306*a*a-15*sin(pi*clip((q-.52)/.14)),lebar:136+326*(b*b*(3-2*b)),x:646+46*sin(b*4*pi)*sin(b*pi),sudut:21*sin(b*4*pi)*sin(pi*b)}
}
function Lantai({t}:{t:number}){
 return <><Sky kind="papan" t={t}/>
  <path d="M0 458H960V540H0" fill={C.wood}/><path d="M0 465H960V540H0" fill={wash('meja')}/>
  {list(9).map(i=><path key={i} d={`M${i*119} 465l${27*(i-4)} 83`} stroke={C.wood} strokeWidth="2" opacity=".35"/>)}
  <path d="M0 0H960V540H0Z" fill="url(#linen)"/>
 </>
}

function Lembar(q:Shot){
 const {u,i,clock:t}=q
 const z=i+u
 if(i===2)return <>
  <Sky kind="papan" t={t}/>
  <g transform={T(465,249,1.08)}>
   <g transform={T(0,0,1-e(u,.58,.8))}>
    <ellipse rx="231" ry="51" fill={C.tan}/><ellipse rx="218" ry="44" fill={C.lake}/>
    <path d="M-167 -5L-94 -20L19 -18L61 8L-54 25L-124 15ZM79 -8L116 -18L150 -2L99 9Z" fill={C.lime}/>
   </g>
   <g transform={T(0,-72+72*e(u,.61,.92),e(u,.55,.77))}>
    <path d="M-206 12Q0 -145 206 12Z" fill={C.glass}/><path d="M-43 -63q43 -70 86 0" stroke={C.hole} fill="none" strokeWidth="19"/>
    <rect x="-215" y="0" width="430" height="22" rx="10" fill={C.lake}/>
   </g>
   {list(5).map(n=><g key={n} transform={T(-165+n*82,127+6*sin(t*4+n))}><path d="M0 42V-47l-12 12M0 -47l12 12" stroke={C.glass} strokeWidth="5" fill="none"/></g>)}
   <Label x={0} y={-146} size={30}>Gagasan Anaximenes</Label>
  </g>
 </>
 const drop=i===3?.78+.22*e(u,.02,.58):.78*e(z,1.04,1.98)
 const a=jatuh(drop),k=e(z,.3,.64)
 return <>
  <Lantai t={t}/>
  <ellipse cx="292" cy="468" rx={86-54*k} ry="8" opacity={.13+.26*e(drop,.31,.51)} fill={C.wood}/>
  <ellipse cx={a.x} cy="468" rx={99} ry={11} opacity={.12+.24*drop} fill={C.wood}/>
  <Gumpal x={292} y={a.kecil} k={k} r={-5*sin(pi*k)+92*e(drop,0,.51)}/>
  <g transform={T(a.x,a.lebar,1,a.sudut)}>
   <g transform={`scale(1 ${1-.944*e(drop,0,.27)})`}><Gumpal x={0} y={0} k={0}/></g>
  </g>
  {i===0&&[292,646].map((x,j)=><g key={j} transform={T(x,136-232*e(z,.9,1))}>
    <path d="M-32 -218L-39 -17Q-45 20 -24 22L-9 -1L17 17Q40 18 35 -18L30 -230Z" fill={C.skin}/>
    <path d="M-17 -21L-8 -1L7 -11" fill="none" stroke={C.peach} strokeWidth="13"/>
  </g>)}
  {i===3&&<g transform={T(829,462,1.24)}><Person x={0} y={0} t={t} dir={-1} id={0} down={.84} pose="wonder" action={e(u,.35,.61)} tanggap={menoleh(q.t-1.4,1)}/></g>}
 </>
}
function Kunci(q:Shot){
 const {i,u,clock:t}=q
 if(i>1)return <>
  <Town t={t} ancient people noon agora/>
  <Person t={t} x={237} y={487} id={3} s={1.68} pose="look" action={e(u,.36,.69)} turn={.55}/>
  {i===2?<g transform={T(599,202,e(u,0,.34))}>
    <ellipse rx="204" ry="117" fill={C.ivory}/>
    <path d="M-172 39L-223 100L-108 76" fill={C.ivory}/>
    <ellipse cy="-28" rx="115" ry="23" fill={C.lake}/><path d="M-91 -29l40 -10 60 4 33 11 -48 12Z" fill={C.lime}/>
    <path d={`M0 6v${44*e(u,.31,.71)}l-12 -12m12 12l12 -12`} stroke={C.red} strokeWidth="7" fill="none"/>
    <Label x={58} y={58} color={C.navy} size={50}>?</Label>
  </g>:<><Pita x={480} y={84} p={e(u,.14,.41)} w={460} text="Miletos · abad ke-6 SM"/>
    <Walker x={983} y={468} dir={-1} s={1.21} t={q.t} id={6} prop="basket"/></>}
 </>
 const a=e(i+u,.71,.82)
 const f=clip((i+u-.71)/.11)
 return <><Lantai t={t}/><Person id={0} t={t} x={252} y={469} s={1.81} pose="point" action={.95} turn={.6} down={a} tanggap={menoleh(q.t-2.18,1)}/>
  <ellipse cx="583" cy="470" rx="54" ry="9" fill={C.wood} opacity={.11+.42*f}/>
  <g transform={T(584,138+304*f*f-22*sin(pi*clip((u-.82)/.14))*(1-i),1,91*a)}>
   <circle r="22" fill="none" stroke={C.gold} strokeWidth="12"/>
   <path d="M0 22v72h20v-13H5V66h15" stroke={C.gold} strokeWidth="13" fill="none"/>
  </g>
  <g transform={T(582,115-211*e(i+u,.71,.85))}>
    <path d="M-37 -183L-44 -17Q-34 41 -20 24L-6 -2L23 25Q52 4 32 -39L24 -189Z" fill={C.peach}/>
    <path d="M-9 -26L-8 4" stroke={C.skin} strokeWidth="11"/>
  </g>
  {i===1&&<Label x={548} y={226} size={98} color={C.gold} s={pop(u,.05,.36)} r={6}>?</Label>}
 </>
}
export function BolaKulit({t,p}:{t:number;p:number}){
 const pts=(angle:number)=>`${100*sin(angle*rad)} ${-100*cos(angle*rad)}`
 // Diagram perumpamaan dalam dialog Plato. Dua belas bidang berwarna.
 return <g transform={T(0,0,1,16*sin(t*.91))}>
  <circle r="101" fill={C.wood}/>
  {list(12).map(n=>{
    const a=30*n
    return <g key={n} transform={T(0,0,e(p,n*.034,n*.034+.24))}><path d={`M0 0L${pts(a)}A100 100 0 0 1 ${pts(a+30)}Z`} fill={[C.red,C.lake,C.gold,C.mint,C.rose,C.sand][n%6]}/>
      <path d={`M0 0L${pts(a)}`} fill="none" stroke={C.ivory} strokeDasharray="2 3" strokeWidth="1.6"/></g>})}
  <circle r={13} fill={C.cream}/><path d="M-85 29Q4 106 91 -28Q81 70 10 99Q-64 104 -85 29" fill={C.navy} opacity=".23"/>
  <path d="M-65 -43Q-49 -69 -18 -74" stroke={C.white} opacity=".52" strokeWidth="10" strokeLinecap="round" fill="none"/>
 </g>
}
function Plato(q:Shot){
 const {i,u,clock:t}=q
 if(i===0)return <><Town ancient agora t={t}/><rect width="960" height="540" fill={C.hole} opacity=".41"/>
   <Person t={t} id={2} dir={-1} x={709} y={501} s={1.84} turn={.51} prop="scroll" pose="carry" wrist={{x:47,y:-66}}/>
   <Pita x={294} y={188} w={404} p={e(u,.23,.54)} text="Plato · abad ke-4 SM"/>
   <Label x={297} y={272} size={44} s={e(u,.42,.66)} shadow>Phaedo</Label>
   <TepiHalaman d={(u-.88)*3.6}/></>
 const far=i===1?1-e(u,.2,.92):0
 return <>
   <Sky kind="malam" stars t={t}/>
   {i===1?<g transform={T(480,250+261*far,.78+1.34*far)}>
    <circle r="190" fill={C.sea}/><path d="M-157 -67Q-104 -142 -54 -108L-12 -131L38 -88L17 -44L-9 -5L-90 -14L-109 49L-143 10ZM35 19L73 -21L148 0L123 84L79 124Z" fill={C.lime}/>
    <Label x={0} y={45} size={128} s={e(u,.54,.89)}>?</Label></g>:
    <g transform={T(480,261+31*(i===2?e(u,.5,.85):1-e(u,.06,.44)),i===2?1.75:1.75-1.29*e(u,.08,.86))}>
      <BolaKulit t={t} p={i===2?u:1}/>
    </g>}
   {i===2&&<Label x={480} y={75} size={33} s={e(u,.52,.8)}>12 potong kulit</Label>}
   {i===3&&<Pita x={480} y={441} text="Perumpamaan Plato" w={390} p={e(u,.15,.43)}/>}
 </>
}
function Mundur(q:Shot){
 const {i,u,clock:t}=q,z=i+u
 if(i<=1){
 const step=259*e(z,1.01,1.94)
 return <><Malam t={t}/>
   <Person x={677} y={456} id={0} t={t} s={1.28} dir={-1} pose="wave" wrist={lambaian(t)} action={e(z,.38,.86)}/>
   <Person x={428-step} y={483} id={1} t={t} s={1.57} go={-step/1.57} prop="phone" turn={.82} wrist={{x:54,y:-103}}/>
   <g transform={T(428-step+94,314)}>
    <path d={`M0 0L${200+step} -${118+142*e(z,1.12,1.84)}V153Z`} fill={C.ivory} opacity={.09*e(z,.84,1.2)}/>
   </g></>
 }
 return <><Sky kind="ruang" stars t={t}/>
   <g transform={T(487,749-272*e(z,2,3.66),1.65-.91*e(z,2,3.66))}>
     <circle r="271" fill={C.lake}/><path d="M-193 -164Q-90 -269 30 -241L96 -155L31 -143L-6 -59L-150 -73Z" fill={C.lime}/>
     <Person x={0} y={-271} id={1} t={t} s={.68} prop="phone" pose="carry" turn={.64}/>
   </g>
   <Label x={487} y={94} size={77} s={pop(z,3.15,3.58)} color={C.gold}>?</Label></>
}
export function Keping({w=1}:{w?:number}){
  return <g>
   <ellipse rx={86*w+5} ry="87" fill={C.wood}/>
   <g transform={`scale(${w} 1)`}>
    <circle r="86" fill={C.gold}/><circle r="74" fill={C.tangerine} stroke={C.cream} strokeWidth="4"/>
    <path d="M-57 -45Q-11 -94 49 -50L-39 58Q-66 42 -72 17Z" fill={C.cream} opacity=".25"/>
    <Label x={0} y={18} size={59} color={C.sun}>Rp</Label>
   </g>
  </g>
}
function Jejak(q:Shot){
 const {i,u,clock:t}=q
 if(i<=1){
   const z=i+u, v=e(z,.17,.76), ring=e(z,.64,.89)
   return <>
    <Sky kind="malam" stars t={t}/>
    <Bulan x={573+34*v} y={247} r={154+52*v} p={.31+.46*v} ring={ring}/>
    <Person id={8} x={195} y={522} s={1.8} t={t} pose="wonder" action={e(z,.29,.64)} turn={.68} tanggap={menoleh(q.t-.34,-1)}/>
    <g opacity={ring}>
      <path d="M380 124L655 204" stroke={C.gold} strokeWidth="4" strokeDasharray="6 7"/>
      <Label x={290} y={119} size={30}>Lengkung</Label>
    </g>
    {i===1&&<Label x={833} y={139} s={pop(u,.14,.5)} size={103} color={C.gold}>?</Label>}
   </>
 }
 const z=i-2+u
 return <><Sky kind="ruang" stars t={t}/>
    <Person x={265} y={505} t={t} turn={.27+.32*e(z,.1,.49)} s={1.98} id={0}
      pose="point" action={e(z,.18,.67)} tanggap={menoleh(q.t-.25,-1,.76)}/>
    <g transform={T(644,661-381*e(z,.72,1.32),1.74,-11+11*e(z,.83,1.56))}>
      <Keping w={.1+.9*e(z,1.06,1.47)}/>
      <path d="M-31 257L-40 106Q-57 52 -32 44Q-19 48 -12 71Q3 66 14 74Q26 70 34 81L47 115L52 258" fill={C.skin}/>
      <path d="M-35 56L-23 81" stroke={C.peach} strokeWidth="14" strokeLinecap="round"/>
    </g></>
}
export function proyeksi(z:number){
 const ganti=e(z,3,3.39)
 return {ratio:1-.54*e(z,1.04,2.05)-.36*e(z,2.09,2.74),ganti,
  posisi:342*(e(z,2.91,3.18)-e(z,3.18,3.44)),spin:lintas(z,[[3,0],[4,0],[4.21,-72],[4.46,65],[4.85,263],[5.45,360]])}
}
function Banding(q:Shot){
 const {i,u,clock:t}=q
 const z=(q.k==='senter'?0:4)+i+u
 const {ratio,posisi,spin}=proyeksi(z),fruit=z>=3.18
 const lit=e(z,.04,.068), lift=405*(1-e(z,.09,.54))+posisi
 const turn=fruit?1:ratio, other=e(z,5.11,5.47)-e(z,6.14,6.43)
 return <><Sky kind="ruang" t={t}/>
  <rect y="433" width="960" height="115" fill={wash('meja')}/>
  <path d="M0 441H960M0 495H960" stroke={C.wood} strokeWidth="4" opacity=".36"/>
  <g transform={T(53,237)}>
    <path d="M-98 -32H-8L38 -51V51L-8 32H-98Z" fill={C.lake}/>
    <rect x="30" y="-54" width="21" height="108" rx="6" fill={C.mint}/>
    <ellipse cx="52" rx="8" ry="47" fill={C.sun} opacity={lit}/>
  </g>
  <path d="M103 190L925 35V448L103 284Z" fill={C.sun} opacity={.2*lit}/>
  <circle cx="92" cy="236" r={90} fill="url(#glow)" opacity={lit*.7}/>
  <rect x="572" y="47" width="330" height="404" rx="12" fill={C.wood}/>
  <rect x="580" y="39" width="314" height="401" rx="12" fill={C.sand}/>
  <rect x="580" y="39" width="314" height="401" rx="12" fill={C.ivory} opacity={.93*lit}/>
  <defs><clipPath id="proyeksi"><rect x="580" y="39" width="314" height="401" rx="12"/></clipPath></defs>
  <g clipPath="url(#proyeksi)" opacity={lit}>
    <g transform={T(737,238+lift*1.38)}>
      <ellipse rx={turn*115} ry={115} fill={C.hole}/>
      <path d="M-40 243L-51 137Q-61 100 -41 84L-15 97L22 100Q52 102 43 165L56 245Z" fill={C.hole}/>
    </g>
    <ellipse cx="737" cy="238" rx={115-103*e(z,5.21,5.86)} ry="115" stroke={C.gold} strokeWidth="4.6" fill="none" strokeDasharray="6 7" opacity={other}/>
    <Label x={737} y={89} color={C.navy} size={26} s={other}>Jejak koin</Label>
  </g>
  <g transform={T(331,238+lift)}>
    {fruit?<Orange s={.91} r={spin} leaf={false}/>:<Keping w={ratio}/>}
    <g transform={T(0,82,1,-7+5*sin(spin*rad))}>
      <path d="M-43 251L-44 52Q-67 -3 -37 -20L-8 -5Q24 -17 44 17Q55 31 37 68L43 251Z" fill={C.skin}/>
      <path d="M-40 -13L-23 13M30 15l-17 6" stroke={C.peach} strokeWidth="16" strokeLinecap="round"/>
    </g>
  </g>
  {z>6 && z<7&&<g opacity={e(z,6,6.21)-e(z,6.82,7)}>
    <path d={`M331 151H${331+406*e(z,6.02,6.61)}M331 325H${331+406*e(z,6.14,6.73)}`} fill="none" strokeDasharray="6 10" stroke={C.sun} strokeWidth="3"/>
    <circle cx="737" cy="238" r="115" fill="none" stroke={C.gold} strokeWidth="4" strokeDasharray={`${723*e(z,6.15,6.78)} 730`}/>
    <Label x={327} y={85} size={32} s={e(z,6.15,6.46)}>Tetap bundar</Label>
  </g>}
  {z>4.66&&z<5.09&&<g transform={T(335,119,1,spin)}>
     <path d="M-41 0Q0 -22 41 0" stroke={C.sun} strokeWidth="5" fill="none" opacity={sin(pi*(z-4.66)/.43)}/>
  </g>}
 </>
}
function Kilau({x,y,t,s=1}:{x:number;y:number;t:number;s?:number}){
 return <g transform={T(x,y,s)}>
  <circle r="54" fill="url(#glow)" opacity={.48+.12*sin(4*t)}/>
  <path d="M0 -20Q2 -3 17 0Q2 2 0 20Q-2 2 -17 0Q-2 -2 0 -20" fill={C.sun} />
 </g>
}
function Pelayaran(q:Shot){
 const {u,i,clock:t}=q,z=i+u
 return <><Sky kind="malam" t={t} stars/>
  {[-1,1].map(d=>{
    const x=d<0?231:727
    return <g key={d}>
      <path d={`M${x-208} 309H${x+207}`} stroke={C.glass} strokeWidth="3"/>
      <Kilau x={x+47} y={d<0?215:382} t={t} s={1.12}/>
      <rect x={x-208} y="310" width="416" height="174" fill={wash('laut')}/>
      <g opacity=".62">{list(8).map(n=><path key={n} d={`M${x-185+44*n} ${347+66*hash(n)+5*sin(t+n)}h22`} stroke={C.mint} strokeWidth="3"/>)}</g>
      <Boat x={x-83+13*sin(.83*t)} y={394} t={t} s={.75}/>
      <Pita x={x} y={83} w={319} text={d<0?'Mesir':'Lebih ke utara'} p={d<0?e(u+i,.07,.3):e(u+i,.35,.51)}/>
      {d>0&&<Label x={x+47} y={232} s={pop(z,.68,1.13)} size={80} color={C.gold}>?</Label>}
    </g>
  })}
  <rect x="461" width="38" height="540" fill={C.night}/>
  <Label x={480} y={501} size={24}>Menghadap selatan · skema</Label>
 </>
}
export function normal(theta:number,r:number){
 return {x:r*sin(theta*rad),y:-r*cos(theta*rad)}
}
function Panah({a,s=1,t,ulangi}:{a:number;s?:number;t:number;ulangi?:number}){
 // Setelah pindah dari langit ke jeruk, pandangan mendahului tangan.
 // Panah tetap sejajar jari. Acuan "atas" tiap tokoh ialah normal lokal.
 const kiri=a<0, dir=kiri?1:-1
 const u=ulangi??1
 const angkat=e(u,kiri?.40:.51,kiri?.57:.68)
 const garis=e(u,kiri?.56:.67,kiri?.72:.83)
 const lihat=e(u,kiri?.29:.40,kiri?.45:.56)
 const siku=sin(angkat*pi)
 const tangan={x:34+18*angkat+19*siku,y:-54-76*angkat}
 const tanda=e(u,kiri?.10:.22,kiri?.21:.33)-e(u,.43,.6)
 return <g transform={T(0,0,s)}>
    <ellipse rx={17*tanda} ry={4*tanda} fill={C.sun}/>
    <Person id={kiri?0:1} s={.41} x={0} y={0} t={t+(kiri?0:.86)} dir={dir} pose="point"
      action={angkat} turn={.25+.28*lihat} down={-.65*lihat} wrist={tangan} tunjuk={21-111*angkat}/>
    {garis>0&&<g transform={T(dir*22,-66)}>
      <path d={`M0 0V${-53*garis}`} stroke={C.sun} strokeWidth="4.5" fill="none" strokeLinecap="round"/>
      <path transform={T(0,-53*garis,pop(garis,.3,1))} d="M-9 10L0 0L9 10" stroke={C.sun} strokeWidth="4.5" strokeLinejoin="round" fill="none"/>
    </g>}
  </g>
}
function Keliling(q:Shot){
 const {u,i,clock:t}=q
 const z=q.k==='langit'?i-2+u:q.k==='ulang'?4+u:2+i+u
 const r=191,step=e(z,1.42,1.81),sudut=-29+58*step
 const tarik=e(z,3,3.62), inAnt=e(z,.04,.54)
 const zoom=z<2?1+.64*inAnt:1.5-.5*tarik
 const pusat=z<2?0:-29*(1-tarik)
 return <><Sky kind="malam" stars t={t}/>
   <g transform={T(480,z<2?326+(zoom-1)*134:333+(zoom-1)*374,zoom,-pusat)}>
     <Orange leaf={false} s={r/96} r={-6}/>
     {z<2&&<>
       <g transform={T(0,0,1,sudut)}>
          <g transform={T(0,-r-6,.73)}><Semut t={step*4.6+1.2*e(z,.43,.94)}/></g>
          <g transform={T(0,-r-21,e(z,1.08,1.26)-e(z,1.37,1.49)+e(z,1.78,1.98))}>
            <path d="M0 0V-45m-8 9 8 -10 8 10" stroke={C.sun} strokeWidth="3" fill="none"/>
          </g>
       </g>
     </>}
     {[-29,29].map(a=><g transform={T(0,0,1,a)} key={a}>
       {z>=2&&<path d="M0 0V-190" stroke={C.wine} strokeWidth="2.8" strokeDasharray="7 7" opacity={tarik*.72}/>}
       <g transform={T(0,-r)}>
         <circle r={5*e(z,a<0?1.16:1.87,a<0?1.29:2)} fill={C.rose}/>
         {z>=2&&<Panah a={a} t={t} ulangi={q.k==='ulang'?u:undefined} s={a<0?1:e(z,2.7,3.41)}/>}
       </g>
     </g>)}
     {z>=2&&<circle r={7*tarik} fill={C.wine}/>}
   </g>
   {z>=3&&<Label x={480} y={360} size={29} s={q.k==='ulang'?pop(u,.77,.94):e(z,3.59,3.83)} color={C.wine}>Dua arah “atas”</Label>}
 </>
}
function Selatan(q:Shot){
 const {i,u,clock:t}=q
 const z=i-2+u
 // Arah bintang tetap. Saat pengamat menempuh busur, garis singgung ikut berputar.
 const turn=lintas(z,[[0,-26],[.22,-26],[1.53,23],[2,23]])
 const p=normal(turn,174), O={x:302+p.x,y:344+p.y}
 const tinggiBintang=turn*2.52
 return <><Sky kind="malam" stars t={t}/>
   <circle cx="302" cy="344" r="174" fill={C.sea} stroke={C.glass} strokeWidth="6"/>
   <path d="M172 261L215 247L246 255L296 236L335 251L349 300L313 354L261 340L223 367L173 318Z M333 370L388 334L442 354L393 419L372 462L320 447Z" fill={C.mint}/>
   <g transform={T(O.x,O.y,1,turn)}>
     <path d="M-201 0H220" stroke={C.gold} strokeDasharray="8 6" strokeWidth="3"/>
     <Person x={0} y={0} id={0} s={.34} t={t} pose="look" action={.81} turn={.86}/>
     <path d="M0 -73V-111L-7 -103M0 -111L7 -103" stroke={C.sun} strokeWidth="3.5" fill="none"/>
   </g>
   <Pita x={284} y={376} w={228} text="Ke selatan" p={1-e(z,1.04,1.53)}/>
  <path d="M248 435H330L314 423M330 435L314 447" fill="none" stroke={C.gold} strokeWidth="5" opacity={1-e(z,1.04,1.53)}/>
   <g transform={T(755,213)}>
    <defs><clipPath id="jendela"><circle r="144"/></clipPath></defs>
    <g clipPath="url(#jendela)">
      <circle r="144" fill={C.navy}/>
      {list(22).map(i=><circle key={i} cx={285*hash(i+13)-145} cy={135*hash(i+11)-141} r="1.4" fill={C.ivory}/>)}
      <Kilau x={-14} y={-tinggiBintang} t={t} s={1.14}/>
      <path d="M-150 0H150V148H-150Z" fill={wash('laut')}/>
      <path d="M-145 0H145" stroke={C.gold} strokeWidth="4"/>
      {list(8).map(j=><path key={j} d={`M${-108+28*j} ${45+29*sin(j*5+t)}h23`} stroke={C.glass} strokeWidth="3" opacity=".55"/>)}
    </g>
    <circle r="144" stroke={C.ivory} strokeWidth="6" fill="none"/>
    <Label x={0} y={192} size={25}>Pandangan ke selatan</Label>
   </g>
   <Label x={742} y={463} size={21} color={C.glass}>Skema diperbesar</Label>
 </>
}
function Pulang(q:Shot){
 const {u,i,clock:t}=q
 if(i===0)return <Keliling {...q}/>
 if(i===1){
  const jauh=e(u,.26,.81)
  return <><Sky kind="malam" stars t={t}/>
    <g transform={T(480,1714-1424*jauh,1-.86*jauh)}>
      <circle r="1400" fill={C.lake} stroke={C.glass} strokeWidth="9"/>
      <path d="M-1237 -494L-851 -1008L-331 -1020L-120 -1206L375 -998L55 -635L-416 -371L-392 70L-735 120Z M207 -218L582 -406L932 -104L1189 121L742 855L410 531L203 626Z" fill={C.leaf}/>
      <path d="M-321 -1363H321V-1412H-321Z" fill={C.wood}/>
      <g transform={T(0,-1412)}>
        <Person t={t} x={0} y={0} s={.76} pose="look" turn={.71} action={1-e(u,.45,.84)}/>
        <Pot x={167} y={0} t={t}/><Pot x={-167} y={0} t={t}/>
      </g>
    </g>
   </>
 }
 if(i===2)return <>
    <Malam t={t}/>
    <Person t={t} x={369} y={516} s={2.04} pose="wonder" turn={.45+.16*e(u,.41,.79)} down={.92} wrist={{x:53,y:-56-46*e(u,.42,.77)}} action={e(u,.4,.76)} prop="phone" tanggap={menoleh(q.t-1.04,1,.7)}/>
    <g transform={T(559,221,pop(u,.4,.6))}>
      <rect x="-25" y="-25" width="54" height="40" rx="9" fill={C.cream}/>
      <path d="M-19 -19L2 -5L23 -19" stroke={C.wine} fill="none" strokeWidth="4"/>
    </g></>
 return <><Sky kind="ruang" stars t={t}/><Potret u={u} t={t} akhir/></>
}
export function Cakrawala(q:Shot){
 switch(q.k){
  case 'potret':return <Teras {...q}/>
  case 'bekas':return <Orbit q={q}/>
  case 'pipih':return <Yunani {...q}/>
  case 'kunci':return <Kunci {...q}/>
  case 'kertas':return <Lembar {...q}/>
  case 'kulit':return <Plato {...q}/>
  case 'mundur':return <Mundur {...q}/>
  case 'siapa':return <Arsip {...q}/>
  case 'layar':return <Bioskop {...q}/>
  case 'lengkung':return <Jejak {...q}/>
  case 'senter':return <Banding {...q}/>
  case 'putar':return q.i===3?<><Sky kind="malam" stars t={q.clock}/><Bulan x={587+499*e(q.u,.48,.93)} y={228} r={114} p={.61}/><Person id={8} t={q.clock} x={243} y={461} s={1.72} turn={.59} pose="point" action={e(q.u,.23,.54)}/><Kilau x={671} y={137} t={q.clock} s={1.5*e(q.u,.72,.99)}/></>:<Banding {...q}/>
  case 'langit':return q.i<2?<Pelayaran {...q}/>:<Keliling {...q}/>
  case 'atas':return q.i<2?<Keliling {...q}/>:<Selatan {...q}/>
  case 'ulang':return <Pulang {...q}/>
  default:throw Error('Adegan belum disutradarai '+q.k)
 }
}
