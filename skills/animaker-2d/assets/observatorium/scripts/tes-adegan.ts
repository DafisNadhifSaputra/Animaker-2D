import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {cekAdegan} from './cek-adegan.mjs'
import {kontakBenda,proyeksiCakram} from '../src/proyeksi'

const contoh = JSON.parse(readFileSync('examples/adegan.json','utf8'))
assert.deepEqual(cekAdegan(contoh),{durasi:360,shot:3,kejadian:2,takarir:2})
const rusak = structuredClone(contoh)
rusak.kejadian[0].ke = 'tersembunyi'
assert.throws(()=>cekAdegan(rusak),/disembunyikan/)
rusak.kejadian = structuredClone(contoh.kejadian)
rusak.kejadian[1].bunyi += 6
assert.throws(()=>cekAdegan(rusak),/Transien/)
rusak.kejadian = structuredClone(contoh.kejadian)
rusak.kejadian[1].dari = 'di lantai'
assert.throws(()=>cekAdegan(rusak),/terputus/)
rusak.kejadian = structuredClone(contoh.kejadian)
rusak.shot[0].label[0].bawah = .89
assert.throws(()=>cekAdegan(rusak),/takarir/)
assert.equal(kontakBenda(149,150,'kain','tangan'),'kain')
assert.equal(kontakBenda(150,150,'kain','tangan'),'tangan')
assert.equal(proyeksiCakram(30,4,0).setengahLebar,30)
assert.ok(Math.abs(proyeksiCakram(30,4,Math.PI/2).setengahLebar-2)<1e-9)
assert.ok(Math.abs(proyeksiCakram(30,0,Math.PI/3).setengahLebar-15)<1e-9)
assert.throws(()=>proyeksiCakram(0,4,0),RangeError)
console.log('Kontinuitas, transien, area takarir, serta proyeksi cakram lulus.')
