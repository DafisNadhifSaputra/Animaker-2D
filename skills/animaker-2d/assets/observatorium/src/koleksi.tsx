import React from 'react'
import { C, Defs } from './panggung'
import { plan, Frame } from './Frame'
import { Elemen, elemen, type Bagian } from './elemen'
export { pemeran, Elemen } from './elemen'
const items: Bagian[] = [...elemen]
for (const shot of plan) {
  items.push({
    id: 'shot/' + shot.id,
    jenis: 'Shot',
    sumber: 'Frame/Frame',
    guna: 'Mulai di frame ' + shot.start,
    frames: shot.frames,
    mulai: shot.start,
  })
}
export const koleksi: ReadonlyArray<Readonly<Bagian>> = items
const index = new Map(koleksi.map((b) => [b.id, b]))
if (index.size !== koleksi.length) throw Error('ID katalog ganda')
export function cari(id: string) {
  const b = index.get(id)
  if (!b) throw Error('ID tidak terdaftar ' + id)
  return b
}
export function Kartu({ id, frame, width = 1920 }: { id: string; frame: number; width?: number }) {
  const b = cari(id)
  if (b.mulai !== undefined && Number.isSafeInteger(frame) && frame >= 0 && frame < b.frames)
    return <Frame frame={b.mulai + frame} width={width} />
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 960 540"
      width={width}
      height={(width * 9) / 16}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Defs />
      <rect width={960} height={540} fill={b.jenis === 'Langit' || id === 'ukur/meridian' ? C.navy : C.cream} />
      <Elemen id={id} frame={frame} />
    </svg>
  )
}
