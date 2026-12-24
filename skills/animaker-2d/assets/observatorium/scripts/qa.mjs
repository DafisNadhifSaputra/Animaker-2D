import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { validatePlan, validateStory } from './verifikasi.mjs'

const input = process.argv[2]
const folder = input ? resolve(input, '..') : resolve('out')
const asli = !input || ['master.mp4','master.baru.mp4'].includes(basename(input))
const subtitle = resolve(folder, asli ? 'film.srt' : basename(input,extname(input))+'.srt')
import { resolve, basename, extname } from 'node:path'
const json = (p) => JSON.parse(readFileSync(p, 'utf8'))
const plan = json('src/waktu.json')
const lines = json('naskah.json').script
const story = json('sutradara.json')
const n = validatePlan(plan, lines)
validateStory(plan, story)
const time = (f) =>
  [Math.floor(f / 3600), Math.floor(f / 60) % 60, f % 60].map((q) => String(q).padStart(2, '0')).join(':')
const report = [
  '# Pemeriksaan produksi',
  '',
  'Linimasa memuat ' +
    n.toLocaleString('id-ID') +
    ' frame, ' +
    lines.length +
    ' shot dan ' +
    story.length +
    ' bab. Durasi ' +
    (n / 60).toLocaleString('id-ID') +
    ' detik.',
  '',
]
mkdirSync('out', { recursive: true })
// Ukur kepadatan dalam waktu layar termasuk jeda. Ini bukan laju artikulasi.
const tempo = (i, jumlah) => {
  const clips = plan.slice(i, i + jumlah)
  const kata = lines.slice(i, i + jumlah).reduce((sum, line) => sum + line.spoken.trim().split(/\s+/u).length, 0)
  const frames = clips.reduce((sum, c) => sum + c.frames, 0)
  const kpm = Math.round((kata * 36000) / frames) / 10
  return { id: clips[0].id, frame: clips[0].start, waktu: time(clips[0].start), kata, frames, kpm }
}
const total = tempo(0, plan.length)
const actions = story.flatMap(s => s.aksi)
let from = 0
const bab = story.map(s => {
  const row = tempo(from,s.aksi.length)
  from += s.aksi.length
  return row
})
const shot = plan.map((_, i) => tempo(i, 1))
const padat = [...shot].sort((a, b) => b.kpm - a.kpm).slice(0, 8)
writeFileSync('out/tempo.json', JSON.stringify({total, bab, shot, padat}, null, 2) + '\n')
report.push(
  total.kata + ' kata · ' + total.kpm.toLocaleString('id-ID') + ' kata/menit termasuk jeda. Lihat out/tempo.json.',
  'Dengarkan bagian terpadat bersama gambar. ' + padat.map((q) => q.id + ' (' + q.waktu + ')').join(', ') + '.',
  '',
)
const norm = (t) => t.replace(/\s+/gu, ' ').trim()
if (input || existsSync(subtitle)) {
  const groups = readFileSync(subtitle, 'utf8').trim().replaceAll('\r', '').split('\n\n')
  let previous = 0,
    maxCps = 0
  const caption = []
  function ms(s) {
    assert.match(s, /^\d\d:[0-5]\d:[0-5]\d,\d\d\d$/)
    const [h, m, sec, f] = s.split(/[:,]/).map(Number)
    return h * 3600000 + m * 60000 + sec * 1000 + f
  }
  for (const [j, entry] of groups.entries()) {
    const [id, t, ...body] = entry.split('\n')
    const [a, b] = t.split(' --> ').map(ms)
    const text = body.join(' ')
    assert.ok(
      +id === j + 1 &&
        body.length >= 1 &&
        body.length <= 2 &&
        body.every((k) => k.length > 0 && k.length <= 37),
      id,
    )
    assert.ok(a >= previous && b - a >= 750 && b <= Math.round((n * 1000) / 60), id + ' waktu tidak sah')
    const rate = (text.length * 1000) / (b - a)
    assert.ok(rate <= 18, id + ' terlalu cepat')
    maxCps = Math.max(rate, maxCps)
    previous = b
    caption.push({ text, a, b })
  }
  assert.equal(
    norm(caption.map((x) => x.text).join(' ')),
    norm(lines.map((x) => x.caption).join(' ')),
    'Teks takarir berbeda dari naskah',
  )
  let j = 0
  for (const [i, c] of plan.entries()) {
    const start = ((c.start + c.pre) * 1000) / 60,
      stop = ((c.start + c.frames) * 1000) / 60
    let text = ''
    while (j < caption.length && caption[j].a < stop - 0.5) {
      assert.ok(caption[j].a >= start - 1 && caption[j].b <= stop + 1, c.id + ' keluar shot')
      text += ' ' + caption[j++].text
    }
    assert.equal(norm(text), norm(lines[i].caption), c.id)
  }
  assert.equal(j, caption.length)
  report.push(
    groups.length +
      ' takarir utuh dalam batas shot. Kecepatan maksimum ' +
      maxCps.toFixed(2).replace('.', ',') +
      ' karakter per detik.',
    '',
  )
} else report.push('Takarir dan suara belum tersedia.', '')
if (input) {
  const run = (cmd, args) => execFileSync(cmd, args, { maxBuffer: 24 * 1024 * 1024, encoding: 'utf8' }).trim()
  const streams = JSON.parse(run('ffprobe', ['-v', 'error', '-show_streams', '-of', 'json', input])).streams
  assert.equal(streams.length, 2)
  const [v, a] = streams
  assert.deepEqual(
    [
      v.codec_name,
      +v.nb_frames,
      v.width,
      v.height,
      v.pix_fmt,
      v.avg_frame_rate,
      v.time_base,
      +v.start_time,
      v.color_space,
      v.color_transfer,
      v.color_primaries,
    ],
    ['h264', n, 1920, 1080, 'yuv420p', '60/1', '1/90000', 0, 'bt709', 'bt709', 'bt709'],
  )
  assert.deepEqual([a.codec_name, +a.channels, +a.sample_rate, +a.start_time], ['aac', 2, 48000, 0])
  assert.ok(Math.abs(+a.duration - n / 60) <= 1 / 60)
  assert.equal(+v.duration_ts, n * 1500)
  const pts = run('ffprobe', [
    '-v',
    'error',
    '-select_streams',
    'v:0',
    '-show_entries',
    'packet=pts',
    '-of',
    'csv=p=0',
    input,
  ])
    .split(/\r?\n/)
    .map(Number)
    .sort((a, b) => a - b)
  assert.equal(pts.length, n)
  for (let i = 0; i < n; i++) assert.equal(pts[i], i * 1500, 'Waktu tayang rusak di frame ' + i)
  const hash = (p) =>
    run('ffmpeg', [
      '-nostdin',
      '-v',
      'error',
      '-i',
      p,
      '-map',
      '0:a:0',
      '-c',
      'copy',
      '-f',
      'hash',
      '-hash',
      'sha256',
      '-',
    ])
  assert.equal(hash(input), hash(resolve(folder,'mix.m4a')), 'Paket AAC berubah')
  const sha = createHash('sha256').update(readFileSync(input)).digest('hex')
  report.push(
    'MP4 H.264 1920×1080 pada 60 fps, yuv420p, BT.709. Seluruh timestamp presentasi video berjarak 1/60 detik. Audio AAC stereo 48 kHz identik dengan paket campuran sebelum penggabungan.',
    '',
    'SHA-256 MP4 `' + sha + '`',
    '',
  )
  if (existsSync(resolve(folder,'audio.json'))) {
    const met = json(resolve(folder,'audio.json'))
    report.push(
      'Pengukuran campuran AAC menghasilkan ' +
        met.input_i +
        ' LUFS terintegrasi, puncak ' +
        met.input_tp +
        ' dBTP dan rentang ' +
        met.input_lra +
        ' LU.',
      '',
    )
  }
} else report.push('Pemeriksaan awal tanpa MP4. Jalankan kembali dengan jalur master.', '')
report.push(
  '## Daftar pemeriksaan mata dan telinga',
  '',
  'Angka waktu dalam menit, detik dan frame pada 60 fps. Kolom pemicu mengikuti titik aksi pada linimasa. Cocokkan makna kata dan aksi saat memutar video. Tes otomatis memeriksa berkas serta waktu, tanpa menilai kualitas artistik.',
  '',
  '| Awal | Pemicu | Shot | Arahan |',
  '|---|---|---|---|',
)
for (const [i, c] of plan.entries())
  report.push(
    '| ' +
      time(c.start) +
      ' | ' +
      time(c.start + c.hit) +
      ' | ' +
      c.id +
      ' | ' +
      actions[i] +
      ' |',
  )
writeFileSync(input ? 'out/qa.md' : 'out/qa-awal.md', report.join('\n') + '\n')
console.log(report.slice(0, 9).join('\n'))
