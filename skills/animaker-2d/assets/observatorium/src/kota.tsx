import { Kawanan } from './sunting'
import React from 'react'
import {
  at,
  C,
  camera,
  clip,
  cos,
  e,
  Flare,
  frac,
  hash,
  Label,
  list,
  mix,
  pi,
  pop,
  rad,
  sin,
  Sky,
  Sun,
  T,
  Trace,
  wash,
  waves,
  type Shot,
} from './panggung'
import { Person, Walker, Pencil, Cup } from './pemain'
export function Palm({ x, y, s, t }: { x: number; y: number; s: number; t: number }) {
  return (
    <g transform={T(x, y, s)}>
      <path d="M-15 0Q15 -119 0 -225L10 -225Q25 -120 10 0Z" fill={C.wood} />
      {list(8).map((j) => (
        <g key={j} transform={T(7, -222, 1, j * 45 + 5 * sin(t * 1.7 + j))}>
          <path
            d="M0 0Q-4 -64 89 -44Q57 -40 40 -22L35 -28L33 -18Q14 -15 0 0"
            fill={[C.pine, C.leaf, C.lime][j % 3]}
          />
        </g>
      ))}
    </g>
  )
}
export function Boat({
  x,
  y,
  s,
  t,
  big = false,
}: {
  x: number
  y: number
  s: number
  t: number
  big?: boolean
}) {
  return (
    <g transform={T(x, y + 3 * sin(2 * t), s, 2 * sin(t * 2))}>
      <ellipse cy="3" rx="79" ry="7" fill={C.navy} opacity=".28"/>
      <path d="M-95 -44L98 -43Q74 9 17 4L-55 4Q-82 -2 -95 -44" fill={C.wood} />
      <path d="M-91 -29Q0 -9 89 -30L82 -17Q-8 2 -84 -18Z" fill={C.gold} />
      <Trace d="M-9 -40V-174M-56 -39V-122" w={6} color={C.ink} />
      <path d="M-9 -157L87 -40M-9 -153L-83 -39" stroke={C.wood} opacity=".7" strokeWidth="2" fill="none" />
      <path d={`M-2 -168Q${49+6*sin(2.46*t)} -127 77 -52L-3 -65Q${23+3*sin(2.46*t-.8)} -100 -2 -168`} fill={C.ivory} />
      <path d={`M5 -154Q${43+5*sin(t*2.46)} -115 63 -61L46 -64Q42 -98 5 -154`} fill={C.sand} opacity=".37"/>
      <path d="M-90 -39L90 -39" stroke={C.sand} strokeWidth="4"/>
      <path d="M-54 -120L-18 -143L-22 -64L-79 -52Q-50 -91 -54 -120" fill={C.cream} />
      {big && (
        <>
          <path d="M-61 -129L32 -148Q61 -116 35 -84L-63 -72Q-34 -106 -61 -129" fill={C.white} />
          <path d="M-11 -135V-86M-34 -103L11 -111" stroke={C.red} strokeWidth="9" />
        </>
      )}
      <path d={`M-10 -173l34 ${3 + sin(t * 5) * 5}l-34 13Z`} fill={C.red} />
      {[-1,1].map((d)=><g key={d} transform={T(0,1,1,-2*sin(t*2))}>
        <Trace d={`M${d*40} 1q${d*30} ${-3+3*sin(3*t+d)} ${d*72} 0`} w={3.8} color={C.glass}/>
        <Trace d={`M${d*(28+7*sin(4*t))} 9h${d*36}`} w={2.9} color={C.mint}/>
      </g>)}
    </g>
  )
}
export function Town({
  t,
  ancient = false,
  river = false,
  people = false,
  night = false,
  inland = false,
  agora = false,
  tower = 598,
  noon = false,
}: {
  t: number
  ancient?: boolean
  river?: boolean
  people?: boolean
  night?: boolean
  inland?: boolean
  agora?: boolean
  tower?: number
  noon?: boolean
}) {
  return (
    <>
      <Sky kind={night ? 'malam' : ancient ? 'panas' : 'siang'} stars={night} t={t} />
      {noon ? (
        <circle cx="508" cy="-40" r="264" fill="url(#glow)" />
      ) : (
        <Sun x={742} y={110} r={night ? 33 : 62} />
      )}
      {list(4).map((j) => (
        <path
          key={j}
          transform={T(-145 + 350 * j + 16 * sin(0.4 * t + j), 132 - 17 * (j % 3), 0.8 + j * 0.15)}
          d="M0 0q4 -26 48 -21q23 -52 64 -7q47 -12 49 28Z"
          fill={C.ivory}
          opacity=".61"
        />
      ))}
      <g transform={T(-10 * sin(t * 0.32), 0)}>
        <path
          d="M-700 300Q20 154 180 242Q280 155 461 244Q701 157 906 239L1400 140V388H-700Z"
          fill={night ? C.navy : C.leaf}
          opacity=".64"
        />
        {ancient && !agora && !inland && (
          <g transform={T(227, 203)}>
            <path d="M-138 -34L0 -94L130 -34V75H-138Z" fill={C.cream} />
            <path d="M-114 -37L0 -81L105 -37Z" fill={C.clay} />
            <path d="M-122 -18H119V66H-122Z" fill={C.wood} />
            {list(8).map((j) => (
              <path key={j} transform={T(-122 + 34 * j, -23)} d="M-13 0H13V8H8V76H-8V8H-13Z" fill={C.ivory} />
            ))}
          </g>
        )}
        {list(15).map((j) => {
          const v = hash(j + 82),
            h = 53 + v * 89
          return (
            <g key={j} transform={T(j * 82 - 130, 339)}>
              <rect
                x="-48"
                y={-h}
                height={h + 10}
                width="96"
                fill={[C.sand, C.ivory, C.tan, C.cream][j % 4]}
              />
              <path
                d={ancient ? `M-50 ${-h}h103v12H-50Z` : `M-57 ${-h + 8}L-6 ${-h - 38}L55 ${-h + 8}Z`}
                fill={ancient ? C.tan : C.red}
              />
              <path d={`M-47 ${-h + 10}h21V0H-47Z`} fill={C.wine} opacity=".24" />
              <path
                d={`M-16 ${-h + 20}v21M20 ${-h + 20}v21M0 0v-35`}
                stroke={night ? C.gold : C.wood}
                strokeWidth="16"
              />
            </g>
          )
        })}
      </g>
      {inland && (
        <g>
          <path d="M0 203L158 134L284 178L365 150L493 215L709 115L814 160L970 137V348H0Z" fill={C.clay} />
          <path
            d="M0 198L158 134L284 178L365 150L493 215L709 115L814 160L970 137L980 171L844 193L709 156L491 264L342 195L292 212L148 168L0 246Z"
            fill={C.sand}
          />
          {list(7).map((j) => (
            <g key={j} transform={T(j * 153, 348, 1)}>
              <path d="M-43 0L-39 -102H41L48 0" fill={j % 2 ? C.sand : C.cream} />
              <path d="M-48 -104H49V-90H-47Z" fill={C.wood} />
              <rect x="-12" y="-53" width="23" height="53" fill={C.wood} />
            </g>
          ))}
        </g>
      )}
      {agora && (
        <g transform={T(546, 299)}>
          <path d="M-201 -132L5 -213L201 -132V-110H-201Z" fill={C.ivory} />
          <path d="M-161 -136L5 -197L168 -136Z" fill={C.clay} />
          <path d="M-188 -105H186V10H-188Z" fill={C.wood} />
          {list(8).map((j) => (
            <path
              key={j}
              transform={T(j * 49 - 172, 0)}
              d="M-20 -109H20V-98H13V6H-13V-98H-20Z"
              fill={C.cream}
            />
          ))}
          <rect x={-209} width={418} y={3} height={18} fill={C.ivory} />
        </g>
      )}
      {ancient && !inland && !agora && (
        <g transform={T(tower, 295)}>
          <path fill={C.ivory} d="M-48 12L-31 -113H-20L-15 -171H-10V-208H10V-171H16L20 -113H32L51 12Z" />
          <path d="M0 12V-206H11L14 -171L25 -111L35 -108L50 12" fill={C.tan} />
          <path d="M-37 -111H37M-23 -169H23M-17 -208H17" stroke={C.wood} strokeWidth="7" />
          <path d="M-14 -75v18m0 12v18" stroke={C.navy} strokeWidth="9" />
        </g>
      )}
      {inland && waves(t, 348, 2)}
      {(ancient || river) && !inland && !agora && (
        <>
          {waves(t, 317, 4)}
          <Boat t={t} x={-108 + 1170 * frac(0.29 + t / 84)} y={348} s={0.68} />
          <Boat t={t + 2} x={1079 - 1200 * frac(0.19 + t / 120)} y={367} s={0.91} />
        </>
      )}
      <path d="M-1200 398H2160V960H-1200Z" fill={night ? C.navy : wash('pasir')} />
      {list(9).map((j) => (
        <path
          key={j}
          d={`M${j * 147 - 99} 398l${(j - 4) * 21} 170`}
          stroke={C.wood}
          opacity=".13"
          strokeWidth="3"
        />
      ))}
      <Palm t={t} x={95} y={407} s={1.33} />
      <Palm t={t + 0.4} x={855} y={417} s={0.88} />
      {people && !agora && !night && <Kawanan t={t} x={-105+1320*frac(.09+t/25)} y={69} s={.76}/>}
      {people &&
        list(8).map((j) => {
          const dir = j % 3 ? 1 : -1,
            scale = 0.39 + 0.027 * j,
            pace = 39 + 16 * hash(j * 7)
          const x = -134 + 1230 * frac(j * 0.618 + (dir * pace * t) / 1230)
          return (
            <Walker
              key={j}
              x={x - dir * pace * t}
              t={t}
              id={ancient ? [3, 5, 7, 4, 6, 3, 4, 7, 5][j] : [9, 1, 10, 11, 1, 12, 9, 10, 12][j]}
              y={agora ? 399 + 2 * j : 407 + 5 * j}
              dir={dir}
              s={scale}
              speed={pace / scale}
              prop={j % 3 === 1 ? 'basket' : undefined}
            />
          )
        })}
    </>
  )
}
export const Orange = ({
  x = 0,
  y = 0,
  s = 1,
  r = 0,
  leaf = true,
}: {
  x?: number
  y?: number
  s?: number
  r?: number
  leaf?: boolean
}) => (
  <g transform={T(x, y, s, r)}>
    <circle r="96" fill={wash('kulit')} />
    <path d="M-90 20Q0 118 90 -25Q97 72 22 93Q-67 114 -90 20" fillOpacity=".23" fill={C.rose} />
    {leaf && (
      <>
        <path d="M-11 -91Q-4 -133 68 -123Q62 -81 -11 -91" fill={C.leaf} />
        <Trace d="M-11 -91Q14 -111 33 -111" w={3} color={C.pine} />
      </>
    )}
    <path d="M-73 -22Q-58 -62 -24 -64" fill="none" stroke={C.sun} strokeLinecap="round" strokeWidth="11" />
    {list(28).map((j) => (
      <circle
        key={j}
        cx={sin(j * 7) * Math.sqrt(j + 1) * 15}
        cy={cos(j * 7) * Math.sqrt(j + 1) * 15}
        r="2.6"
        fill={C.red}
        fillOpacity=".42"
      />
    ))}
  </g>
)
