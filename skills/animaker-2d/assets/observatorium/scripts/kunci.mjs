// Jalankan dari direktori proyek. Arsip tidak memerlukan Git, akun cloud, atau suara untuk gambar.
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import {
  existsSync,
  readFileSync,
  lstatSync,
  writeFileSync,
  mkdirSync,
  readdirSync,
  renameSync,
  mkdtempSync,
} from 'node:fs'
import { dirname, join, resolve, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const [mode, arg] = process.argv.slice(2)
if (mode && mode !== '--cek' && mode !== '--audio') throw Error('Gunakan --cek [folder] atau --audio')
const hash = (b) => createHash('sha256').update(b).digest('hex')
const json = (p) => JSON.parse(readFileSync(p, 'utf8'))
const muat = (p) =>
  /\.(m4a|wav|png|jpg|ogg|webp|ttf|woff2|mp4|flac)$/i.test(p)
    ? readFileSync(p)
    : Buffer.from(readFileSync(p, 'utf8').replace(/\r\n/g, '\n'))
const aman = (base, path) => {
  const parts = path.split('/')
  if (parts.some((q) => !q || q === '.' || q === '..' || /[\\:]/.test(q)))
    throw Error('Nama berkas arsip tidak sah')
  let p = base
  for (const s of parts) {
    p = join(p, s)
    if (lstatSync(p).isSymbolicLink()) throw Error('Tautan tidak diizinkan di arsip ' + path)
  }
  return p
}
function inventaris(base, audio) {
  const keys = []
  function add(path) {
    const p = aman(base, path)
    if (lstatSync(p).isDirectory()) {
      for (const child of readdirSync(p).sort()) {
        if (/^\.|^node_modules$|^__pycache__$|\.user\.json$/.test(child)) continue
        add(path + '/' + child)
      }
    } else {
      if (
        !['.gitignore', 'LICENSE'].includes(path) &&
        !/\.(ts|tsx|json|js|mjs|css|svg|html|md|txt|py|png|jpg|webp|ttf|woff2|srt|m4a)$/i.test(path)
      )
        throw Error('Periksa format dulu ' + path)
      if (/\.m4a$/i.test(path) && path !== 'public/mix.m4a') throw Error('Simpan suara di luar src dan scripts')
      keys.push(path)
    }
  }
  for (const p of [
    'src',
    'scripts',
    'package.json',
    'package-lock.json',
    'tsconfig.json',
    'naskah.json',
    'sutradara.json',
    'paragraf.json',
    'suara-studio.json',
    'cerita.txt',
    'requirements.txt',
    'SUMBER.md',
    'README.md',
  ])
    add(p)
  for (const name of ['LICENSE', '.gitignore']) if (existsSync(join(base, name))) add(name)
  for (const p of readdirSync(base)) if (/^modal_[a-z_]+\.py$/.test(p)) add(p)
  if (audio) {
    add('public/mix.m4a')
    add('out/film.srt')
  }
  return Object.fromEntries(keys.sort().map((k) => [k, hash(muat(aman(base, k)))]))
}
const path = join(root, 'out', 'arsip')
const id = (files) => hash(JSON.stringify(files))
const verify = (base, manifest) => {
  const got = inventaris(base, manifest.audio)
  const beda = [...new Set([...Object.keys(got), ...Object.keys(manifest.files)])].filter(
    (k) => got[k] !== manifest.files[k],
  )
  if (beda.length || id(got) !== manifest.sha256) throw Error('Isi berubah ' + beda.join(', '))
  if (manifest.versi !== json(join(base, 'package.json')).version) throw Error('Versi paket berbeda')
  return Object.keys(got).length
}
if (mode === '--cek') {
  const base = arg
    ? resolve(arg)
    : existsSync(join(root, 'kunci.json'))
      ? root
      : join(path, json(join(path, 'terakhir.json')).folder)
  const m = json(join(base, 'kunci.json'))
  const n = verify(base, m)
  if (!arg && base !== root) verify(root, m)
  console.log('Cocok · ' + n + ' berkas · v' + m.versi + ' · ' + m.sha256)
} else {
  const audio = mode === '--audio'
  const files = inventaris(root, audio),
    sha256 = id(files),
    versi = json(join(root, 'package.json')).version
  if (!/^\d+\.\d+\.\d+$/.test(versi)) throw Error('Gunakan versi mayor.minor.patch')
  const folder = 'v' + versi + '-' + sha256.slice(0, 16),
    tujuan = join(path, folder)
  mkdirSync(path, { recursive: true })
  if (!existsSync(tujuan)) {
    const tmp = mkdtempSync(join(path, '.buat-'))
    for (const k of Object.keys(files)) {
      const dst = join(tmp, k)
      mkdirSync(dirname(dst), { recursive: true })
      writeFileSync(dst, muat(aman(root, k)), { flag: 'wx' })
    }
    const alat = [process.version, process.platform, process.arch]
    try {
      alat.push(execFileSync('ffmpeg', ['-version'], { encoding: 'utf8' }).split(/\r?\n/)[0])
    } catch {
      alat.push('ffmpeg belum ada')
    }
    const m = { versi, sha256, audio, alat, files }
    writeFileSync(join(tmp, 'kunci.json'), JSON.stringify(m, null, 2) + '\n', { flag: 'wx' })
    verify(tmp, m)
    renameSync(tmp, tujuan)
  }
  const m = json(join(tujuan, 'kunci.json'))
  verify(tujuan, m)
  verify(root, m)
  writeFileSync(join(path, 'terakhir.json'), JSON.stringify({ folder }) + '\n')
  console.log('Arsip ' + (audio ? 'pribadi termasuk suara ' : 'sumber ') + relative(root, tujuan))
}
