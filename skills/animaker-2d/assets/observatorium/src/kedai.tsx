import { urutanMeja, Kawanan } from './sunting'
import { menoleh } from './gerak'
import React from 'react'
import {
  C,
  T,
  camera,
  e,
  clip,
  hash,
  list,
  mix,
  sin,
  cos,
  pi,
  rad,
  Trace,
  Flare,
  Label,
  Sun,
  Sky,
  waves,
  wash,
  type Shot,
} from './panggung'
import { Orange, Palm } from './kota'
import { Person, Walker, Pencil } from './pemain'
import { Semut } from './percobaan'
import { gores, jam, lintas } from './gerak'

export function Tepi({ t, offset = 0, teduh=false }: { t: number; offset?: number; teduh?:boolean }) {
  return (
    <>
      <Sky kind="siang" t={t} />
      <g transform={T(offset, 0)}>
        {teduh?<circle cx="520" cy="-88" r="330" fill="url(#glow)"/>:<Sun x={633} y={100} r={63} />}
        <path
          d="M-150 142q104 -16 218 -13q47 -42 101 -9q100 -12 123 15L168 144ZM505 101q79 -4 101 -18q38 -21 70 3q28 -7 113 13Z"
          fill={C.white}
          fillOpacity=".68"
        />
        <path
          d="M-260 260Q-120 109 118 207Q228 125 435 230Q610 145 670 205Q870 100 1212 239V320H-260Z"
          fill="#84b6a4"
        />
        <Kawanan x={-112+1250*((.26+t/33)%1)} y={153+8*sin(t*.66)} t={t} s={.82} />
        {list(18).map((j) => (
          <g key={j} transform={T(-210 + j * 81, 267 - 18 * hash(j), 0.68 + 0.38 * hash(j + 13))}>
            <path d="M-40 -6v35M34 -7v38" stroke={C.pine} strokeWidth="7" />
            <path d="M-50 0V-45L-9 -72L50 -43V0" fill={[C.cream, C.sand, C.ivory, C.mint][j % 4]} />
            <path d="M-55 -39L-13 -78H20L58 -39H29L-13 -68L-45 -39Z" fill={j % 2 ? C.wood : C.red} />
            <path d="M25 -41H51V0H25ZM-39 -29h11v18h-11Zm25 0h13V0h-13Z" fill={C.navy} fillOpacity=".59" />
          </g>
        ))}
        <path d="M-260 146H1220V312H-260Z" fill={C.ivory} opacity=".119"/>
        {waves(t, 275, 4)}
        <g transform={T(550 + 175 * sin(t * 0.114), 299 + 1.8 * sin(3 * t), 0.64)}>
          <path d="M-85 -18Q-20 -7 99 -26Q81 1 41 1H-49Z" fill={C.pine} />
          <Trace d="M-63 -7L65 -12" w={6} color={C.red} />
          <path d="M-39 -19v-20H9v20" fill={C.cream} />
          <path d="M-57 -36l8 -9H7l27 7Z" fill={C.wood} />
          <Trace d="M-124 5h67m-27 6h43" w={3} color={C.ivory} />
        </g>
      </g>
    </>
  )
}
export function Pot({ x, y, t, s = 1 }: { x: number; y: number; t: number; s?: number }) {
  return (
    <g transform={T(x, y, s)}>
      {list(7).map((j) => (
        <g key={j} transform={T(0, -53, 0.81 + 0.35 * hash(j), -72 + 24 * j + 3 * sin(1.85 * t + j))}>
          <path d="M0 0Q-43 -76 11 -110Q41 -49 0 0" fill={[C.lime, C.leaf, C.pine][j % 3]} />
          <Trace d="M0 -2Q-5 -51 9 -94" color={C.sun} w={2} />
        </g>
      ))}
      <path d="M-44 -60H43L33 0H-31Z" fill={C.red} />
      <path d="M-43 -53H-12L-6 0H-31Z" fill={C.rose} />
      <rect x="-48" y="-68" width="96" height="15" rx="5" fill={C.tangerine} />
      <Trace d="M-35 -29l12 -11 12 11 12 -11 12 11 12 -11 12 11" color={C.cream} w={5} />
    </g>
  )
}
export function Kucing({ t, look }: { t: number; look: number }) {
  return (
    <g transform={T(832, 340)}>
      <Trace
        d={`M26 -12 Q103 14 ${85 + 9 * sin(t * 2)} ${-61 + 10 * cos(2 * t)}`}
        color={C.tangerine}
        w={20}
      />
      <ellipse cx={18} cy={-24} rx={58} ry={31 + 1.5 * sin(t * 2.85)} fill={C.tangerine} />
      <path d="M12 -54l8 17 5 -18m9 2 4 14 6 -13" fill={C.clay} />
      <path d="M-46 -30Q-33 -39 -13 -33L2 -9Q-11 8 -58 5Q-67 3 -61 -7L-46 -14Z" fill={C.tangerine} />
      <path d="M-54 -9Q-78 -11 -74 2Q-73 8 -46 7L-34 4L-39 -6Z" fill={C.ivory} />
      <path d="M-27 -18Q-19 -3 7 -9" stroke={C.clay} strokeWidth="2.5" fill="none"/>
      <path d="M-65 2v4m8 -4v5" stroke={C.tan} strokeWidth="2" fill="none"/>
      <g transform={T(-37, -26 - 22 * look, 1, -8 * look)}>
        <path d="M-32 -4L-28 -42L-9 -23H11L30 -41L31 -2Q36 24 0 26Q-38 28 -32 -4" fill={C.gold} />
        <path d="M-26 -31l10 12 -10 3m48 -13 -9 10 12 3" fill={C.red} />
        <path d="M-26 13Q-9 -6 0 3Q10 -6 24 12Q8 37 -26 13" fill={C.ivory} />
        <path d="M-6 4H3L-2 9" fill={C.wine} />
        {[-1, 1].map((d) => (
          <g key={d} transform={T(d * 14 - 4, -2)}>
            <ellipse rx={3} ry={6 * look} fill={C.ink} />
            <Trace d="M-4 0q4 3 8 0" color={C.ink} w={2 * (1 - look)} />
            <Trace d={`M${d * 9} 9l${d * 17} -3m${-17 * d} 8l${d * 17} 3`} w={1.7} color={C.wood} />
          </g>
        ))}
      </g>
    </g>
  )
}
export function Es({ p, t }: { p: number; t: number }) {
  const slide = e(p, 0.05, 0.28),
    letgo = e(p, 0.32, 0.52),
    bounce = sin(40 * (p - 0.28)) * e(p, 0.24, 0.29) * (1 - e(p, 0.28, 0.54))
  return (
    <g transform={T(729 + 415 * (1 - slide), 400 - 61 * (1 - slide) - 2 * bounce)}>
      <ellipse cy={2+61*(1-slide)} rx={68+18*(1-slide)} ry={11} fill={C.wood} fillOpacity={.07+.22*slide} />
      <Trace
        d={`M${71 + 410 * letgo} -67L${330 + 420 * letgo} ${-108 - 30 * slide}`}
        w={48}
        color={C.peach}
      />
      <path d="M-47 -147H47L35 -3Q0 8 -35 -3Z" fill={C.glass} />
      <path d="M-41 -126H41L31 -8Q0 0 -31 -8Z" fill="#9e462a" />
      <path d="M-39 -106H39L32 -42Q4 -18 -34 -28Z" fill="#d86622" />
      <path d="M-35 -50Q-8 -15 33 -61L30 -12Q0 -2 -31 -12Z" fill={C.tangerine} />
      <Trace d={`M-4 -77L${16 + 5 * bounce} -193l37 -10`} w={9} color={C.rose} />
      {[-23, 5, 24, -5].map((v, j) => (
        <g
          key={j}
          transform={T(
            v,
            -115 + (j % 2) * 12 + 2 * sin(2 * t + j) + 9 * bounce * cos(j),
            1,
            19 * sin(j * 4 + t * 0.64) + 13 * bounce,
          )}
        >
          <rect x="-13" y="-14" width="25" height="28" rx="6" fill={C.ivory} fillOpacity=".77" />
          <Trace d="M-9 -4v-5h11" w={3} color={C.white} />
        </g>
      ))}
      {[0,1,2].map((n)=>{
        const drip=e(p,.39+n*.22,1.38+n*.35)
        return <g key={n} transform={T(-21+20*n,-81+16*n+drip*(48-6*n),.9+.1*sin(t*.86+n))}>
          <ellipse rx="3.2" ry={4+drip} fill={C.glass} opacity=".65"/>
          <circle cx="-1" cy="-2" r="1.1" fill={C.ivory}/>
        </g>
      })}
      <Trace d="M-48 -144H48M-31 -118l5 72m1 9 1 9" color={C.white} w={6} />
      <g transform={T(410 * letgo, -33 * letgo)}>
        <rect x="38" y="-101" width="51" height="71" rx="24" fill={C.peach} />
        {list(3).map((j) => (
          <rect x={12 + 6 * j} key={j} y={-95 + 19 * j} width="53" height="20" rx="10" fill={C.peach} />
        ))}
      </g>
    </g>
  )
}
export function Meja({ z, t, late, shoot = 0, tanggap }: { tanggap?: ReturnType<typeof menoleh>; z: number; t: number; late: number; shoot?: number }) {
  const pen=gores(z),set=pen.tekan,mark=pen.tinta
  const shrink=e(z,.78,1.46),
    peek=lintas(z,[[1.35,0],[1.65,.23],[1.96,.16],[2.51,1],[2.88,.91],[3.71,0]])
  const bodyX=245+18*set
  const side=late*68-147*(1-shrink),cup=z-1
  return (
    <>
      <Tepi t={t} offset={-20 * peek} teduh />
      <path d="M-200 -60H106V345H-200ZM898 -18H1300V356H898Z" fill={C.pine} />
      {list(6).map((j) => (
        <path key={j} d={`M${j * 29 - 65} 0v320`} stroke={C.leaf} strokeWidth="15" />
      ))}
      <path d="M-210 313H1300V380H-210" fill={C.wood} />
      <rect x="-210" width="1530" y="312" height="12" fill={C.tan} />
      <Pot x={60} y={329} t={t} />
      <Pot x={961} y={325} t={t} s={1.33} />
      <path d="M-200 -100H1300V60Q425 26 -200 60Z" fill={C.wood} />
      {list(18).map((j) => (
        <path
          key={j}
          d="M0 -82H80L79 45q-39 32 -80 0Z"
          transform={T(j * 79 - 190, 11 * sin(j * 0.64) + 2 * sin(t * 1.8 + j))}
          fill={j % 2 ? C.red : C.cream}
        />
      ))}
      <Kucing t={t} look={e(z, 1.29, 1.42) - e(z, 1.85, 2.41)} />
      <Person
        t={t}
        tanggap={tanggap}
        x={bodyX}
        y={465 + 75 * peek}
        s={1.8}
        id={0}
        lean={12 * peek}
        eyes={lintas(z,[[0,.75],[1.2,.9],[1.45,1],[1.7,.17],[2,1],[2.66,.92],[3.1,-.25],[3.41,.81]])}
        down={0.76 - peek * 0.56} weight={set}
        turn={0.49 + 0.43 * peek + 0.08 * set}
        pose={z < 1.5 ? 'rest' : 'wonder'}
        action={peek}
        mouth={0.44 * e(z, 1.25, 1.57) * (1 - e(z, 1.85, 2.51))}
        wrist={{x:33+20*shoot,y:-48-54*shoot}}
        pin={{at:pen.tangan,weight:1-e(z,.84,1.08)}}
        prop={shoot > 0.01 ? 'phone' : undefined}
      />
      <path d="M-600 349H1700V462H-600Z" fill={wash('meja')} />
      <path d="M-600 349H1700V462H-600Z" fill="url(#linen)"/>
      <path d="M-115 348H98L226 462H-65ZM1001 349H910L789 461H1084Z" fill={C.navy} opacity=".085"/>
      <path d="M-600 461H1700V970H-600Z" fill={C.wood} />
      <path d="M-600 461H1700v20H-600" fill={C.clay} />
      {list(5).map((j) => (
        <path key={j} d={`M-600 ${352 + j * 27}h2100`} stroke={C.wood} strokeWidth="2" strokeOpacity=".23" />
      ))}
      <path d="M-300 350L93 348L278 460H-300ZM1100 350H882L965 459H1100" fill={C.wine} fillOpacity=".14" />
      {Math.abs(side)>.05&&<path d={`M545 390L${545+side*.91} 391 L${545+side} 395 L${545+side*.91} 400 H545Z`} fill={C.navy} fillOpacity=".75"/>}
      <ellipse cx={545} cy={396} rx="13" ry="5" fill={C.ink} fillOpacity=".63" />
      <Pencil x={545} y={396} s={1.18} />
      {mark>0&&<Trace d={`M396 407L${pen.garis.x} ${pen.garis.y}`} w={4.8} color={C.wine}/>}
      {z<1 && <g clipPath="url(#tepi-meja)">
        <defs><clipPath id="tepi-meja"><rect x="-500" y="-500" width="1800" height="961"/></clipPath></defs>
        <g transform={T(pen.tangan.x,pen.tangan.y,1,pen.sudut)}>
          <path d="M-25 -40L58 50L62 62L49 56L-37 -30Z" fill={C.navy} />
          <path d="M49 56L62 62L58 50" fill={C.ink} />
          <Trace d="M-32 -27l12 13" w={6} color={C.lake}/>
          <rect x="-11" y="-16" width="35" height="33" rx="16" fill={C.skin} />
          <Trace d="M-3 8L12 -5" w={15} color={C.skin} />
          <Trace d="M11 0L16 -5" w={5} color={C.peach} />
        </g>
      </g>}
      {cup > .001 && <Es p={cup} t={t} />}
      <Flare x={545} y={397} scale={0.36} p={clip((z - 2.46) * 5)} />
    </>
  )
}

export function Foto({
  x,
  y,
  r,
  other,
  scale = 1,
}: {
  x: number
  y: number
  r: number
  other: boolean
  scale?: number
}) {
  return (
    <g transform={T(x, y, scale, r)}>
      <rect x="-151" y="-184" width="310" height="385" rx="15" fill={C.wood} fillOpacity=".24" />
      <rect x="-155" y="-190" width="310" height="382" rx="15" fill={C.white} />
      <rect x="-140" y="-175" width="280" height="279" fill={wash(other ? 'langit' : 'siang')} />
      <path d="M-140 14q76 -147 122 -60Q64 -118 140 -62V54H-140Z" fill={other ? C.sea : C.leaf} />
      <rect x="-140" width="280" y="22" height="82" fill={wash('meja')} />
      <ellipse cx={other ? 47 : 0} cy="64" rx={other ? 58 : 12} ry="6" fill={C.navy} fillOpacity=".68" />
      <Pencil x={0} y={64} />
      <Label x={0} y={161} size={32} color={C.navy}>
        {other ? 'Di utara' : 'Di warung'}
      </Label>
    </g>
  )
}
function Jepret({ i, u, clock: t, k }: Shot) {
  const end = k === 'penutup',
    z = i + u
  if (!end && i === 0) {
    const pan = e(u, 0.48, 0.93)
    return (
      <>
        <g transform={camera(444 + 70 * e(u, 0.05, 0.41), 274, 1.23 + 0.3 * e(u, 0.08, 0.31))}>
          <Meja t={t} z={4} tanggap={menoleh(u*6-.34,1,.52)} late={0} shoot={e(u, 0.03, 0.25)} />
        </g>
        <rect
          width={960}
          height={540}
          fill={C.ivory}
          fillOpacity={e(u, 0.27, 0.32) * (1 - e(u, 0.32, 0.39))}
        />
        <g
          transform={T(
            510 + 610 * pan,
            269 - 140 * pan,
            1.18 * e(u, 0.28, 0.4) * (1 - 0.66 * pan),
            -8 + 22 * pan,
          )}
        >
          <Foto x={0} y={0} r={0} other={false} />
        </g>
      </>
    )
  }
  if (!end && i === 1) {
    const set = e(u, 0.13, 0.41)
    return (
      <>
        <Sky kind="siang" t={t} />
        <Sun x={128} y={126} r={54} />
        <path d="M-16 307L154 142L232 193L327 130L510 315L832 81L1010 294V445H-40Z" fill={C.sea} />
        <path d="M0 256Q142 199 282 289Q418 159 669 261Q768 196 981 208V411H0Z" fill={C.leaf} />
        <Person
          x={690}
          y={469}
          id={1}
          dir={-1}
          s={1.83}
          t={t}
          tanggap={menoleh(u*6-1.54,1,.86)}
          turn={0.55}
          lean={7.5 * e(u, 0.53, 0.84)}
          down={0.72}
          pose="wonder"
          action={e(u, 0.41, 0.68)}
          wrist={{ x: 39 + 16 * set, y: -49 - 44 * e(u, 0.69, 0.9) }}
          prop={u > 0.58 ? 'phone' : undefined}
        />
        <rect x={-50} y={350} width={1060} height={210} fill={wash('meja')} />
        <ellipse cx={604} cy={392} rx={104} ry={7} fill={C.navy} fillOpacity=".77" />
        <Pencil x={503} y={392} s={1.18} />
        <Foto x={-112 + 347 * e(u, 0, 0.21)} y={233} scale={0.78} r={-10} other={false} />
        <rect
          width="960"
          height="540"
          fill={C.ivory}
          fillOpacity={e(u, 0.9, 0.93) * (1 - e(u, 0.93, 0.99))}
        />
      </>
    )
  }
  if (end && i < 2) return <Catatan z={z} t={t} />
  if (!end) {
    const a = e(z, 2, 2.29),
      b = e(z, 3.08, 3.76),
      pair = e(z, 2.31, 2.58),
      draw = e(z, 2.51, 2.965)
    const arch = e(z, 3.36, 3.82),
      tip = 104 * draw
    const pen = e(z, 2.27, 2.52) - e(z, 2.95, 3.19)
    return (
      <>
        <rect width="960" height="540" fill={wash('papan')} />
        <path d="M0 421Q465 244 960 435V540H0Z" fill={C.pine} />
        <g
          transform={camera(480 + 35 * draw * (1 - b), 270 + 18 * pair * (1 - b), 1 + 0.16 * pair * (1 - b))}
        >
          <g transform={T(480, 271, 1 - 0.31 * b)}>
            <Foto x={-190 * a} y={-12 * (1 - pair) - 112 * b} r={(-11 + 5 * a) * (1 - pair)} other={false} />
            <Foto
              x={690 - 500 * a}
              y={-172 * (1 - a) - 112 * b}
              r={(19 - 14 * a) * (1 - pair)}
              other={true}
            />
            <g transform={T(0, -112 * b)}>
              {pair > 0 && (
                <g>
                  <Trace d="M-190 64H190" color={C.cream} p={pair} w={2} len={380} />
                  <Trace d="M-199 81v14m0 -7h18m0 -7v14" p={pair} color={C.wine} w={4} len={46} />
                  <Trace d={`M190 81v14m0 -7h${tip}m0 -7v14`} p={pair} w={4} color={C.wine} len={133} />
                </g>
              )}
              {pen > 0 && (
                <g transform={T(190 + tip + 343 * (1 - pen), 88 + 173 * (1 - pen), 1, 42)}>
                  <path d="M0 0L-8 -22V-149H8V-22Z" fill={C.gold} />
                  <path d="M0 0L-5 -14H5Z" fill={C.ink} />
                  <path
                    d="M-1 -44Q-17 -55 -14 -80Q-17 -101 1 -103L43 -96Q71 -87 82 -47L371 0L326 118L32 -27Z"
                    fill={C.skin}
                  />
                  <Trace d="M18 -82Q3 -69 -11 -72M22 -60Q4 -49 -8 -52" color={C.peach} w={15} />
                </g>
              )}
            </g>
          </g>
        </g>
        {arch > 0 && (
          <g>
            <Trace d="M355 307L395 376" p={arch} w={3} color={C.sun} len={81} />
            <Trace d="M605 307L565 376" p={arch} w={3} color={C.sun} len={81} />
          </g>
        )}
        <g transform={T(480, 745 - 199 * b, 1)}>
          <circle r="191" fill={C.lake} />
          <path
            d="M-176 -74Q-112 -198 33 -187L64 -162L-62 -127L-105 -83L-138 -87Z M8 -104L68 -149L123 -145L169 -87L111 -32L68 -58L59 -22Z"
            fill={C.lime}
          />
          <path
            d="M-205 0A205 205 0 0 1 205 0"
            fill="none"
            stroke={C.cream}
            strokeWidth={6}
            strokeDasharray="4 22"
          />
        </g>
      </>
    )
  }
  return (
    <>
      <Meja t={t} z={4} late={1} shoot={e(z, 2.06, 2.29)} />
      <g transform={T(670 - 80 * e(z, 2.5, 3.2), 870 - 595 * e(z, 2.14, 2.65), 1, -4 + 5 * e(z, 2.64, 3.37))}>
        <rect x="-165" y="-235" width="330" height="470" fill={C.dark} rx={34} />
        <rect x="-151" y="-220" width="302" height="440" rx={23} fill={C.glass} />
        <Foto x={-26} y={-80} r={1} other={false} scale={0.61} />
        <path d="M-142 57H139V177H-118L-141 193Z" fill={C.white} />
        <Label x={0} y={99} size={26} color={C.pine}>
          Di tempatmu,
        </Label>
        <Label x={0} y={132} size={27} color={C.pine} s={e(z, 3.05, 3.26)}>
          sepanjang apa?
        </Label>
        <path d="M-30 204H30" stroke={C.navy} strokeWidth="7" />
      </g>
    </>
  )
}
function Jalan({ i, u, t, clock }: Shot) {
  const z = i + u
  if (i < 2) {
    // Langkah memendek di dekat keranjang. Jarak telapak tetap mengikuti badan.
    const step = 316*z + 17*Math.sin(Math.PI*z/2) - 18*e(z,1.54,2),
      ground = e(z, 0.76, 1.34) - e(z, 1.65, 2)
    return (
      <g transform={camera(447 + 166 * z, 270 + 66 * ground, 1.12 + .68 * ground)}>
        <Tepi t={clock} />
        <Palm x={34} y={352} t={clock} s={1.23} />
        <Palm x={859} y={367} t={clock} s={0.85} />
        <rect x="-290" y="348" width="1750" height="300" fill={C.sand} />
        <rect x="-290" y="409" width="1750" height="90" fill={C.tan} />
        {list(14).map((j) => (
          <path
            key={j}
            d={`M${j * 126 - 300} 409l-35 88`}
            stroke={C.wood}
            strokeOpacity=".43"
            strokeWidth={4}
          />
        ))}
        <Walker t={z*5} id={10} x={1010} y={371} dir={-1} s={0.77} />
        <Walker t={step / 72 / 1.36} id={0} x={187} y={471} s={1.36} speed={72} />
        <g transform={T(1071, 482)}>
          {list(6).map((j) => (
            <Orange key={j} x={j < 4 ? j * 46 - 72 : (j - 4) * 44 - 20} y={j < 4 ? -87 : -128} s={0.27} />
          ))}
          <path d="M-128 -88H124L94 10H-106Z" fill={C.wood} />
          <Trace d="M-116 -76H116M-100 -33H105" color={C.clay} w={17} />
        </g>
      </g>
    )
  }
  const magnify = e(z, 2.18, 3.04),
    leave = e(z, 3.61, 4),
    r = 126 + 1020 * magnify - 920 * leave
  const ang = mix(-1.13, 0.75, clip((z - 2.22) / 1.78)) * 0.41,
    top = mix(242, 308, magnify) - 107 * leave
  const cx = 480 - r * sin(ang) * 0.74,
    cy = top + r
  return (
    <>
      <Sky kind="siang" t={clock} />
      <Sun x={730} y={109} r={59} />
      <path d="M-30 389q178 -244 393 -58Q673 126 992 312V596H-33Z" fill={C.leaf} />
      <g transform={T(cx, cy, r / 96)}>
        <Trace d="M28 87q68 -23 95 32l31 103M-41 83q-94 -17 -103 122" color={C.skin} w={54} />
        <Orange leaf={false} />
      </g>
      <g
        transform={T(
          cx + (r + (8 * r) / 400) * sin(ang),
          cy - (r + (8 * r) / 400) * cos(ang),
          r / 408,
          ang / rad,
        )}
      >
        <Semut t={clock} />
      </g>
    </>
  )
}
export function Warung(s: Shot) {
  const { i, clock: t, u, k } = s,
    z = i + u
  if (k === 'lapak') return <Jalan {...s} />
  if (k === 'pesan' || k === 'penutup') return <Jepret {...s} />
  if (k==='warung') {
    const {z,pusat,tinggi,zoom,lihat,waktu}=urutanMeja(s)
    return <g transform={camera(pusat,tinggi,zoom)}>
      <Meja t={t} z={z} late={0} tanggap={i===0?menoleh(s.t-.72,1,.94):i===2?menoleh(waktu+.17,-1,.8):undefined}/>
      {i===2&&lihat>.49&&lihat<.93&&
        <ellipse cx="545" cy="396" rx={16+6*e(lihat,.49,.92)} ry={9+4*e(lihat,.49,.92)}
          fill="none" stroke={C.ivory} strokeWidth="1.6" opacity={e(lihat,.49,.66)-e(lihat,.75,.93)}/>}
    </g>
  }
  const baca=jam(z), lean=e(z,2.29,3.4), min=baca.menit
  return (
    <>
      <g transform={camera(463,271+86*lean,1.02+.66*lean)}>
        <Meja z={3.9} late={baca.bayang/68} t={t} tanggap={
          i===1 ? menoleh(s.t-s.h*s.seconds+.14,1) : i===2 ? menoleh(s.t-1.9,1,.76) : undefined
        }/>
      </g>
        <g transform={T(706, -128 + 220 * e(z, 0.41, 0.87), 1)}>
          <rect width="371" height="120" x="-183" y="-56" fill={C.navy} rx={22} />
          <Label x={0} y={-17} size={24} color={C.cream}>
            Pontianak · 20 Mar 2026
          </Label>
          <g transform={T(-125,20)}>
            <circle r="24" fill={C.ivory}/>
            <g transform={T(0,0,1,(baca.jarum-360)/12)}><Trace d="M0 3V-12" color={C.rose} w={4} /></g>
            <g transform={T(0,0,1,baca.jarum)}>
              <Trace d="M0 3V-19" color={C.navy} w={4}/>
            </g>
            <circle r="3" fill={C.wood}/>
          </g>
          <Label x={30} y={37} size={46}>
            {min < 60 ? '11.' + min : '12.00'} WIB
          </Label>
          <rect x="-158" width="316" y="62" height="38" fill={C.navy} rx="15"/><Label x={0} y={89} color={C.cream} size={23}>Bayangan diperbesar</Label>
        </g>
    </>
  )
}

function Catatan({ z, t }: { z: number; t: number }) {
  const second = e(z, 1, 1.35),
    shrink = e(z, 1.53, 1.95),
    dip = e(z, 0.41, 0.92)
  const width = 181 + 157 * second
  return (
    <>
      <Sky kind="ruang" t={t} />
      <path d="M0 375L960 289V540H0Z" fill={C.wood} />
      <Person
        t={t}
        id={2}
        x={199 - 213 * second}
        y={486 + 73 * dip}
        tanggap={menoleh(z*7-1.82,1,.79)}
        turn={0.36 + 0.4 * dip}
        s={1.94}
        pose="wonder"
        action={dip}
        lean={4 * dip}
        down={0.6}
      />
      <g transform={T(631 - 147 * second, 277, 1, -6 + 6 * second)}>
        <rect x={-width} y="-186" height="372" width={width * 2} fill={wash('kertas')} />
        {[-1, 1].map((j) => (
          <g key={j} transform={T(j * width, 0)}>
            <rect x="-16" width="32" y="-204" height="408" fill={C.tan} rx="12" />
            <Trace d="M5 -181V182" w={6} color={C.sand} />
          </g>
        ))}
        {[0, 1].map((j) => {
          const x = j ? -155 : 155 * second
          // Satu garis dari matahari melalui puncak tongkat sampai ujung bayangan.
          const bayang = j ? -42 * e(z, 1.19, 1.42) : 46 * (1 - dip) + 3
          const matahari = -bayang * (194 - 143) / 143
          return (
            <g key={j} transform={T(x, 66, (j ? second : 1) * (1 - 0.45 * shrink))}>
              <Trace d="M-121 0H119" w={3} color={C.wood} />
              <Trace d="M0 0V-143" color={C.wood} w={9} />
              <Trace d={`M0 0h${j ? -42 * e(z, 1.19, 1.42) : 46 * (1 - dip) + 3}`} color={C.navy} w={9} />
              <Trace d={`M${matahari} -194L${bayang} 0`} color={C.tangerine} w={3} p={e(z,0.19,0.54)} len={211} />
              <g transform={T(matahari, -194)}>
                <circle r="24" fill={C.tangerine} />
                {list(8).map((l) => (
                  <path
                    key={l}
                    transform={`rotate(${l * 45 + t * 5})`}
                    d="M0 -31v-8"
                    stroke={C.red}
                    strokeWidth={5}
                  />
                ))}
              </g>
              <Label x={0} y={60} size={32} color={C.wine}>
                {j ? 'Aleksandria' : 'Syene'}
              </Label>
            </g>
          )
        })}
        <Trace d="M-155 137Q4 195 155 137" p={shrink} w={5} color={C.rose} len={323} />
        <Trace
          d="M-155 137l18 -4M-155 137l11 17M155 137l-18 -4M155 137l-11 17"
          p={shrink}
          w={4}
          len={78}
          color={C.rose}
        />
      </g>
    </>
  )
}
