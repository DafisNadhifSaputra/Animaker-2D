import {PindahBenda,contoh} from './pentas'
import {Keping,BolaKulit,Malam,Bulan,Laut} from './cakrawala'
import { Kawanan, TepiHalaman } from './sunting'
import React from 'react'
import { C, T, Sky, Sun, fps, e, type Shot } from './panggung'
import { Person, Walker, Pencil, Cup, type Pose } from './pemain'
import { halus } from './gerak'
import { Tepi, Pot, Kucing, Meja } from './kedai'
import { Boat, Orange, Palm, Town } from './kota'
import { Kanopi, Peti, Kendi, Bongkar } from './pelabuhan'
import { Semut } from './percobaan'
import { Moon } from './museum'
import { Meridian } from './ukur-busur'
import { Tuas } from './tuas'

export type Bagian = {
  id: string
  jenis: string
  sumber: string
  guna: string
  frames: number
  gambar?: (t: number, u: number) => React.ReactNode
  mulai?: number
}
const items: Bagian[] = []
function tambah(
  id: string,
  jenis: string,
  sumber: string,
  guna: string,
  gambar: NonNullable<Bagian['gambar']>,
  detik = 4,
) {
  items.push({ id, jenis, sumber, guna, frames: detik * fps, gambar })
}
const peran = [
  'danau',
  'bata',
  'papirus',
  'pasir',
  'ombak',
  'madu',
  'laut',
  'anggur',
  'kapas',
  'daun',
  'surya',
  'jeruk',
  'langit',
] as const
export type Peran = (typeof peran)[number]
export const pemeran = Object.fromEntries(peran.map((nama, i) => [nama, i])) as Record<Peran, number>
const menoleh = (u: number) => halus((u - 0.08) / 0.42) - 0.78 * halus((u - 0.62) / 0.36)
peran.forEach((nama, id) =>
  tambah('tokoh/' + nama, 'Tokoh', 'pemain/Person', 'Kostum ' + id + ' · profil dan tiga perempat', (t, u) => (
    <Person id={id} x={480} y={470} s={1.97} t={t} turn={menoleh(u)} eyes={e(u, 0, 0.12) - e(u, 0.47, 0.65)} />
  )),
)
const pose: Pose[] = ['rest', 'wonder', 'point', 'carry', 'wave', 'write', 'look', 'worry']
pose.forEach((p, i) => p === 'write' ?
  tambah('pose/write','Akting','kedai/Meja','Tangan menandai ujung bayangan',(t,u)=><Meja z={u} t={t} late={0}/>) :
  tambah('pose/' + p, 'Akting', 'pemain/Person', 'Pose ' + p + ' · antisipasi dan pelepasan', (t, u) => (
    <Person
      id={i}
      x={424}
      y={470}
      s={1.96}
      t={t}
      pose={p}
      turn={0.34 + 0.33 * e(u, 0.03, 0.42)}
      action={e(u, 0.09, 0.36) - e(u, 0.69, 0.94)}
      prop={p === 'carry' ? 'basket' : undefined}
    />
  )),
)
for (const prop of ['scroll', 'phone', 'basket', 'cup', 'pencil'] as const) {
  tambah('bawa/' + prop, 'Akting', 'pemain/Walker', 'Langkah dengan ' + prop, (t) => (
    <Walker id={prop === 'scroll' ? 2 : 0} s={1.55} x={242} y={435} t={t} speed={74} prop={prop} />
  ))
}
for (const dir of [-1, 1])
  tambah(
    'jalan/' + (dir === 1 ? 'kanan' : 'kiri'),
    'Akting',
    'pemain/Walker',
    'Arah pandang mengikuti langkah',
    (t) => <Walker id={3} s={1.75} x={480 - dir * 275} y={452} t={t} speed={78} dir={dir} />,
  )
tambah('benda/pensil', 'Properti', 'pemain/Pencil', 'Pangkal penghapus', () => (
  <Pencil x={480} y={450} s={1.9} />
))
tambah('benda/teh', 'Properti', 'pemain/Cup', 'Titik tengah alas', () => <Cup x={480} y={430} s={1.9} />)
tambah('benda/peti', 'Properti', 'pelabuhan/Peti', 'Titik tengah alas', () => <Peti x={480} y={380} s={3} />)
tambah('benda/kendi', 'Properti', 'pelabuhan/Kendi', 'Titik tengah alas', () => (
  <Kendi x={480} y={398} s={3.7} />
))
tambah('benda/jeruk', 'Properti', 'kota/Orange', 'Putaran pada pusat buah', (_, u) => (
  <Orange x={480} y={292} s={1.55} r={33 * menoleh(u)} />
))
tambah('benda/perahu', 'Properti', 'kota/Boat', 'Garis air mengikuti lambung', (t) => (
  <Boat x={480} y={417} s={1.64} t={t} big />
))
tambah('benda/kanopi', 'Properti', 'pelabuhan/Kanopi', 'Kain berayun di antara dua tiang', (t) => (
  <Kanopi x={480} y={428} s={1.19} t={t} />
))
tambah('benda/palem', 'Properti', 'kota/Palm', 'Daun bergerak tertinggal dari batang', (t) => (
  <Palm x={480} y={454} s={1.21} t={t} />
))
tambah('benda/pot', 'Properti', 'kedai/Pot', 'Tanaman dalam pot', (t) => <Pot x={480} y={438} s={2.1} t={t} />)
tambah('satwa/kucing', 'Satwa', 'kedai/Kucing', 'Menoleh mengikuti suara', (t, u) => (
  <g transform="translate(480 330) scale(3) translate(-832 -340)">
    <Kucing t={t} look={menoleh(u)} />
  </g>
))
tambah('satwa/semut', 'Satwa', 'percobaan/Semut', 'Jalan ke kanan', (t) => (
  <g transform={T(168 + 154 * t, 301, 5)}>
    <Semut t={t} />
  </g>
))
tambah('langit/bulan', 'Langit', 'museum/Moon', 'Cakram bulan', (_, u) => (
  <Moon x={480} y={270} r={155} p={u} />
))
tambah('langit/matahari', 'Langit', 'panggung/Sun', 'Pusat cakram', () => <Sun x={480} y={270} r={129} />)
tambah('latar/tepi', 'Latar', 'kedai/Tepi', 'Dari jalan ke tepi air', (t) => <Tepi t={t} />)
tambah('latar/siang', 'Latar', 'kota/Town', 'Pelabuhan dan lalu lintas pejalan', (t) => (
  <Town t={t} ancient people />
))
tambah('latar/malam', 'Latar', 'panggung/Sky', 'Langit untuk pengamatan', (t) => (
  <Sky t={t} kind="ruang" stars />
))
tambah(
  'aksi/meja',
  'Rangkaian',
  'kedai/Meja',
  'Titik kontak, goresan, reaksi',
  (t, u) => <Meja z={4 * u} t={t} late={0} />,
  8,
)
tambah(
  'aksi/bongkar',
  'Rangkaian',
  'pelabuhan/Bongkar',
  'Angkat, pindahkan, turunkan',
  (t, u) => <Bongkar {...({ t, u, clock: t, k: 'kota', i: 1, h: 0.56, seconds: 6 } satisfies Shot)} />,
  6,
)
tambah('ukur/meridian', 'Penjelasan', 'ukur-busur/Meridian', 'Lintasan melewati kedua kutub', (_, u) => (
  <g transform={T(480, 270, 1.24)}>
    <Meridian p={e(u, 0.07, 0.93)} />
  </g>
))
tambah('ukur/tuas', 'Penjelasan', 'tuas/Tuas', 'Uji topik kedua, beban dan jarak', (_, u) => <Tuas u={u} />, 8)

tambah('aksi/terbang','Rangkaian','sunting/Kawanan','Tiga burung berpindah pada arus yang sama', (t,u) => (
  <><Sky t={t} kind="siang"/><Kawanan x={-40+1260*u} y={217+25*Math.sin(t)} s={3} t={t}/></>
), 6)
tambah('transisi/lembar','Rangkaian','sunting/TepiHalaman','Gunakan pusat lipatan untuk menutup cut', (_,u) => (
  <><Sky kind={u<.5?'ruang':'siang'} t={0}/><TepiHalaman d={(u-.5)*1.8}/></>
), 2)
tambah('aksi/pembawa','Rangkaian','pemain/Walker','Beban di depan tubuh dan dua langkah bertumpu', (t) => (
  <Walker id={5} x={164} y={452} t={t} s={1.83} speed={63} prop="basket"/>
), 6)
tambah('benda/bolakulit','Properti','cakrawala/BolaKulit','Dua belas bidang dalam perumpamaan', (t,u)=><g transform={T(480,270,1.85)}><BolaKulit t={t} p={u}/></g>)
tambah('benda/koin','Properti','cakrawala/Keping','Kemiringan koin',(_,u)=><g transform={T(480,270,1.9)}><Keping w={1-.88*e(u,.31,.85)}/></g>)
tambah('langit/gigitan','Langit','cakrawala/Bulan','Batas bayangan pada Bulan',(_,u)=><Bulan x={480} y={265} r={202} p={u}/>)
tambah('tempat/dermaga','Latar','cakrawala/Laut','Cakrawala di laut',t=><Laut t={t}/>)
tambah('tempat/teras','Latar','cakrawala/Malam','Teras saat gerhana',t=><Malam t={t}/>)
for(const benda of ['kendi','gelas','jeruk'] as const)
  tambah('pindah/'+benda,'Akting','pentas/PindahBenda','Ambil, angkat, taruh dan lepas dengan satu titik kontak',
   t=><PindahBenda frame={Math.round(t*fps)} aksi={{...contoh,benda}}/>,5)
export const elemen: readonly Readonly<Bagian>[] = items
const daftar = new Map(elemen.map((b) => [b.id, b]))
export function cariElemen(id: string) {
  const b = daftar.get(id)
  if (!b) throw Error('Elemen lepas tidak ditemukan ' + id)
  return b
}
// Potongan lepas untuk dipasang dalam SVG ber-Defs. Durasi default mengikuti katalog.
export function Elemen({
  id,
  frame,
  panjang = cariElemen(id).frames,
}: {
  id: string
  frame: number
  panjang?: number
}) {
  const b = cariElemen(id)
  if (
    !Number.isSafeInteger(panjang) ||
    panjang < 2 ||
    !Number.isSafeInteger(frame) ||
    frame < 0 ||
    frame >= panjang
  )
    throw Error('Frame di luar durasi ' + id)
  const u = frame / (panjang - 1)
  return <>{b.gambar!((u * (b.frames - 1)) / fps, u)}</>
}
