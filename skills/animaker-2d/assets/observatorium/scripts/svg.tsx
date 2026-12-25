import React from 'react'
import {DuaSisi} from '../src/dua-sisi'
import {Jejak} from '../src/jejak'
import { renderToStaticMarkup } from 'react-dom/server'
import { Resvg } from '@resvg/resvg-js'
import { resolve } from 'node:path'
import { Frame } from '../src/Frame'
import { Kartu } from '../src/koleksi'
const font = resolve('public/Nunito.ttf')
export function raster(frame: number, width: number, id?: string) {
  const svg = renderToStaticMarkup(
    id==='@duasisi' ? <DuaSisi f={frame} width={width}/> :
    id==='@jejak' ? <Jejak f={frame} width={width}/> : id ? <Kartu id={id} frame={frame} width={width} /> : <Frame frame={frame} width={width} />,
  )
  if (/NaN|Infinity|undefined/.test(svg)) throw Error('Koordinat tidak sah di ' + frame)
  const draw = new Resvg(svg, {
    font: { fontFiles: [font], loadSystemFonts: false, defaultFontFamily: 'Nunito Black' },
    fitTo: { mode: 'width', value: width },
  })
  return draw.render()
}
