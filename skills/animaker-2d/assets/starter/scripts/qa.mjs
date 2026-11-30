import {access, mkdir, writeFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {parseArgs} from 'node:util';
import {splitCaption, timestamp} from '../src/captions.ts';
import {FPS, HEIGHT, SAMPLE_RATE, WIDTH, listBeats} from '../src/episode.ts';
import {scanVisualActivity} from './activity.mjs';
import {loadProject, loudness, out, prepareProject, probe, probeTool, processTool, videoTool} from './project.mjs';

const {values} = parseArgs({options: {
  video: {type: 'string'},
  preview: {type: 'boolean'},
  around: {type: 'string', multiple: true, default: []},
}});

async function frameSheet(file, frames, tile, target, pages = 1) {
  const select = frames.map((frame) => `eq(n,${frame})`).join('+');
  await processTool(videoTool, [
    '-nostdin', '-v', 'error', '-y', '-filter_threads', '1', '-i', file, '-an',
    '-vf', `select='${select}',scale=320:180,tile=${tile}:padding=3:color=0x182f38`,
    '-frames:v', String(pages), '-threads', '1', '-fps_mode', 'passthrough',
    ...(pages === 1 ? ['-update', '1'] : ['-start_number', '1']),
    '-q:v', '3', target,
  ]);
}

async function auditVideo(file, project, beats, around) {
  const meta = await probe(file);
  const video = meta.streams.find((stream) => stream.codec_type === 'video');
  const audio = meta.streams.find((stream) => stream.codec_type === 'audio');
  const expectedWidth = values.preview ? WIDTH / 3 : WIDTH;
  const expectedHeight = values.preview ? HEIGHT / 3 : HEIGHT;
  if (!video || !audio) throw new Error('MP4 membutuhkan satu video dan satu audio.');
  if (video.codec_name !== 'h264' || video.pix_fmt !== 'yuv420p' ||
      video.width !== expectedWidth || video.height !== expectedHeight ||
      video.color_space !== 'bt709' || video.avg_frame_rate !== `${FPS}/1`) {
    throw new Error('Format gambar, warna, atau fps berbeda dari linimasa.');
  }
  const {stdout} = await processTool(probeTool, [
    '-v', 'error', '-select_streams', 'v:0', '-show_frames', '-show_entries', 'frame=best_effort_timestamp', '-of', 'json', file,
  ]);
  const timestamps = JSON.parse(stdout).frames;
  const [tickNumerator, tickDenominator] = video.time_base.split('/').map(Number);
  if (timestamps.length !== project.duration || timestamps.some(({best_effort_timestamp}, index) =>
    !Number.isSafeInteger(best_effort_timestamp) || best_effort_timestamp * tickNumerator * FPS !== index * tickDenominator)) {
    throw new Error('Jumlah atau timestamp frame MP4 berbeda dari linimasa CFR 60 fps.');
  }
  if (audio.codec_name !== 'aac' || Number(audio.sample_rate) !== SAMPLE_RATE || audio.channels !== 2 ||
      Math.abs(Number(audio.duration) - project.duration / FPS) > 0.05) {
    throw new Error('Audio keluaran harus AAC 48 kHz stereo dengan durasi sesuai linimasa.');
  }
  const level = await loudness(file);
  if (!Number.isFinite(level.integrated) || Math.abs(level.integrated + 16) > 0.6 || level.truePeak > -1) {
    throw new Error(`Master audio di luar target −16 LUFS dan ≤ −1 dBTP. Terukur ${level.integrated} LUFS, ${level.truePeak} dBTP.`);
  }
  const activity = await scanVisualActivity(file, project.duration);
  await writeFile(join(out, 'aktivitas.json'), JSON.stringify(activity, null, 2) + '\n');

  const sheets = join(out, 'lembar-cuplikan');
  await mkdir(sheets, {recursive: true});
  const samples = beats.map((beat, index) => {
    const next = beats[index + 1]?.frame ?? project.duration;
    return Math.min(next - 1, beat.frame + Math.round(0.85 * FPS));
  });
  const pages = Math.ceil(samples.length / 25);
  const sheetName = pages === 1 ? 'lembar-01.jpg' : 'lembar-%02d.jpg';
  await frameSheet(file, samples, '5x5', join(sheets, sheetName), pages);
  for (const frame of around) {
    const neighbors = [-6, -1, 0, 1, 6].map((offset) => frame + offset)
      .filter((neighbor) => neighbor >= 0 && neighbor < project.duration);
    await frameSheet(file, neighbors, `${neighbors.length}x1`, join(sheets, `sekitar-${frame}.jpg`));
  }
  return {video, level, activity};
}

async function run() {
  const project = await loadProject();
  if (project.errors.length) throw new Error(project.errors.join('\n'));
  await prepareProject(project);
  const {episode, warnings, timeline, duration} = project;
  const around = [...new Set(values.around.map((frame) => /^\d+$/.test(frame) ? Number(frame) : NaN))];
  if (around.some((frame) => !Number.isSafeInteger(frame) || frame < 0 || frame >= duration)) {
    throw new Error('Gunakan nomor frame yang berada di dalam episode untuk --around.');
  }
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
  if (!exists && (values.video || around.length)) throw new Error(`MP4 tidak ditemukan di ${file}`);
  const result = exists ? await auditVideo(file, project, beats, around) : null;
  const safeCell = (text) => text.replaceAll('|', '\\|').replaceAll('\n', ' ');
  const report = [
    `# QA — ${episode.title}`,
    '',
    `Linimasa ${duration} frame, ${timeline.length} shot, ${beats.length} beat bermakna, ${episode.cues.length} cue.`,
    result
      ? `MP4 ${result.video.width}×${result.video.height}, ${FPS} fps. Setiap timestamp frame sesuai linimasa. Audio ${result.level.integrated} LUFS dan ${result.level.truePeak} dBTP.`
      : 'Linimasa, WAV, dan SRT sudah diperiksa. Jalankan QA lagi sesudah MP4 tersedia.',
    '',
    ...warnings.map((warning) => `- ${warning}`),
    ...(result ? [
      '',
      '## Pemindaian seluruh master',
      '',
      `Semua ${result.activity.frames} frame dan audio master didekode. [Aktivitas](aktivitas.json) mencatat perubahan RGB per detik dari ${result.activity.comparisonPairs} pasangan frame berjarak 0,2 detik.`,
      ...(result.activity.medianPeakPercent === null ? [] : [
        `Pada detik tipikal, perubahan terbesar mengenai ${result.activity.medianPeakPercent.toFixed(2)}% area gambar (128 × 72, selisih kanal ≥ 16/255).`,
      ]),
      'Periksa rentang di bawah saat menonton utuh. Jeda membaca dan berpikir dapat menjelaskan bidang yang tenang.',
      ...result.activity.quiet.map(({start, end}) => `- ${timestamp(start * FPS, '.')}–${timestamp(Math.round(end * FPS), '.')} · puncak perubahan tiap detik di bawah 0,5%.`),
      '',
    ] : []),
    '',
    '## Titik tinjau',
    '',
    '| Waktu | Shot | Fokus | Perubahan | Pemicu | Cue suara | Cuplikan |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...beats.map((beat, index) => {
      const still = result ? `[lembar ${1 + Math.floor(index / 25)}](lembar-cuplikan/lembar-${String(1 + Math.floor(index / 25)).padStart(2, '0')}.jpg) · sel ${1 + index % 25}` : '—';
      return `| ${timestamp(beat.frame, '.')} | ${beat.shot} | ${safeCell(beat.attention)} | ${safeCell(beat.change)} | ${safeCell(beat.trigger)} | ${beat.cue ?? '—'} | ${still} |`;
    }),
    '',
    ...around.map((frame) => `- [Deret sekitar frame ${frame}](lembar-cuplikan/sekitar-${frame}.jpg)`),
    ...(around.length ? [''] : []),
    '## Jeda yang disengaja',
    '',
    ...beats.filter((beat) => beat.holdReason).map((beat) => `- ${timestamp(beat.frame, '.')} — ${beat.holdReason}`),
    '',
    'Putar seluruh master pada 1× dengan suara, lalu tanpa suara di 360p dan takarir aktif. Catat waktu jika aksi, sinkronisasi, label atau transisi belum terbaca. Tulis siapa yang meninjau dan simpan statusnya sebagai belum ditinjau sampai penayangan selesai.',
  ];
  const reportPath = join(out, 'qa.md');
  await writeFile(reportPath, report.join('\n') + '\n');
  console.log(reportPath);
}

run().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
