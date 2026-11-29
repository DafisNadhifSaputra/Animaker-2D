import type {ReactNode} from 'react';
import {Easing, interpolate, spring, useVideoConfig} from 'remotion';

export const STAGE_W = 1600;
export const STAGE_H = 900;

export const color = {
  ink: '#182f38',
  deep: '#142c37',
  night: '#193743',
  ocean: '#2a6671',
  sea: '#5f9b96',
  mint: '#add2bb',
  mist: '#dbe8cb',
  paper: '#f6ebcd',
  light: '#fff4da',
  sand: '#e7bd87',
  ochre: '#dc9862',
  rust: '#a8513d',
  coral: '#f18b65',
  sun: '#ffd176',
  wood: '#583a34',
};

export type Point = {x: number; y: number};

export function between(at: number, start: number, end: number) {
  return interpolate(at, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
}

export function mix(start: number, end: number, progress: number) {
  return start + (end - start) * progress;
}

export function pointAt(center: Point, radius: number, angle: number): Point {
  return {x: center.x + radius * Math.cos(angle), y: center.y + radius * Math.sin(angle)};
}

export function arcPath(center: Point, radius: number, from: number, to: number) {
  const start = pointAt(center, radius, from);
  const end = pointAt(center, radius, to);
  const distance = Math.abs(to - from);
  return `M${start.x} ${start.y} A${radius} ${radius} 0 ${distance > Math.PI ? 1 : 0} ${to > from ? 1 : 0} ${end.x} ${end.y}`;
}

export function vignetteSpring(frame: number, at: number) {
  return spring({
    fps: 60,
    frame: frame - at,
    config: {damping: 20, stiffness: 117, mass: 0.86, overshootClamping: true},
  });
}

export function Stage({background = color.paper, children}: {background?: string; children: ReactNode}) {
  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${STAGE_W} ${STAGE_H}`} role="img" fontFamily="DM Sans Variable, sans-serif">
      <rect width={STAGE_W} height={STAGE_H} fill={background} />
      {children}
    </svg>
  );
}

export type CameraPose = {x: number; y: number; zoom: number};
export const centerCamera = {x: 800, y: 450, zoom: 1};

export function cameraBetween(from: CameraPose, to: CameraPose, progress: number): CameraPose {
  return {x: mix(from.x, to.x, progress), y: mix(from.y, to.y, progress), zoom: mix(from.zoom, to.zoom, progress)};
}

export function Camera({
  pose, depth = 1, children,
}: {
  pose: CameraPose; depth?: number; children: ReactNode;
}) {
  const zoom = mix(1, pose.zoom, depth);
  const x = mix(centerCamera.x, pose.x, depth);
  const y = mix(centerCamera.y, pose.y, depth);
  return <g transform={`translate(800 450) scale(${zoom}) translate(${-x} ${-y})`}>{children}</g>;
}

export function Display({
  x, y, size = 70, fill = color.ink, anchor = 'start', children,
}: {
  x: number; y: number; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; children: ReactNode;
}) {
  return (
    <text x={x} y={y} fill={fill} fontSize={size} fontWeight={740} letterSpacing={-0.035 * size}
      fontFamily="Bricolage Grotesque Variable, sans-serif" textAnchor={anchor}>
      {children}
    </text>
  );
}

export function Label({
  x, y, size = 30, fill = color.ink, anchor = 'start', strong = false, children,
}: {
  x: number; y: number; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end';
  strong?: boolean; children: ReactNode;
}) {
  return <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={strong ? 700 : 520}>{children}</text>;
}

export function Line({
  from, to, fill = color.ink, width = 4, reveal = 1, dashed = false, opacity = 1,
}: {
  from: Point; to: Point; fill?: string; width?: number; reveal?: number; dashed?: boolean; opacity?: number;
}) {
  return (
    <line x1={from.x} y1={from.y} x2={mix(from.x, to.x, reveal)} y2={mix(from.y, to.y, reveal)}
      stroke={fill} strokeWidth={width} strokeDasharray={dashed ? '7 11' : undefined} strokeLinecap="round" opacity={opacity} />
  );
}

export function Trace({
  d, fill = color.coral, reveal = 1, width = 5, opacity = 1,
}: {
  d: string; fill?: string; reveal?: number; width?: number; opacity?: number;
}) {
  return <path d={d} fill="none" stroke={fill} strokeWidth={width} strokeLinecap="round"
    pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - reveal} opacity={reveal === 0 ? 0 : opacity} />;
}

export function Mark({point, fill = color.coral, size = 12}: {point: Point; fill?: string; size?: number}) {
  return <circle cx={point.x} cy={point.y} r={size} fill={fill} stroke={color.light} strokeWidth={3} />;
}

export function Texture({id, fill, opacity = 0.14}: {id: string; fill: string; opacity?: number}) {
  return (
    <>
      <defs>
        <pattern id={id} width="43" height="39" patternUnits="userSpaceOnUse">
          <path d="M3 4h2m13 19h3m11-15h1M9 33h2m22-4h3m-19-13h1" fill="none" stroke={fill}
            strokeWidth="1.5" strokeLinecap="round" />
        </pattern>
      </defs>
      <rect x="-300" y="-200" width="2200" height="1300" fill={`url(#${id})`} opacity={opacity} pointerEvents="none" />
    </>
  );
}

export function useShotTime(frame: number) {
  return frame / useVideoConfig().fps;
}
