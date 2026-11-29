import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import {createSrt, timestamp} from '../src/captions.ts';
import {FPS, checkEpisode, compileTimeline, episodeSchema, listBeats} from '../src/episode.ts';

const demo = episodeSchema.parse(JSON.parse(await readFile(new URL('../src/episode.json', import.meta.url), 'utf8')));

test('durasi dan SRT berasal dari timeline dan cue yang sama', () => {
  const audit = checkEpisode(demo);
  assert.deepEqual(audit.errors, []);
  assert.equal(audit.duration, demo.shots.reduce((sum, shot) => sum + shot.frames, 0));
  if (demo.id === 'dua-bayangan') assert.equal(audit.duration, 4500);
  const srt = createSrt(demo);
  assert.equal((srt.match(/ --> /g) || []).length, demo.cues.length);
  if (demo.cues.length) {
    assert.ok(srt.includes(timestamp(demo.cues[0].start)));
    assert.ok(srt.includes(timestamp(demo.cues.at(-1).end)));
  }
});

test('penempatan bab 12 menit dan pergeseran cue konsisten pada setiap sambungan', () => {
  const chapterLength = 72 * FPS;
  const chapter = {
    ...demo.shots[0],
    frames: chapterLength,
    beats: Array.from({length: 24}, (_, index) => ({...demo.shots[0].beats[0], at: index * 3 * FPS})),
  };
  const shots = Array.from({length: 10}, (_, i) => ({...chapter, id: `bab-${i + 1}`}));
  const script = shots.map(({id}) => ({id, spoken: 'Cek peralihan bab.', caption: 'Cek peralihan bab.', claims: []}));
  const cues = shots.map(({id}, i) => ({line: id, start: i * chapterLength + 30, end: i * chapterLength + 92}));
  const {timeline, duration, errors} = checkEpisode({...demo, shots, script, cues});
  assert.equal(duration, 43_200);
  assert.deepEqual(errors, []);
  const beats = listBeats(timeline);
  for (const [i, shot] of timeline.entries()) {
    assert.equal(shot.from, i * chapterLength);
    assert.equal(shot.end, (i + 1) * chapterLength);
    assert.equal(beats[i * 24].frame, shot.from);
    assert.ok(cues[i].start >= shot.from && cues[i].end < shot.end);
    if (i > 0) assert.equal(timeline[i - 1].end, shot.from);
  }
  assert.equal(timestamp(duration), '00:12:00,000');
});

test('shot bertulisan yang hanya berubah zoom ditolak sebagai dekorasi', () => {
  const [first, ...rest] = demo.shots;
  const slides = {
    ...first,
    camera: 'Zoom pelan ke judul.',
    beats: first.beats.map((beat, i) => ({...beat, kind: i % 2 ? 'teks' : 'dekorasi'})),
  };
  const audit = checkEpisode({...demo, shots: [slides, ...rest]});
  assert.match(audit.errors.join('\n'), /hanya berisi beat teks\/dekorasi/);
});

test('scene tidak terdaftar, waktu takarir rusak, dan sumber tidak dikenal terlihat di audit', () => {
  const data = structuredClone(demo);
  data.shots[0].scene = 'belum-ada';
  data.cues[1].start = data.cues[0].start;
  data.claims[0].sources[0] = 'tanpa-sumber';
  const {errors} = checkEpisode(data, Object.values(compileTimeline(demo.shots)).map(({scene}) => scene));
  assert.equal(errors.length, 3);
  assert.match(errors.join('\n'), /belum terdaftar/);
  assert.match(errors.join('\n'), /tumpang-tindih/);
  assert.match(errors.join('\n'), /Sumber klaim/);
});

test('mencegah jalur audio yang menunjuk ke luar aset lokal', () => {
  assert.equal(episodeSchema.safeParse({...demo, voice: '../../example/kokbisa.wav'}).success, false);
});
