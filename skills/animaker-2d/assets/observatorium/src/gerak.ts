import { at, clip, e, mix, pi, rad, type P } from './panggung'

// Semua fungsi murni. Hasil pada frame yang dicari tidak bergantung pada riwayat playback.
export const halus = (t: number) => {
  const x = clip(t)
  return x * x * x * (10 + x * (6 * x - 15))
}
export function lintas(t: number, keys: readonly (readonly [number, number])[]) {
  if (
    !Number.isFinite(t) ||
    !keys.length ||
    keys.some(([x, y], j) => !Number.isFinite(x + y) || (j > 0 && x <= keys[j - 1][0]))
  )
    throw Error('Waktu kunci harus naik')
  const j = keys.findIndex((a) => a[0] >= t)
  if (j <= 0) return keys[j === 0 ? 0 : keys.length - 1][1]
  const [a, x] = keys[j - 1],
    [b, y] = keys[j]
  return mix(x, y, halus((t - a) / (b - a)))
}
export function putar(p: P, a: number) {
  const c = Math.cos(a * rad),
    s = Math.sin(a * rad)
  return at(p.x * c - p.y * s, p.x * s + p.y * c)
}
export type Tubuh = { x: number; y: number; s: number; dir: number; bob: number; sudut: number }
export function keDunia(q: Tubuh, w: P) {
  const r = putar(at(w.x, w.y + 44), q.sudut)
  return at(q.x + q.dir * q.s * r.x, q.y + q.s * (r.y - 44 + q.bob))
}
export function keTangan(q: Tubuh, p: P) {
  if (!(q.s > 0) || Math.abs(q.dir) !== 1) throw Error('Skala atau arah tokoh tidak sah')
  const r = putar(at(((p.x - q.x) * q.dir) / q.s, (p.y - q.y) / q.s + 44 - q.bob), -q.sudut)
  return at(r.x, r.y - 44)
}
// Sumbu mulut dan kedua mata memakai sudut yang sama. Mata jauh hilang di balik pipi.
export function wajah(turn: number, eyes: number, down: number) {
  const f = clip(turn),
    a = (f * pi) / 2,
    axis = 1 + 32 * Math.sin(a * 0.88)
  const gap = 16 - 10 * halus(f),
    gaze = Math.max(-1, Math.min(1, eyes)) * 2.7
  const jauh = 1 - e(f, 0.56, 0.88)
  return {
    near: axis - gap + gaze,
    far: axis + gap + gaze,
    jauh,
    cheek: axis - gap - 7,
    ear: -43 + 26 * Math.sin(a),
    lip: axis - 0.6 * f,
    y: 4 + 3 * Math.max(-1, Math.min(1, down)),
  }
}
// Penekanan tangan, sentuh, tulis, lepaskan. Ujung pena dan ujung tinta berbagi posisi.
export function gores(z: number) {
  const tekan = lintas(z, [
    [0.18, 0],
    [0.47, 1],
    [0.7, 1],
    [0.92, 0],
  ])
  const tinta = halus((z - 0.47) / 0.21),
    keluar = halus((z - 0.74) / 0.24)
  const garis = at(396 + 5 * tinta, 407 - 24 * tinta)
  const sudut = 14 * (1 - tekan) - 37 * keluar
  const ujung = at(garis.x - 64 * (1 - tekan) - 62 * keluar, garis.y - 42 * (1 - tekan) + 134 * keluar)
  const d = putar(at(62, 62), sudut)
  return { garis, tinta, tekan, sudut, ujung, tangan: at(ujung.x - d.x, ujung.y - d.y), keluar }
}
export function jam(z: number) {
  // Menit terhadap 11.50 WIB. Tanda positif selalu berada di kanan pangkal.
  const dt = lintas(z, [
    [0, -7],
    [0.65, -7],
    [1.41, 0],
    [2.03, 0],
    [2.68, 10],
    [4, 10],
  ])
  return {
    menit: Math.round(50 + dt),
    jarum: (50 + dt) * 6,
    bayang: (68 * Math.tan(dt * 0.25 * rad)) / Math.tan(2.5 * rad),
  }
}
export function langkah(distance: number, phase: number) {
  const cycle = distance / 58 + phase,
    q = cycle - Math.floor(cycle)
  const u = clip((q - 0.52) / 0.48),
    h = Math.sin(pi * u) ** 2
  // Saat tumit lepas, jari tetap di atas tanah. Pada tumpuan, x+d konstan.
  const roll = h * (22 * Math.cos(pi * u) - 3)
  const ujung = Math.max(0, Math.sin(roll * rad) * 17, -Math.sin(roll * rad) * 9)
  return {
    x: q <= 0.52 ? 15.08 - 58 * q : -15.08 - 27.84 * u + 58 * e(u),
    y: -Math.max(ujung, 10.2 * h * (1 + 0.21 * Math.cos(pi * u))),
    roll,
    q,
  }
}

// t adalah detik sejak tokoh melihat sesuatu. Mata berpindah dulu, lalu dagu,
// lalu berat badan. Semua kanal pulang ke posisi awal sebelum titik sambung.
export function menoleh(t: number, arah: number, kuat = 1) {
  const a = Math.max(-1, Math.min(1, arah)), k = clip(kuat)
  const fase = (mulai: number, penuh: number, lepas: number, diam: number) =>
    halus((t-mulai)/(penuh-mulai)) - halus((t-lepas)/(diam-lepas))
  const mata = fase(0, .145, .63, .89)
  const kepala = fase(.093, .43, .76, 1.28)
  const bahu = fase(.21, .65, .88, 1.52)
  return {
    pandang: a*k*mata,
    dagu: a*k*(6.3*kepala - 1.2*fase(.74, 1.07, 1.23, 1.50)),
    alis: k*fase(.067, .25, .46, .83),
    condong: a*k*2.48*bahu,
    putar: k*.122*kepala,
  }
}
