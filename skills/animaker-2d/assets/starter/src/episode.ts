import {z} from 'zod';

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const SAMPLE_RATE = 48_000;

const id = z.string().regex(/^[a-z][a-z0-9-]*$/);
const frame = z.number().int().min(0);
const text = z.string().trim().min(1);
const mediaPath = z.string().regex(/^[a-zA-Z0-9][-a-zA-Z0-9_]*(\/[a-zA-Z0-9][-a-zA-Z0-9_]*)*\.wav$/);
const source = z.object({id, title: text, url: z.url({protocol: /^https?$/})});
const claim = z.object({id, text, sources: z.array(id).min(1)});
const line = z.object({id, spoken: text, caption: text, claims: z.array(id)});
const cue = z.object({line: id, start: frame, end: frame});
const beat = z.object({
  at: frame,
  kind: z.enum(['aksi', 'reaksi', 'demonstrasi', 'fokus', 'diagram', 'teks', 'dekorasi']),
  attention: text,
  change: text,
  trigger: text,
  cue: id.optional(),
  holdReason: text.optional(),
});
const shot = z.object({
  id,
  scene: id,
  frames: frame.min(1),
  focus: text,
  camera: text,
  beats: z.array(beat).min(1),
});

export const episodeSchema = z.object({
  id,
  title: text,
  question: text,
  voice: mediaPath,
  bed: mediaPath.optional(),
  audioRights: z.array(z.object({path: mediaPath, origin: text, permission: text})),
  sources: z.array(source),
  claims: z.array(claim),
  script: z.array(line),
  cues: z.array(cue),
  shots: z.array(shot).min(1),
});

export type Episode = z.infer<typeof episodeSchema>;
export type IndexedShot = Episode['shots'][number] & {from: number; end: number};
export type IndexedBeat = Episode['shots'][number]['beats'][number] & {frame: number; shot: string};

export function compileTimeline(shots: Episode['shots']): IndexedShot[] {
  let from = 0;
  return shots.map((shot) => {
    const indexed = {...shot, from, end: from + shot.frames};
    from = indexed.end;
    return indexed;
  });
}

export function listBeats(timeline: IndexedShot[]): IndexedBeat[] {
  return timeline.flatMap(({from, beats, id}) =>
    beats.map((beat) => ({...beat, frame: from + beat.at, shot: id})),
  );
}

export function checkEpisode(episode: Episode, sceneIds?: Iterable<string>) {
  const errors: string[] = [];
  const warnings: string[] = [];
  const scenes = sceneIds ? new Set(sceneIds) : undefined;
  for (const [name, items] of [
    ['sumber', episode.sources],
    ['klaim', episode.claims],
    ['naskah', episode.script],
    ['shot', episode.shots],
  ] as const) {
    if (new Set(items.map((item) => item.id)).size < items.length) {
      errors.push(`ID ${name} harus unik.`);
    }
  }

  const sourceIds = new Set(episode.sources.map((item) => item.id));
  const claimIds = new Set(episode.claims.map((item) => item.id));
  const lineIds = new Set(episode.script.map((item) => item.id));
  for (const item of episode.claims) {
    if (item.sources.some((ref) => !sourceIds.has(ref))) errors.push(`Sumber klaim ${item.id} belum tercatat.`);
  }
  for (const item of episode.script) {
    if (item.claims.some((ref) => !claimIds.has(ref))) errors.push(`Klaim untuk baris ${item.id} belum tercatat.`);
  }

  const timeline = compileTimeline(episode.shots);
  const duration = timeline.at(-1)?.end ?? 0;
  let lastCueEnd = 0;
  const cuesByLine = new Map<string, Episode['cues'][number]>();
  for (const cue of episode.cues) {
    if (!lineIds.has(cue.line)) errors.push(`Cue ${cue.line} tidak memiliki baris naskah.`);
    if (cuesByLine.has(cue.line)) errors.push(`Cue ${cue.line} duplikat. Pecah baris dengan ID yang berbeda.`);
    if (cue.start < lastCueEnd || cue.end <= cue.start || cue.end > duration) {
      errors.push(`Cue ${cue.line} tumpang-tindih, berurutan terbalik, atau keluar dari linimasa.`);
    }
    cuesByLine.set(cue.line, cue);
    lastCueEnd = cue.end;
  }
  if (episode.script.some((item) => !cuesByLine.has(item.id))) errors.push('Ada baris naskah tanpa cue takarir.');
  for (const path of [episode.voice, episode.bed].filter(Boolean)) {
    if (!episode.audioRights.some((entry) => entry.path === path)) errors.push(`Hak pakai audio ${path} belum dicatat.`);
  }

  for (const current of timeline) {
    if (scenes && !scenes.has(current.scene)) errors.push(`Scene ${current.scene} belum terdaftar.`);
    let lastBeat = -1;
    for (const beat of current.beats) {
      if (beat.at <= lastBeat || beat.at >= current.frames) {
        errors.push(`Beat ${current.id} di frame ${beat.at} duplikat, tidak urut, atau keluar dari shot.`);
      }
      if (beat.cue) {
        const cue = cuesByLine.get(beat.cue);
        const at = current.from + beat.at;
        if (!cue || at < cue.start || at >= cue.end) {
          errors.push(`Beat ${current.id} di frame ${at} berada di luar cue ${beat.cue}.`);
        }
      }
      lastBeat = beat.at;
    }
    if (current.beats.every((beat) => beat.kind === 'teks' || beat.kind === 'dekorasi')) {
      errors.push(`Shot ${current.id} hanya berisi beat teks/dekorasi. Tambahkan perubahan yang menjelaskan gagasan.`);
    }
  }

  const meaningful = listBeats(timeline).filter((beat) => beat.kind !== 'teks' && beat.kind !== 'dekorasi');
  if ((meaningful[0]?.frame ?? duration) > 4 * FPS) errors.push('Beat pembuka muncul setelah detik keempat.');
  meaningful.forEach((beat, index) => {
    const next = meaningful[index + 1];
    const gap = (next?.frame ?? duration) - beat.frame;
    if (gap > 4 * FPS && !beat.holdReason) {
      errors.push(`Jeda ${(gap / FPS).toFixed(1)} detik setelah frame ${beat.frame} perlu aksi atau alasan tahan.`);
    }
    if (next && gap < 2 * FPS) {
      warnings.push(`Dua beat berjarak ${(gap / FPS).toFixed(1)} detik di frame ${beat.frame}. Cek keterbacaan.`);
    }
  });
  return {errors, warnings, timeline, duration};
}
