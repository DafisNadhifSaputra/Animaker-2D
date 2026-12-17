import { raster } from './svg'
import { plan } from '../src/Frame'
import { mkdirSync, writeFileSync } from 'node:fs'
mkdirSync('out/stills', { recursive: true })
const args = process.argv.slice(2)
for (const a of plan) {
  if (args.length && !args.some((x) => a.id.startsWith(x))) continue
  const f = a.start + Math.round((a.frames - 1) * Number(process.env.AT || 0.68))
  writeFileSync('out/stills/' + a.id + '.png', raster(f, Number(process.env.WIDTH || 480)).asPng())
}
