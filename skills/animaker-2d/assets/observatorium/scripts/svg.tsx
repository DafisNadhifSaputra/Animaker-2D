import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Resvg } from '@resvg/resvg-js'
import { resolve } from 'node:path'
import { Frame } from '../src/Frame'
const font = resolve('public/Nunito.ttf')
export function raster(frame: number, width: number) {
  const svg = renderToStaticMarkup(<Frame frame={frame} width={width} />)
  if (/NaN|Infinity|undefined/.test(svg)) throw Error('Koordinat tidak sah di ' + frame)
  const draw = new Resvg(svg, {
    font: { fontFiles: [font], loadSystemFonts: false, defaultFontFamily: 'Nunito Black' },
    fitTo: { mode: 'width', value: width },
  })
  return draw.render()
}
