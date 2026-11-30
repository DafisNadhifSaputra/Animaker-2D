import {spawn} from 'node:child_process';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createSrt} from '../src/captions.ts';
import {FPS, SAMPLE_RATE, checkEpisode, episodeSchema} from '../src/episode.ts';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const out = join(root, 'out');
export const videoTool = process.env.ANIMAKER_FFMPEG || 'ffmpeg';
export const probeTool = process.env.ANIMAKER_FFPROBE || 'ffprobe';
const samplesPerFrame = SAMPLE_RATE / FPS;

export function processTool(tool, args, onData) {
  return new Promise((resolve, reject) => {
    let stdout = '';
    let stderr = '';
    const child = spawn(tool, args, {stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true});
    child.stdout.on('data', (buffer) => {
      if (onData) onData(buffer);
      else stdout += buffer.toString();
    });
    child.stderr.on('data', (buffer) => { stderr += buffer.toString(); });
    child.on('error', (error) => reject(new Error(`Tidak bisa menjalankan ${tool}: ${error.message}`)));
    child.on('close', (code) => {
      if (code === 0) resolve({stdout, stderr});
      else reject(new Error(`${tool} berhenti dengan kode ${code}.\n${stderr.slice(-2500)}`));
    });
  });
}

export async function loadProject() {
  const data = JSON.parse(await readFile(join(root, 'src', 'episode.json'), 'utf8'));
  const episode = episodeSchema.parse(data);
  return {episode, ...checkEpisode(episode)};
}

export async function probe(file, countFrames = false) {
  const args = ['-v', 'error', ...(countFrames ? ['-count_frames'] : []), '-show_streams', '-show_format', '-of', 'json', file];
  const result = await processTool(probeTool, args);
  return JSON.parse(result.stdout);
}

async function rmsEnvelope(file, duration) {
  const rms = [];
  let power = 0;
  let count = 0;
  let carry = Buffer.alloc(0);
  await processTool(videoTool,
    ['-nostdin', '-v', 'error', '-i', file, '-vn', '-ac', '1', '-ar', String(SAMPLE_RATE), '-f', 'f32le', 'pipe:1'],
    (chunk) => {
      const input = carry.length ? Buffer.concat([carry, chunk]) : chunk;
      let i = 0;
      for (; i + 4 <= input.length; i += 4) {
        const sample = input.readFloatLE(i);
        power += sample * sample;
        count++;
        if (count === samplesPerFrame) {
          rms.push(Math.sqrt(power / count));
          power = 0;
          count = 0;
        }
      }
      carry = input.subarray(i);
    },
  );
  const frames = Array.from({length: duration}, (_, i) => {
    const mean = 0.18 * (rms[i - 2] ?? 0) + 0.55 * (rms[i] ?? 0) + 0.27 * (rms[i + 2] ?? 0);
    return Math.round(100 * Math.max(0, Math.min(1, (mean - 0.009) / 0.125))) / 100;
  });
  return {frames, rms};
}

export async function prepareProject({episode, duration}) {
  const voiceFile = join(root, 'public', episode.voice);
  const file = await probe(voiceFile);
  const audio = file.streams.find((stream) => stream.codec_type === 'audio');
  if (!audio || !file.format.format_name.split(',').includes('wav')) throw new Error('Narasi harus berupa WAV.');
  const last = episode.cues.at(-1)?.end ?? 0;
  if (Number(file.format.duration) < last / FPS - 0.08) {
    throw new Error('WAV narasi berakhir sebelum baris takarir terakhir.');
  }
  if (Number(file.format.duration) > (duration + 1) / FPS) throw new Error('WAV narasi lebih panjang dari episode.');
  if (episode.bed) {
    const bed = await probe(join(root, 'public', episode.bed));
    if (!bed.streams.some((stream) => stream.codec_type === 'audio')) throw new Error('Iringan tidak memiliki aliran audio.');
    if (Number(bed.format.duration) > (duration + 1) / FPS) throw new Error('WAV iringan lebih panjang dari episode.');
  }
  const {frames, rms} = await rmsEnvelope(voiceFile, duration);
  const quietCues = episode.cues.filter(({start, end}) => {
    let active = 0;
    for (let frame = start; frame < end; frame++) if ((rms[frame] ?? 0) > 0.016) active++;
    return active < Math.min(8, (end - start) / 5);
  });
  if (quietCues.length) throw new Error(`Narasi sunyi pada cue ${quietCues.map(({line}) => line).join(', ')}.`);
  if (!frames.some((value) => value > 0.16)) throw new Error('Narasi tidak cukup terdengar untuk dipakai dalam episode.');

  await mkdir(out, {recursive: true});
  const amplitudePath = join(root, 'src', 'amplitude.json');
  const amplitude = JSON.stringify({frames}) + '\n';
  const previous = await readFile(amplitudePath, 'utf8').catch((error) => {
    if (error.code !== 'ENOENT') throw error;
    return '';
  });
  if (amplitude !== previous) await writeFile(amplitudePath, amplitude);
  await writeFile(join(out, 'episode.srt'), createSrt(episode));
}

const loudnessTarget = -16;
const peakTarget = -1.5;
const peakControl = 'acompressor=threshold=0.23:ratio=1.75:attack=2:release=95:knee=2.8:link=maximum';

export async function loudness(file, prefilter = '') {
  const {stderr} = await processTool(videoTool, [
    '-hide_banner', '-nostdin', '-nostats', '-xerror', '-i', file, '-vn',
    '-af', [prefilter, `loudnorm=I=${loudnessTarget}:TP=${peakTarget}:LRA=11:print_format=json`]
      .filter(Boolean).join(','), '-f', 'null', '-',
  ]);
  const match = stderr.match(/\{\s*"input_i"[\s\S]+?\}/);
  if (!match) throw new Error('FFmpeg tidak mengembalikan data loudness.');
  const measurement = JSON.parse(match[0]);
  return {
    integrated: Number(measurement.input_i), truePeak: Number(measurement.input_tp),
    range: Number(measurement.input_lra), threshold: Number(measurement.input_thresh),
    offset: Number(measurement.target_offset),
  };
}

export async function masterEpisode(video, output, duration, audio = video) {
  let measure = await loudness(audio);
  if (!Object.values(measure).every(Number.isFinite)) throw new Error('Loudness audio sumber tidak valid.');
  const needsPeakControl = measure.truePeak + loudnessTarget - measure.integrated > peakTarget;
  const prefilter = needsPeakControl ? peakControl : '';
  if (prefilter) measure = await loudness(audio, prefilter);
  if (!Object.values(measure).every(Number.isFinite)) throw new Error('Loudness audio setelah pengendalian puncak tidak valid.');
  const filter = [
    `loudnorm=I=${loudnessTarget}:TP=${peakTarget}:LRA=11:linear=true`,
    `measured_I=${measure.integrated}`, `measured_TP=${measure.truePeak}`,
    `measured_LRA=${measure.range}`, `measured_thresh=${measure.threshold}`, `offset=${measure.offset}`,
  ].join(':');
  const separate = audio !== video;
  await processTool(videoTool, [
    '-hide_banner', '-nostdin', '-v', 'error', '-y', '-i', video, ...(separate ? ['-i', audio] : []),
    '-map', '0:v:0', '-map', `${separate ? 1 : 0}:a:0`, '-c:v', 'copy',
    '-af', [prefilter, filter].filter(Boolean).join(','),
    '-c:a', 'aac', '-b:a', '256k', '-ar', String(SAMPLE_RATE), '-ac', '2',
    '-t', String(duration / FPS), '-movflags', '+faststart', output,
  ]);
}
