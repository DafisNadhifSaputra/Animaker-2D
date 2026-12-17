// Ubah WOFF statis ke sfnt agar Studio dan resvg memakai file Nunito yang sama.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs'
import { inflateSync } from 'node:zlib'
const dir = 'node_modules/@fontsource/nunito'
const b = readFileSync(dir + '/files/nunito-latin-900-normal.woff')
if (b.toString('ascii', 0, 4) !== 'wOFF') throw Error('Bukan WOFF')
const n = b.readUInt16BE(12),
  size = b.readUInt32BE(16),
  out = Buffer.alloc(size)
const p = Math.floor(Math.log2(n))
b.copy(out, 0, 4, 8)
;[n, 16 * 2 ** p, p, 16 * n - 16 * 2 ** p].forEach((v, i) => out.writeUInt16BE(v, 4 + 2 * i))
let off = 12 + 16 * n
for (let i = 0; i < n; i++) {
  const r = 44 + i * 20,
    t = 12 + i * 16,
    a = b.readUInt32BE(r + 4),
    l = b.readUInt32BE(r + 8),
    d = b.readUInt32BE(r + 12)
  b.copy(out, t, r, r + 4)
  b.copy(out, t + 4, r + 16, r + 20)
  out.writeUInt32BE(off, t + 8)
  out.writeUInt32BE(d, t + 12)
  const block = b.subarray(a, a + l)
  ;(l === d ? block : inflateSync(block)).copy(out, off)
  off += (d + 3) & ~3
}
if (off !== size) throw Error('Ukuran sfnt salah')
mkdirSync('public', { recursive: true })
writeFileSync('public/Nunito.ttf', out)
copyFileSync(dir + '/LICENSE', 'public/Nunito-LICENSE.txt')
