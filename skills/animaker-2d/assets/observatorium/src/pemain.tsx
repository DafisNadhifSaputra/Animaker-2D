import React from 'react'
import { at, C, clip, cos, e, frac, hash, mix, pi, sin, T, Trace, type P } from './panggung'
import { keTangan, langkah, wajah, type menoleh } from './gerak'
export const costumes = [
  [C.skin, C.hole, C.lake, C.ivory],
  [C.peach, C.wood, C.red, C.gold],
  [C.skin, C.beard, C.ivory, C.sea],
  [C.peach, C.ink, C.sand, C.wine],
  [C.clay, C.hole, C.ivory, C.turq],
  [C.skin, C.wine, C.gold, C.red],
  [C.peach, C.wood, C.sea, C.cream],
  [C.skin, C.dark, C.wine, C.cream],
  [C.clay, C.beard, C.cream, C.wine],
  [C.peach, C.ink, C.lime, C.pine],
  [C.skin, C.wine, C.sun, C.lake],
  [C.clay, C.ink, C.tangerine, C.sun],
  [C.skin, C.wood, C.sky, C.rose],
]
export type Pose = 'rest' | 'wonder' | 'point' | 'carry' | 'wave' | 'write' | 'look' | 'worry'
export type Actor = {
  x: number
  y: number
  s?: number
  t: number
  id?: number
  dir?: number
  pose?: Pose
  go?: number
  turn?: number
  action?: number
  lean?: number
  prop?: 'scroll' | 'cup' | 'pencil' | 'phone' | 'basket'
  eyes?: number
  mouth?: number
  back?: boolean
  down?: number
  wrist?: P
  pin?: { at: P; weight: number }
  grip?: number
  tunjuk?: number
  // Pusat beban dan reaksi terlambat untuk gerak menunduk atau mengangkat.
  tanggap?: ReturnType<typeof menoleh>
  weight?: number
}
export const foot = langkah
export function joint(a: P, b: P, d: number, side: number) {
  const x = b.x - a.x,
    y = b.y - a.y,
    l = Math.max(0.001, Math.hypot(x, y)),
    h = Math.sqrt(Math.max(0, d * d - l * l * 0.25))
  return at((a.x + b.x) / 2 - (side * h * y) / l, (a.y + b.y) / 2 + (side * h * x) / l)
}
export function limb(a: P, b: P, d: number, side: number) {
  const j = joint(a, b, d, side)
  const A = at(mix(j.x, a.x, 0.3), mix(j.y, a.y, 0.3)),
    B = at(mix(j.x, b.x, 0.3), mix(j.y, b.y, 0.3))
  return `M${a.x} ${a.y}L${A.x} ${A.y}Q${j.x} ${j.y} ${B.x} ${B.y}L${b.x} ${b.y}`
}
export function Pencil({ x = 0, y = 0, s = 1, r = 0 }: { x?: number; y?: number; s?: number; r?: number }) {
  return (
    <g transform={T(x, y, s, r)}>
      <rect x="-8" y="-165" width="16" height="165" rx="3" fill={C.gold} />
      <path d="M2 -165h6V0H2" fill={C.tangerine} />
      <path d="M-8 -165L0 -187L8 -165" fill={C.cream} />
      <path d="M-3 -179L0 -187L3 -179" fill={C.ink} />
      <rect x="-9" y="-24" width="18" height="13" fill={C.glass} />
      <rect x="-9" y="-12" width="18" height="12" rx="2" fill={C.red} />
    </g>
  )
}
export function Cup({ x = 0, y = 0, s = 1, r = 0 }: { x?: number; y?: number; s?: number; r?: number }) {
  return (
    <g transform={T(x, y, s, r)}>
      <path d="M-40 -117H40L30 0H-30Z" fill={C.glass} />
      <path d="M-35 -93H35L26 -6H-26Z" fill={C.clay} />
      <path d="M-33 -82H33L28 -30Q6 -15 -29 -34Z" fill={C.tangerine} />
      <path d="M2 -58L22 -154L50 -166" stroke={C.red} fill="none" strokeWidth="9" strokeLinejoin="round" />
      {[-20, 0, 18].map((a, j) => (
        <rect
          key={a}
          transform={T(a, -91 + 4 * j, 1, (j - 1) * 20)}
          x="-11"
          y="-10"
          width="22"
          height="20"
          rx="5"
          opacity=".85"
          fill={C.ivory}
        />
      ))}
      <path d="M-43 -116H43M-26 -75l4 43" stroke={C.white} strokeWidth="6" strokeLinecap="round" />
    </g>
  )
}
export function Person({
  x,
  y,
  s = 1,
  t,
  id = 0,
  dir = 1,
  pose = 'rest',
  go,
  turn = go === undefined ? 0.34 : 1,
  action = 1,
  lean = 0,
  prop,
  eyes = 0.3,
  mouth = 0,
  back = false,
  down = 0,
  wrist, pin, weight=0,grip=0, tanggap, tunjuk=-21,
}: Actor) {
  const [skin, hair, shirt, trim] = costumes[id % costumes.length],
    walk = go !== undefined,
    dist = go || 0,
    phase = (dist / 58) * 2 * pi
  // Seluruh geometri muka berpindah bersama. Hitung kembali IK sesudah tubuh condong.
  const respons = walk ? undefined : tanggap
  const dagu = respons?.dagu ?? 0, alis = respons?.alis ?? 0
  const lirikan = respons?.pandang ?? 0
  const bob = walk ? 1.88*cos(2*phase-1.04)+.31*sin(phase) : .79*sin(2.52*t+id)+3*clip(weight),
    sudut=lean+(respons?.condong ?? 0)+(walk?3+.88*sin(phase):0),
    f=clip(turn+(respons?.putar ?? 0)), face=wajah(f,eyes+.52*Math.abs(lirikan),down+.86*lirikan),
    blink=frac((t+.27*id+.15*sin(1.1*t+id)+.71)/(3.2+hash(id*3)*1.67))
  const kuno = id >= 2 && id <= 8
  const langkahKain = walk ? 1.85*sin(phase-.44) : .46*sin(t*1.83 + id)
  const blinkY=1-.96*(e(blink,0,.016)-e(blink,.021,.05))
  const a = clip(action),
    hand = at(38, -50)
  const aim = (
    {
      rest: [40, -50],
      wave: [44, -128 + 5 * sin(t * 8)],
      carry: [55, -88],
      point: [56, -101],
      look: [57, -126],
      write: [56, -72],
      wonder: [30, -104],
      worry: [42, -120],
    } as const
  )[pose]
  hand.x = mix(hand.x, aim[0], a)
  hand.y = mix(hand.y, aim[1], a)
  const swing=cos(phase-.32)
  if (walk && prop) {
    hand.x -= 13 + 1.72*sin(phase-.4)
    hand.y += 19 - 1.2*cos(phase*2-.93)
  }
  if(walk&&!prop){hand.x=4+26*swing;hand.y=-47-7*swing*swing-3*sin(phase-.43)}
  if(wrist)Object.assign(hand,wrist)
  if(pin&&pin.weight>0){
    const hit=keTangan({x,y,s,dir,bob,sudut},pin.at)
    hand.x=mix(hand.x,hit.x,clip(pin.weight))
    hand.y=mix(hand.y,hit.y,clip(pin.weight))
  }
  const headX=4*f+lean*.15,
   headY=-144+bob+(walk?.68*sin(2*phase-.4):.66*sin(t*2.9+id))
  const mouthX=face.lip
  const thinking = pose === 'wonder' || pose === 'worry'
  const reaction = thinking ? e(a, 0.32, 0.61) : 0
  const look = e(reaction, 0.14, 1)
  return (
    <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
      <ellipse cy="0" rx="42" ry="5.8" fill={C.dark} fillOpacity=".17" />
      {[0, 1].map((j) => {
        const d = walk ? foot(dist, j * 0.5) : {x:0,y:0,roll:0},
          x0 = walk ? (j ? 1 : -1) * 3.7 : j ? 14 : -14,
          end = at(walk ? d.x : j ? 17 : -17, d.y - 7)
        return (
          <g key={j}>
            <ellipse cx={end.x+3} cy={-.4} rx={15} ry={2.32} fill={C.ink} opacity={.24*(1-e(-d.y,0,9))}/>
            <Trace d={walk ? limb(at(x0, -46 + bob),end,21.95,-1) : `M${x0} ${-46+bob}Q${x0+3+2*weight} -26 ${end.x} -7`} color={kuno?skin:(j ? C.navy : C.ink)} w={kuno?14:16} />
            <g transform={T(end.x,end.y,1,d.roll)}>
              {kuno ? <>
                <path d="M-7 -4H5L15 1Q19 3 16 5H-7Z" fill={skin}/>
                <path d="M-7 -5L7 4M5 -5L-4 4M9 0L10 4" fill="none" stroke={C.wood} strokeWidth="3.4"/>
              </> : <>
                <path d="M-9 -5Q-2 -8 5 -6Q7 -2 14 -2Q19 -1 17 6H-8Z" fill={j?C.red:C.rose} />
                <path d="M2 -6l-2 3M6 -4l-2 3" stroke={C.cream} strokeWidth="2"/>
              </>}
              <path d="M-9 5H17" strokeWidth="3" stroke={id >= 2 && id < 9 ? C.hole : C.ivory} />
            </g>
          </g>
        )
      })}
      <g transform={`translate(0 ${bob}) rotate(${sudut} 0 -44)`}>
        <Trace d={limb(at(-17, -93), at(walk ? 5 - 26 * swing : -39, -49-3*swing*swing), walk ? 25 : 24.5, 1)} w={15} color={skin} />
        <path d="M-30 -86Q-29 -112 -8 -111H11Q28 -109 30 -87L34 -39Q4 -33 -34 -39Z" fill={shirt} />
        {kuno && <g>
          <path d={`M-30 -63H30L${38-langkahKain} -29Q2 ${-20+langkahKain} ${-39-langkahKain} -29Z`} fill={shirt}/>
          <path d={`M-28 -59l-5 29 13 2 3 -33M10 -59L${16-langkahKain} -26l7 -1 -7 -35`} fill={C.ink} opacity=".09"/>
          <path d={`M${-37-langkahKain} -33Q0 ${-24+langkahKain} ${36-langkahKain} -33`} stroke={trim} strokeWidth="3" fill="none"/>
        </g>}
        <path d="M-30 -90Q-18 -55 32 -56L34 -39Q0 -32 -34 -39Z" fill={C.ink} fillOpacity=".11" />
        {id >= 2 && id < 9 ? (
          <>
            <path d="M-29 -95L19 -41H34L29 -60L-11 -109Z" fill={trim} />
            <path d="M-31 -62Q0 -59 32 -62" stroke={C.wood} strokeWidth="7" />
            <path d="M-21 -57L-24 -43M-14 -57L-15 -44" stroke={C.wood} strokeWidth="3" />
          </>
        ) : (
          <>
            <path d="M-30 -78H30M-31 -67H31" stroke={C.ivory} strokeWidth="5" />
            <path d="M-12 -104Q0 -85 17 -105" fill="none" stroke={trim} strokeWidth="10" />
          </>
        )}
        <path d="M-24 -101Q0 -77 26 -101L18 -110H-17Z" fill={C.ink} opacity=".13" />
        <g
          transform={T(
            headX,
            headY - bob,
            1,
            dagu + lean * 0.36 + 1 - 6 * reaction + sin(t * 2 + id) * 1.5 + (walk ? 1.25 * sin(2 * phase) : 0),
          )}
        >
          {id === 8 &&
            [0, 1, 2, 3, 4, 5, 6].map((j) => (
              <circle
                key={j}
                cx={44 * sin((j - 3) * 0.5)}
                cy={-15 - 34 * cos((j - 3) * 0.5)}
                r={13}
                fill={hair}
              />
            ))}
          {id===7 && <g fill={hair}><circle cx="-30" cy="-39" r="18"/><circle cx="-5" cy="-46" r="16"/><circle cx="18" cy="-38" r="17"/></g>}
          {id===5 && <circle cx="-11" cy="-52" r="19" fill={hair}/>}
          {(id === 1 || id === 10 || id === 12) && <circle cx="-42" cy="-24" r="25" fill={hair} />}
          <ellipse cy={-24} rx={46} ry={31} fill={hair} />
          <path d="M-50 5Q-59 -54 -4 -54Q54 -55 53 1L46 22L-44 28Z" fill={hair} />
          <rect x="-49" y="-43" width="101" height="89" rx="41" fill={back ? hair : skin} />
          {!back && (
            <>
              <path
                d="M-50 11Q-62 -52 -11 -53Q30 -59 50 -30Q38 -18 19 -23Q4 -20 -6 -28Q-27 -19 -32 9Z"
                fill={hair}
              />
              {id===2 && <path d="M-44 -10Q-36 -37 -6 -33Q27 -31 46 -21Q36 -51 -5 -48Q-40 -45 -44 -10" fill={C.ivory}/>}
              {id===7 && <path d="M-45 -19Q-20 -42 4 -37Q32 -25 49 -32Q38 -55 14 -54Q-47 -62 -45 -19" fill={C.ink}/>}
              {id===5 && <path d="M-46 -19Q-12 -45 44 -23" stroke={trim} strokeWidth="6" fill="none"/>}
              <path d="M-44 0Q-47 29 -15 44Q-45 42 -49 13Z" fill={C.wine} opacity=".12" />
              <circle cx={face.ear} cy="11" r="10" fill={skin} />
              <path
                d={`M${face.ear-3} 10l5 3`}
                stroke={C.wine}
                strokeWidth="2"
                opacity=".42"
                strokeLinecap="round"
              />
              {id === 8 && <path d="M-39 6Q-22 24 3 16Q39 11 50 10L38 43Q9 61 -26 38Z" fill={hair} />}
              {id === 2 && (
                <>
                  <path
                    d="M-31 11Q-11 32 4 20Q12 13 24 19Q41 24 49 10Q50 46 20 57Q-33 54 -31 11Z"
                    fill={C.beard}
                  />
                  <path
                    d="M-18 -32Q14 -44 42 -27M-40 -21l17 -6"
                    stroke={C.ivory}
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </>
              )}
              <ellipse cx={face.cheek} cy="19" rx="9" ry="4.4" fill={C.red} fillOpacity=".38" />
              {[-1, 1].map((j) => (
                <g
                  key={j}
                  transform={`translate(${j<0?face.near:face.far} ${face.y-2*reaction}) scale(${j<0?1:face.jauh} 1)`}
                  opacity={j<0?1:e(face.jauh,.33,.76)}
                >
                  <ellipse cy={1 - 2 * reaction} rx="4.1" ry={6.2 * blinkY} fill={C.hole} />
                  <circle cx="1.1" cy={-1 - 2 * reaction} fill={C.white} opacity={e(blinkY,.48,.85)} r="1.25" />
                  <path
                    d={`M-6 ${-12 - look} Q0 ${-14 - 4 * look} 6 ${-12 - look}`}
                    transform={`translate(0 ${-2.45*alis}) rotate(${j * (11 * reaction + 4 * alis)})`}
                    stroke={C.hole}
                    fill="none"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </g>
              ))}
              <g transform={T(mouthX, 22 + down * 2)}>
                <path
                  d={`M-5 0Q0 ${5 - 6 * look} 5 -1`}
                  stroke={C.hole}
                  strokeOpacity={(1 - look)*(1-e(mouth,.04,.34))}
                  fill="none"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <ellipse rx={Math.max(4.2*look,7*clip(mouth))} ry={Math.max(3.8*look,6*clip(mouth))} fill={C.hole} />
              </g>
            </>
          )}
          {id === 0 ? (
            <g transform="rotate(-6)">
              <path d="M-51 -18Q-56 -62 -3 -60Q40 -60 50 -22Z" fill={C.red} />
              <path d="M-51 -18L51 -22L76 -12Q50 -4 15 -9Z" fill={C.rose} />
              <path d="M-45 -24Q-46 -54 -2 -57Q-24 -48 -20 -21Z" fill={C.wine} fillOpacity=".24" />
              <path d="M8 -30q-2 -18 15 -15q-9 1 -8 14Z" fill={C.ivory} />
              <path d="M-33 -20q13 23 25 1q10 15 20 -1Z" fill={hair} />
              <circle cx="-7" cy="-59" r="5" fill={C.gold} />
            </g>
          ) : id === 3 || id === 4 ? (
            <path d="M-52 -10Q-38 -63 10 -56Q48 -54 54 -22Q-2 -36 -52 -10" fill={trim} />
          ) : id === 6 ? (
            <path d="M-54 -15L-37 -54L42 -40L55 -16Z" fill={C.navy} />
          ) : null}
        </g>
        {prop && (
          <g transform={T(hand.x, hand.y,1,grip)}>
            {prop === 'cup' ? (
              <Cup y={24} s={0.42} />
            ) : prop === 'pencil' ? (
              <g transform="rotate(16)"><Pencil y={17} s={0.55} /></g>
            ) : prop === 'scroll' ? (
              <g transform="rotate(29)">
                <rect x="-9" y="-41" width="18" height="79" rx="4" fill={C.ivory} />
                <path d="M-9 -9H9M-9 -14H9" stroke={C.red} strokeWidth="3" />
                <ellipse cy="-39" rx="7" ry="3" fill={C.tan} />
              </g>
            ) : prop === 'phone' ? (
              <g transform="rotate(9)">
                <rect x="-12" y="-39" width="26" height="48" rx="4" fill={C.ink} />
                <circle cx="7" cy="-32" r="3" fill={C.glass} />
              </g>
            ) : (
              <g transform={T(0,0,1,walk?1.65*sin(phase-.41):0)}>
                <path d="M-34 -22Q0 -85 34 -22" stroke={C.wood} strokeWidth="5" fill="none"/>
                <path d="M-35 -28Q0 -42 35 -28L25 10H-25Z" fill={C.clay} />
                <ellipse cy="-28" rx="34" ry="8" fill={C.wood}/>
                <circle cx="-16" cy="-34" r="10" fill={C.gold}/><circle cx="1" cy="-38" r="11" fill={C.tangerine}/>
                <circle cx="17" cy="-33" r="9" fill={C.red}/>
                <path d="M0 -45q-1 -12 14 -9q-4 10 -14 9" fill={C.leaf}/>
                <path d="M-34 -25q34 9 68 0M-31 -15q31 8 62 0M-28 -5q28 6 56 0" fill="none" stroke={C.sand} strokeWidth="3.7"/>
              </g>
            )}
          </g>
        )}
        <Trace d={limb(at(14 - f * 16, -90),hand,walk?25:28,1)} color={skin} w={15} />
        <Trace d={limb(at(14 - f * 16, -90),hand,walk?25:28,1)} color={shirt} w={18} p={0.3} len={56} />
        <g transform={T(hand.x, hand.y, 1, pose === 'point' ? tunjuk : pose === 'carry' ? 12 : walk ? -11+19*swing : 24)}>
          <path d="M-8 -5Q-6 -10 1 -9Q11 -9 11 -1Q12 9 3 10L-2 9Q-11 7 -8 -5" fill={skin}/>
          <path d="M2 -4Q5 -12 11 -7L12 -3" stroke={skin} strokeWidth={5.4} fill="none"/>
          {(prop || pose==='point') && <path d="M2 4Q6 5 9 2" stroke={C.wine} strokeWidth="1.7" opacity=".25" fill="none"/>}
        </g>
        {pose === 'point' && <Trace d={`M${hand.x} ${hand.y}l${19*a*cos(tunjuk*pi/180)} ${19*a*sin(tunjuk*pi/180)}`} color={skin} w={7} />}
        {prop && <Trace d={`M${hand.x - 6} ${hand.y - 5}l9 -2`} color={skin} w={7} />}
      </g>
    </g>
  )
}
export function Walker({
  t,
  x,
  y,
  s = 1,
  dir = 1,
  id = 3,
  speed = 69,
  prop,
}: {
  t: number
  x: number
  y: number
  s?: number
  dir?: number
  id?: number
  speed?: number
  prop?: Actor['prop']
}) {
  const dx = speed * t
  return (
    <Person
      t={t}
      id={id}
      x={x + dir * dx * s}
      y={y}
      s={s}
      dir={dir}
      go={dx}
      prop={prop}
      pose={prop ? 'carry' : 'rest'}
    />
  )
}
