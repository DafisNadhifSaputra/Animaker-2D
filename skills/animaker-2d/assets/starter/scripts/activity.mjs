import {FPS} from '../src/episode.ts';
import {processTool, videoTool} from './project.mjs';

const width = 128;
const height = 72;
const channels = 3;
const frameBytes = width * height * channels;
const delay = FPS / 5;
const difference = 16;

export async function scanVisualActivity(file, expectedFrames) {
  const history = Buffer.alloc(frameBytes * delay);
  const peaks = [];
  let tail = Buffer.alloc(0);
  let frames = 0;

  await processTool(videoTool, [
    '-nostdin', '-v', 'error', '-xerror', '-threads', '2', '-filter_threads', '1',
    '-i', file, '-map', '0:v:0', '-an', '-sn', '-dn',
    '-vf', `scale=${width}:${height}:flags=area`, '-pix_fmt', 'rgb24',
    '-fps_mode', 'passthrough', '-f', 'rawvideo', 'pipe:1',
  ], (chunk) => {
    const data = tail.length ? Buffer.concat([tail, chunk]) : chunk;
    let offset = 0;
    for (; offset + frameBytes <= data.length; offset += frameBytes, frames++) {
      const prior = (frames % delay) * frameBytes;
      if (frames >= delay) {
        let changed = 0;
        for (let pixel = 0; pixel < frameBytes; pixel += channels) {
          const i = prior + pixel;
          const j = offset + pixel;
          if (Math.abs(history[i] - data[j]) >= difference ||
              Math.abs(history[i + 1] - data[j + 1]) >= difference ||
              Math.abs(history[i + 2] - data[j + 2]) >= difference) changed++;
        }
        const second = Math.floor(frames / FPS);
        peaks[second] = Math.max(peaks[second] ?? 0, changed * 100 / (width * height));
      }
      data.copy(history, prior, offset, offset + frameBytes);
    }
    tail = data.subarray(offset);
  });
  if (tail.length || frames !== expectedFrames) {
    throw new Error(`Pemindaian RGB membaca ${frames} dari ${expectedFrames} frame.`);
  }

  const sorted = [...peaks].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  const median = sorted.length === 0 ? null
    : sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  const quiet = [];
  let start = null;
  for (let second = 0; second <= peaks.length; second++) {
    const still = second < peaks.length && peaks[second] < 0.5;
    if (still && start === null) start = second;
    if (!still && start !== null) {
      const end = Math.min(second, frames / FPS);
      if (end - start >= 4) quiet.push({start, end});
      start = null;
    }
  }

  return {
    frames, comparisonPairs: Math.max(0, frames - delay), size: [width, height],
    lagSeconds: delay / FPS, difference, medianPeakPercent: median,
    peaks, quiet,
  };
}
