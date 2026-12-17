import assert from 'node:assert/strict'
import { duration, plan, remap } from '../src/Frame'
import { foot, joint } from '../src/pemain'
import { segmen, angle, divisions, geometry, km, pointLight, stadia } from '../src/ukur'
import { at, fps, rad } from '../src/panggung'
import { course, riverAt } from '../src/samudra'
import { cues, viewAt } from '../src/kamera'
import { raster } from './svg'
import { validatePlan, validateStory } from './verifikasi.mjs'
import { readFileSync } from 'node:fs'

function dekat(a: number, b: number) {
  assert.ok(Math.abs(a - b) < 1e-7, a + ' berbeda dari ' + b)
}
const naskah = JSON.parse(readFileSync('naskah.json', 'utf8')).script
assert.equal(validatePlan(plan, naskah), duration)
const story = JSON.parse(readFileSync('sutradara.json', 'utf8'))
validateStory(plan, story)
assert.throws(
  () => validateStory(plan, [{ ...story[0], gerak: ['zoom', 'teks'] }, ...story.slice(1)]),
  /aksi/,
)
assert.throws(() => validatePlan([{ ...plan[0], start: 1 }, ...plan.slice(1)], naskah))
assert.throws(() => validatePlan([{ ...plan[0], hit: plan[0].frames }, ...plan.slice(1)], naskah))
assert.equal(fps, 60)
for (const [id, keys] of Object.entries(cues)) {
  assert.ok(
    plan.some((c) => c.id === id),
    'Kamera tanpa adegan ' + id,
  )
  assert.ok(keys.length > 0 && keys[0][0] === 0, id)
  keys.forEach(([u], i) => assert.ok(u <= 1 && (!i || u > keys[i - 1][0]), id))
}
for (const shot of plan) {
  dekat(remap(shot, 0), 0)
  dekat(remap(shot, shot.frames - 1), 1)
  for (let i = 0; i < shot.frames; i++) {
    const u = remap(shot, i)
    if (i) assert.ok(u >= remap(shot, i - 1), shot.id)
    if (!cues[shot.id]) continue
    const [, x, y, z] = viewAt(cues[shot.id], u)
    const label = shot.id + ' frame ' + i
    assert.ok([x, y, z].every(Number.isFinite) && z >= 1, label)
    assert.ok(Math.abs(480 - x) + 480 / z <= 480 + 1e-6 && Math.abs(270 - y) + 270 / z <= 270 + 1e-6, label)
  }
}
for (const dir of [-1, 1])
  for (const scale of [0.49, 1, 1.8])
    for (const phase of [0, 0.5]) {
      for (let step = 0; step < 1160; step++) {
        const d = step / 10,
          a = foot(d, phase),
          b = foot(d + 0.1, phase)
        assert.ok(a.y <= 1e-7 && a.y >= -12)
        if (a.q <= 0.52 && b.q <= 0.52) {
          dekat(a.y, 0)
          dekat(a.roll, 0)
          dekat(dir * scale * (a.x + d), dir * scale * (b.x + d + 0.1))
        }
      }
    }
for (const side of [-1, 1]) {
  const p = joint(at(0, 0), at(26, -26), 30, side)
  dekat(Math.hypot(p.x, p.y), 30)
  dekat(Math.hypot(p.x - 26, p.y + 26), 30)
}
const { O, a, b, top, baseY, R } = geometry()
dekat(Math.hypot(a.x - O.x, a.y - O.y), R)
dekat(Math.hypot(b.x - O.x, b.y - O.y), R)
dekat((a.x - O.x) * (top.x - a.x) + (a.y - O.y) * (baseY - a.y), 0)
dekat(Math.atan2(a.x - top.x, a.y - top.y) / rad, angle)
dekat(Math.atan2(O.x - a.x, O.y - a.y) / rad, angle)
dekat(divisions * angle, 360)
assert.equal(stadia * divisions, 250000)
assert.equal(km * divisions, 40000)
// Keliling meridian WGS 84, integrasi numerik seperempat elips dengan titik tengah.
const semiMayor = 6378137,
  semiMinor = semiMayor * (1 - 1 / 298.257223563)
const step = Math.PI / (2 * 4096)
let length = 0
for (let j = 0; j < 4096; j++) {
  const theta = (j + 0.5) * step
  length += 4 * step * Math.hypot(semiMayor * Math.sin(theta), semiMinor * Math.cos(theta))
}
assert.equal(Math.round(length / 1000), 40008)
assert.throws(() => pointLight(0, 100, 70, 70))
dekat(pointLight(284, 284, 299, 128), 284)
assert.ok(pointLight(284, 536, 299, 128) > pointLight(284, 536, 2529, 128))
dekat(
  course(
    [
      [0, 0],
      [180, 0],
    ],
    0.5,
  ).pos.x,
  800 + 90 * 3.86,
)
for (let j = 0; j <= 600; j++) {
  const p = j / 600
  dekat(
    Array.from({ length: 50 }, (_, k) => segmen(p, k)).reduce((x, y) => x + y, 0),
    p * 50,
  )
  assert.ok(riverAt(p).every(Number.isFinite))
}
for (const d of [0, 0.52 * 58, 58]) {
  const a = foot(d - 0.0001, 0),
    b = foot(d + 0.0001, 0)
  assert.ok(Math.abs(b.x - a.x + 0.0002) < 0.00001 && Math.abs(a.y - b.y) < 0.00001)
}
const f = plan[0].hit
assert.deepEqual(raster(f, 320).asPng(), raster(f, 320).asPng())
// Uji lapisan SVG di luar layar saat kamera mendekat dan bergeser.
for (const c of plan) {
  const phases = new Set([0, 0.19, 0.51, 0.83, c.hit / (c.frames - 1), 1])
  for (const p of phases) {
    const png = raster(c.start + Math.round((c.frames - 1) * p), 320)
    assert.equal(png.width, 320)
    assert.equal(png.height, 180)
  }
}
console.log('Lulus untuk gerak, pijakan, arah sinar, sudut, linimasa dan cuplikan. Jumlah frame', duration)
