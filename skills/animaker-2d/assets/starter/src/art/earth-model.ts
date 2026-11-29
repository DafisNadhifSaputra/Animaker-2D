import type {Point} from './rig-pose';

export const exampleArcKm = 800;
export const fullTurn = 360;
export const arcCount = 50;
export const exampleAngle = fullTurn / arcCount;
export const exampleCircumferenceKm = arcCount * exampleArcKm;
export const north = -Math.PI / 2;
export const radians = (degrees: number) => degrees * Math.PI / 180;
export const numberId = new Intl.NumberFormat('id-ID', {maximumFractionDigits: 2});
export const exampleShadowCm = 100 * Math.tan(radians(exampleAngle));
export const practiceAngle = 10;
export const practiceArcKm = 1000;
export const practiceCount = fullTurn / practiceAngle;
export const practiceCircumferenceKm = practiceCount * practiceArcKm;

export function rayAtHeight(top: Point, y: number, zenithDegrees: number): Point {
  return {x: top.x + (y - top.y) * Math.tan(radians(zenithDegrees)), y};
}

export function tangentShadow(top: Point, base: Point, tilt: number): Point {
  return {x: top.x, y: base.y + (base.x - top.x) * Math.tan(tilt)};
}
