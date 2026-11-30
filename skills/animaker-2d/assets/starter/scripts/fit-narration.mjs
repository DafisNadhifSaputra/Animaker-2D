import {mkdir, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join, resolve} from 'node:path';
import {parseArgs} from 'node:util';
import {FPS, SAMPLE_RATE} from '../src/episode.ts';
import {loadProject, out, processTool, videoTool} from './project.mjs';

const samplesPerFrame = SAMPLE_RATE / FPS;

function wav(pcm) {
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVEfmt ', 8);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(SAMPLE_RATE, 24);
  header.writeUInt32LE(SAMPLE_RATE * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

async function decode(path, filter) {
  const chunks = [];
  await processTool(videoTool, ['-v', 'error', '-nostdin', '-i', path,
    ...(filter ? ['-af', filter] : []), '-ar', String(SAMPLE_RATE), '-ac', '1',
    '-f', 's16le', 'pipe:1'], (chunk) => chunks.push(chunk));
  return Buffer.concat(chunks);
}

function trimOuterSilence(pcm) {
  const block = 480;
  const levels = [];
  for (let start = 0; start < pcm.length / 2; start += block) {
    const end = Math.min(start + block, pcm.length / 2);
    let power = 0;
    for (let i = start; i < end; i++) power += pcm.readInt16LE(i * 2) ** 2;
    levels.push(Math.sqrt(power / (end - start)));
  }
  const threshold = Math.max(80, 0.025 * Math.max(...levels));
  const first = levels.findIndex((rms, i) => rms > threshold && levels[i + 1] > threshold);
  const last = levels.findLastIndex((rms, i) => rms > threshold && levels[i - 1] > threshold);
  if (first < 0 || last <= first) throw new Error('Take tidak berisi ujaran yang cukup terdengar.');
  return pcm.subarray(Math.max(0, first - 4) * block * 2, (last + 7) * block * 2);
}

function smoothEdges(pcm) {
  const samples = pcm.length / 2;
  for (let index = 0; index < 144; index++) {
    const ratio = index / 144;
    const end = samples - 1 - index;
    pcm.writeInt16LE(Math.round(pcm.readInt16LE(index * 2) * ratio), index * 2);
    pcm.writeInt16LE(Math.round(pcm.readInt16LE(end * 2) * ratio), end * 2);
  }
}

async function main() {
  const {values} = parseArgs({options: {
    takes: {type: 'string', default: join(out, 'voice')}, output: {type: 'string'},
    'max-tempo': {type: 'string', default: '1.22'},
  }});
  const maxTempo = Number(values['max-tempo']);
  if (!(maxTempo >= 1 && maxTempo <= 1.35)) throw new Error('--max-tempo harus di antara 1 dan 1,35.');
  const voicePath = resolve(values.output ?? join(out, 'voice', 'narasi.wav'));
  const takes = resolve(values.takes);
  const {episode, duration, errors} = await loadProject();
  if (errors.length) throw new Error(errors.join('\n'));
  const mix = Buffer.alloc(duration * samplesPerFrame * 2);
  const results = [];
  const failures = [];
  const temporary = await mkdtemp(join(tmpdir(), 'animaker-voice-'));
  const intermediate = join(temporary, 'take.wav');
  try {
    for (const {line, start, end} of episode.cues) {
      let pcm = trimOuterSilence(await decode(join(takes, `${line}.wav`)));
      const sourceSeconds = pcm.length / (2 * SAMPLE_RATE);
      const slot = (end - start) * samplesPerFrame;
      const head = Math.min(1_920, Math.floor(slot * 0.025));
      const budget = slot - 2 * head;
      const ratio = pcm.length / (2 * budget);
      const tempo = ratio > 1 ? ratio * 1.015 : 1;
      if (tempo > maxTempo) {
        failures.push(`${line} perlu ${tempo.toFixed(3)}× (${sourceSeconds.toFixed(2)} detik untuk slot ${(slot / SAMPLE_RATE).toFixed(2)} detik)`);
        continue;
      }
      if (tempo > 1) {
        await writeFile(intermediate, wav(pcm));
        pcm = await decode(intermediate, `atempo=${tempo.toFixed(6)}`);
      }
      if (pcm.length / 2 > budget) {
        failures.push(`${line} masih terlalu panjang setelah penyesuaian tempo.`);
        continue;
      }
      smoothEdges(pcm);
      pcm.copy(mix, (start * samplesPerFrame + head) * 2);
      results.push({id: line, startFrame: start, endFrame: end, tempo: Number(tempo.toFixed(4)),
        rawSpeechSeconds: Number(sourceSeconds.toFixed(3)), fittedSpeechSeconds: pcm.length / (2 * SAMPLE_RATE)});
    }
  } finally {
    await rm(temporary, {recursive: true});
  }
  if (failures.length) throw new Error(`Rekam ulang atau atur ulang slot.\n${failures.join('\n')}`);
  await mkdir(dirname(voicePath), {recursive: true});
  await writeFile(voicePath, wav(mix));
  await writeFile(`${voicePath}.json`, JSON.stringify({sampleRate: SAMPLE_RATE, frames: duration, takes: results}, null, 2) + '\n');
  console.log(voicePath);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
