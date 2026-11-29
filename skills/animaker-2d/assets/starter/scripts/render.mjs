import {mkdir, mkdtemp, rename, rm} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {parseArgs} from 'node:util';
import {bundle} from '@remotion/bundler';
import {openBrowser, renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {FPS, SAMPLE_RATE} from '../src/episode.ts';
import {loadProject, loudness, out, prepareProject, processTool, root, videoTool} from './project.mjs';

const browserTimeout = 90_000;

const {values} = parseArgs({options: {
  preview: {type: 'boolean'},
  captions: {type: 'boolean'},
  output: {type: 'string'},
  concurrency: {type: 'string', default: '2'},
  still: {type: 'string'},
  'rig-check': {type: 'boolean'},
}});

async function render() {
  const project = await loadProject();
  if (project.errors.length) throw new Error(project.errors.join('\n'));
  const concurrency = Number(values.concurrency);
  if (!Number.isSafeInteger(concurrency) || concurrency < 1) throw new Error('Concurrency harus bilangan bulat positif.');
  const still = values.still === undefined ? undefined : Number(values.still);
  const rigCheck = values['rig-check'];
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
    const output = resolve(values.output || join(out,
      still === undefined ? (values.preview ? 'preview.mp4' : 'episode.mp4') : `${rigCheck ? 'rig' : 'frame'}-${still}.png`));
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
      const raw = join(bundleDir, 'video-source.mp4');
      let lastMark = -10;
      await renderMedia({
        serveUrl, composition, codec: 'h264', outputLocation: raw, inputProps, puppeteerInstance,
        imageFormat: 'jpeg', jpegQuality: 95, pixelFormat: 'yuv420p', crf: 17, colorSpace: 'bt709',
        scale, concurrency, audioBitrate: '320k', enforceAudioTrack: true, timeoutInMilliseconds: browserTimeout,
        onProgress: ({progress}) => {
          const percent = Math.floor(100 * progress);
          if (percent >= lastMark + 10) {
            console.log(`Render ${percent}%`);
            lastMark = percent;
          }
        },
      });
      const measure = await loudness(raw);
      if (!Object.values(measure).every(Number.isFinite)) throw new Error('Loudness audio sumber tidak valid.');
      const filter = [
        'loudnorm=I=-16:TP=-1.5:LRA=11:linear=true',
        `measured_I=${measure.integrated}`, `measured_TP=${measure.truePeak}`,
        `measured_LRA=${measure.range}`, `measured_thresh=${measure.threshold}`, `offset=${measure.offset}`,
      ].join(':');
      const master = join(bundleDir, 'master.mp4');
      await processTool(videoTool, [
        '-hide_banner', '-nostdin', '-v', 'error', '-y', '-i', raw,
        '-map', '0:v:0', '-map', '0:a:0', '-c:v', 'copy', '-af', filter,
        '-c:a', 'aac', '-b:a', '256k', '-ar', String(SAMPLE_RATE), '-ac', '2',
        '-t', String(project.duration / FPS), '-movflags', '+faststart', master,
      ]);
      await rename(master, output);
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
