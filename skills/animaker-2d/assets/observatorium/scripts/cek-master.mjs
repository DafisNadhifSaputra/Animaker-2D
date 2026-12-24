import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, statSync, realpathSync } from 'node:fs'
import { resolve, relative, isAbsolute, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const digest = b => createHash('sha256').update(b).digest('hex')
export function fingerprint(paths, root=process.cwd()) {
  assert.ok(Array.isArray(paths) && paths.length, 'Daftar masukan kosong')
  const entries = new Map()
  root = realpathSync(root)
  function scan(name) {
    const file = realpathSync(resolve(root, name))
    const id = relative(root, file).replaceAll('\\', '/')
    assert.ok(id && !id.startsWith('..') && !isAbsolute(id), 'Berkas di luar proyek')
    if(statSync(file).isDirectory()) {
      for (const part of readdirSync(file).sort()) scan(join(id, part))
    } else entries.set(id, digest(readFileSync(file)))
  }
  paths.forEach(scan)
  assert.ok(entries.size, 'Tidak ada berkas untuk dikunci')
  return digest(JSON.stringify([...entries].sort()))
}

export function validasi(data, root=process.cwd()) {
  const {komposisi, fps, frames, sumber, cap, bagian, hasil} = data
  assert.ok(komposisi && fps>0 && Number.isSafeInteger(frames) && frames>0)
  assert.equal(fingerprint(sumber,root),cap,'Masukan berubah, render ulang')
  let n=0
  for(const b of bagian) {
    assert.ok(b.awal===n && Number.isInteger(b.akhir) && b.akhir>n,'Rentang terputus')
    assert.equal(b.cap, cap,'Potongan dari versi berbeda')
    assert.equal(fingerprint([b.file],root), b.hash,'Potongan berubah')
    n=b.akhir
  }
  assert.equal(n,frames)
  for(const k of ['video','suara','takarir','naskah']) {
    const obj=hasil[k]
    assert.equal(fingerprint([obj.file],root),obj.hash,'Versi '+k+' berubah')
  }
  const read = k=>readFileSync(resolve(root,hasil[k].file),'utf8')
  const norm = t=>t.trim().replace(/\s+/gu,' ')
  const ms = s=>{
    assert.match(s,/^\d{2}:[0-5]\d:[0-5]\d,\d{3}$/)
    const [h,m,t,z]=s.split(/[:,]/).map(Number)
    return ((h*60+m)*60+t)*1000+z
  }
  let prev=0
  const teks=read('takarir').trim().split(/\r?\n\s*\r?\n/).map((block,i)=>{
    const [id,time,...lines]=block.split(/\r?\n/)
    assert.equal(Number(id),i+1)
    const [a,b]=time.split(' --> ').map(ms)
    assert.ok(a>=prev && b>a && b<=Math.round(frames*1000/fps),'Waktu takarir '+id)
    assert.ok(lines.length>0 && lines.length<3 && lines.every(x=>x.trim()&&[...x].length<=42),'Baris '+id)
    assert.ok([...lines.join(' ')].length*1000/(b-a)<=18,'Takarir terlalu padat '+id)
    prev=b
    return lines.join(' ')
  })
  assert.equal(norm(teks.join(' ')),norm(read('naskah')),'Tutur dan takarir tidak cocok')
  return {komposisi,frames,takarir:teks.length}
}

// Gunakan pada jalur narasi kering. Rentang ini harus disepakati sebagai hening.
export function cekJeda(pcm, hz, awal, akhir, ambang=-40) {
  const a=Math.round(awal*hz), b=Math.round(akhir*hz)
  assert.ok(a>=0 && b>a && b<=pcm.length && hz>=1000)
  const hop=Math.round(hz*.005)
  for(let i=a;i<b;i+=hop) {
    const stop=Math.min(i+hop,b)
    let sum=0
    for(let j=i;j<stop;j++) sum+=pcm[j]**2
    assert.ok(sum/(stop-i)<10**(ambang/10),'Sisa bunyi di '+(i/hz).toFixed(3)+' detik')
  }
}
if(process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) {
  const [file]=process.argv.slice(2)
  console.log(validasi(JSON.parse(readFileSync(file,'utf8'))))
}
