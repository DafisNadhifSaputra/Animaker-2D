const profileAngle = Math.PI / 2;
const eyeSeparation = 0.43;

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const smooth = (value: number) => value * value * (3 - 2 * value);
const range = (value: number, start: number, end: number) => smooth(clamp((value - start) / (end - start), 0, 1));

export function faceGeometry(turn: number, glance = 0, down = 0) {
  const view = clamp(turn, 0, 1);
  const yaw = view * profileAngle;
  const forward = Math.sin(yaw);
  const look = clamp(glance, -1, 1);
  const eyeY = 1.8 + 1.7 * clamp(down, -1, 1);
  const eye = (offset: number) => {
    const angle = yaw + offset;
    const depth = Math.max(0, Math.cos(angle));
    return {
      x: 28 * Math.sin(angle) + (1.4 * look * depth),
      y: eyeY,
      width: 0.65 + 0.35 * depth,
      visible: range(depth, 0.13, 0.39),
    };
  };
  const eyes = [eye(-eyeSeparation), eye(eyeSeparation)] as const;
  const forehead = 35 - 1.8 * forward;
  const nose = 5.5 * range(view, 0.76, 1);
  const jaw = 33 - 1.2 * forward;
  const chin = 10 * forward;
  const ear = -34 + 23 * forward;
  return {
    forward,
    eyes,
    nose,
    mouthX: 21 * forward,
    mouthWidth: 1 - 0.27 * forward,
    nearEarX: ear,
    farEarVisibility: 1 - range(view, 0.06, 0.42),
    outline: `M-35-3C-35-27-22-40 0-40C21-40 ${forehead}-26 ${forehead}-5
      C${forehead}-1 ${forehead + nose} 2 ${forehead + nose} 6
      Q${forehead + nose} 10 ${jaw} 12
      C${jaw} 28 ${chin + 16} 38 ${chin} 38C-20 38-35 23-35-3Z`,
  };
}
