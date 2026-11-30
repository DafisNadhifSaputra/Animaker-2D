import {useId} from 'react';
import type {CSSProperties} from 'react';
import type {Actor} from './rig';

export type CrowdMember = {
  id: string;
  actor: Actor;
  x: number;
  ground: number;
  scale: number;
  facing: -1 | 1;
  headTilt?: number;
};

type MemberColors = CSSProperties & {
  '--crowd-skin': string;
  '--crowd-hair': string;
  '--crowd-shirt': string;
  '--crowd-sleeve': string;
  '--crowd-trousers': string;
  '--crowd-scarf': string;
};

export function Crowd({members}: {members: readonly CrowdMember[]}) {
  const id = useId();
  const body = `${id}-body`;
  const linenBody = `${id}-linen-body`;
  const head = `${id}-head`;
  const wrap = `${id}-wrap`;
  const curls = `${id}-curls`;
  const knot = `${id}-knot`;
  return (
    <g>
      <defs>
        <g id={body}>
          <ellipse rx="34" ry="5" fill="#433d3a" opacity=".22" />
          <path d="M-24-78h46l-2 74H1L-1-45-7-4h-17Z" fill="var(--crowd-trousers)" />
          <path d="M-26-9h20l5 6v3h-26zM0-9h20l9 6v3H0Z" fill="#303c46" />
          <path d="M-23-128l-17 51 12 5 19-44" fill="var(--crowd-sleeve)" />
          <path d="M-32-124Q-30-144 0-145q29 0 32 20l-7 55h-50Z" fill="var(--crowd-shirt)" />
          <path d="M22-119l11-3 11 44-12 6Z" fill="var(--crowd-sleeve)" />
          <path d="M-12-155h22v17h-22Z" fill="var(--crowd-skin)" />
          <path d="M-13-139q13 8 25 0l-2 10h-21Z" fill="var(--crowd-scarf)" />
        </g>
        <g id={linenBody}>
          <ellipse rx="31" ry="4" fill="#433d3a" opacity=".17" />
          <path d="M-21-66h14l-5 62h-12Zm24 0h15l1 62H6Z" fill="var(--crowd-skin)" />
          <path d="M-24-5h14l7 3v2h-21Zm29 0h15l7 3v2H5Z" fill="var(--crowd-trousers)" />
          <path d="M-27-127l-12 50 10 4 17-49m34 0 10-3 12 48-10 4Z" fill="var(--crowd-skin)" />
          <path d="M-29-128q3-16 28-17 29 2 31 16l-8 39 9 35q-29 7-62 0l8-35Z" fill="var(--crowd-shirt)" />
          <path d="M-26-96q23 4 50 0v6q-26 4-49 0Z" fill="var(--crowd-scarf)" />
          <path d="M-12-155h22v19l-9 6-13-6Z" fill="var(--crowd-skin)" />
        </g>
        <g id={head}>
          <path d="M-30-189q0-32 30-32 29 0 30 28 4 2 6 7l-7 3q-6 22-28 22-31 0-31-28Z" fill="var(--crowd-skin)" />
          <ellipse cx="13" cy="-190" rx="2.7" ry="3.8" fill="var(--crowd-hair)" />
        </g>
        <g id={wrap}>
          <path d="M-29-194q-19 8-17 32 16-4 20-19Z" fill="var(--crowd-hair)" />
          <path d="M-32-188q-8-28 18-36 27-7 44 15-12 3-23-6-13 17-39 27Z" fill="var(--crowd-hair)" />
          <path d="M-34-200q20-2 39-18 11-7 18-1l4 5q-11-3-20 4-14 13-40 17Z" fill="var(--crowd-scarf)" />
        </g>
        <path id={curls} d="M-30-190q-12-14 0-24 3-13 19-12 8-8 20-2 12-3 19 9 11 4 6 16
          -14-2-22-10-11 10-23 5-5 10-19 18Z" fill="var(--crowd-hair)" />
        <path id={knot} d="M-31-198q-23 9-15 26 7 9 20-7-2-2-3-9 27-2 37-21 11 8 24 5-19-27-45-20-17 6-18 26Z"
          fill="var(--crowd-hair)" />
      </defs>
      {members.map(({id: memberId, actor, x, ground, scale, facing, headTilt = 0}) => {
        const {costume} = actor;
        const linen = 'sandal' in costume;
        const hairstyle = {wrap, curls, knot}[actor.hairShape];
        const palette: MemberColors = {
          '--crowd-skin': actor.skin,
          '--crowd-hair': actor.hair,
          '--crowd-shirt': costume.jacket,
          '--crowd-sleeve': costume.lining,
          '--crowd-trousers': linen ? costume.sandal : costume.trouser,
          '--crowd-scarf': costume.scarf,
        };
        return (
          <g key={memberId} transform={`translate(${x} ${ground}) scale(${scale * facing} ${scale})`} style={palette}>
            <use href={`#${linen ? linenBody : body}`} />
            <g transform={`rotate(${headTilt} 0 -150)`}>
              <use href={`#${head}`} />
              <use href={`#${hairstyle}`} />
            </g>
          </g>
        );
      })}
    </g>
  );
}
