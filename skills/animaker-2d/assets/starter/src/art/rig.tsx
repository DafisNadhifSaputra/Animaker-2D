import {useId} from 'react';
import {color} from './stage';
import {faceGeometry} from './rig-face';
import {soleOffset} from './rig-pose';
import type {Gesture, Point, Pose} from './rig-pose';

export {poseFor} from './rig-pose';
export type {Gesture, PoseInput} from './rig-pose';

export type Costume = {jacket: string; lining: string; scarf: string} & (
  {cut?: 'tailored'; trouser: string; farTrouser?: string} |
  {cut: 'linen-tunic' | 'linen-wrap'; sandal: string}
);
export type Actor = {
  skin: string;
  shade: string;
  hair: string;
  hairShape: 'wrap' | 'curls' | 'knot';
  beard?: string;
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
  limb, sleeve, skin, shade, coverage, gesture = 'relaxed', weight = 0, angle,
}: {
  limb: Limb; sleeve: string; skin: string; shade: string; coverage: number;
  gesture?: Gesture; weight?: number; angle?: number;
}) {
  const {start, joint, end} = limb;
  const cuff = {x: start.x + (joint.x - start.x) * coverage, y: start.y + (joint.y - start.y) * coverage};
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

function Leg({limb, pitch, turn, fill, sandal, near}: {
  limb: Limb; pitch: number; turn: number; fill: string; sandal?: string; near: boolean;
}) {
  const {start, joint, end} = limb;
  const toe = 11 + turn * (near ? 10 : 8);
  return (
    <>
      <Segment from={start} to={joint} top={11.5} tip={9} fill={fill} />
      <Segment from={joint} to={end} top={9} tip={6.8} fill={fill} />
      <g transform={`translate(${end.x} ${end.y}) rotate(${pitch})`}>
        <path d={`M-10 7V1Q-10-5-5-5h10q3 0 5 4L${toe - 3} 2q3 2 3 5q0 3-4 3H-5q-5 0-5-3Z`}
          fill={sandal ? fill : near ? color.ink : '#293b47'} />
        {sandal && <path d={`M-8 5Q-4-3 2-4M${toe - 7} 1l-3 6`}
          fill="none" stroke={sandal} strokeWidth="2.8" strokeLinecap="round" />}
        <path d={`M-9 7H${toe - 0.5}q0 3-4 3H-5q-3 0-4-3Z`}
          fill={sandal ?? (near ? '#49434b' : '#354550')} />
      </g>
    </>
  );
}

function Face({
  actor, blink, gaze, down, mood, reaction, speech, turn,
}: {
  actor: Actor; blink: number; gaze: number; down: number; mood: Mood; reaction: number;
  speech: number; turn: number;
}) {
  const {skin, shade, hair, hairShape, costume} = actor;
  const faceMask = `${useId()}-face`;
  const face = faceGeometry(turn, gaze, down);
  const smile = mood === 'smile' ? reaction : 0;
  const surprise = mood === 'surprised' ? reaction : 0;
  const opening = Math.max(surprise, speech);
  return (
    <>
      {hairShape === 'wrap' && <path d="M-27-6C-50-5-55 21-48 35q17-4 24-24Z" fill={hair} />}
      {hairShape === 'knot' && <ellipse cx={-29 - 8 * face.forward} cy="3" rx="13" ry="14" fill={hair} />}
      {face.farEarVisibility > 0 && <ellipse cx="33" cy="9" rx="7" ry="8" fill={skin} opacity={face.farEarVisibility} />}
      <path d={face.outline} fill={skin} />
      <g transform={`translate(${-2.5 * face.forward} 0) scale(${1 - face.forward * 0.067} 1)`}>
        {hairShape !== 'curls' ? (
          <>
            <path d="M-36-3C-44-25-26-45-5-45 14-46 35-38 38-16q-14-2-27-12C-3-14-21-7-36-3Z" fill={hair} />
            {hairShape === 'wrap' && <path d="M-38-15q25-3 48-21 11-6 20-3l6 8q-11-1-22 6Q-10-7-36-5Z"
              fill={costume.scarf} />}
          </>
        ) : (
          <path d="M-36-5q-13-10-4-24 3-8 12-9 7-13 22-8 12-7 20 0 14-3 21 8 12 5 6 22
            -9-2-15-9Q13-14 1-24-10-16-19-22-24-10-36-5Z" fill={hair} />
        )}
      </g>
      <ellipse cx={face.nearEarX} cy="9" rx="7" ry="8" fill={skin} />
      {face.forward > 0.15 && <path d="M0-3q-4 2 0 6" fill="none" stroke={shade} strokeWidth="1.5"
        transform={`translate(${face.nearEarX} 9)`} opacity={face.forward * 0.53} />}
      {face.eyes.map(({x, y, width, visible}, index) => visible > 0 && (
        <g key={index} transform={`translate(${x} ${y}) scale(${width} 1)`} opacity={visible}>
          <ellipse rx="3.35" ry={(4.1 + 0.8 * surprise) * (1 - 0.75 * blink)} fill={hair} />
        </g>
      ))}
      {actor.beard && (
        <>
          <defs><clipPath id={faceMask}><path d={face.outline} /></clipPath></defs>
          <path d={`M-36 7Q-25 19 ${face.mouthX - 8} 19Q${face.mouthX} 13 ${face.mouthX + 8} 18
            Q${31 + face.forward * 2} 16 37 8V40H-38Z`} fill={actor.beard} clipPath={`url(#${faceMask})`} />
        </>
      )}
      <g transform={`translate(${face.mouthX} 21) scale(${face.mouthWidth} 1)`}>
        <ellipse rx={4 + 2 * speech} ry={1.3 + opening * 4.2} fill={hair} opacity={opening} />
        <path d={`M${-4 - smile * 2} ${-1 - smile}q${4 + smile * 2} ${3 + 5 * smile} ${8 + smile * 4} 0`}
          fill="none" stroke={actor.beard ? '#f2c7a2' : hair} strokeWidth="2.6" strokeLinecap="round" opacity={1 - opening} />
      </g>
    </>
  );
}

export function Character({
  actor, pose, frame, glance = 0, lookDown = 0, headTurn, mood = 'curious', reaction = 1, speech = 0,
}: {
  actor: Actor; pose: Pose; frame: number;
  glance?: number; lookDown?: number; headTurn?: number; mood?: Mood; reaction?: number; speech?: number;
}) {
  const {costume, skin, shade} = actor;
  const {frontArm, backArm, shoulder, hip, leftLeg, rightLeg, lean, torsoTurn, feet} = pose;
  const gaze = Math.max(-1, Math.min(1, glance));
  const down = Math.max(-1, Math.min(1, lookDown));
  const turn = headTurn ?? (torsoTurn + (1 - torsoTurn) * 0.19 * Math.max(0, gaze));
  const blinkPhase = (frame + (actor.hairShape === 'curls' ? 128 : 52)) % 241;
  const blink = blinkPhase < 8 ? Math.sin(Math.PI * blinkPhase / 8) ** 2 : 0;
  const voice = Math.max(0, Math.min(1, speech));
  const linen = 'sandal' in costume;
  const coverage = costume.cut === 'linen-wrap' ? 0.12 : linen ? 0.35 : 0.81;
  const hem = (rightLeg.joint.x - leftLeg.joint.x) * 0.11;

  return (
    <g transform={`translate(${pose.rootX} ${pose.ground}) scale(${pose.scale * pose.facing} ${pose.scale})`}>
      {feet.map(({ankle}, index) => (
        <ellipse key={index} cx={ankle.x + 2} cy="0.6" rx="17" ry="3.8" fill={color.ink}
          opacity={Math.max(0.03, 0.17 + (ankle.y + soleOffset) * 0.009)} />
      ))}
      <Leg limb={leftLeg} pitch={feet[0].pitch} turn={torsoTurn}
        fill={linen ? shade : costume.farTrouser ?? costume.trouser} sandal={linen ? costume.sandal : undefined} near={false} />
      <Leg limb={rightLeg} pitch={feet[1].pitch} turn={torsoTurn}
        fill={linen ? skin : costume.trouser} sandal={linen ? costume.sandal : undefined} near />
      <Arm limb={backArm} sleeve={costume.lining} skin={shade} shade={color.ink} coverage={coverage} />
      <g transform={`translate(${hip.x} ${hip.y}) rotate(${lean}) scale(${1 - torsoTurn * 0.24} 1)`}>
        {linen ? (
          <>
            <path d={`M-27-62Q0-74 27-62Q34-59 32-47L25-15 ${36 + hem} 35Q0 43 ${-33 + hem} 34l8-49-7-32q-2-12 5-15Z`}
              fill={costume.jacket} />
            <path d={`M-27-59L${21 + hem} 39l-17 1-29-53-7-34q-1-6 5-12Z`} fill={costume.lining} opacity=".48" />
            <path d="M-25-17q26 4 51-1l2 8q-27 7-55 1Z" fill={costume.scarf} />
            <path d="M-7-78H14v15L5-51-7-63Z" fill={skin} transform={`translate(${5 * torsoTurn} 0)`} />
            {costume.cut === 'linen-wrap' && <path d="M-27-61l13-7q16 24 45 35l-4 13q-38-17-54-41Z" fill={costume.scarf} />}
          </>
        ) : (
          <>
            <path d="M-28-63q28-13 56 0 8 4 8 17L29-3q-1 8-10 8h-38q-9 0-10-8l-7-43q0-13 8-17Z"
              fill={costume.jacket} />
            <path d="M-29-11q30 8 58 0l-1 9q-2 6-8 7h-40q-8 0-9-8Z" fill={costume.lining} opacity="0.54" />
            <g transform={`translate(${7 * torsoTurn} 0)`}>
              <path d="M-11-78h22v18q-11 9-22 0Z" fill={skin} />
              <path d="M-16-61q16 8 32 0L13-52q-14 9-26 0Z" fill={costume.scarf} />
            </g>
          </>
        )}
      </g>
      <g transform={`translate(${shoulder.x + 5 * torsoTurn} ${shoulder.y - 39})
        rotate(${lean * 0.48 + down * 6})`}>
        <Face actor={actor} blink={blink} gaze={gaze} down={down} mood={mood} reaction={reaction} speech={voice} turn={turn} />
      </g>
      <Arm limb={frontArm} sleeve={costume.jacket} skin={skin} shade={shade} coverage={coverage}
        gesture={pose.gesture} weight={pose.gestureWeight} angle={pose.handRotation} />
    </g>
  );
}
