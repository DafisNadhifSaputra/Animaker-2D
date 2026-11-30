import {useCurrentFrame} from 'remotion';
import {Crowd} from './art/crowd';
import type {CrowdMember} from './art/crowd';
import {Character, poseFor} from './art/rig';
import {coastObserver, eratosthenes, riverObserver} from './art/ptolemaic-cast';
import {Staff} from './art/sets';
import {Display, Label, Stage, between, color, useShotTime} from './art/stage';

export const HEAD_TURN_CHECK_FRAMES = 270;
export const CROWD_CHECK_FRAMES = 240;

export function HeadTurnCheck() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const turn = between(t, 0.45, 2.4) * (1 - between(t, 2.8, 4.25));
  const down = between(t, 2.02, 2.55) * (1 - between(t, 2.95, 3.65));
  return (
    <Stage background={color.paper}>
      <path d="M0 0h800v900H0Z" fill="#f0d9ad" />
      <path d="M800 0h800v900H800Z" fill="#bdcfb0" />
      <Display x={800} y={126} size={64} anchor="middle">Gerak kepala</Display>
      <Label x={800} y={183} size={33} anchor="middle">Dari tampak depan ke samping</Label>
      <Character actor={eratosthenes} pose={poseFor({x: 440, ground: 1303, scale: 4.35})} frame={frame}
        headTurn={turn} glance={0.78 * turn} lookDown={0.66 * down} mood="smile" />
      <Character actor={riverObserver} pose={poseFor({x: 1160, ground: 1303, scale: 4.35, facing: -1})} frame={frame}
        headTurn={turn} glance={0.78 * turn} lookDown={0.52 * down} mood="curious" />
    </Stage>
  );
}

const linen = [
  ['#eee0c5', '#c3a583'], ['#d8c29c', '#b29877'], ['#c8c9a4', '#969a78'],
  ['#edd3a7', '#bca685'], ['#dcc6b2', '#ac9680'], ['#d5d0b4', '#a29b7d'],
];

const crowd = Array.from({length: 120}, (_, index): CrowdMember => {
  const row = Math.floor(index / 15);
  const col = index % 15;
  const x = 55 + 105 * col + (row % 2 ? 36 : 0) + (index * 37 % 31 - 15);
  const ground = 502 + 42 * row + (index * 41 % 23);
  const actor = index % 4 < 2 ? coastObserver : riverObserver;
  const [jacket, lining] = linen[(index + Math.floor(index / 3)) % linen.length];
  return {id: `person-${index}`, x, ground, scale: 0.29 + 0.026 * row + (index * 3 % 11) / 180,
    facing: x < 800 ? 1 : -1,
    actor: {...actor, costume: {...actor.costume, jacket, lining}}};
}).sort((a, b) => a.ground - b.ground);

export function CrowdCheck() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const introduce = between(t, 0.68, 2.1);
  const cast = crowd.map((person, index) => {
    const start = 1.35 + (index % 5) * 0.1 + (857 - person.ground) * 0.0009;
    const react = between(t, start, start + 0.49) * (1 - between(t, 2.8, 3.8));
    return {...person, headTilt: (index % 5 - 2) * 2.8 - 11 * react};
  });
  const guide = poseFor({x: 704, ground: 389, scale: 0.91, reach: {x: 756, y: 262},
    reachWeight: introduce, gesture: 'point', handAngle: -37, tilt: 7 * introduce});
  return (
    <Stage background="#ead8ac">
      <circle cx="1387" cy="142" r="73" fill="#f6bc6d" opacity=".8" />
      <path d="M0 328Q175 296 334 323t319-9q214-84 479-26t468-11v230H0Z" fill="#a4b49a" />
      <path d="M0 387q300-31 548-3 357-62 670-34t382-8v558H0Z" fill="#ddac79" />
      <path d="M405 376h762l103 70H314Z" fill="#c38962" />
      <path d="M584 316h438l44 74H542Z" fill="#edc394" />
      <path d="M542 390h524v27H542Z" fill="#9b6c52" />
      <path d="M831 329 945 352 957 364 831 337Z" fill="#96624f" opacity={0.4 + 0.32 * introduce} />
      <Staff top={{x: 831, y: 216}} bottom={{x: 831, y: 328}} />
      <Character actor={coastObserver} pose={guide} frame={frame} headTurn={0.86}
        glance={0.7} lookDown={0.33 * introduce} />
      <Crowd members={cast} />
    </Stage>
  );
}
