import {FPS} from './episode.ts';
import type {Episode} from './episode.ts';

export function splitCaption(text: string, limit = 42): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (current && current.length + word.length + 1 > limit) {
      lines.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  return [...lines, current].filter(Boolean);
}

export function timestamp(frame: number, separator = ','): string {
  const ms = Math.round(frame * 1000 / FPS);
  const fields = [Math.floor(ms / 3_600_000), Math.floor(ms / 60_000) % 60, Math.floor(ms / 1000) % 60];
  return fields.map((value) => String(value).padStart(2, '0')).join(':') +
    separator + String(ms % 1000).padStart(3, '0');
}

export function createSrt(episode: Episode): string {
  const captions = new Map(episode.script.map((line) => [line.id, line.caption]));
  return episode.cues.map((cue, index) => {
    const text = splitCaption(captions.get(cue.line) ?? '').join('\n');
    return `${index + 1}\n${timestamp(cue.start)} --> ${timestamp(cue.end)}\n${text}\n`;
  }).join('\n');
}
