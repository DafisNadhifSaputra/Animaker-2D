import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { validatePlan } from './verifikasi.mjs'
const json = (p) => JSON.parse(readFileSync(p, 'utf8'))
const plan = json('src/waktu.json'),
  teks = json('naskah.json').script
const n = validatePlan(plan, teks)
const p = ['out/mix.m4a', 'public/mix.m4a'].find((q) => existsSync(q))
if (!p) throw Error('Siapkan out/mix.m4a atau public/mix.m4a di proyek pribadi')
const sha = createHash('sha256').update(readFileSync(p)).digest('hex')
const data = plan.slice(1).map(({ id, start, pre }, j) => {
  const kiri = plan[j],
    beda = id.split('-')[0] !== kiri.id.split('-')[0]
  return {
    kiri: kiri.id,
    id,
    bab: beda,
    frame: start,
    awal: Math.max(kiri.start, start - 180) / 60,
    akhir: Math.min(n, start + pre + 180) / 60,
    sebelum: teks[j].caption,
    sesudah: teks[j + 1].caption,
  }
})
const html = readFileSync('scripts/dengar.html', 'utf8')
mkdirSync('out', { recursive: true })
writeFileSync(
  'out/dengar.html',
  html
    .replace('__SUARA__', p.startsWith('out/') ? 'mix.m4a' : '../public/mix.m4a')
    .replace('__DATA__', () => JSON.stringify({ sha, data, durasi: n / 60 }).replaceAll('<', '\\u003c')),
)
console.log(
  data.length + ' sambungan termasuk ' + data.filter((q) => q.bab).length + ' batas bab di out/dengar.html',
)
