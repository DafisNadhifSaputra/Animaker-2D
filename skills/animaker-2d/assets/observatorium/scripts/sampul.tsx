import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Resvg } from '@resvg/resvg-js'
import { mkdirSync, writeFileSync } from 'node:fs'
import { C, Defs, Label, Sky, Sun, T, Trace } from '../src/panggung'
import { Pencil, Person } from '../src/pemain'

export function Sampul() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1920"
      height="1080"
      viewBox="0 0 960 540"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <Defs />
      <Sky kind="malam" t={0} stars />
      <defs>
        <linearGradient id="planet" x2="0.4" y2="1">
          <stop stopColor="#8aefed" />
          <stop offset=".5" stopColor="#26a8b2" />
          <stop offset="1" stopColor="#076083" />
        </linearGradient>
        <clipPath id="bola">
          <circle r="187" />
        </clipPath>
      </defs>
      <Sun x={681} y={59} r={43} />
      <g transform={T(718, 271, 1, -16)}>
        <circle r="194" fill={C.glass} opacity=".3" />
        <circle r="187" fill="url(#planet)" stroke={C.glass} strokeWidth="5" />
        <g clipPath="url(#bola)">
          <path
            fill={C.lime}
            d="M-205 -95L-130 -150L-107 -149L-90 -170L-85 -132L-105 -98L-150 -66L-121 -33L-140 3L-106 39L-111 86L-85 98L-96 126L-122 153L-219 88ZM-14 -178L26 -150L9 -115L44 -106L55 -131L110 -151L192 -117L199 -58L119 -61L91 -24L54 -56L21 -53L-26 -97L-41 -88L-25 -58L21 -39L47 3L82 12L32 45L17 90L-21 111L-38 101L-53 8L-86 -6L-89 -46L-69 -68L-83 -100L-43 -104L-55 -137Z"
          />
          <path d="M-184 -57Q-60 213 184 28V224H-194Z" fill={C.navy} opacity=".38" />
          {[-1, 1].map((j) => (
            <ellipse
              key={j}
              cx={j * 11}
              cy="0"
              rx={132 + j * 33}
              ry="212"
              stroke={C.ivory}
              opacity=".29"
              fill="none"
              strokeWidth="2"
            />
          ))}
          <path
            d="M-214 30Q0 -66 214 30M-214 -39Q0 -139 214 -39M-214 102Q0 0 214 102"
            stroke={C.ivory}
            opacity=".3"
            fill="none"
            strokeWidth="3"
          />
        </g>
        <path
          d="M-183 -31C-425 48 169 137 221 28C230 4 203 -21 185 -31"
          fill="none"
          stroke={C.gold}
          strokeWidth="8"
        />
      </g>
      <path d="M-10 465L969 405L970 562H-10Z" fill={C.sand} />
      <path d="M-10 483L972 424V555H-10Z" fill={C.clay} />
      <path d="M617 446L442 477" stroke={C.ink} strokeWidth="17" opacity=".81" />
      <Pencil x={617} y={446} s={1.47} />
      <Trace d="M660 96L617 171L442 477" w={4} dash color={C.sun} />
      <g transform={T(801, 679, 2.38)}>
        <Person t={1.8} id={2} x={0} y={0} dir={-1} pose="wonder" turn={0.43} lean={-3} />
      </g>
      <g transform={T(49, 14, 0.935, -4)}>
        {[0, 1].map((j) => (
          <g key={j} transform={T(0, j === 0 ? 8 : 0)}>
            <Label x={-15} y={202} align="start" size={151} color={j ? C.ivory : C.dark}>
              BUMI
            </Label>
            <Label x={-12} y={327} align="start" size={125} color={j ? C.gold : C.dark}>
              BULAT?
            </Label>
          </g>
        ))}
        <path d="M-5 360Q151 339 353 357Q240 356 0 370Z" fill={C.rose} />
      </g>
      <g transform={T(432, 468, 1, 7)}>
        <path
          d="M-112 -60Q-54 -91 -5 -16L-12 -43M-5 -16L-33 -23"
          fill="none"
          stroke={C.sun}
          strokeWidth="8"
        />
      </g>
      <rect width="960" height="540" fill="url(#rim)" />
    </svg>
  )
}
const svg = renderToStaticMarkup(<Sampul />)
const png = new Resvg(svg, {
  font: { fontFiles: ['public/Nunito.ttf'], loadSystemFonts: false, defaultFontFamily: 'Nunito Black' },
})
  .render()
  .asPng()
mkdirSync('out', { recursive: true })
writeFileSync('out/sampul.png', png)
