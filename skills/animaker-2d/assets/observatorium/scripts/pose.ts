import { raster } from './svg'
import { plan } from '../src/Frame'
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const folder = 'out/pose'
mkdirSync(folder, { recursive: true })
const names = process.argv.slice(2)
const selected = names.length ? names : plan.map((c) => c.id)
const info = []
for (const name of selected) {
  const c = plan.find((r) => r.id === name)
  if (!c) throw Error('Shot tidak dikenal ' + name)
  const offsets = [0, 0.18, 0.36, 0.56, 0.76, 0.94, 1].map((f) => Math.round((c.frames - 1) * f))
  const frames = [
    ...new Set([...offsets, c.hit - 3, c.hit, c.hit + 3].filter((d) => d >= 0 && d < c.frames)),
  ].sort((a, b) => a - b)
  for (const delta of frames) {
    const frame = c.start + delta
    const file = name + '-' + frame + '.png'
    writeFileSync(resolve(folder, file), raster(frame, 480).asPng())
    info.push({ id: name, frame, file, hit: delta === c.hit })
  }
}
writeFileSync(folder + '/index.json', JSON.stringify(info))
console.log('Pose', info.length, 'gambar. Berkas di', folder)
