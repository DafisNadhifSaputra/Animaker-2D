import {useCurrentFrame} from 'remotion';
import {Character, arif, mira, poseFor} from './art/rig';
import {between, color, Display, Label, Stage, useShotTime} from './art/stage';

export const CHARACTER_CHECK_FRAMES = 240;
const checkedActors = [{name: 'Mira', actor: mira}, {name: 'Arif', actor: arif}];

export function CharacterCheck() {
  const frame = useCurrentFrame();
  const time = useShotTime(frame);
  const walking = between(time, 0.26, 3.55);
  const reach = between(time, 0.55, 2.2);
  return (
    <Stage background={color.paper}>
      <Display x={82} y={102} size={61}>Uji pose karakter</Display>
      {([[390, 'Berdiri'], [731, 'Melangkah'], [1068, 'Menggenggam'], [1395, 'Menunjuk']] as const).map(([x, title]) => (
        <Label key={title} x={x} y={173} size={29} strong anchor="middle">{title}</Label>
      ))}
      {checkedActors.map(({name, actor}, index) => {
        const ground = 453 + index * 332;
        const facing = index === 0 ? 1 : -1;
        const common = {ground, scale: 0.92, facing} as const;
        const rest = poseFor({...common, x: 390});
        const stride = poseFor({...common, x: 731 - 78 * facing, walking: {distance: 156, progress: walking}});
        const grip = poseFor({
          ...common, x: 1068 - 28 * facing, reach: {x: 1068 + 30 * facing, y: ground - 106},
          reachWeight: reach, gesture: 'grip', handAngle: 0, tilt: 3 * reach,
        });
        const pointing = poseFor({
          ...common, x: 1395 - 29 * facing, reach: {x: 1395 + 34 * facing, y: ground - 132},
          reachWeight: reach, gesture: 'point', handAngle: -37, tilt: 2 * reach,
        });
        return (
          <g key={name}>
            <Label x={84} y={ground - 120} strong size={35}>{name}</Label>
            <path d={`M266 ${ground}H1540`} stroke="#b49779" strokeWidth="2" />
            <Character actor={actor} pose={rest} frame={frame} />
            <Character actor={actor} pose={stride} frame={frame} glance={0.45} />
            <path d={`M${grip.hand.x} ${grip.hand.y - 44}v94`} stroke={color.wood} strokeWidth="9" strokeLinecap="round" />
            <Character actor={actor} pose={grip} frame={frame} glance={0.64} mood="smile" />
            <circle cx={1395 + 59 * facing} cy={ground - 151} r="9" fill={color.coral} />
            <Character actor={actor} pose={pointing} frame={frame} glance={0.64} />
          </g>
        );
      })}
    </Stage>
  );
}
