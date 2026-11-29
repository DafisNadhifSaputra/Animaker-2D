import {color} from './stage';
import type {Pose} from './rig-pose';

export {poseFor} from './rig-pose';
export type {PoseInput} from './rig-pose';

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

function LimbStroke({limb, fill, width}: {limb: Limb; fill: string; width: number}) {
  return (
    <path d={`M${limb.start.x} ${limb.start.y} L${limb.joint.x} ${limb.joint.y} L${limb.end.x} ${limb.end.y}`}
      fill="none" stroke={fill} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
  );
}

function Arm({limb, sleeve, skin}: {limb: Limb; sleeve: string; skin: string}) {
  const {start, joint, end} = limb;
  const angle = Math.atan2(end.y - joint.y, end.x - joint.x) * 180 / Math.PI - 90;
  return (
    <>
      <path d={`M${start.x} ${start.y} L${joint.x} ${joint.y}`}
        stroke={sleeve} strokeWidth={21} strokeLinecap="round" fill="none" />
      <path d={`M${joint.x} ${joint.y} L${end.x} ${end.y}`}
        stroke={skin} strokeWidth={13} strokeLinecap="round" fill="none" />
      <path d="M-6-3h9q6 3 6 9 0 7-8 7-7 0-8-6l-1-5q0-3 2-5Z"
        fill={skin} transform={`translate(${end.x} ${end.y}) rotate(${angle})`} />
    </>
  );
}

function Face({
  actor, blink, gaze, down, mood, speech,
}: {
  actor: Actor; blink: boolean; gaze: number; down: number; mood: Mood; speech: number;
}) {
  const {skin, shade, hair, hairShape, costume} = actor;
  const brow = mood === 'surprised' ? -4 : 0;
  return (
    <>
      {hairShape === 'wrap' && <path d="M-30 0q-19 2-22 15-3 13 3 32 8-4 15-14 4-5 9-18Z" fill={hair} />}
      <path d="M-34 2C-47-2-48 17-35 20M34 2c13-4 14 15 1 18" fill={shade} />
      <path d="M-37 -7C-37-32-21-38 0-38 23-38 38-27 38-7V9C38 28 22 38 0 38S-37 26-37 9Z" fill={skin} />
      {hairShape === 'wrap' ? (
        <>
          <path d="M-38 0c-6-23 8-42 33-43 22-2 42 7 44 31-14-5-22-10-29-17C-1-14-17-6-38 0Z" fill={hair} />
          <path d="M-39-10q24-4 49-22 11-7 21-4l6 9q-11-3-23 5Q-11-4-37 0Z" fill={costume.scarf} />
          <circle cx="-38" cy="17" r="3.4" fill={costume.scarf} />
        </>
      ) : (
        <path d="M-37-5q-10-10-3-22 2-6 9-8 1-10 14-9 7-7 19-2 13-5 22 3 12 0 16 9
          10 12-1 28-12-3-22-16C4-14-8-15-17-19-22-10-28-8-37-5Z" fill={hair} />
      )}
      <g fill="none" stroke={hair} strokeWidth="2.3" strokeLinecap="round" transform={`translate(0 ${brow})`}>
        <path d="M-22-6q6-4 13-1m20 0q7-3 13 1" />
      </g>
      {[-16, 17].map((x) => blink ? (
        <path key={x} d={`M${x - 4} 3h8`} fill="none" stroke={hair} strokeWidth="2.5" strokeLinecap="round" />
      ) : (
        <ellipse key={x} cx={x + gaze * 2.2} cy={3 + down * 2} rx="3.1" ry="4.1" fill={hair} />
      ))}
      <ellipse cx="-25" cy="12" rx="5" ry="2.9" fill={shade} opacity="0.44" />
      <ellipse cx="26" cy="12" rx="5" ry="2.9" fill={shade} opacity="0.44" />
      {speech > 0.12 || mood === 'surprised' ? (
        <ellipse cx="1" cy="21" rx={mood === 'surprised' ? 4 : 6} ry={2.3 + speech * 4.2} fill={hair} />
      ) : (
        <path d={mood === 'smile' ? 'M-6 19q7 8 16 0' : 'M-4 21q5 3 10-1'}
          fill="none" stroke={hair} strokeWidth="2.6" strokeLinecap="round" />
      )}
    </>
  );
}

export function Character({
  actor, pose, frame, glance = 0, lookDown = 0, mood = 'curious', speech = 0,
}: {
  actor: Actor; pose: Pose; frame: number; glance?: number; lookDown?: number; mood?: Mood; speech?: number;
}) {
  const {costume, skin, shade} = actor;
  const {frontArm, backArm, shoulder, hip, leftLeg, rightLeg, lean} = pose;
  const gaze = Math.max(-1, Math.min(1, glance));
  const down = Math.max(-1, Math.min(1, lookDown));
  const blink = (frame + (actor.hairShape === 'wrap' ? 52 : 128)) % 241 < 6;
  const voice = Math.max(0, Math.min(1, speech));

  return (
    <g transform={`translate(${pose.rootX} ${pose.ground}) scale(${pose.scale * pose.facing} ${pose.scale})`}>
      <ellipse cy="0" rx="40" ry="6" fill={color.ink} opacity="0.15" />
      {[leftLeg, rightLeg].map((leg, index) => (
        <g key={index}>
          <LimbStroke limb={leg} fill={index === 0 ? (costume.farTrouser ?? costume.trouser) : costume.trouser} width={21} />
          <path d="M-10 7V-3q0-4 5-4H5q4 0 7 5l6 3q3 2 3 6Z" fill={index === 0 ? '#293b47' : color.ink}
            transform={`translate(${leg.end.x} ${leg.end.y})`} />
        </g>
      ))}
      <Arm limb={backArm} sleeve={costume.lining} skin={shade} />
      <g transform={`translate(${hip.x} ${hip.y}) rotate(${lean})`}>
        <path d="M-26-63q26-13 52 0 10 5 10 17L30-4q-1 9-10 9h-40q-9 0-10-9l-6-42q0-12 10-17Z"
          fill={costume.jacket} />
        <path d="M-29-11q30 8 58 0l-1 9q-2 6-8 7h-40q-8 0-9-8Z" fill={costume.lining} opacity="0.54" />
        <path d="M-11-78h22v18q-11 9-22 0Z" fill={skin} />
        <path d="M-16-61q16 8 32 0L13-52q-14 9-26 0Z" fill={costume.scarf} />
      </g>
      <g transform={`translate(${shoulder.x} ${shoulder.y - 39}) rotate(${lean * 0.38 + gaze * 2.4 + down * 6})`}>
        <Face actor={actor} blink={blink} gaze={gaze} down={down} mood={mood} speech={voice} />
      </g>
      <Arm limb={frontArm} sleeve={costume.jacket} skin={skin} />
    </g>
  );
}
