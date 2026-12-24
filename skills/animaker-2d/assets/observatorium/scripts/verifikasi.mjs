import assert from 'node:assert/strict'
export function validatePlan(plan, lines) {
  assert.ok(plan.length > 0 && plan.length === lines.length, 'Jumlah cue dan baris tutur berbeda')
  const seen = new Set()
  let frame = 0
  for (const [i, c] of plan.entries()) {
    assert.match(c.id, /^[a-z0-9]+-[1-9][0-9]*$/)
    assert.ok(
      !seen.has(c.id) && c.id === lines[i].id && lines[i].spoken?.trim() && lines[i].caption?.trim(),
      c.id,
    )
    seen.add(c.id)
    assert.equal(c.start, frame, c.id + ' terputus atau bertumpuk')
    assert.ok([c.start, c.hit, c.voice, c.frames, c.pre].every(Number.isSafeInteger), c.id)
    assert.ok(c.frames > 1 && c.voice > 0 && c.pre >= 0 && c.pre + c.voice <= c.frames, c.id)
    assert.ok(c.hit >= c.pre && c.hit < c.pre + c.voice, c.id + ' titik aksi di luar suara')
    frame += c.frames
  }
  return frame
}
export function validateStory(plan, story) {
  const seen = new Set()
  let cursor = 0
  assert.ok(story.length > 0)
  const valid = new Set([
    'kontak',
    'reaksi',
    'perbandingan',
    'perjalanan',
    'perubahan bentuk',
    'jejak',
    'peragaan',
    'perubahan skala',
    'pengamatan',
  ])
  for (const s of story) {
    assert.ok(!seen.has(s.bab) && /^[a-z0-9]+$/.test(s.bab))
    seen.add(s.bab)
    assert.ok(Array.isArray(s.aksi) && s.aksi.length && Array.isArray(s.gerak))
    assert.ok(s.fokus?.trim() && s.temuan?.trim(), s.bab + ' perlu fokus dan temuan')
    assert.ok(
      s.gerak.length === s.aksi.length && s.gerak.every((x) => valid.has(x)),
      s.bab + ' perlu aksi visual, zoom atau teks saja tidak cukup',
    )
    assert.ok(
      s.aksi.every((x) => x.length >= 12),
      s.bab + ' butuh arahan konkret',
    )
    for (let j = 0; j < s.aksi.length; j++) assert.equal(plan[cursor++]?.id, s.bab + '-' + (j + 1))
  }
  assert.equal(cursor,plan.length,'Ada bagian tutur tanpa bab')
}
// Rentang selalu setengah terbuka agar tidak ada duplikasi di titik potong.
export function urut(ranges, total) {
  let end = 0
  for (const [a, b] of ranges) {
    assert.ok(
      Number.isSafeInteger(a) && Number.isSafeInteger(b) && a === end && b > a && b <= total,
      'Rentang salah pada ' + a + '–' + b,
    )
    end = b
  }
  assert.equal(end, total, 'Bagian terakhir belum lengkap')
}
