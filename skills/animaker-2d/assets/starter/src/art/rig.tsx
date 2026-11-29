import {color} from './stage';
import {soleOffset} from './rig-pose';
import type {Gesture, Point, Pose} from './rig-pose';

export {poseFor} from './rig-pose';
export type {Gesture, PoseInput} from './rig-pose';

export type Costume = {jacket: string; lining: string; trouser: string; farTrouser?: string; scarf: string};
export type Actor = {
  skin: string;
  shade: string;
  hair: string;
  hairShape: 'wrap' | 'curls';
  costume: Costume;
};

export const mira: Actor = {
  skin: '#d59466', shade: '#ad644a', hair: '#292e35', hairShape: 'wrap',
  costume: {jacket: '#ba5545', lining: '#914235', trouser: '#325163', farTrouser: '#294552', scarf: '#f5be66'},
};

export const arif: Actor = {
  skin: '#a9684d', shade: '#86483c', hair: '#282938', hairShape: 'curls',
  costume: {jacket: '#3d7b7e', lining: '#2d5b64', trouser: '#3d5065', farTrouser: '#344557', scarf: '#e5b266'},
};

type Limb = Pose['frontArm'];
type Mood = 'curious' | 'smile' | 'surprised';

function Segment({from, to, top, tip, fill}: {from: Point; to: Point; top: number; tip: number; fill: string}) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy);
  const nx = -dy / length;
  const ny = dx / length;
  const edge = (p: Point, radius: number) => `${p.x + nx * radius} ${p.y + ny * radius}`;
  return <path fill={fill} d={`M${edge(from, top)}L${edge(to, tip)}A${tip} ${tip} 0 0 0 ${edge(to, -tip)}
    L${edge(from, -top)}A${top} ${top} 0 0 0 ${edge(from, top)}Z`} />;
}

const hands: Record<Gesture, number[][]> = {
  relaxed: [
    [0, -4, 3, -5, 5, -7], [7, -9, 10, -7, 9, -4], [11, -4, 14, -3, 14, -1],
    [17, 1, 15, 4, 12, 5], [10, 7, 7, 7, 5, 6], [2, 6, 0, 4, -3, 4],
  ],
  grip: [
    [0, -4, 3, -6, 6, -7], [9, -9, 12, -7, 12, -5], [16, -5, 17, -3, 17, 0],
    [18, 3, 16, 5, 13, 6], [11, 8, 7, 8, 5, 6], [2, 6, 0, 4, -3, 4],
  ],
  point: [
    [0, -4, 4, -6, 8, -6], [11, -7, 16, -6, 20, -6], [24, -6, 24, -2, 21, -2],
    [17, -2, 15, -2, 13, 0], [17, 3, 13, 9, 7, 7], [3, 7, 0, 4, -3, 4],
  ],
  open: [
    [0, -4, 3, -6, 5, -9], [8, -12, 11, -10, 10, -7], [13, -7, 19, -7, 19, -3],
    [22, -2, 21, 2, 18, 3], [16, 8, 10, 9, 6, 7], [3, 7, 0, 4, -3, 4],
  ],
};

function Hand({
  wrist, angle, gesture, weight, skin, shade,
}: {
  wrist: Point; angle: number; gesture: Gesture; weight: number; skin: string; shade: string;
}) {
  const outline = hands[gesture].map((curve, index) =>
    'C' + curve.map((coordinate, slot) => {
      const start = hands.relaxed[index][slot];
      return start + (coordinate - start) * weight;
    }).join(' '));
  return (
    <g transform={`translate(${wrist.x} ${wrist.y}) rotate(${angle * 180 / Math.PI})`}>
      <path d={`M-3 -4${outline.join('')}Z`} fill={skin} />
      {gesture === 'grip' && <path d="M4-4Q8-5 11-1Q12 1 10 2" stroke={shade} strokeWidth="1.45"
        strokeLinecap="round" fill="none" opacity={weight * 0.78} />}
    </g>
  );
}

function Arm({
  limb, sleeve, skin, shade, gesture = 'relaxed', weight = 0, angle,
}: {
  limb: Limb; sleeve: string; skin: string; shade: string; gesture?: Gesture; weight?: number; angle?: number;
}) {
  const {start, joint, end} = limb;
  const cuff = {x: start.x * 0.19 + joint.x * 0.81, y: start.y * 0.19 + joint.y * 0.81};
  return (
    <>
      <Segment from={cuff} to={joint} top={7.4} tip={7} fill={skin} />
      <Segment from={joint} to={end} top={7} tip={4.5} fill={skin} />
      <Segment from={start} to={cuff} top={9.4} tip={8.2} fill={sleeve} />
      <Hand wrist={end} angle={angle ?? Math.atan2(end.y - joint.y, end.x - joint.x)}
        gesture={gesture} weight={weight} skin={skin} shade={shade} />
    </>
  );
}

function Leg({limb, pitch, turn, trouser, near}: {limb: Limb; pitch: number; turn: number; trouser: string; near: boolean}) {
  const {start, joint, end} = limb;
  const toe = 11 + turn * (near ? 10 : 8);
  return (
    <>
      <Segment from={start} to={joint} top={11.5} tip={9} fill={trouser} />
      <Segment from={joint} to={end} top={9} tip={6.8} fill={trouser} />
      <g transform={`translate(${end.x} ${end.y}) rotate(${pitch})`}>
        <path d={`M-10 7V1Q-10-5-5-5h10q3 0 5 4L${toe - 3} 2q3 2 3 5q0 3-4 3H-5q-5 0-5-3Z`}
          fill={near ? color.ink : '#293b47'} />
        <path d={`M-9 7H${toe - 0.5}q0 3-4 3H-5q-3 0-4-3Z`} fill={near ? '#49434b' : '#354550'} />
      </g>
    </>
  );
}

function Face({
  actor, blink, gaze, down, mood, speech, turn,
}: {
  actor: Actor; blink: boolean; gaze: number; down: number; mood: Mood; speech: number; turn: number;
}) {
  const {skin, shade, hair, hairShape, costume} = actor;
  const brow = mood === 'surprised' ? -4 : 0;
  const temple = 38 - 10 * turn;
  const nose = 38 + 3 * turn;
  const jaw = 33 - 3 * turn;
  const chin = 12 * turn;
  const mouth = 18 * turn;
  const farEye = Math.max(0, 1 - (turn / 0.83) ** 1.5);
  const eyes = [{x: -16 + 31 * turn, width: 1}, {x: 17 + 12 * turn, width: farEye}];
  return (
    <>
      {hairShape === 'wrap' && <path d="M-30 0q-19 2-22 15-3 13 3 32 8-4 15-14 4-5 9-18Z" fill={hair} />}
      <ellipse cx={36 - 14 * turn} cy="12" rx={7 - 3 * turn} ry="8.5" fill={shade} />
      <path d={`M-37-7C-37-32-21-38 0-38C22-38 ${temple} -27 ${temple} -7
        Q${temple} -1 ${nose} 6Q${nose + 2 * turn} 10 ${jaw + 3} 12
        C${jaw + 4} 27 ${chin + 16} 38 ${chin} 38C-24 38-37 24-37 9Z`} fill={skin} />
      <g transform={`translate(${-2 * turn} 0) scale(${1 - turn * 0.17} 1)`}>
        {hairShape === 'wrap' ? (
          <>
            <path d="M-38 0c-6-23 8-42 33-43 22-2 42 7 44 31-14-5-22-10-29-17C-1-14-17-6-38 0Z" fill={hair} />
            <path d="M-39-10q24-4 49-22 11-7 21-4l6 9q-11-3-23 5Q-11-4-37 0Z" fill={costume.scarf} />
          </>
        ) : (
          <path d="M-37-5q-10-10-3-22 2-6 9-8 1-10 14-9 7-7 19-2 13-5 22 3 12 0 16 9
            10 12-1 28-12-3-22-16C4-14-8-15-17-19-22-10-28-8-37-5Z" fill={hair} />
        )}
      </g>
      <ellipse cx={-37 + 15 * turn} cy={12 + 2 * turn} rx={6 + 2 * turn} ry="9" fill={skin} />
      <path d={`M${-39 + 15 * turn} ${12 + 2 * turn}q3-3 5 1`} stroke={shade} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {hairShape === 'wrap' && <circle cx={-38 + 15 * turn} cy={18 + 2 * turn} r="2.8" fill={costume.scarf} />}
      {eyes.map(({x, width}, index) => (
        <g key={index} transform={`translate(${x} 0) scale(${width} 1)`}>
          <path d={`M-6 ${-6 + brow}q6-4 12-1`} fill="none" stroke={hair} strokeWidth="2.15" strokeLinecap="round" />
          {blink ? (
            <path d="M-4 3h8" fill="none" stroke={hair} strokeWidth="2.5" strokeLinecap="round" />
          ) : <ellipse cx={gaze * 2.2} cy={3 + down * 2} rx={3.1 - 0.35 * turn} ry="4.1" fill={hair} />}
        </g>
      ))}
      <ellipse cx={-25 + 34 * turn} cy="12" rx="4.9" ry="2.8" fill={shade} opacity="0.42" />
      <ellipse cx={26 + 3 * turn} cy="12" rx={4.9 * farEye} ry="2.8" fill={shade} opacity="0.42" />
      <g transform={`translate(${mouth} 0)`}>
        {speech > 0.12 || mood === 'surprised' ? (
          <ellipse cx="1" cy="21" rx={mood === 'surprised' ? 4 : 6} ry={2.3 + speech * 4.2} fill={hair} />
        ) : (
          <path d={mood === 'smile' ? 'M-6 19q7 8 16 0' : 'M-4 21q5 3 10-1'}
            fill="none" stroke={hair} strokeWidth="2.6" strokeLinecap="round" />
        )}
      </g>
    </>
  );
}

export function Character({
  actor, pose, frame, glance = 0, lookDown = 0, mood = 'curious', speech = 0,
}: {
  actor: Actor; pose: Pose; frame: number; glance?: number; lookDown?: number; mood?: Mood; speech?: number;
}) {
  const {costume, skin, shade} = actor;
  const {frontArm, backArm, shoulder, hip, leftLeg, rightLeg, lean, torsoTurn, feet} = pose;
  const gaze = Math.max(-1, Math.min(1, glance));
  const down = Math.max(-1, Math.min(1, lookDown));
  const blink = (frame + (actor.hairShape === 'wrap' ? 52 : 128)) % 241 < 6;
  const voice = Math.max(0, Math.min(1, speech));

  return (
    <g transform={`translate(${pose.rootX} ${pose.ground}) scale(${pose.scale * pose.facing} ${pose.scale})`}>
      {feet.map(({ankle}, index) => (
        <ellipse key={index} cx={ankle.x + 2} cy="0.6" rx="17" ry="3.8" fill={color.ink}
          opacity={Math.max(0.03, 0.17 + (ankle.y + soleOffset) * 0.009)} />
      ))}
      <Leg limb={leftLeg} pitch={feet[0].pitch} turn={torsoTurn} trouser={costume.farTrouser ?? costume.trouser} near={false} />
      <Leg limb={rightLeg} pitch={feet[1].pitch} turn={torsoTurn} trouser={costume.trouser} near />
      <Arm limb={backArm} sleeve={costume.lining} skin={shade} shade={color.ink} />
      <g transform={`translate(${hip.x} ${hip.y}) rotate(${lean}) scale(${1 - torsoTurn * 0.24} 1)`}>
        <path d="M-28-63q28-13 56 0 8 4 8 17L29-3q-1 8-10 8h-38q-9 0-10-8l-7-43q0-13 8-17Z"
          fill={costume.jacket} />
        <path d="M-29-11q30 8 58 0l-1 9q-2 6-8 7h-40q-8 0-9-8Z" fill={costume.lining} opacity="0.54" />
        <g transform={`translate(${7 * torsoTurn} 0)`}>
          <path d="M-11-78h22v18q-11 9-22 0Z" fill={skin} />
          <path d="M-16-61q16 8 32 0L13-52q-14 9-26 0Z" fill={costume.scarf} />
        </g>
      </g>
      <g transform={`translate(${shoulder.x + 5 * torsoTurn} ${shoulder.y - 39})
        rotate(${lean * 0.48 + gaze * 2.1 + down * 6})`}>
        <Face actor={actor} blink={blink} gaze={gaze} down={down} mood={mood} speech={voice} turn={torsoTurn} />
      </g>
      <Arm limb={frontArm} sleeve={costume.jacket} skin={skin} shade={shade}
        gesture={pose.gesture} weight={pose.gestureWeight} angle={pose.handRotation} />
    </g>
  );
}
