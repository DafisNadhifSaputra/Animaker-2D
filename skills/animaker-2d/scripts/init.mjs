import {copyFile, cp, lstat, mkdir, readdir} from 'node:fs/promises';
import {basename, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const starter = fileURLToPath(new URL('../assets/starter/', import.meta.url));
const excluded = new Set(['node_modules', '.git', 'out', 'example', '__pycache__', '.env']);

async function initialize(args) {
  if (args.length !== 1 || args[0].startsWith('-')) {
    throw new Error('Pemakaian: node scripts/init.mjs <folder-proyek-baru>');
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
