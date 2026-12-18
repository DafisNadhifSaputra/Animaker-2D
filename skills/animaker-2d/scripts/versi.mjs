// Pemeriksaan lokal tanpa dependensi. Perubahan berkas hanya bila --naik diminta.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve, join } from 'node:path'
import assert from 'node:assert/strict'
const kit = fileURLToPath(new URL('../', import.meta.url))
const repo = resolve(kit, '../..')
const lengkap =
  ['plugin.json', '.claude-plugin/plugin.json', '.codex-plugin/plugin.json'].every((p) =>
    existsSync(join(repo, p)),
  ) && resolve(repo, 'skills', 'animaker-2d') === resolve(kit)
const dir = join(kit, 'assets', 'observatorium')
const read = (p) => readFileSync(p, 'utf8')
const json = (p) => JSON.parse(read(p))
const packageFile = join(dir, 'package.json')
const lock = join(dir, 'package-lock.json')
const md = join(kit, 'SKILL.md')
const format = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/
const manifests = lengkap
  ? ['plugin.json', '.codex-plugin/plugin.json', '.claude-plugin/plugin.json'].map((p) => join(repo, p))
  : []
function cek() {
  const version = json(packageFile).version
  assert.match(version, format)
  const data = json(lock)
  assert.equal(data.version, version, lock)
  assert.equal(data.packages[''].version, version, lock)
  assert.equal(read(md).match(/^  version: "([^"]+)"\r?$/m)?.[1], version, md)
  for (const p of manifests) {
    const m = json(p)
    assert.equal(m.name, 'animaker-2d')
    assert.equal(m.version, version, p)
  }
  if (lengkap)
    assert.ok(read(join(repo, 'README.md')).includes('Paket v' + version + ' '), 'README belum sinkron')
  return version
}
const cur = cek()
const [mode, to, ...extra] = process.argv.slice(2)
if (mode === '--naik') {
  if (!lengkap) throw Error('Ubah versi di checkout repo lengkap')
  assert.equal(extra.length, 0)
  assert.match(to || '', format)
  const old = cur.split('.').map(Number)
  const parts = to.split('.').map(Number)
  const i = parts.findIndex((v, j) => v !== old[j])
  assert.ok(parts.every(Number.isSafeInteger) && i >= 0 && parts[i] > old[i], 'Versi baru harus lebih besar')
  const batch = new Map()
  for (const p of [...manifests, packageFile, lock, md, join(repo, 'README.md')]) {
    const original = read(p)
    const next =
      p === md
        ? original.replace('  version: "' + cur + '"', '  version: "' + to + '"')
        : p === join(repo, 'README.md')
          ? original.replace('Paket v' + cur + ' ', 'Paket v' + to + ' ')
          : original.replace(/"version": "[^"]+"/g, (s, offset) =>
              offset < original.indexOf('"node_modules/') || p !== lock ? '"version": "' + to + '"' : s,
            )
    assert.notEqual(original, next, p)
    if (p === lock) {
      const newLock = JSON.parse(next)
      newLock.version = cur
      newLock.packages[''].version = cur
      assert.deepEqual(newLock, json(lock), 'Dependensi ikut berubah')
    }
    batch.set(p, next)
  }
  for (const [p, s] of batch) writeFileSync(p, s)
  assert.equal(cek(), to)
} else if (mode !== undefined) throw Error('Jalankan tanpa argumen atau --naik mayor.minor.patch')
console.log(
  'Animaker 2D v' +
    cek() +
    (lengkap ? ' · skill, paket, lock, README dan 3 manifest sinkron' : ' · skill, paket dan lock sinkron'),
)
