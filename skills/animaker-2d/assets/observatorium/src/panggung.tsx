import React from 'react'
export const W = 960,
  H = 540,
  fps = 60
export const C = {
  ink: '#202744',
  dark: '#102133',
  deep: '#142446',
  navy: '#123953',
  night: '#151739',
  dusk: '#44345c',
  sea: '#187b91',
  lake: '#2fabb1',
  turq: '#38b7ac',
  sky: '#87c8d1',
  mint: '#b2d7bf',
  glass: '#c4e4e4',
  ivory: '#fff6d7',
  cream: '#ffe0a1',
  gold: '#ffbe50',
  sun: '#fff396',
  tangerine: '#f18b36',
  red: '#e66947',
  rose: '#b44046',
  wine: '#882d49',
  wood: '#945348',
  clay: '#b56946',
  tan: '#d79456',
  sand: '#edb975',
  bruise: '#694368',
  leaf: '#338772',
  lime: '#a6c760',
  pine: '#174d50',
  peach: '#ffb790',
  skin: '#db895c',
  beard: '#dde5ca',
  white: '#fffdf3',
  hole: '#171b32',
} as const
export const list = (n: number) => Array.from({ length: n }, (_, i) => i)
export const sin = Math.sin,
  cos = Math.cos,
  pi = Math.PI,
  rad = pi / 180
export const frac = (n: number) => n - Math.floor(n)
export const hash = (i: number) => frac(sin(i * 137.124 + 17.8) * 37846.14)
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const clip = (x: number) => Math.min(1, Math.max(0, x))
export const e = (u: number, a = 0, b = 1) => {
  const t = clip((u - a) / (b - a))
  return t * t * (3 - 2 * t)
}
export const pop = (u: number, a = 0, b = 0.33) => {
  const t = clip((u - a) / (b - a)) - 1
  return 1 + 2.32 * t * t * t + 1.32 * t * t
}
export const T = (x: number, y: number, s = 1, r = 0) => `translate(${x} ${y}) rotate(${r}) scale(${s})`
export const camera = (x: number, y: number, s = 1, r = 0) => T(480, 270, s, r) + ` translate(${-x} ${-y})`
export type P = { x: number; y: number }
export const at = (x: number, y: number) => ({ x, y })
export const polar = (x: number, y: number, r: number, a: number) =>
  at(x + r * sin(a * rad), y - r * cos(a * rad))
export type Clip = { id: string; start: number; frames: number; voice: number; hit: number }
export type Shot = { k: string; i: number; u: number; t: number; clock: number; seconds: number; h: number }
export const gradients = {
  siang: [C.sky, C.ivory],
  panas: [C.gold, C.cream],
  langit: [C.sea, C.sky],
  teh: [C.clay, C.red],
  sore: [C.rose, C.tangerine, C.sun],
  malam: [C.night, C.navy, C.sea],
  ruang: [C.hole, C.dusk],
  senja: [C.dusk, C.rose, C.gold],
  pasir: [C.cream, C.sand],
  teluk: [C.lake, C.sea],
  meja: [C.sand, C.tan],
  laut: [C.navy, C.sea],
  kulit: [C.gold, C.tangerine],
  kertas: [C.ivory, C.cream],
  papan: [C.pine, C.navy],
}
export const wash = (key: keyof typeof gradients) => `url(#${key})`
export const Defs = () => (
  <defs>
    {Object.entries(gradients).map(([key, cols]) => (
      <linearGradient key={key} id={key} x1="0" x2="0" y1="0" y2="1">
        {cols.map((c, i) => (
          <stop key={i} offset={i / (cols.length - 1)} stopColor={c} />
        ))}
      </linearGradient>
    ))}
    <radialGradient id="rim" r=".75">
      <stop offset=".44" stopColor={C.ink} stopOpacity={0} />
      <stop offset="1" stopColor={C.hole} stopOpacity={0.22} />
    </radialGradient>
    <radialGradient id="glow">
      <stop stopColor={C.sun} stopOpacity=".72" />
      <stop offset="1" stopColor={C.gold} stopOpacity="0" />
    </radialGradient>
    <pattern id="screen" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(22)">
      <circle cx="3" cy="3" r="1.15" fill={C.wine} opacity=".18" />
    </pattern>
    <pattern id="linen" width="26" height="23" patternUnits="userSpaceOnUse">
      <path d="M2 7l2 -1m8 13l2 -2M20 4h3" stroke={C.white} opacity=".08" strokeWidth="1.5" />
    </pattern>
  </defs>
)
export function Label({
  x,
  y,
  children,
  size = 29,
  color = C.ivory,
  align = 'middle',
  s = 1,
  r = 0,
  shadow = false,
}: {
  x: number
  y: number
  children: React.ReactNode
  size?: number
  color?: string
  align?: 'start' | 'middle' | 'end'
  s?: number
  r?: number
  shadow?: boolean
}) {
  return s < 0.001 ? null : (
    <g
      transform={T(x, y, s, r)}
      fontFamily="Nunito Black, Nunito"
      fontStyle="normal"
      fontSize={size}
      fontWeight="900"
      textAnchor={align}
    >
      {shadow && (
        <text x="1" y="3" fill={C.dark} opacity=".55">
          {children}
        </text>
      )}
      <text fill={color}>{children}</text>
    </g>
  )
}
export function Trace({
  d,
  p = 1,
  color = C.gold,
  w = 5,
  len = 1400,
  dash = false,
}: {
  d: string
  p?: number
  color?: string
  w?: number
  len?: number
  dash?: boolean
}) {
  return p <= 0 ? null : (
    <path
      d={d}
      stroke={color}
      strokeWidth={w}
      strokeDasharray={dash ? '8 12' : p >= 1 ? undefined : `${len * p} ${len}`}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  )
}
export function Flare({ x, y, p, scale = 1 }: { x: number; y: number; p: number; scale?: number }) {
  if (p <= 0 || p >= 1) return null
  return (
    <g transform={T(x, y, scale)} opacity={1 - e(p, 0.55, 1)}>
      {list(7).map((j) => (
        <path
          key={j}
          transform={`rotate(${j * 51.43})`}
          d={`M0 ${-14 - p * 42}v${-18 * sin(pi * p)}`}
          stroke={j % 2 ? C.ivory : C.gold}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
    </g>
  )
}
export function Sky({
  kind,
  t,
  stars = false,
}: {
  kind: keyof typeof gradients
  t: number
  stars?: boolean
}) {
  return (
    <>
      <rect x="-1200" y="-500" width="3360" height="1550" fill={wash(kind)} />
      <rect width="960" height="540" fill={wash(kind)} />
      {stars &&
        list(66).map((i) => (
          <circle
            key={i}
            cx={hash(2 * i) * 960}
            cy={hash(2 * i + 1) * 520}
            r={0.7 + 1.6 * hash(i + 151)}
            fillOpacity={0.58 + 0.31 * sin(t * 1.7 + i)}
            fill={C.ivory}
          />
        ))}
    </>
  )
}
export function Sun({ x, y, r = 52 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r * 2.5} fill="url(#glow)" />
      <circle cx={x} cy={y} r={r} fill={C.sun} />
    </g>
  )
}
export function waves(t: number, start = 340, rows = 6) {
  return (
    <g>
      <rect x="-900" y={start} width="2800" height="650" fill={wash('teluk')} />
      {list(rows * 7).map((j) => (
        <rect
          key={j}
          x={-150 + frac(hash(j) + t * (0.006 + 0.006 * hash(81 + j))) * 1200}
          y={start + 8 + (j % rows) * 27 + 7 * sin(t * 2 + j)}
          width={hash(30 + j) * 89 + 14}
          height="4"
          rx="2"
          fill={j % 3 ? C.white : C.sea}
          fillOpacity={0.22 + 0.12 * cos(t * 2 + j)}
        />
      ))}
    </g>
  )
}
export const display = (t: number) => (t < 10 ? '0' + t : String(t))
