export type Point = {x: number; y: number};
type Limb = {start: Point; joint: Point; end: Point};

export type PoseInput = {
  x: number;
  ground: number;
  scale?: number;
  facing?: 1 | -1;
  walking?: {distance: number; progress: number};
  reach?: Point;
  reachWeight?: number;
  tilt?: number;
  crouch?: number;
};

const ankleY = -7;
const legLength = 100;
const torsoLength = 63;
const footPositions = [-15, 15] as const;

const point = (x: number, y: number): Point => ({x, y});
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const mix = (start: number, end: number, progress: number) => start + (end - start) * progress;

function bend(start: Point, target: Point, upper: number, lower: number, side: 1 | -1): Limb {
  const dx = target.x - start.x;
  const dy = target.y - start.y;
  const length = Math.hypot(dx, dy);
  const distance = clamp(length, Math.abs(upper - lower) + 0.001, upper + lower);
  const direction = length > 0 ? point(dx / length, dy / length) : point(1, 0);
  const along = (distance * distance + upper * upper - lower * lower) / (2 * distance);
  const outward = Math.sqrt(Math.max(0, upper * upper - along * along)) * side;
  return {
    start,
    joint: point(start.x + direction.x * along - direction.y * outward, start.y + direction.y * along + direction.x * outward),
    end: point(start.x + direction.x * distance, start.y + direction.y * distance),
  };
}

function steps(distance: number, travel: number, progress: number) {
  const count = Math.max(2, 2 * Math.ceil(Math.abs(distance) / 64));
  const current = Math.min(count - 1, Math.floor(progress * count));
  const phase = progress * count - current;
  const swing = phase * phase * (3 - 2 * phase);
  return footPositions.map((offset, index) => {
    const moving = current % 2 === index;
    const previous = current - (moving ? 2 : 1);
    const landing = (step: number) => offset + distance * clamp((step + 2) / count, 0, 1);
    const planted = previous < 0 ? offset : landing(previous);
    const x = moving ? mix(planted, landing(current), swing) : planted;
    return point(x - travel, ankleY - (moving ? Math.sin(Math.PI * phase) ** 2 * 13 : 0));
  });
}

export function poseFor({
  x, ground, scale = 1, facing = 1, walking, reach, reachWeight = 1, tilt = 0, crouch = 0,
}: PoseInput) {
  const progress = clamp(walking?.progress ?? 0, 0, 1);
  const distance = (walking?.distance ?? 0) / scale;
  const travel = distance * progress;
  const rootX = x + travel * scale * facing;
  const feet = distance
    ? steps(distance, travel, progress)
    : footPositions.map((offset) => point(offset, ankleY));
  const pelvisFloor = Math.max(...feet.map((foot, i) => {
    const spread = foot.x - footPositions[i];
    return foot.y - Math.sqrt(Math.max(0, legLength ** 2 - spread ** 2));
  }));
  const hip = point(0, Math.max(ankleY - legLength + clamp(crouch, 0, 14), pelvisFloor));
  const lean = clamp(tilt, -14, 14);
  const angle = lean * Math.PI / 180;
  const shoulder = point(torsoLength * Math.sin(angle), hip.y - torsoLength * Math.cos(angle));
  const frontSocket = point(shoulder.x + 25 * Math.cos(angle), shoulder.y + 6 + 25 * Math.sin(angle));
  const backSocket = point(shoulder.x - 25 * Math.cos(angle), shoulder.y + 6 - 25 * Math.sin(angle));
  const swing = distance ? 10 * Math.sin(progress * Math.PI * 8) : 0;
  const frontRest = point(frontSocket.x + 6 + swing, frontSocket.y + 67);
  const backRest = point(backSocket.x - 6 - swing, backSocket.y + 66);
  const weight = clamp(reachWeight, 0, 1);
  const near = reach
    ? point(mix(frontRest.x, (reach.x - rootX) / (scale * facing), weight), mix(frontRest.y, (reach.y - ground) / scale, weight))
    : frontRest;
  const frontArm = bend(frontSocket, near, 34, 37, 1);
  const backArm = bend(backSocket, backRest, 33, 35, 1);
  const leftLeg = bend(point(footPositions[0], hip.y), feet[0], 50, 50, -1);
  const rightLeg = bend(point(footPositions[1], hip.y), feet[1], 50, 50, -1);
  const hand = point(rootX + facing * scale * frontArm.end.x, ground + scale * frontArm.end.y);
  return {rootX, ground, scale, facing, shoulder, hip, lean, frontArm, backArm, leftLeg, rightLeg, hand};
}

export type Pose = ReturnType<typeof poseFor>;
