import React from 'react'
import {
  C,
  T,
  e,
  list,
  Label,
  Trace,
  polar,
  rad,
  type Shot,
  Sky,
  wash,
  sin,
  cos,
  clip,
  Flare,
} from './panggung'

export const divisions = 50,
  angle = 360 / divisions,
  stadia = 5000,
  km = 800,
  meridian = 40008
export function busur(x: number, y: number, r: number, start: number, end: number) {
  if (!(r > 0) || end < start || end - start > 360) throw Error('Busur tidak sah')
  const a = polar(x, y, r, start),
    b = polar(x, y, r, end)
  const m = polar(x, y, r, (start + end) / 2)
  return `M${a.x} ${a.y}A${r} ${r} 0 0 1 ${m.x} ${m.y}A${r} ${r} 0 0 1 ${b.x} ${b.y}`
}
// Elips terlihat karena sudut pandang. Titik dan garis selalu bertemu meski laju proyeksinya berubah.
export function meridianAt(p: number) {
  const a = clip(p) * Math.PI * 2
  return { x: 58 * sin(a), y: -155 * cos(a) }
}
export function Meridian({ p }: { p: number }) {
  const pos = meridianAt(p)
  const n = Math.ceil(144 * clip(p))
  const d =
    'M0 -155 ' +
    list(n)
      .map((j) => {
        const v = meridianAt(Math.min((j + 1) / 144, p))
        return `L${v.x} ${v.y}`
      })
      .join(' ')
  return (
    <g>
      <circle r="155" fill={C.sea} />
      <path
        d="M-130 -60L-91 -111L-24 -103L-8 -68L-32 -24L-72 -18L-106 -38ZM61 -85L105 -100L136 -42L87 -22L85 41L33 98L22 19L40 -15L26 -46Z"
        fill={C.turq}
      />
      <ellipse rx="155" ry="37" fill="none" stroke={C.glass} strokeOpacity=".34" strokeWidth="2" />
      <path d="M0 -182V182" stroke={C.glass} strokeDasharray="5 7" strokeWidth="2" />
      <ellipse rx="58" ry="155" fill="none" stroke={C.ink} strokeOpacity=".47" strokeWidth="5" />
      <path d={d} strokeWidth="6" fill="none" stroke={C.gold} />
      {[-1, 1].map((j) => (
        <circle key={j} cy={155 * j} r="7" fill={C.ivory} />
      ))}
      <circle cx={pos.x} cy={pos.y} r="18" fill="url(#glow)" />
      <circle cx={pos.x} cy={pos.y} r="6" fill={C.sun} />
    </g>
  )
}
export const angka = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
// Ukuran contoh dan ukuran pembanding tetap terlihat ketika dugaan pertama dikoreksi.
export function Banding({ i, u, clock: t }: Shot) {
  const z = i - 2 + u,
    p = e(z, 0.06, 0.77),
    ambil = e(z, 1, 1.24),
    jelas = e(z, 1.28, 1.63),
    lihat = e(z, 0.42, 0.71)
  const contoh = km * divisions,
    beda = meridian - contoh
  return (
    <>
      <Sky kind="ruang" t={t} stars />
      <g transform={T(264 - 58 * ambil, 266, 1.11 - 0.32 * ambil)}>
        <Meridian p={p} />
        <Label x={0} y={-198} size={27}>
          Utara
        </Label>
        <Label x={0} y={214} size={27}>
          Selatan
        </Label>
      </g>
      <g transform={T(668 - 39 * ambil, 258 - 68 * ambil, 1)}>
        <path d="M-203 2L-238 2L-267 -24" stroke={C.cream} strokeWidth="3" fill="none" opacity={1 - ambil} />
        <Label x={0} y={-57} size={29} color={C.glass}>
          Lewat kedua kutub
        </Label>
        <Label x={0} y={12} s={lihat} size={56} color={C.gold}>
          {angka(meridian)} km
        </Label>
        <Label x={0} y={60} s={1 - e(z, 0.8, 1)} size={26}>
          Model modern
        </Label>
        <g transform={T(84 * (1 - ambil), 36, 1)} opacity={ambil}>
          <Label x={0} y={44} size={47}>
            {angka(contoh)} km
          </Label>
          <Label x={-174} y={40} size={45}>
            −
          </Label>
          <Trace d="M-189 73H177" p={e(z, 1.07, 1.33)} len={366} w={4} color={C.glass} />
          <Label x={0} y={136} s={e(z, 1.12, 1.37)} size={54} color={C.sun}>
            {beda} km
          </Label>
          <g transform={T(0, 218, jelas)}>
            <rect x="-213" y="-46" width="426" height="70" fill={C.cream} rx="16" />
            <Label x={0} y={0} size={28} color={C.wine}>
              Selisih dari angka bulat
            </Label>
          </g>
        </g>
      </g>
      <g transform={T(204, 262, jelas)}>
        <rect x="-148" y="-46" width="296" height="96" rx="18" fill={C.navy} />
        <Label x={0} y={-7} size={23} color={C.glass}>
          Contoh pembulatan
        </Label>
        <Label x={0} y={30} size={31} color={C.gold}>
          {km} km × {divisions}
        </Label>
      </g>
    </>
  )
}
