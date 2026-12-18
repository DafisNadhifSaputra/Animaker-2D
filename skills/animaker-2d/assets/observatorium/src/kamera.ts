import { camera, mix, type Shot } from './panggung'
import { halus } from './gerak'

// [bagian durasi, x subjek, y subjek, perbesaran]. Bidang pandang tetap
// di dalam panggung. Hindari label di sisi yang sedang dikeluarkan dari layar.
export type Key = [number, number, number, number]
const wide: Key = [0, 480, 270, 1]
const back = (u: number): Key => [u, 480, 270, 1]
export const cues: Record<string, Key[]> = {
  // Petunjuk dipecah dari benda di tangan ke garis yang ditelusuri.
  // Dekati ujung bayangan ketika narator membandingkan keduanya, lalu ikuti sinar kembali ke lampu.
  'lampu-2': [wide, [0.29, 408, 311, 1.235], [0.38,408,311,1.235], [0.69, 536, 308, 1.225], [0.765,536,308,1.225], back(1)],
  'lampu-3': [wide, back(0.25), [0.74, 507, 282, 1.12], back(1)],
  'tegak-2': [wide, back(0.16), [0.76, 469, 279, 1.15], back(1)],
  'jejak-4': [wide, back(0.5), [0.86, 519, 302, 1.16]],
  'ragu-4': [wide, back(0.5), [0.94, 515, 303, 1.16]],
  'penutup-1': [wide, back(0.12), [0.69, 504, 272, 1.1], back(1)],
  'tanah-2': [wide, back(0.45), [0.82, 479, 276, 1.07]],
  'tanah-3': [wide, back(0.19), [0.52, 483, 271, 1.51], [0.93, 500, 290, 1.31]],
  'tanah-4': [[0, 500, 290, 1.31], back(0.24)],
  'datar-1': [wide, [0.31, 453, 275, 1.34], back(0.65)],
  'bintang-1': [wide, back(0.57), [0.87, 536, 257, 1.17]],
  'bintang-2': [wide, back(0.56), [0.91, 538, 292, 1.18]],
  'bintang-3': [[0, 538, 292, 1.18], back(0.6)],
  'bintang-4': [wide, back(0.47), [0.78, 544, 239, 1.26]],
}
export function viewAt(keys: Key[], u: number) {
  const ix = keys.findIndex(([time]) => time >= u)
  if (ix < 0) return keys[keys.length - 1]
  if (!ix) return keys[0]
  const a = keys[ix - 1],
    b = keys[ix],
    p = halus((u-a[0])/(b[0]-a[0]))
  return [u, mix(a[1], b[1], p), mix(a[2], b[2], p), mix(a[3], b[3], p)] as Key
}
export function framing(q: Shot) {
  const keys = cues[q.k + '-' + (q.i + 1)]
  if (!keys) return undefined
  const [, x, y, zoom] = viewAt(keys, q.u)
  return camera(x, y, zoom)
}
