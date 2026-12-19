import { Bulan } from '../src/cakrawala'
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
      <Defs/>
      <Sky kind="malam" t={.4} stars/>
      <circle cx="710" cy="242" r="294" fill="url(#glow)" opacity=".21"/>
      <Bulan x={716} y={234} r={200} p={.77} ring={.9}/>
      <g transform={T(252,151,1,-4)}>
        {['BUMI','BULAT?','BUKTINYA?'].map((k,i)=><Label key={k} x={0} y={-9+111*i}
         size={[115,112,75][i]} shadow color={i===2?C.gold:C.ivory}>{k}</Label>)}
      </g>
      <path d="M384 423Q505 472 736 265m-45 8 45 -8 -6 42" fill="none" stroke={C.sun} strokeWidth="10"/>
      <g transform={T(913,662,2.03,-14)}>
       <Person x={0} y={0} t={1} id={0} dir={-1} turn={.51} pose="wonder" action={.87} down={-.84} />
      </g>
      <rect width="960" height="540" fill="url(#rim)"/>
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
