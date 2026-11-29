import {mkdir, mkdtemp, rename, rm} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {parseArgs} from 'node:util';
import {bundle} from '@remotion/bundler';
import {openBrowser, renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {SAMPLE_RATE} from '../src/episode.ts';
import {loadProject, masterEpisode, out, prepareProject, root} from './project.mjs';

const browserTimeout = 90_000;

const {values} = parseArgs({options: {
  preview: {type: 'boolean'},
  captions: {type: 'boolean'},
  output: {type: 'string'},
  concurrency: {type: 'string', default: '2'},
  still: {type: 'string'},
  'rig-check': {type: 'boolean'},
  frames: {type: 'string'},
  'audio-only': {type: 'boolean'},
}});

async function render() {
  const project = await loadProject();
  if (project.errors.length) throw new Error(project.errors.join('\n'));
  const concurrency = Number(values.concurrency);
  if (!Number.isSafeInteger(concurrency) || concurrency < 1) throw new Error('Concurrency harus bilangan bulat positif.');
  const still = values.still === undefined ? undefined : Number(values.still);
  const rigCheck = values['rig-check'];
  const audioOnly = values['audio-only'];
  const range = values.frames?.match(/^(\d+)-(\d+)$/)?.slice(1).map(Number);
  if (values.frames !== undefined && (!range || range[0] > range[1] || range[1] >= project.duration)) {
    throw new Error('Gunakan --frames awal-akhir dengan kedua frame di dalam episode.');
  }
  if ((audioOnly && range) || ((audioOnly || range) && still !== undefined)) {
    throw new Error('Pilih salah satu dari --audio-only, --frames, atau --still.');
  }
  if (rigCheck && still === undefined) throw new Error('Gunakan --rig-check bersama --still atau buka CharacterCheck di Studio.');
  if (still !== undefined && (!Number.isSafeInteger(still) || still < 0)) {
    throw new Error('Frame still harus bilangan bulat nonnegatif.');
  }
  if (still === undefined) await prepareProject(project);
  await mkdir(out, {recursive: true});
  const bundleDir = await mkdtemp(join(out, '.bundle-'));

  try {
    const serveUrl = await bundle({entryPoint: join(root, 'src', 'index.ts'), outDir: bundleDir});
    const inputProps = rigCheck ? {} : {captions: values.captions ?? false};
    const chrome = process.env.ANIMAKER_CHROME;
    const puppeteerInstance = await openBrowser('chrome', {
      browserExecutable: chrome,
      chromeMode: chrome ? 'chrome-for-testing' : 'headless-shell',
    });
    const scale = values.preview ? 1 / 3 : 1;
    const mediaName = audioOnly ? 'mix.wav' : range ? `video-${values.frames}.mp4` : values.preview ? 'preview.mp4' : 'episode.mp4';
    const output = resolve(values.output || join(out, still === undefined ? mediaName : `${rigCheck ? 'rig' : 'frame'}-${still}.png`));
    try {
      const composition = await selectComposition({
        serveUrl, id: rigCheck ? 'CharacterCheck' : 'AnimakerEpisode', inputProps, puppeteerInstance,
        timeoutInMilliseconds: browserTimeout,
      });
      if (still !== undefined) {
        if (still >= composition.durationInFrames) throw new Error('Frame still berada di luar linimasa.');
        await renderStill({serveUrl, composition, inputProps, puppeteerInstance, frame: still, output, scale,
          imageFormat: 'png', timeoutInMilliseconds: browserTimeout});
        console.log(output);
        return;
      }
      const raw = join(bundleDir, audioOnly ? 'audio-source.wav' : 'video-source.mp4');
      let lastMark = -10;
      await renderMedia({
        serveUrl, composition, outputLocation: raw, inputProps, puppeteerInstance,
        ...(audioOnly ? {codec: 'wav'} : {
          codec: 'h264', imageFormat: 'jpeg', jpegQuality: 95, pixelFormat: 'yuv420p', crf: 17, colorSpace: 'bt709',
        }),
        scale, concurrency, sampleRate: SAMPLE_RATE, audioBitrate: '320k', enforceAudioTrack: !range,
        frameRange: range ?? null, muted: Boolean(range), timeoutInMilliseconds: browserTimeout,
        onProgress: ({progress}) => {
          const percent = Math.floor(100 * progress);
          if (percent >= lastMark + 10) {
            console.log(`Render ${percent}%`);
            lastMark = percent;
          }
        },
      });
      if (audioOnly || range) {
        await rename(raw, output);
      } else {
        const master = join(bundleDir, 'master.mp4');
        await masterEpisode(raw, master, project.duration);
        await rename(master, output);
      }
      console.log(output);
    } finally {
      await puppeteerInstance.close({silent: true});
    }
  } finally {
    await rm(bundleDir, {recursive: true, force: true, maxRetries: 3, retryDelay: 350});
  }
}

render().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
