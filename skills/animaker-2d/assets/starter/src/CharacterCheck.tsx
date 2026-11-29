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
      {([[460, 'Berdiri'], [820, 'Melangkah'], [1265, 'Memegang']] as const).map(([x, title]) => (
        <Label key={title} x={x} y={173} size={29} strong anchor="middle">{title}</Label>
      ))}
      {checkedActors.map(({name, actor}, index) => {
        const ground = 450 + index * 330;
        const facing = index === 0 ? 1 : -1;
        const common = {ground, scale: 0.92, facing} as const;
        const rest = poseFor({...common, x: 460});
        const stride = poseFor({...common, x: 820 - 72 * facing, walking: {distance: 144, progress: walking}});
        const grip = poseFor({
          ...common, x: 1265 - 35 * facing, reach: {x: 1265 + 36 * facing, y: ground - 130}, reachWeight: reach, tilt: 4 * reach,
        });
        return (
          <g key={name}>
            <Label x={84} y={ground - 120} strong size={35}>{name}</Label>
            <path d={`M300 ${ground}H1478`} stroke="#b49779" strokeWidth="2" />
            <Character actor={actor} pose={rest} frame={frame} />
            <Character actor={actor} pose={stride} frame={frame} glance={0.45} />
            <path d={`M${grip.hand.x} ${grip.hand.y - 59}v112`} stroke={color.wood} strokeWidth="9" strokeLinecap="round" />
            <Character actor={actor} pose={grip} frame={frame} glance={0.64} mood="smile" />
          </g>
        );
      })}
    </Stage>
  );
}
