import { Pindah } from './sunting'
import React from 'react'
import { fps, C, Defs, e, clip, hash, list, T, type Clip, type Shot } from './panggung'
import { framing } from './kamera'
import { Warung } from './kedai'
import { Museum } from './museum'
import { Ukur } from './ukur'
import { Samudra } from './samudra'
import times from './waktu.json'
export const plan = times as Clip[]
export const duration = plan.at(-1)!.start + plan.at(-1)!.frames
// Tempatkan peristiwa utama pada kata yang benar-benar terucap.
const accents: Record<string, number> = {
  'warung-2': 0.58,
  'pesan-1': 0.32,
  'tanah-4': 0.72,
  'datar-3': 0.77,
  'malam-2': 0.45,
  'koin-2': 0.48,
  'kota-3': 0.72,
  'jejak-2': 0.73,
  'jejak-4': 0.56,
  'curiga-2': 0.37,
  'lampu-1': 0.69,
  'malam-1': 0.21,
  'lampu-4': 0.56,
  'tegak-2': 0.81,
  'jiplak-1': 0.59,
  'ruas-1': 0.73,
  'tidore-1': 0.36,
  'pontianak-2': 0.56,
}
export function remap(a: Clip, f: number) {
  const x = clip(f / (a.frames - 1)),
    target = accents[a.id],
    h = a.hit / (a.frames - 1)
  if (!target || h < 0.08 || h > 0.93) return x
  // Sambungkan kedua kurva Hermite dengan tangen yang sama di suku kata sasaran.
  const left = target / h,
    right = (1 - target) / (1 - h)
  const slope = (2 * left * right) / (left + right)
  const a0 = x < h ? 0 : target,
    span = x < h ? h : 1 - h,
    v = (x - (x < h ? 0 : h)) / span
  const m = x < h ? left : right
  return (
    a0 +
    span *
      v *
      (m + (1 - v) * ((x < h ? left : slope) - m + v * (2 * m - (x < h ? left + slope : right + slope))))
  )
}
function Story(s: Shot) {
  switch (s.k) {
    case 'warung':
    case 'pesan':
    case 'lapak':
    case 'pontianak':
    case 'penutup':
      return <Warung {...s} />
    case 'tanah':
    case 'datar':
    case 'malam':
    case 'gerhana':
    case 'koin':
    case 'bintang':
    case 'pelaut':
      return <Museum {...s} />
    case 'kota':
    case 'jejak':
    case 'sumur':
    case 'jarak':
    case 'pulang':
    case 'tidore':
      return <Samudra {...s} />
    case 'curiga':
    case 'lampu':
    case 'jauh':
    case 'tegak':
    case 'jiplak':
    case 'ruas':
    case 'stadia':
    case 'ragu':
    case 'hasil':
      return <Ukur {...s} />
    default:
      throw Error('Belum ada adegan untuk ' + s.k)
  }
}
export function Frame({ frame, width = 1920 }: { frame: number; width?: number }) {
  const ix = plan.findLastIndex((q) => q.start <= frame)
  const a = plan[ix],
    local = frame - a.start,
    [k, no] = a.id.split('-')
  const s = {
    k,
    i: +no - 1,
    u: remap(a, local),
    clock: frame / fps,
    t: local / fps,
    h: a.hit / a.frames,
    seconds: a.frames / fps,
  }
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 960 540"
      width={width}
      height={(width * 9) / 16}
      style={{ display: 'block' }}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <Defs />
      <rect width={960} height={540} fill={C.navy} />
      <g transform={framing(s)}>
        <Story {...s} />
      </g>
      <Pindah q={s} />
      <rect width={960} height={540} fill="url(#rim)" pointerEvents="none" />
      {frame >= duration - 60 && (
        <rect width="960" height="540" opacity={e(frame, duration - 60, duration - 2)} fill={C.dark} />
      )}
    </svg>
  )
}
