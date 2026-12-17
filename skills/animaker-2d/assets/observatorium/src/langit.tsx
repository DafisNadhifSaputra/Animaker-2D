import React from 'react'
import { C, e, hash, Label, list, pop, cos, sin, Sky, Sun, T, Trace, type Shot } from './panggung'

// Diagram samping memperlihatkan lintasan, lingkaran kanan adalah pandangan dari tanah.
export function Gerhana({ i, t, u }: Shot) {
  const second = i === 1
  const p = second ? 1 : e(u, 0.16, 0.93),
    y = 85 + 125 * p
  const focus = second ? e(u, 0.09, 0.39) : 0
  const z = second ? 1 - 0.24 * focus : 1
  return (
    <>
      <Sky kind="malam" stars t={t} />
      <g transform={T(-135 * focus, 50 * focus, z)}>
        <Sun x={47} y={273} r={127} />
        <path d="M450 181L1020 230V316L450 365Z" fill={C.hole} />
        {[-1, 1].map((j) => (
          <g key={j}>
            <Trace
              d={`M47 ${273 + 127 * j}L1020 ${273 + 43 * j}`}
              w={2}
              color={C.sun}
              p={second ? 1 : e(u, 0.02, 0.45)}
              len={982}
            />
            {list(4).map((s) => {
              const x = 170 + ((t * 123 + s * 69) % 260)
              return (
                <g
                  key={s}
                  transform={T(x, 273 + j * ((92 * (s + 1)) / 5), 0.7)}
                  opacity={e(x, 170, 218) - e(x, 366, 423)}
                >
                  <path d="M-44 0H0L-11 -9M0 0L-11 9" fill="none" stroke={C.gold} strokeWidth="4" />
                </g>
              )
            })}
          </g>
        ))}
        <circle cx="450" cy="273" r="92" fill={C.lake} />
        <path d="M386 258L415 233L437 247L424 274L398 293ZM469 312L514 280L501 325L478 343Z" fill={C.mint} />
        <path d="M450 181a92 92 0 0 1 0 184q54 -96 0 -184" fill={C.ink} opacity=".65" />
        <Label x={450} y={148} s={second ? 1 : pop(u, 0.13, 0.37)}>
          Bumi
        </Label>
        <Trace d="M790 7V502" dash w={2} color={C.glass} />
        <circle cx="790" cy={y} r="45" fill={C.ivory} />
        <defs>
          <clipPath id="umbra">
            <circle cx="790" cy={y} r="45" />
          </clipPath>
        </defs>
        <path d="M450 181L1020 230V316L450 365Z" clipPath="url(#umbra)" fill={C.wine} />
        <Label x={689} y={y - 39} size={27} s={second ? 1 : pop(u, 0.21, 0.34)}>
          Bulan
        </Label>
        <Label x={601} y={415} s={second ? 1 : pop(u, 0.59, 0.9)} size={31}>
          Bayangan Bumi
        </Label>
      </g>
      {second && (
        <g>
          <path d="M498 193L707 83V387L498 222Z" fill={C.glass} opacity={0.12 * focus} />
          <g transform={T(736, 234, pop(u, 0.26, 0.49))}>
            <defs>
              <clipPath id="langit-bulan">
                <circle r={136} />
              </clipPath>
            </defs>
            <g clipPath="url(#langit-bulan)">
              <circle r="136" fill={C.ivory} />
              {list(12).map((j) => (
                <circle
                  key={j}
                  cx={123 * sin(11 * j)}
                  cy={103 * cos(j * 3.43)}
                  r={8 + 23 * hash(j + 8)}
                  fill={C.tan}
                  opacity=".49"
                />
              ))}
              <circle
                cx={-381 + 154 * e(u, 0.39, 0.87)}
                cy="79"
                r="314"
                fill={C.hole}
                opacity=".88"
                stroke={C.gold}
                strokeWidth="6"
              />
            </g>
            <circle r="136" stroke={C.lake} strokeWidth="5" fill="none" />
            <Label x={0} y={202} size={23}>
              Dari permukaan Bumi
            </Label>
          </g>
        </g>
      )}
      <Label x={second ? 253 : 473} y={483} size={19} color={C.glass}>
        Skema · tidak berskala
      </Label>
    </>
  )
}

export function Teras({ u, t }: { u: number; t: number }) {
  const off = e(u, 0.2, 0.226)
  return (
    <g transform={T(-437 * e(u, 0.29, 0.49), 0)}>
      <path d="M-10 -20H325L402 51H-10ZM45 35H88V546H45Z" fill={C.wood} />
      <path d="M-20 0H341M-6 49H405" stroke={C.tan} strokeWidth="12" />
      <Trace d="M177 51V130" w={7} color={C.hole} />
      <circle cx="177" cy="144" r="26" fill={off < 0.5 ? C.sun : C.tan} />
      <path d="M109 142L143 98H211L245 142Z" fill={C.rose} />
      <g opacity={1 - off}>
        <circle cx="177" cy="164" r="224" fill="url(#glow)" />
        <path d="M109 143H244L456 538H-45Z" fill={C.sun} opacity=".2" />
      </g>
      <rect x="46" y="253" width="41" height="60" fill={C.cream} rx="8" />
      <rect x="54" y={262 + off * 18} width="25" height="26" rx="5" fill={C.tan} />
      <g transform={T(-209 * (1 - e(u, 0.02, 0.19) + e(u, 0.23, 0.34)), 17 * off)}>
        <path
          d="M-62 391L-17 283L53 258Q73 249 76 266Q81 281 58 286L40 299Q58 333 19 363L-1 427Z"
          fill={C.peach}
        />
      </g>
    </g>
  )
}

// Sudut pandang pelaut terhadap cakrawala berpindah bersama geladak.
export function Dek({ t, u, left }: { t: number; u: number; left: boolean }) {
  const x = left ? 690 : 239,
    y = left ? 209 : 174
  const p = e(u, 0.18, 0.59),
    q = e(u, 0.48, 0.88)
  return (
    <g>
      <path
        d={`M${left ? 300 : 610} 331l0 ${-p * (331 - y)}`}
        stroke={C.gold}
        strokeWidth="4"
        strokeDasharray="7 7"
        fill="none"
      />
      <g
        transform={T(x + 171 * (left ? -1 : 1), 316 + 33 * Math.sin(1.83 * t), 0.66, 3 * sin(t))}
        opacity={q}
      >
        <path d="M-46 0Q-13 -31 0 0Q18 -28 46 0" stroke={C.glass} strokeWidth="5" fill="none" />
      </g>
    </g>
  )
}
