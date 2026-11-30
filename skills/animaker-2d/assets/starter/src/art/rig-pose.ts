export type Point = {x: number; y: number};
type Limb = {start: Point; joint: Point; end: Point};
export type Gesture = 'relaxed' | 'grip' | 'point' | 'open';

export type PoseInput = {
  x: number;
  ground: number;
  scale?: number;
  facing?: 1 | -1;
  walking?: {distance: number; progress: number};
  turn?: number;
  reach?: Point;
  reachWeight?: number;
  gesture?: Gesture;
  handAngle?: number;
  tilt?: number;
  crouch?: number;
};

export const soleOffset = 10;
const ankleY = -soleOffset;
const thigh = 46;
const shin = 42;
const legLength = thigh + shin;
const torsoLength = 63;
const footPositions = [-18, 18] as const;

const point = (x: number, y: number): Point => ({x, y});
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const mix = (start: number, end: number, progress: number) => start + (end - start) * progress;
const ease = (value: number) => value * value * (3 - 2 * value);
const radians = (degrees: number) => degrees * Math.PI / 180;
const forearmAngle = ({joint, end}: Limb) => Math.atan2(end.y - joint.y, end.x - joint.x);
const anchors: Record<Gesture, Point> = {
  relaxed: point(6, 0),
  grip: point(7, 0),
  point: point(21, -4),
  open: point(9, 0),
};

function mixAngle(start: number, end: number, weight: number) {
  const gap = end - start;
  return start + Math.atan2(Math.sin(gap), Math.cos(gap)) * weight;
}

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

function steps(distance: number, progress: number) {
  const count = Math.max(2, 2 * Math.ceil(Math.abs(distance) / 88));
  const current = Math.min(count - 1, Math.floor(progress * count));
  const phase = progress * count - current;
  const lift = Math.sin(Math.PI * phase) ** 2;
  const activity = distance ? ease(clamp(Math.min(progress * count * 2.8, (1 - progress) * count * 2), 0, 1)) : 0;
  const feet = footPositions.map((offset, index) => {
    const moving = Boolean(distance) && (current + 1) % 2 === index;
    const previous = current - (moving ? 2 : 1);
    const landing = (step: number) => offset + distance * Math.min((step + 2) / count, 1);
    const planted = previous < 0 ? offset : landing(previous);
    const x = moving ? mix(planted, landing(current), ease(phase)) : planted;
    return {
      ankle: point(x - distance * progress, ankleY - (moving ? lift * 14 : 0)),
      pitch: moving ? 26 * lift * Math.cos(Math.PI * phase) * Math.sign(distance) : 0,
    };
  });
  return {feet, activity, lift, swing: Math.sin(Math.PI * (current + phase)) * activity * Math.sign(distance)};
}

export function poseFor({
  x, ground, scale = 1, facing = 1, walking, turn, reach, reachWeight = 1,
  gesture = 'relaxed', handAngle, tilt = 0, crouch = 0,
}: PoseInput) {
  const progress = clamp(walking?.progress ?? 0, 0, 1);
  const distance = (walking?.distance ?? 0) / scale;
  const rootX = x + distance * progress * scale * facing;
  const weight = reach ? clamp(reachWeight, 0, 1) : 0;
  const {feet, activity, lift, swing} = steps(distance, progress);
  const torsoTurn = clamp(turn ?? mix(0.46 * weight, 1, activity), 0, 1);
  const hipWidth = mix(16, 10, torsoTurn);
  const hips = [-hipWidth, hipWidth] as const;
  const supportLength = legLength - mix(0.09, 0.32, activity);
  const pelvisFloor = Math.max(...feet.map(({ankle}, i) => {
    const spread = ankle.x - hips[i];
    return ankle.y - Math.sqrt(Math.max(0, supportLength ** 2 - spread ** 2));
  }));
  const hipHeight = ankleY - legLength + 0.09 + activity * (4.7 - 3 * lift) + clamp(crouch, 0, 58);
  const hip = point(0, Math.max(hipHeight, pelvisFloor));
  const lean = clamp(tilt + activity * 4 * Math.sign(distance), -43, 43);
  const angle = radians(lean);
  const shoulder = point(torsoLength * Math.sin(angle), hip.y - torsoLength * Math.cos(angle));
  const frontWidth = mix(31, 12, torsoTurn);
  const backWidth = mix(31, 18, torsoTurn);
  const frontSocket = point(shoulder.x + frontWidth * Math.cos(angle), shoulder.y + 6 + frontWidth * Math.sin(angle));
  const backSocket = point(shoulder.x - backWidth * Math.cos(angle), shoulder.y + 6 - backWidth * Math.sin(angle));
  const frontRest = point(frontSocket.x + 13 - 18 * swing, frontSocket.y + 62 - 3 * Math.abs(swing));
  const backRest = point(backSocket.x - 12 + 16 * swing, backSocket.y + 60 - 3 * Math.abs(swing));
  const restingArm = bend(frontSocket, frontRest, 33, 31, 1);
  const backArm = bend(backSocket, backRest, 32, 30, 1);
  const target = reach ? point((reach.x - rootX) / (scale * facing), (reach.y - ground) / scale) : frontRest;
  const requested = bend(frontSocket, target, 33, 31, 1);
  const handRotation = mixAngle(forearmAngle(restingArm), handAngle === undefined ? forearmAngle(requested) : radians(handAngle), weight);
  const anchor = point(mix(anchors.relaxed.x, anchors[gesture].x, weight), mix(0, anchors[gesture].y, weight));
  const offset = point(anchor.x * Math.cos(handRotation) - anchor.y * Math.sin(handRotation),
    anchor.x * Math.sin(handRotation) + anchor.y * Math.cos(handRotation));
  const wristTarget = point(mix(frontRest.x, target.x - offset.x, weight), mix(frontRest.y, target.y - offset.y, weight));
  const frontArm = bend(frontSocket, wristTarget, 33, 31, 1);
  const leftLeg = bend(point(hips[0], hip.y), feet[0].ankle, thigh, shin, -1);
  const rightLeg = bend(point(hips[1], hip.y), feet[1].ankle, thigh, shin, -1);
  const hand = point(rootX + facing * scale * (frontArm.end.x + offset.x), ground + scale * (frontArm.end.y + offset.y));
  return {
    rootX, ground, scale, facing, shoulder, hip, lean, torsoTurn, frontArm, backArm, leftLeg, rightLeg,
    feet, hand, handRotation, gesture, gestureWeight: weight,
  };
}

export type Pose = ReturnType<typeof poseFor>;
