import {copyFile, cp, lstat, mkdir, readdir} from 'node:fs/promises';
import {basename, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const excluded = new Set(['node_modules', '.git', 'out', 'example', '__pycache__', '.env']);

async function initialize(args) {
  const kecil = args.length === 2 && args[1] === '--cakrawala';
  const panjang = kecil || (args.length === 2 && args[1] === '--observatorium');
  if (panjang) args.pop();
  const starter = fileURLToPath(new URL(panjang ? '../assets/observatorium/' : '../assets/starter/', import.meta.url));
  if (args.length !== 1 || args[0].startsWith('-')) {
    throw new Error('Pemakaian: node scripts/init.mjs <folder-proyek-baru> [--observatorium|--cakrawala]');
  }
  const destination = resolve(args[0]);
  const entry = await lstat(destination).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
    return null;
  });
  if (entry && (!entry.isDirectory() || (await readdir(destination)).length > 0)) {
    throw new Error('Pilih folder baru atau folder yang masih kosong.');
  }

  await mkdir(destination, {recursive: true});
  const include = (path) => {
    const name = basename(path);
    if (panjang && (['hasil', 'public', 'pribadi', 'my voice', '.modal.toml', '.venv', '.ruff_cache'].includes(name) || /\.(wav|m4a|mp4|mp3|webm|flac|ogg|mov|npz)$/i.test(name))) return false;
    return !excluded.has(name) && !name.startsWith('.env.');
  };
  for (const name of await readdir(starter)) {
    if (!include(name)) continue;
    await cp(join(starter, name), join(destination, name), {
      recursive: true,
      errorOnExist: true,
      force: false,
      filter: include,
    });
  }
  // Salin hanya berkas episode ke tujuan baru, setelah mesin dasar lengkap.
  if (kecil) {
    const episode = fileURLToPath(new URL('../assets/cakrawala/', import.meta.url));
    for (const name of await readdir(episode)) {
      if (!include(name)) continue;
      await cp(join(episode, name), join(destination, name), {
        recursive: true, force: true, filter: include,
      });
    }
  }
  await copyFile(new URL('../LICENSE', import.meta.url), join(destination, 'LICENSE'));
  console.log(destination);
  console.log('Di folder tersebut, jalankan npm ci lalu npm run studio.');
}

try {
  await initialize(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
