import { camera, mix, type Shot } from './panggung'
import { halus } from './gerak'

// [bagian durasi, x subjek, y subjek, perbesaran]. Bidang pandang tetap
// di dalam panggung. Hindari label di sisi yang sedang dikeluarkan dari layar.
export type Key = [number, number, number, number]
const wide: Key = [0, 480, 270, 1]
const back = (u: number): Key => [u, 480, 270, 1]
export const cues: Record<string, Key[]> = {
  'pipih-1':[wide, [0.62,496,279,1.09],back(1)],
  'lengkung-1':[wide, [0.63,521,257,1.13],back(1)],
  'senter-3':[wide,[.63,505,267,1.076],back(1)],
  'siapa-3':[wide,[.4,480,270,1.05],back(1)],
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
