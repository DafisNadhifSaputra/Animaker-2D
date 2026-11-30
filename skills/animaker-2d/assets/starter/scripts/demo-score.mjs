import {randomInt} from 'node:crypto';
import {mkdir, writeFile, rename} from 'node:fs/promises';
import {join} from 'node:path';
import {arcCount} from '../src/art/earth-model.ts';
import {demoTiming} from '../src/demo-timing.ts';
import {FPS} from '../src/episode.ts';
import {root} from './project.mjs';

const rate = 48_000;
const length = demoTiming.frames * rate / FPS;
const left = new Float32Array(length);
const right = new Float32Array(length);
const tau = 2 * Math.PI;
const noteHz = (note) => 440 * 2 ** ((note - 69) / 12);
const numberReadings = [
  [156.2, 161.6],
  [174.78, 178.85],
];

function roomForNumbers(at) {
  for (const [start, end] of numberReadings) {
    if (at < start - 0.28 || at > end + 0.28) continue;
    return 0.32 + 0.68 * Math.min(1, Math.max(start - at, at - end, 0) / 0.28);
  }
  return 1;
}

function place(at, duration, pan, sample) {
  const from = Math.round(at * rate);
  const to = Math.min(length, from + Math.round(duration * rate));
  const l = Math.cos((pan + 1) * Math.PI / 4);
  const r = Math.sin((pan + 1) * Math.PI / 4);
  for (let i = from; i < to; i++) {
    const s = sample((i - from) / rate) * roomForNumbers(i / rate);
    left[i] += l * s;
    right[i] += r * s;
  }
}

function struck(at, note, gain, pan, duration = 1.7) {
  const hz = noteHz(note);
  place(at, duration, pan, (t) => {
    const envelope = (1 - Math.exp(-t * 90)) * Math.exp(-t * 3.7) * Math.min(1, 12 * (duration - t));
    return gain * envelope * (
      Math.sin(tau * hz * t) + 0.25 * Math.sin(tau * hz * 2.003 * t) * Math.exp(-4 * t) +
      0.09 * Math.sin(tau * hz * 3.97 * t) * Math.exp(-5.2 * t)
    );
  });
}

function pad(at, notes, duration, gain) {
  notes.forEach((note, index) => {
    const hz = noteHz(note);
    place(at, duration, (index - 1) * 0.52, (t) => {
      const envelope = Math.min(1, t / 0.72, (duration - t) / 1.5);
      return gain * envelope * (0.7 + 0.3 * Math.sin(tau * 0.16 * t + index)) *
        (Math.sin(tau * hz * t) + 0.15 * Math.sin(tau * hz * 2 * t));
    });
  });
}

function wood(at, gain, pan) {
  let seed = 4493;
  place(at, 0.33, pan, (t) => {
    seed = (Math.imul(seed, 1_664_525) + 1_013_904_223) >>> 0;
    const noise = 2 * (seed / 4294967296) - 1;
    return gain * Math.min(1, t * 1000) * Math.exp(-t * 26) *
      (0.26 * noise + 0.5 * Math.sin(tau * 163 * t) + 0.22 * Math.sin(tau * 338 * t));
  });
}

function sand(at, gain, pan) {
  let seed = Math.round(at * rate);
  let grain = 0;
  place(at, 0.19, pan, (t) => {
    seed = (Math.imul(seed, 1_664_525) + 1_013_904_223) >>> 0;
    grain += 0.12 * (2 * (seed / 4294967296) - 1 - grain);
    return gain * grain * Math.min(1, t * 175) * Math.exp(-21 * t);
  });
}

function sweep(at, duration, gain) {
  let seed = 20171;
  let low = 0;
  place(at, duration, 0.2, (t) => {
    seed = (Math.imul(seed, 1_664_525) + 1_013_904_223) >>> 0;
    low += 0.028 * ((2 * seed / 4294967296 - 1) - low);
    return gain * Math.sin(Math.PI * t / duration) ** 2 * low * 4.2;
  });
}

// Original four-chord motif. Pauses leave room for the two quantities and the result.
const chords = [[48, 55, 62], [46, 53, 60], [50, 57, 64], [43, 55, 59]];
const lead = [[69, 74, 76], [67, 72, 74], [69, 76, 77], [67, 71, 74]];
for (let bar = 0; bar * 4.9 < length / rate; bar++) {
  const at = bar * 4.9;
  const reading = (at >= 52 && at < 74) || (at >= 93 && at < 110) || (at >= 171 && at < 189);
  pad(at, chords[bar % 4], 6.12, reading ? 0.0045 : 0.009);
  struck(at + 0.08, chords[bar % 4][1], reading ? 0.006 : 0.020, -0.29);
  if (reading || bar % 3 === 1) continue;
  for (const [index, offset] of [0.76, 2.1, 3.6].entries()) {
    struck(at + offset, lead[bar % 4][index], index === 0 ? 0.026 : 0.019, index % 2 ? 0.38 : -0.24);
  }
}

for (const [index, time] of [0.689, 1.077, 1.465, 1.853, 2.242, 2.75].entries()) {
  sand(time, 0.047 + index * 0.003, -0.42 + index * 0.048);
}
for (const [index, time] of [8.278, 8.635, 8.993, 9.47].entries()) {
  sand(time, 0.054 - index * 0.004, 0.33);
}
wood(demoTiming.firstPlant, 0.11, -0.29);
wood(demoTiming.secondPlant, 0.073, 0.31);
sweep(7.9, 1.3, 0.03);
sweep(demoTiming.startMeasure - 0.26, 1.1, 0.031);
wood(demoTiming.startMeasure + demoTiming.rulerSet, 0.055, -0.12);
wood(demoTiming.startWheel + 1.2, 0.038, 0.23);
wood(demoTiming.startPractice + 1.2, 0.034, 0.18);
struck(demoTiming.startGeometry + 22.5, 79, 0.04, 0.19);
sweep(demoTiming.startMap + demoTiming.angleTransfer, 2.25, 0.035);
for (const count of [10, 20, 30, 40, arcCount]) {
  const progress = (count - 1) / (arcCount - 1);
  const time = demoTiming.wheelCountStart + progress * (demoTiming.wheelCountEnd - demoTiming.wheelCountStart);
  wood(demoTiming.startWheel + Math.ceil(time * FPS) / FPS, 0.038, 0.1);
}
struck(demoTiming.startWheel + demoTiming.wheelResult, 76, 0.045, 0.25);
struck(demoTiming.startPractice + demoTiming.practiceResult, 74, 0.038, 0.25);
sweep(demoTiming.startEnding + 5.32, 2.1, 0.034);
sand(demoTiming.startEnding + 221 / FPS, 0.064, -0.07);
struck(demoTiming.startEnding + 9.65, 79, 0.039, 0.05, 2.35);

const file = Buffer.alloc(44 + length * 4);
file.write('RIFF', 0);
file.writeUInt32LE(file.length - 8, 4);
file.write('WAVEfmt ', 8);
file.writeUInt32LE(16, 16);
file.writeUInt16LE(1, 20);
file.writeUInt16LE(2, 22);
file.writeUInt32LE(rate, 24);
file.writeUInt32LE(rate * 4, 28);
file.writeUInt16LE(4, 32);
file.writeUInt16LE(16, 34);
file.write('data', 36);
file.writeUInt32LE(length * 4, 40);
for (let i = 0; i < length; i++) {
  const fade = Math.min(1, i / (0.27 * rate), (length - i) / (1.5 * rate));
  file.writeInt16LE(Math.round(32767 * left[i] * fade), 44 + i * 4);
  file.writeInt16LE(Math.round(32767 * right[i] * fade), 46 + i * 4);
}
const folder = join(root, 'public', 'episode');
await mkdir(folder, {recursive: true});
const temporary = join(folder, `.iringan-${randomInt(1_000_000_000)}.wav`);
await writeFile(temporary, file);
await rename(temporary, join(folder, 'iringan.wav'));
