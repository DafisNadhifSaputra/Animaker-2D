import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdirSync } from 'node:fs'
import { raster } from './svg'
import { duration as total } from '../src/Frame'
import { cari } from '../src/koleksi'
import { fps } from '../src/panggung'
const item = process.argv[6]
import {durasiJejak} from '../src/jejak'
import {durasiDuaSisi} from '../src/dua-sisi'
const duration = item==='@duasisi' ? durasiDuaSisi : item==='@jejak' ? durasiJejak : item ? cari(item).frames : total
const [from = '0', to = String(duration), path = 'out/gambar.mp4', size = '1920'] = process.argv.slice(2)
const width = Number(size),
  start = Number(from),
  stop = Number(to)
if (
  ![640, 960, 1920].includes(width) ||
  !(Number.isInteger(start) && Number.isInteger(stop) && start >= 0 && stop > start && stop <= duration)
)
  throw Error('Rentang frame atau ukuran tidak sah')
mkdirSync('out', { recursive: true })
const ff = spawn(
  'ffmpeg',
  [
    '-nostdin',
    '-v',
    'error',
    '-y',
    '-f',
    'rawvideo',
    '-pix_fmt',
    'rgba',
    '-s',
    width + 'x' + (width * 9) / 16,
    '-framerate',
    String(fps),
    '-i',
    'pipe:0',
    '-an',
    '-filter_threads',
    '1',
    '-vf',
    'scale=out_color_matrix=bt709:out_range=tv:flags=lanczos,format=yuv420p',
    '-c:v',
    'libx264',
    '-preset',
    'veryfast',
    '-crf',
    '15',
    '-threads',
    '2',
    '-colorspace',
    'bt709',
    '-color_trc',
    'bt709',
    '-color_primaries',
    'bt709',
    '-g',
    '120',
    '-keyint_min',
    '60',
    '-video_track_timescale',
    '90000',
    path,
  ],
  { stdio: ['pipe', 'inherit', 'inherit'] },
)
const done = once(ff, 'close')
for (let f = start; f < stop; f++) {
  if (f % 300 === 0) console.log('frame', f)
  const r = raster(f, width, item)
  if (!ff.stdin.write(r.pixels)) await once(ff.stdin, 'drain')
}
ff.stdin.end()
if ((await done)[0] !== 0) throw Error('Enkode gagal')
