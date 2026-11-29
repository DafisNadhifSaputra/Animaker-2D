import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm, rmdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {arcCount, exampleAngle, exampleArcKm, exampleCircumferenceKm, exampleShadowCm, fullTurn,
  practiceAngle, practiceArcKm, practiceCircumferenceKm, practiceCount, radians, rayAtHeight, tangentShadow}
  from '../src/art/earth-model.ts';
import {createSrt, timestamp} from '../src/captions.ts';
import {demoTiming} from '../src/demo-timing.ts';
import {FPS, checkEpisode, compileTimeline, episodeSchema, listBeats} from '../src/episode.ts';
import {scanVisualActivity} from '../scripts/activity.mjs';
import {processTool, videoTool} from '../scripts/project.mjs';

const demo = episodeSchema.parse(JSON.parse(await readFile(new URL('../src/episode.json', import.meta.url), 'utf8')));

test('durasi dan SRT berasal dari timeline dan cue yang sama', () => {
  const audit = checkEpisode(demo);
  assert.deepEqual(audit.errors, []);
  assert.equal(audit.duration, demo.shots.reduce((sum, shot) => sum + shot.frames, 0));
  if (demo.id === 'dua-bayangan') assert.equal(audit.duration, demoTiming.frames);
  const srt = createSrt(demo);
  assert.equal((srt.match(/ --> /g) || []).length, demo.cues.length);
  if (demo.cues.length) {
    assert.ok(srt.includes(timestamp(demo.cues[0].start)));
    assert.ok(srt.includes(timestamp(demo.cues.at(-1).end)));
  }
});

test('sinar mencapai ujung bayangan dan hitungan busur memakai sudut yang sama', () => {
  const top = {x: 533, y: 415};
  const sun = rayAtHeight(top, 220, exampleAngle);
  const foot = rayAtHeight(top, 706, exampleAngle);
  assert.ok(sun.x < top.x && top.x < foot.x);
  assert.ok(Math.abs(Math.atan2(foot.x - sun.x, foot.y - sun.y) - radians(exampleAngle)) < 1e-12);
  assert.ok(Math.abs(exampleAngle * arcCount - fullTurn) < 1e-12);
  assert.equal(exampleCircumferenceKm, arcCount * exampleArcKm);
  assert.equal(exampleCircumferenceKm, 40_000);
  assert.equal(Number(exampleShadowCm.toFixed(1)), 12.6);
  assert.equal(practiceCount * practiceAngle, fullTurn);
  assert.equal(practiceCount * practiceArcKm, practiceCircumferenceKm);
  assert.equal(practiceCircumferenceKm, 36_000);

  const tilt = radians(24);
  const base = {x: -467 * Math.sin(tilt), y: -467 * Math.cos(tilt)};
  const apex = {x: -573 * Math.sin(tilt), y: -573 * Math.cos(tilt)};
  const shadow = tangentShadow(apex, base, tilt);
  assert.equal(shadow.x, apex.x);
  assert.ok(Math.abs((shadow.x - base.x) * base.x + (shadow.y - base.y) * base.y) < 1e-8);
  assert.ok(Math.abs(Math.atan2(base.x - apex.x, base.y - apex.y) - tilt) < 1e-12);
});

test('kontak tongkat, pergantian shot, dan jawaban hitung sejajar dengan cue demo', {skip: demo.id !== 'dua-bayangan'}, () => {
  const timeline = compileTimeline(demo.shots);
  const starts = [demoTiming.startCompare, demoTiming.startMeasure, demoTiming.startGeometry, demoTiming.startMap,
    demoTiming.startWheel, demoTiming.startPractice, demoTiming.startEnding];
  assert.deepEqual(starts.map((seconds) => seconds * FPS), timeline.slice(1).map(({from}) => from));
  const impacts = demo.shots[0].beats.filter(({trigger}) => trigger === 'bunyi kayu');
  assert.deepEqual(impacts.map(({at}) => at), [demoTiming.firstPlant, demoTiming.secondPlant].map((seconds) => Math.round(seconds * FPS)));
  const beats = listBeats(timeline);
  for (const [line, time] of [
    ['bagi', demoTiming.startWheel + demoTiming.wheelCountEnd],
    ['kali', demoTiming.startWheel + demoTiming.wheelResult],
    ['jawab-kali', demoTiming.startPractice + demoTiming.practiceResult],
  ]) {
    const frame = Math.round(time * FPS);
    assert.ok(beats.some((beat) => beat.frame === frame && beat.cue === line));
  }
});

test('beat terkait baris suara memakai offset shot dan batas akhir eksklusif', () => {
  const first = {id: 'awal', scene: 'diagram', frames: 120, focus: 'Meja', camera: 'Diam',
    beats: [{at: 0, kind: 'aksi', attention: 'Tangan', change: 'Tangan mengangkat benang', trigger: 'gerakan'}]};
  const scripts = [{id: 'ukur', spoken: 'Coba ukur.', caption: 'Coba ukur.', claims: []}];
  const cues = [{line: 'ukur', start: 125, end: 175}];
  const second = {...first, id: 'akhir', beats: [{...first.beats[0], at: 5, cue: 'ukur'}]};
  const data = {...demo, shots: [first, second], script: scripts, cues};
  assert.deepEqual(checkEpisode(data).errors, []);
  second.beats[0].at = 55;
  assert.match(checkEpisode(data).errors.join('\n'), /frame 175 berada di luar cue ukur/);
  second.beats[0].cue = 'tak-terdaftar';
  assert.match(checkEpisode(data).errors.join('\n'), /cue tak-terdaftar/);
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
  assert.equal(episodeSchema.safeParse({...demo, voice: '../../luar-proyek/narasi.wav'}).success, false);
});

test('pemindaian utuh menemukan empat detik diam dan perubahan pada detik terakhir', async (t) => {
  const directory = await mkdtemp(join(tmpdir(), 'animaker-motion-test-'));
  const video = join(directory, 'motion.mkv');
  t.after(async () => {
    await rm(video, {force: true});
    await rmdir(directory);
  });
  await processTool(videoTool, [
    '-nostdin', '-v', 'error', '-f', 'lavfi',
    '-i', "color=c=black:s=128x72:r=60:d=5,drawbox=x=0:y=0:w=64:h=72:c=white:t=fill:enable='gte(n,240)'",
    '-c:v', 'ffv1', video,
  ]);
  const activity = await scanVisualActivity(video, 300);
  assert.equal(activity.frames, 300);
  assert.equal(activity.comparisonPairs, 288);
  assert.deepEqual(activity.peaks, [0, 0, 0, 0, 50]);
  assert.deepEqual(activity.quiet, [{start: 0, end: 4}]);
  await assert.rejects(scanVisualActivity(video, 301), /membaca 300 dari 301 frame/);
});
