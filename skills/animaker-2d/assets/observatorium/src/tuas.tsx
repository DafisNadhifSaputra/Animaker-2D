import React from 'react'
import { C, T, e, Label, Trace } from './panggung'
import { Peti, Kendi } from './pelabuhan'
import { halus } from './gerak'

// Peragaan kuasistatis. Kedua kait bisa digeser, sudut ilustratif dibatasi penahan.
// Gaya vertikal pada kedua kait punya faktor cos(sudut) sama. Seimbang bila m × r sama.
export function lengan(u: number) {
  const kiri = 240,
    kanan = 240 - 120 * halus((u - 0.22) / 0.56)
  const selisih = 2 * kanan - kiri
  const derajat = (12 * selisih) / 240,
    a = (derajat * Math.PI) / 180
  const titik = (d: number) => ({ x: 480 + d * Math.cos(a), y: 158 + d * Math.sin(a) })
  return { a: titik(-kiri), b: titik(kanan), kiri, kanan, derajat, selisih }
}
export function Tuas({ u }: { u: number }) {
  const { a, b, kanan, derajat } = lengan(u)
  return (
    <>
      <rect width="960" height="540" fill={C.cream} />
      <path fill={C.sea} d="M464 159H496L523 439H437Z" />
      <rect x="348" y="425" width="264" height="24" rx="12" fill={C.ink} />
      <g transform={T(480, 158, 1, derajat)}>
        <rect x="-308" y="-12" width="616" height="24" fill={C.wood} rx="10" />
        {[-240, -120, 120, 240].map((x) => (
          <path key={x} d={`M${x} -10v20`} stroke={C.gold} strokeWidth="5" />
        ))}
        <circle r="14" fill={C.navy} />
        <circle r="6" fill={C.sun} />
        <Label x={-122} y={-32} color={C.navy} size={29}>
          2 satuan
        </Label>
        {u >= 0.78 && (
          <Label x={66} y={-32} color={C.navy} size={25} s={e(u, 0.78, 0.87)}>
            1 satuan
          </Label>
        )}
      </g>
      {[a, b].map(({ x, y }, j) => (
        <g key={j} transform={T(x, y)}>
          <rect x="-9" y="-17" width="18" height="34" rx="6" fill={C.wine} />
          <Trace d="M-70 169L0 12L70 169" w={4} color={C.wine} />
          {j ? <Peti x={0} y={169} /> : <Kendi x={0} y={169} s={1.12} />}
          <rect x="-82" y="169" width="164" height="10" rx="5" fill={C.wood} />
          <Label x={0} y={218} size={33} color={C.navy}>
            {j ? '2 kg' : '1 kg'}
          </Label>
        </g>
      ))}
      <Label x={480} y={506} size={34} color={C.wine}>
        {kanan === 120
          ? 'Seimbang. Beban dua kali lipat, jaraknya separuh.'
          : 'Geser beban 2 kg mendekati poros.'}
      </Label>
    </>
  )
}
