import type {Point, CameraPose} from './stage';
import {Camera, Line, Texture, color} from './stage';

export function Sun({x, y, radius, night = false}: {x: number; y: number; radius: number; night?: boolean}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={radius * 1.24} fill={night ? '#f1ad68' : '#ffe7a2'} opacity={0.25} />
      <circle r={radius} fill={night ? '#f0a26f' : '#ffe1a1'} />
      <path d={`M${-radius * 0.74} ${radius * 0.32}h${radius * 1.48} M${-radius * 0.53} ${radius * 0.57}h${radius * 1.06}`}
        fill="none" stroke={night ? '#d48161' : '#ecc27c'} opacity={0.48} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

export function Palm({x, y, scale, time, fill}: {x: number; y: number; scale: number; time: number; fill: string}) {
  const sway = Math.sin(time * 1.21 + x * 0.06) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-10 0Q-4-78 12-143L22-150Q9-75 8 0Z" fill={fill} />
      <path d="M-3-24h10 m-7-23h12 m-8-23h12 m-8-23h12 m-7-23h12" fill="none" stroke={color.sand} strokeWidth="2" opacity="0.24" />
      <g transform={`rotate(${sway} 16 -143)`} fill={fill}>
        <path d="M15-143Q-32-215-99-179q42-9 114 36Zm1 0q17-66 94-53-46 9-94 53Z" />
        <path d="M15-142q-53-42-100 16 33-21 100-16Zm0 0q64-39 101 18-45-22-101-18Z" />
        <path d="M15-143q-41-14-58 47 24-29 58-47Zm1-1q49-8 62 52-21-26-62-52Z" />
        <path d="M16-145q-10-49 33-73-17 29-33 73Z" />
        <circle cx="15" cy="-140" r="8" />
      </g>
    </g>
  );
}

function Cloud({x, y, scale = 1, opacity = 0.62}: {x: number; y: number; scale?: number; opacity?: number}) {
  return <path d="M-80 15q24-25 60-17 26-36 66-14 40-4 54 21 36-7 61 10Z"
    transform={`translate(${x} ${y}) scale(${scale})`} fill="#fff0c8" opacity={opacity} />;
}

function Homes({seed, dark, coast}: {seed: number; dark: boolean; coast: boolean}) {
  return (
    <g>
      {Array.from({length: 11}, (_, index) => {
        const x = -65 + 170 * index + (index * seed * 37) % 51;
        const height = 52 + 11 * ((index + seed) % 5);
        const y = 591 + ((index * 7) % 25);
        const tone = dark ? ['#385957', '#5a6760', '#75675c'][index % 3] : ['#dfae76', '#edc48d', '#c99464'][index % 3];
        return (
          <g key={index} transform={`translate(${x} ${y})`}>
            <path d={`M0 0v-${height}h104v${height}Z`} fill={tone} />
            <path d={`M0 ${-height}l18-12h105l-19 12Zm104 0l19-12V-12L104 0Z`}
              fill={dark ? '#426262' : '#b4815d'} />
            <path d={`M17 ${-height}v-12h9v12m24 0v-12h10v12m23 0v-12h10v12`} stroke={tone} strokeWidth="7" />
            <path d="M29 0v-19a12 12 0 0 1 24 0V0M75-42v-6a7 7 0 0 1 14 0v6Z" fill={dark ? '#e3ab6d' : '#a36e52'} />
            {coast && index % 4 === 1 && <path d="M44-98h6v-41h-6Zm4-41 39 12-39 11Z" fill={color.rust} />}
          </g>
        );
      })}
    </g>
  );
}

export function Terrace({
  time, pose, coast, sun, dusk = false, name,
}: {
  time: number; pose: CameraPose; coast: boolean; sun: Point; dusk?: boolean; name: string;
}) {
  return (
    <>
      <rect x="-300" y="-200" width="2200" height="1300" fill={dusk ? '#688282' : coast ? '#e9d8a9' : '#a8c8b5'} />
      <Camera pose={pose}>
        <Sun {...sun} radius={dusk ? 87 : 79} night={dusk} />
      </Camera>
      <Camera pose={pose} depth={0.16}>
        <Cloud x={(dusk ? 672 : 253) + time * 9} y={230} scale={1.06} />
        <Cloud x={1030 + time * 5} y={335} scale={0.72} opacity={0.35} />
        <path d="M-200 655V505Q-16 503 136 461T417 466 660 495Q829 501 958 450T1243 464 1800 481V660Z"
          fill={dusk ? '#4c6866' : coast ? '#bab88b' : '#89ab94'} />
        <path d="M-160 649V543Q24 526 222 521T543 541 868 525 1140 557 1765 525V650Z"
          fill={dusk ? '#496966' : coast ? '#83a29a' : '#719a84'} />
        <path d="M-150 563Q390 548 730 582T1770 550V662H-150Z" fill={dusk ? '#587c78' : '#75a8a2'} />
        <g stroke={color.light} strokeWidth="3" strokeLinecap="round" opacity="0.27">
          {Array.from({length: 16}, (_, i) => {
            const x = -90 + 111 * i + 8 * Math.sin(time * 0.8 + i);
            const y = 566 + (i * 17 % 62);
            return <path key={i} d={`M${x} ${y}h${26 + i % 4 * 13}`} />;
          })}
        </g>
      </Camera>
      <Camera pose={pose} depth={0.45}>
        <Homes seed={coast ? 3 : 6} dark={dusk} coast={coast} />
        <path d="M-200 626q390-37 789-19t607 26l600-13v265h-1996Z" fill={dusk ? '#ad795b' : '#d3a371'} />
        <Palm x={212} y={646} scale={0.92} time={time} fill={dusk ? '#455d5a' : '#68856c'} />
        <Palm x={272} y={646} scale={0.65} time={time} fill={dusk ? '#4b645d' : '#819778'} />
        <Palm x={1400} y={651} scale={1.12} time={time} fill={dusk ? '#3c5955' : '#5c7e67'} />
      </Camera>
      <Camera pose={pose}>
        <path d="M-230 686 585 647h589l673 52v451H-230Z" fill={dusk ? '#c8926b' : '#e7b781'} />
        <path d="M-210 695 599 656h575l650 47" fill="none" stroke={dusk ? '#dca67e' : '#f4cf99'}
          strokeWidth="9" strokeLinecap="round" opacity="0.82" />
        <path d="M-220 841Q420 811 792 855T1815 866V1150H-230Z" fill={dusk ? '#ae795d' : '#d8a371'} opacity="0.67" />
        <g stroke={color.rust} strokeWidth="2" fill="none" opacity="0.21" strokeLinecap="round">
          {Array.from({length: 29}, (_, i) => {
            const x = 37 + (i * 113) % 1534;
            const y = 696 + (i * 47) % 230;
            return <path key={i} d={`M${x} ${y}l${13 + i % 13} -1m4 3h${4 + i % 6}`} />;
          })}
        </g>
        <Texture id={`terrace-${name}`} fill={dusk ? '#544945' : '#aa7651'} opacity={0.17} />
      </Camera>
    </>
  );
}

export function Staff({hand, top, bottom}: {hand?: Point; top: Point; bottom: Point}) {
  return (
    <>
      <Line from={top} to={bottom} fill={color.wood} width={18} />
      <Line from={{x: top.x - 3, y: top.y + 1}} to={{x: bottom.x - 3, y: bottom.y - 2}} fill="#b07850" width={4} />
      <Line from={top} to={{x: top.x + (bottom.x - top.x) * 0.12, y: top.y + (bottom.y - top.y) * 0.12}}
        fill={color.coral} width={11} />
      {hand && <circle cx={hand.x} cy={hand.y} r={4.5} fill={color.sun} />}
    </>
  );
}

export function GroundShadow({
  base, tip, reveal = 1, alpha = 0.58,
}: {
  base: Point; tip: Point; reveal?: number; alpha?: number;
}) {
  return <Line from={base} to={tip} fill="#63484a" width={9} opacity={alpha} reveal={reveal} />;
}
