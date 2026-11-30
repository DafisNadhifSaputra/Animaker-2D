export function bedGain(frames: readonly number[], frame: number) {
  let speech = 0;
  for (let offset = -14; offset <= 5; offset++) {
    const weight = offset < 0 ? 1 + offset / 14 : 1 - offset / 5;
    speech = Math.max(speech, weight * (frames[frame + offset] ?? 0));
  }
  return 0.74 - 0.34 * Math.min(1, 1.55 * speech);
}
