import React from 'react'
import { Boat, Orange, Palm } from './kota'
import {
  C,
  cos,
  e,
  Flare,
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
  waves,
  type Shot,
} from './panggung'
import { Person, Walker } from './pemain'

// Bentuk bundar dibawa dari contoh ukuran ke benda yang benar-benar dilayari.
export function Berlayar({ u, t }: Shot) {
  const rise = e(u, 0.26, 0.61)
  const join = e(u, 0.68, 0.87)
  return (
    <>
      <Sky kind="senja" t={t} />
      <g transform={T(480, 244 + 56 * rise, 1 - 0.31 * rise, -31 + 36 * rise)}>
        <Orange s={1.58} r={5} leaf={false} />
        <circle
          r="161"
          fill="none"
          stroke={C.cream}
          strokeWidth="9"
          strokeDasharray={`${1014 * e(u, 0.04, 0.32)} 1160`}
        />
        <g transform={T(0, 0, pop(u, 0.29, 0.54), -5 * rise)}>
          <circle r="151" fill={C.turq} />
          <path
            d="M-111 -29L-94 -89L-23 -126L8 -111L-40 -79L-29 -37L-65 -5L-112 -1ZM-64 10L-15 32L-7 63L-48 79L-59 125L-85 73ZM19 -29L37 -87L82 -96L118 -48L132 -13L94 14L68 -16L50 7L38 64L3 12Z"
            fill={C.lime}
          />
        </g>
      </g>
      <g transform={T(0, 254 * (1 - rise))}>
        {waves(t, 335, 10)}
        <Boat x={123 + 354 * rise} y={510 - 94 * rise} s={0.71 + 0.79 * rise} t={t} big />
      </g>
      <g transform={T(767, 516 + 333 * (1 - join), 1.35)}>
        <Person t={t} x={0} y={0} id={6} pose="look" back dir={-1} action={join} />
      </g>
      <path d={`M600 ${552 - 73 * join}H960V550H600Z`} fill={C.wood} />
      <path
        d={`M616 ${618 - 199 * join}H960M675 ${618 - 199 * join}V546M898 ${618 - 199 * join}V546`}
        stroke={C.clay}
        strokeWidth="13"
      />
    </>
  )
}

export function Sampai({ t, u }: Shot) {
  const p = e(u, 0.06, 0.75)
  return (
    <>
      <Sky kind="sore" t={t} />
      <Sun x={633} y={215} r={76} />
      <path d="M0 383V226H92V188H164V274H201V211H257V235H371V274H460V374Z" fill={C.bruise} />
      <path d="M0 327H450L571 362H0Z" fill={C.wood} />
      {waves(t, 359, 8)}
      <Boat t={t} x={873 - 386 * p} y={414} s={1.45} big />
      <g transform={T(-20 * p, 0)}>
        <path
          d="M-40 451H384V466H-40ZM-40 479H414V500H-40ZM100 500V560H58V500M298 500V550H256V500"
          fill={C.wood}
        />
        <Person t={t} x={64} y={459} id={5} s={0.94} pose="carry" prop="basket" action={0.83} />
        <Person t={t} x={245} y={448} id={6} pose="wave" turn={0.94} action={pop(u, 0.14, 0.44)} s={1.12} />
      </g>
      <Label x={63} y={84} size={44} align="start" shadow>
        Spanyol · 1522
      </Label>
      <Label x={64} y={132} size={32} align="start" shadow s={pop(u, 0.49, 0.72)}>
        Hampir 3 tahun
      </Label>
    </>
  )
}
export function Selisih({ u, t }: Shot) {
  const p = e(u, 0.53, 0.85)
  return (
    <>
      <Sky kind="pasir" t={t} />
      <Sun x={480 - (128 / 262) * 26 * p} y={38} r={76} />
      <path d="M0 303L271 169L427 308L682 163L960 324V445H0Z" fill={C.tan} />
      <path d="M0 404H960V540H0Z" fill={C.cream} />
      <Trace d="M480 51V428" dash w={3} color={C.wood} />
      <Trace d={`M${480 - (128 / 262) * 26 * p} 38L480 166L${480 + 26 * p} 428`} color={C.sun} w={7} />
      <Trace d="M480 428V166" color={C.wood} w={13} />
      <Trace d={`M480 428h${26 * p}`} color={C.ink} w={8} />
      <Person x={271} y={447} id={4} s={1.38} t={t} pose="look" action={p} />
      <Label x={710} y={272} size={29} color={C.ink}>
        Hampir tegak
      </Label>
      <Label x={710} y={308} size={21} color={C.wine}>
        Selisih diperbesar
      </Label>
      <Flare x={506} y={427} scale={0.5} p={(u - 0.78) * 5} />
    </>
  )
}
