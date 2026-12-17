import { readFileSync, writeFileSync, existsSync, renameSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { urut, validatePlan } from './verifikasi.mjs'

const read = (p) => JSON.parse(readFileSync(p, 'utf8'))
const root = 'out/final-parts'
const frames = validatePlan(read('src/waktu.json'), read('naskah.json').script)
const parts = read(join(root, 'ranges.json'))
urut(parts, frames)
const streams = (p) =>
  JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-of', 'json', p])).streams
const files = []
for (const [a, b] of parts) {
  const name = a + '-' + b + '.mp4'
  const info = streams(join(root, name))
  const v = info[0]
  assert.equal(info.length, 1, name)
  assert.equal(+v.nb_frames, b - a, name)
  assert.equal(+v.start_time, 0, name)
  assert.equal(+v.duration_ts, 1500 * (b - a), name)
  assert.deepEqual(
    [v.width, v.height, v.codec_name, v.pix_fmt, v.avg_frame_rate, v.time_base, v.color_space],
    [1920, 1080, 'h264', 'yuv420p', '60/1', '1/90000', 'bt709'],
    name,
  )
  files.push("file '" + name + "'\nduration " + ((b - a) / 60).toFixed(9))
}
const [audio] = streams('out/mix.m4a')
assert.equal(audio.codec_name, 'aac')
assert.ok(Math.abs(+audio.duration - frames / 60) <= 1 / 60, 'Durasi suara berbeda')
const list = join(root, 'urut.ffconcat')
writeFileSync(list, 'ffconcat version 1.0\n' + files.join('\n') + '\n')
const master = 'out/master.mp4'
if (existsSync(master) && !process.argv.includes('--ganti'))
  throw Error('Master sudah ada. Gunakan --ganti untuk pembaruan.')
const part = 'out/master.baru.mp4'
execFileSync(
  'ffmpeg',
  [
    '-nostdin',
    '-v',
    'error',
    '-y',
    '-f',
    'concat',
    '-safe',
    '1',
    '-i',
    list,
    '-i',
    'out/mix.m4a',
    '-map',
    '0:v:0',
    '-map',
    '1:a:0',
    '-map_metadata',
    '-1',
    '-c',
    'copy',
    '-movflags',
    '+faststart',
    '-video_track_timescale',
    '90000',
    part,
  ],
  { stdio: 'inherit' },
)
execFileSync(process.execPath, ['scripts/qa.mjs', part], { stdio: 'inherit' })
renameSync(part, master)
console.log('Master tersimpan di ' + master)
