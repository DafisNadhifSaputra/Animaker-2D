import { camera, e, mix, type Shot } from './panggung'

// [bagian durasi, x subjek, y subjek, perbesaran]. Bidang pandang tetap
// di dalam panggung. Hindari label di sisi yang sedang dikeluarkan dari layar.
export type Key = [number, number, number, number]
const wide: Key = [0, 480, 270, 1]
const back = (u: number): Key => [u, 480, 270, 1]
export const cues: Record<string, Key[]> = {
  // Petunjuk dipecah dari benda di tangan ke garis yang ditelusuri.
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
    p = e(u, a[0], b[0])
  return [u, mix(a[1], b[1], p), mix(a[2], b[2], p), mix(a[3], b[3], p)] as Key
}
export function framing(q: Shot) {
  const keys = cues[q.k + '-' + (q.i + 1)]
  if (!keys) return undefined
  const [, x, y, zoom] = viewAt(keys, q.u)
  return camera(x, y, zoom)
}
