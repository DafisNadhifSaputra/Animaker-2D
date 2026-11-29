import {useCurrentFrame} from 'remotion';
import {Character, arif, mira, poseFor} from '../art/rig';
import {GroundShadow, Palm, Staff, Sun, Terrace} from '../art/sets';
import {Camera, Display, Label, Line, Stage, Texture, Trace, between, cameraBetween, centerCamera, color, mix, useShotTime, vignetteSpring}
  from '../art/stage';
import type {Point} from '../art/stage';

const pt = (x: number, y: number): Point => ({x, y});

function heldStaff(grip: Point, angle: number, above: number, below: number) {
  return {
    top: pt(grip.x - Math.sin(angle) * above, grip.y - Math.cos(angle) * above),
    bottom: pt(grip.x + Math.sin(angle) * below, grip.y + Math.cos(angle) * below),
  };
}

export function Courtyard() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const walk = between(t, 0.18, 2.75);
  const plant = between(t, 2.72, 3.36);
  const examine = between(t, 4.9, 6.8) * (1 - between(t, 7.65, 9.0));
  const reveal = between(t, 7.35, 9.9);
  const release = between(t, 3.42, 4.17);
  const pose = cameraBetween({x: 762, y: 461, zoom: 1.08}, {x: 801, y: 498, zoom: 1.21}, between(t, 3.2, 7));
  const camera = cameraBetween(pose, centerCamera, reveal);
  const grip = pt(mix(486, 776, walk), mix(577, 589, plant));
  const actor = poseFor({
    x: 407, ground: 730, scale: 1.23, walking: {distance: 280, progress: walk},
    reach: grip, reachWeight: 1 - release,
    crouch: 4 * examine, tilt: 4 + 6 * (plant - release) + 7 * examine,
  });
  const staff = plant === 1
    ? {top: pt(776, 477), bottom: pt(776, 730)}
    : heldStaff(actor.hand, -0.45 * (1 - plant), 112, 141);
  const secondPlant = between(t, 8.55, 10.64);
  const right = poseFor({
    x: 1159, ground: 744, scale: 1.20, reach: pt(mix(1235, 1255, secondPlant), mix(567, 604, secondPlant)),
    reachWeight: 1 - between(t, 10.88, 11.65), tilt: 3 + 7 * secondPlant,
  });
  const secondStaff = secondPlant === 1
    ? {top: pt(1255, 498), bottom: pt(1255, 744)}
    : heldStaff(right.hand, 0.37 * (1 - secondPlant), 106, 140);
  const split = mix(1615, 919, reveal);
  const hook = between(t, 4.65, 5.95) * (1 - between(t, 7.75, 8.55));
  return (
    <Stage>
      <Terrace time={t} pose={camera} coast name="hook" />
      <Camera pose={camera}>
        <GroundShadow x={776} y={731} length={mix(4, 265, between(t, 3.0, 4.7))} alpha={plant * 0.49} />
        <ellipse cx={776} cy={730} rx={24} ry={6} fill={color.wood} opacity="0.28" />
        <Staff {...staff} />
        <Character actor={mira} pose={actor} frame={frame} glance={mix(0.58, 0.93, examine)}
          lookDown={examine * 0.8} mood={t >= 5.42 && t < 5.76 ? 'surprised' : 'curious'} />
        {Array.from({length: 7}, (_, i) => {
          const impact = between(t, 3.22, 3.75);
          return <ellipse key={i} cx={776 + (i - 3) * 16 * impact} cy={731 - (12 + i % 3 * 6) * Math.sin(impact * Math.PI)}
            rx={3 + i % 3} ry="2.1" opacity={(1 - impact) * plant * 0.64} fill="#f3cf9d" />;
        })}
      </Camera>
      <g transform={`translate(0 ${12 * (1 - hook)})`} opacity={hook}>
        <Display x={111} y={160} size={88}>Seberapa besar</Display>
        <Display x={111} y={249} size={88}>Bumi?</Display>
      </g>
      <defs><clipPath id="other-terrace"><path d={`M${split + 109} 0H1600V900H${split - 130}Z`} /></clipPath></defs>
      {reveal > 0 && (
        <g clipPath="url(#other-terrace)">
          <Terrace time={t + 8} pose={centerCamera} coast={false} name="other" />
          <GroundShadow x={1255} y={744} length={19} alpha={0.43 * between(t, 10.53, 10.9)} />
          <Staff {...secondStaff} />
          <Character actor={arif} pose={right} frame={frame} glance={0.6} lookDown={0.58 * secondPlant}
            mood={t > 10.85 ? 'smile' : 'curious'} />
          <path d={`M${split + 109} 0L${split - 130} 900`} stroke={color.paper} strokeWidth="8" />
        </g>
      )}
      <Palm x={-4} y={965} scale={2.28} time={t} fill="#525e56" />
    </Stage>
  );
}

export function Compare() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const mark = between(t, 9.1, 12.3);
  const measure = between(t, 8.15, 11.05);
  const ray = between(t, 2.3, 4.85);
  const raise = between(t, 6.48, 8.16);
  const pointAtSun = between(t, 2.05, 3.35) * (1 - between(t, 5.2, 6.45));
  const camera = cameraBetween(centerCamera, {x: 644, y: 544, zoom: 1.24}, between(t, 11.5, 14));
  const miraPose = poseFor({
    x: 356, ground: 706, scale: 1.30,
    reach: pt(mix(428, 452, measure), mix(529, 550, measure)), reachWeight: raise,
    tilt: 3 + 7 * measure, crouch: 3 * measure,
  });
  const arifPose = poseFor({
    x: 1354, ground: 705, scale: 1.24, facing: -1, reach: pt(1245, 520), reachWeight: pointAtSun,
    tilt: 3 + 5 * pointAtSun,
  });
  return (
    <Stage background={color.paper}>
      <Camera pose={camera}>
        <path d="M-240 0h1114l-168 900h-946Z" fill="#f2d1a2" />
        <path d="M874-70h1054v1070H697Z" fill="#c6d9b8" />
        <path d="M-230 625q372-56 729 26t667-9 632-5v365H-230Z" fill="#d7a474" />
        <path d="M749 657q246 24 517-37t558 52v328H674Z" fill="#a8bfa1" />
        <path d="M-110 686Q368 654 708 682T1710 671" fill="none" stroke={color.light} opacity="0.55" strokeWidth="5" />
        <Texture id="comparison-paper" fill="#987252" />
        <Sun x={1153} y={212} radius={81} />
        <Sun x={464} y={212} radius={72} />
        <g opacity={ray * 0.85}>
          {[0, 1, 2].map((i) => <Line key={i} from={pt(1084 + i * 67, 325)} to={pt(1084 + i * 67, 610)}
            fill="#fff2be" width={6} reveal={ray} />)}
          <Line from={pt(463, 309)} to={pt(743, 732)} fill="#ffecad" width={6} reveal={ray} />
        </g>
        <GroundShadow x={533} y={706} length={210} />
        <GroundShadow x={1154} y={706} length={13} />
        <Staff top={pt(533, 415)} bottom={pt(533, 704)} />
        <Staff top={pt(1154, 415)} bottom={pt(1154, 704)} />
        <Character actor={mira} pose={miraPose} frame={frame} glance={0.77} lookDown={measure * 0.7} />
        <Character actor={arif} pose={arifPose} frame={frame} glance={0.72} lookDown={-pointAtSun * 0.75}
          mood={t > 4.5 ? 'smile' : 'curious'} />
        {t > 7 && (
          <g opacity={between(t, 7.1, 7.7)}>
            <Line from={miraPose.hand} to={pt(533, 713)} fill={color.wood} width={8} reveal={measure} />
            <Line from={pt(533, 716)} to={pt(746, 744)} fill={color.coral} width={9} reveal={measure} />
            {Array.from({length: 8}, (_, i) => (
              <path key={i} d={`M${541 + i * 27} ${717 + i * 3.5}v12`} stroke={color.wood} strokeWidth={3}
                opacity={between(measure, i / 9, (i + 1) / 9)} />
            ))}
          </g>
        )}
        <path d="M533 415V706l210 26Z" fill={color.sun} opacity={mark * 0.36} />
        <Trace d="M533 415V706l210 26Z" reveal={mark} fill={color.rust} width={5.5} />
        <Trace d="M534 504q25-2 52-15" reveal={between(t, 12.3, 13.1)} fill={color.rust} width={5} />
      </Camera>
      <g opacity={1 - between(t, 11.5, 13.4)}>
        <Display x={109} y={111} size={55}>Aleksandria</Display>
        <Label x={111} y={157} size={29}>Bayangan terlihat</Label>
        <Display x={992} y={111} size={55}>Kawasan Aswan</Display>
        <Label x={995} y={157} size={29} fill="#305553">Bayangan nyaris hilang</Label>
      </g>
      <g opacity={mark}>
        <Label x={792} y={689} strong fill={color.rust}>sudut dari bayangan</Label>
        <Line from={pt(777, 677)} to={pt(717, 589)} fill={color.rust} width={2.5} reveal={mark} />
      </g>
    </Stage>
  );
}

export function Ending() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const arc = between(t, 2.6, 8.45);
  const show = between(t, 2.5, 4.4) * (1 - between(t, 8.0, 9.55));
  const camera = cameraBetween({x: 721, y: 535, zoom: 1.2}, {x: 807, y: 438, zoom: 1.01}, between(t, 2.4, 9.2));
  const miraPose = poseFor({
    x: 622, ground: 739, scale: 1.17, reach: pt(mix(676, 727, arc), mix(581, 555, arc)), reachWeight: show,
    tilt: 3 + 6 * show,
  });
  const arifPose = poseFor({x: 946, ground: 750, scale: 1.14, facing: -1, tilt: 4 + 3 * show});
  const title = vignetteSpring(frame, 420);
  return (
    <Stage background={color.mint}>
      <Terrace time={t + 26} pose={camera} coast dusk name="ending" />
      <Camera pose={camera}>
        <g opacity={arc * 0.92}>
          <path d="M380 630Q780 140 1226 626Q831 766 380 630Z" fill="none" stroke="#f4d69d" strokeWidth="2.5" strokeDasharray="5 10" />
          <Trace d="M758 720C1077 718 1299 567 1142 425C932 228 593 385 420 594" width={7} fill={color.sun} reveal={arc} />
        </g>
        <GroundShadow x={756} y={740} length={161} alpha={0.44} />
        <Staff top={pt(756, 537)} bottom={pt(756, 740)} />
        <Character actor={mira} pose={miraPose} frame={frame} glance={0.65} lookDown={0.32 - 0.75 * arc} mood="smile" />
        <Character actor={arif} pose={arifPose} frame={frame} glance={0.68} lookDown={0.36 - 0.8 * arc} mood="smile" />
        <Palm x={1539} y={973} scale={1.81} time={t} fill="#3d5955" />
      </Camera>
      <g opacity={title} transform={`translate(${18 * (1 - title)} 0)`}>
        <Display x={101} y={182} fill={color.light} size={69}>Satu garis kecil.</Display>
        <Display x={101} y={255} fill={color.sun} size={69}>Satu keliling Bumi.</Display>
      </g>
    </Stage>
  );
}
