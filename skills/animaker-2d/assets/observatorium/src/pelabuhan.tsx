import React from 'react'
import { C, T, e, clip, sin, list, Trace, camera, type Shot } from './panggung'
import { Town, Boat } from './kota'
import { Person } from './pemain'
import { lintas } from './gerak'

type Tempat = { x: number; y: number; s?: number }
export function Kendi({ x, y, s = 1, bayangan = true }: Tempat & { bayangan?: boolean }) {
  return (
    <g transform={T(x, y, s)}>
      {bayangan && <ellipse cy="1" rx="26" ry="5" fill={C.wine} opacity=".24" />}
      <path
        d="M-7 -62C-47 -72 -27 -34 -14 -28M7 -62C47 -72 27 -34 14 -28"
        stroke={C.wood}
        strokeWidth="6"
        fill="none"
      />
      <path d="M-11 -68H11L10 -50C44 -38 23 -12 10 0H-10Q-44 -34 -10 -50Z" fill={C.clay} />
      <path d="M8 -48Q30 -39 12 -5L1 -2Q16 -26 8 -48" fill={C.wood} />
      <path
        d="M-21 -36Q0 -27 21 -36M-22 -30Q0 -20 22 -30M-14 -68H14"
        fill="none"
        stroke={C.cream}
        strokeWidth="4"
      />
    </g>
  )
}
export function Kanopi({ x, y, t, s = 1 }: Tempat & { t: number }) {
  return (
    <g transform={T(x, y, s)}>
      <path d="M-173 0H157L197 42L136 60H-131Z" fill={C.wine} opacity=".25" />
      <Trace d="M-143 0V-229M142 0V-229" color={C.wood} w={13} />
      <Trace d="M-158 -225H158" color={C.ink} w={12} />
      <path d="M-187 -198L-88 -277H83L187 -198Z" fill={C.rose} />
      {list(9).map((j) => (
        <g key={j} transform={T(-184 + j * 41, -198)}>
          <path
            d={`M0 0L${96 - 22 * j} -79h19L41 0Q21 ${37 + 4 * sin(2 * t + j)} 0 0Z`}
            fill={j % 2 ? C.red : C.cream}
          />
        </g>
      ))}
      <Trace d="M-86 -277H84" color={C.wood} w={7} />
    </g>
  )
}
export function muatan(u: number) {
  const x = lintas(u, [
    [0, 182],
    [0.21, 182],
    [0.49, 360],
    [1, 360],
  ])
  const y = lintas(u, [
    [0, 355],
    [0.21, 245],
    [0.37, 245],
    [0.62, 448],
    [1, 448],
  ])
  return { x, y, tegangan: 1 - e(u, 0.62, 0.78) }
}
export function Peti({ x, y, s = 1 }: Tempat) {
  return (
    <g transform={T(x, y, s)}>
      <rect x="-46" y="-72" width="92" height="72" rx="4" fill={C.wood} />
      <path d="M-41 -68H41V-4H-41ZM-40 -67L40 -5M-40 -6L40 -68" stroke={C.tan} strokeWidth="7" fill="none" />
      <path d="M-25 -72V0M25 -72V0" stroke={C.cream} strokeWidth="5" />
      <rect x="-15" y="-44" width="30" height="19" fill={C.sand} rx="2" />
    </g>
  )
}
// Percepatan berubah perlahan, lalu berhenti tepat ketika kedua kaki menapak.
export function tiba(u: number, awal: number, akhir: number, langkah: number) {
  const v = clip((u - awal) / (akhir - awal))
  const k = 0.17
  const jarak = v < k ? (v * v) / (2 * k) : v > 1 - k ? 1 - k - (1 - v) ** 2 / (2 * k) : v - k / 2
  return 58 * ((langkah * jarak) / (1 - k) + 0.01)
}
export function Bongkar({ u, clock: t }: Shot) {
  const { x, y, tegangan } = muatan(u),
    cari = e(u, 0.42, 0.91)
  return (
    <>
      <g transform={camera(454 + 87 * cari, 277 + 14 * cari, 1.07 + 0.1 * cari)}>
        <Town t={t} ancient tower={388} noon />
        <Boat t={t} x={174} y={390} s={1.36} />
        <path d="M80 510H984M162 501L261 453H442" stroke={C.tan} fill="none" strokeWidth="4" />
        <path d="M49 432L77 71L111 432Z" fill={C.wood} />
        <Trace d="M80 244L249 79M27 79H426" w={19} color={C.wood} />
        <Trace d="M25 76H426M81 239L238 82" w={4} color={C.tan} />
        <circle cx={x} cy="91" r="16" fill={C.dark} />
        <circle cx={x} cy="91" r="6" fill={C.cream} />
        <Trace
          d={`M${x} 91V${y - 115 + 20 * (1 - tegangan)}l-25 ${43 - 20 * (1 - tegangan)}m25 ${-43 + 20 * (1 - tegangan)}l25 ${43 - 20 * (1 - tegangan)}`}
          color={C.wood}
          w={4}
        />
        <ellipse
          cx={x}
          cy="448"
          rx={51 + (0.6 - u) * 9}
          ry="9"
          fill={C.wine}
          opacity={0.08 + 0.21 * e(u, 0.4, 0.62)}
        />
        <Peti x={x} y={y} />
        <Kendi x={97} y={455} s={1.36} />
        <Kendi x={147} y={468} />
        <Kanopi x={733} y={427} t={t} />
        {[
          { id: 7, s: 0.83, x: 646, y: 438, dir: 1 },
          { id: 5, s: 0.94, x: 765, y: 452, dir: -1 },
        ].map((a, j) => (
          <Person
            key={a.id}
            {...a}
            t={t}
            turn={0.51}
            pose={j ? 'look' : 'wonder'}
            action={e(u, 0.45 + j * 0.11, 0.74 + j * 0.09)}
          />
        ))}
        <Kendi x={843} y={465} s={1.33} />
        {[
          [3, 1.05, 458, 474, 3, 1],
          [6, 1.14, 1080, 493, 4, -1],
        ].map(([id, s, x0, y, n, dir], j) => {
          const go = tiba(u, 0.27 + j * 0.09, 0.86 + j * 0.11, n)
          const xc = x0 + dir * s * go
          return (
            <Person
              key={id}
              x={xc}
              y={y}
              dir={dir}
              id={id}
              s={s}
              t={t}
              go={go}
              pose={j ? 'carry' : 'look'}
              prop={j ? 'basket' : undefined}
              turn={1 - 0.27 * e(u, 0.87, 1)}
              lean={3 * sin(u * 3.14)}
            />
          )
        })}
        <Peti x={234} y={462} s={0.88} />
        <Kendi x={285} y={491} s={1.13} />
      </g>
    </>
  )
}
