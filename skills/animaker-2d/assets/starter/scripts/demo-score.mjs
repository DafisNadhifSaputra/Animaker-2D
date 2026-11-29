import {randomInt} from 'node:crypto';
import {mkdir, writeFile, rename} from 'node:fs/promises';
import {join} from 'node:path';
import {root} from './project.mjs';

const rate = 48_000;
const length = rate * 75;
const left = new Float32Array(length);
const right = new Float32Array(length);
const tau = 2 * Math.PI;
const noteHz = (note) => 440 * 2 ** ((note - 69) / 12);

function place(at, duration, pan, sample) {
  const from = Math.round(at * rate);
  const to = Math.min(length, from + Math.round(duration * rate));
  const l = Math.cos((pan + 1) * Math.PI / 4);
  const r = Math.sin((pan + 1) * Math.PI / 4);
  for (let i = from; i < to; i++) {
    const s = sample((i - from) / rate);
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
for (let bar = 0; bar < 15; bar++) {
  const at = bar * 4.9;
  pad(at, chords[bar % 4], 6.12, 0.0105);
  struck(at + 0.08, chords[bar % 4][1], 0.022, -0.29);
  if (bar === 6 || bar === 11) continue;
  for (const [index, offset] of [0.76, 2.1, 3.6].entries()) {
    struck(at + offset, lead[bar % 4][index], index === 0 ? 0.026 : 0.019, index % 2 ? 0.38 : -0.24);
  }
}

wood(3.32, 0.11, -0.29);
wood(3.43, 0.043, -0.16);
sweep(7.95, 1.15, 0.046);
wood(20.6, 0.07, -0.25);
for (let i = 0; i < 4; i++) wood(21.5 + 0.36 * i, 0.038, -0.19);
sweep(25.69, 1.5, 0.052);
struck(34.1, 79, 0.049, 0.19);
struck(37.75, 74, 0.048, 0.26);
sweep(44.0, 1.3, 0.04);
for (let i = 0; i < 12; i++) wood(54.03 + 0.25 * i, 0.044 - i / 1200, 0.1);
struck(57.8, 74, 0.038, -0.2);
struck(60.04, 76, 0.059, 0.25);
sweep(68.15, 2.25, 0.069);
struck(72.03, 79, 0.045, 0.05, 2.35);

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
