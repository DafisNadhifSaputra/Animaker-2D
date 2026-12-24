import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {urut} from './verifikasi.mjs'

/** Periksa kontrak shot dan catatan kejadian dari video yang akan diekspor. */
export function cekAdegan({durasi, shot, benda, kejadian, takarir=[]}) {
  assert.ok(Number.isSafeInteger(durasi) && durasi>0, 'Durasi harus dalam frame')
  urut(shot.map(s=>[s.awal,s.akhir]),durasi)
  const keadaan = new Map(Object.entries(benda))
  let sebelumnya = -1
  for (const k of kejadian) {
    const {frame,id,dari,ke,terlihat,bunyi} = k
    assert.ok(Number.isSafeInteger(frame) && frame>=sebelumnya && frame<durasi && frame>=0,
      'Kejadian di luar urutan atau durasi pada ' + id)
    assert.ok(keadaan.has(id) && keadaan.get(id)===dari && typeof ke==='string' && ke.length>0,
      'Keadaan benda terputus pada ' + id + ' di frame ' + frame)
    if (terlihat!==undefined) assert.ok(terlihat===false || (terlihat===true && ke!=='tersembunyi'),
      'Benda yang masih disembunyikan terlihat pada frame ' + frame)
    if (bunyi!==undefined) assert.ok(Number.isSafeInteger(bunyi) && bunyi>=0 && bunyi<durasi &&
      Math.abs(bunyi-frame)<=2, 'Transien di luar toleransi dua frame pada ' + id)
    keadaan.set(id,ke)
    sebelumnya=frame
  }
  sebelumnya=0
  for(const t of takarir){
    assert.ok([t.awal,t.akhir].every(Number.isSafeInteger) && t.awal>=sebelumnya && t.akhir>t.awal &&
      t.akhir<=durasi && Array.isArray(t.baris) && t.baris.length>=1 && t.baris.length<=2 &&
      t.baris.every(b=>typeof b==='string' && b.trim().length>0 && [...b].length<=42), 'Rentang atau teks takarir tidak sah')
    for(const s of shot){
      if(t.awal>=s.akhir || t.akhir<=s.awal) continue
      for(const label of s.label??[]){
        assert.ok(Number.isFinite(label.bawah) && label.bawah>=0 && label.bawah<=.8,
          'Label penting memasuki wilayah takarir pada frame ' + s.awal)
      }
    }
    sebelumnya=t.akhir
  }
  return {durasi,shot:shot.length,kejadian:kejadian.length,takarir:takarir.length}
}

if (process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) {
  const path = process.argv[2]
  if (!path) throw Error('Pemakaian: npm run cek-adegan -- jalur/adegan.json')
  console.log(JSON.stringify(cekAdegan(JSON.parse(readFileSync(path,'utf8'))),null,2))
}
