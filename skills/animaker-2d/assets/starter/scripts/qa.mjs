import {access, mkdir, writeFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {parseArgs} from 'node:util';
import {splitCaption, timestamp} from '../src/captions.ts';
import {FPS, HEIGHT, SAMPLE_RATE, WIDTH, listBeats} from '../src/episode.ts';
import {loadProject, loudness, out, prepareProject, probe, processTool, videoTool} from './project.mjs';

const {values} = parseArgs({options: {
  video: {type: 'string'},
  preview: {type: 'boolean'},
}});

async function auditVideo(file, project, beats) {
  const meta = await probe(file, true);
  const video = meta.streams.find((stream) => stream.codec_type === 'video');
  const audio = meta.streams.find((stream) => stream.codec_type === 'audio');
  const expectedWidth = values.preview ? WIDTH / 3 : WIDTH;
  const expectedHeight = values.preview ? HEIGHT / 3 : HEIGHT;
  if (!video || !audio) throw new Error('MP4 membutuhkan satu video dan satu audio.');
  if (video.codec_name !== 'h264' || video.pix_fmt !== 'yuv420p' ||
      video.width !== expectedWidth || video.height !== expectedHeight ||
      video.color_space !== 'bt709' || video.avg_frame_rate !== `${FPS}/1` || Number(video.nb_read_frames) !== project.duration) {
    throw new Error('Format gambar, warna, fps, atau jumlah frame berbeda dari linimasa.');
  }
  if (audio.codec_name !== 'aac' || Number(audio.sample_rate) !== SAMPLE_RATE || audio.channels !== 2 ||
      Math.abs(Number(audio.duration) - project.duration / FPS) > 0.05) {
    throw new Error('Audio keluaran harus AAC 48 kHz stereo dengan durasi sesuai linimasa.');
  }
  const level = await loudness(file);
  if (!Number.isFinite(level.integrated) || Math.abs(level.integrated + 16) > 0.6 || level.truePeak > -1) {
    throw new Error(`Master audio di luar target −16 LUFS dan ≤ −1 dBTP. Terukur ${level.integrated} LUFS, ${level.truePeak} dBTP.`);
  }

  const sheets = join(out, 'lembar-cuplikan');
  await mkdir(sheets, {recursive: true});
  const samples = beats.map((beat, index) => {
    const next = beats[index + 1]?.frame ?? project.duration;
    return Math.min(next - 1, beat.frame + Math.round(0.85 * FPS));
  });
  for (let offset = 0; offset < samples.length; offset += 25) {
    const select = samples.slice(offset, offset + 25).map((frame) => `eq(n,${frame})`).join('+');
    const filename = `lembar-${String(1 + offset / 25).padStart(2, '0')}.jpg`;
    await processTool(videoTool, [
      '-nostdin', '-v', 'error', '-y', '-filter_threads', '1', '-i', file, '-an',
      '-vf', `select='${select}',scale=320:180,tile=5x5:padding=3:color=0x182f38`,
      '-frames:v', '1', '-threads', '1', '-update', '1', '-q:v', '3', join(sheets, filename),
    ]);
  }
  return {video, level, samples};
}

async function run() {
  const project = await loadProject();
  if (project.errors.length) throw new Error(project.errors.join('\n'));
  await prepareProject(project);
  const {episode, warnings, timeline, duration} = project;
  const beats = listBeats(timeline).filter(({kind}) => kind !== 'teks' && kind !== 'dekorasi');
  for (const cue of episode.cues) {
    const caption = episode.script.find(({id}) => id === cue.line).caption;
    if (splitCaption(caption).length > 2 || caption.length / ((cue.end - cue.start) / FPS) > 20) {
      warnings.push(`Takarir ${cue.line} perlu diperiksa keterbacaannya pada ${timestamp(cue.start, '.')}.`);
    }
  }
  const defaultVideo = join(out, values.preview ? 'preview.mp4' : 'episode.mp4');
  const file = values.video ? resolve(values.video) : defaultVideo;
  const exists = await access(file).then(() => true, () => false);
  if (!exists && values.video) throw new Error(`MP4 tidak ditemukan di ${file}`);
  const result = exists ? await auditVideo(file, project, beats) : null;
  const safeCell = (text) => text.replaceAll('|', '\\|').replaceAll('\n', ' ');
  const report = [
    `# QA — ${episode.title}`,
    '',
    `Linimasa ${duration} frame, ${timeline.length} shot, ${beats.length} beat bermakna, ${episode.cues.length} cue.`,
    result
      ? `MP4 ${result.video.width}×${result.video.height}, ${FPS} fps. Audio ${result.level.integrated} LUFS dan ${result.level.truePeak} dBTP.`
      : 'Linimasa, WAV, dan SRT sudah diperiksa. Jalankan QA lagi sesudah MP4 tersedia.',
    '',
    ...warnings.map((warning) => `- ${warning}`),
    '',
    '## Titik tinjau',
    '',
    '| Waktu | Shot | Perubahan | Pemicu | Cuplikan |',
    '| --- | --- | --- | --- | --- |',
    ...beats.map((beat, index) => {
      const still = result ? `[lembar ${1 + Math.floor(index / 25)}](lembar-cuplikan/lembar-${String(1 + Math.floor(index / 25)).padStart(2, '0')}.jpg) · sel ${1 + index % 25}` : '—';
      return `| ${timestamp(beat.frame, '.')} | ${beat.shot} | ${safeCell(beat.change)} | ${safeCell(beat.trigger)} | ${still} |`;
    }),
    '',
    'Putar pada 1× dengan dan tanpa suara. Catat waktu jika aksi, sinkronisasi, label atau transisi belum terbaca.',
  ];
  const reportPath = join(out, 'qa.md');
  await writeFile(reportPath, report.join('\n') + '\n');
  console.log(reportPath);
}

run().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
