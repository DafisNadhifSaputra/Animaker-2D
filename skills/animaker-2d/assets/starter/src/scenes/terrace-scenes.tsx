import {useCurrentFrame} from 'remotion';
import {demoTiming} from '../demo-timing';
import {exampleAngle, exampleCircumferenceKm, north, numberId, rayAtHeight} from '../art/earth-model';
import {Character, arif, mira, poseFor} from '../art/rig';
import {GroundShadow, Palm, Staff, Sun, Terrace} from '../art/sets';
import {Camera, Display, Label, Line, Stage, Texture, Trace, arcPath, between, cameraBetween, centerCamera, color, mix, useShotTime, vignetteSpring}
  from '../art/stage';
import type {Point} from '../art/stage';

const pt = (x: number, y: number): Point => ({x, y});
const nearZenith = 0.6;
const firstMark = {top: pt(776, 477), bottom: pt(776, 730)};
const secondMark = {top: pt(1255, 491), bottom: pt(1255, 744)};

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
  const plant = between(t, 2.72, demoTiming.firstPlant);
  const examine = between(t, 4.9, 6.8) * (1 - between(t, 7.65, 9.0));
  const reveal = between(t, 7.75, 11.1);
  const measure = between(t, 4.55, 6.5);
  const compare = between(t, 12.35, 14.25);
  const bridge = between(t, 16.25, 18.35);
  const release = between(t, 3.42, 4.17);
  const approach = cameraBetween({x: 690, y: 459, zoom: 1.08}, {x: 767, y: 481, zoom: 1.16}, between(t, 0.55, 3.3));
  const pose = t < 4.2 ? approach : cameraBetween(
    {x: 731, y: 613, zoom: 1.58}, {x: 787, y: 627, zoom: 1.48}, between(t, 4.3, 7.15));
  const camera = cameraBetween(pose, {x: 802, y: 456, zoom: 1.015}, reveal);
  const grip = pt(mix(510, 790, walk) - 14 * plant, mix(558, 589, plant));
  const actor = poseFor({
    x: 407, ground: 730, scale: 1.23, walking: {distance: 280, progress: walk},
    reach: grip, reachWeight: 1 - release,
    gesture: 'grip', handAngle: 3 * (1 - plant),
    crouch: 4 * examine, tilt: 4 + 6 * (plant - release) + 7 * examine - 3 * bridge,
  });
  const staff = plant === 1 ? firstMark : heldStaff(actor.hand, 0.08 * (1 - plant), 112, 141);
  const secondPlant = between(t, 8.48, demoTiming.secondPlant);
  const right = poseFor({
    x: 1159, ground: 744, scale: 1.20, reach: pt(mix(1235, 1255, secondPlant), mix(567, 604, secondPlant)),
    reachWeight: 1 - between(t, 10.31, 11.27), gesture: 'grip', handAngle: 0, tilt: 3 + 7 * secondPlant - 9 * bridge,
  });
  const secondStaff = secondPlant === 1 ? secondMark : heldStaff(right.hand, 0.23 * (1 - secondPlant), 113, 140);
  const shadow = rayAtHeight(firstMark.top, firstMark.bottom.y, exampleAngle);
  const otherShadow = rayAtHeight(secondMark.top, secondMark.bottom.y, nearZenith);
  const split = mix(1615, 919, reveal);
  const hook = between(t, 0.65, 1.6) * (1 - between(t, 3.52, 4.21));
  return (
    <Stage>
      <Terrace time={t} pose={camera} sun={rayAtHeight(firstMark.top, 190, exampleAngle)} coast name="hook" />
      <Camera pose={camera}>
        <GroundShadow base={firstMark.bottom} tip={shadow} alpha={between(t, demoTiming.firstPlant, 3.72) * 0.73} />
        <Line from={firstMark.bottom} to={shadow} fill={color.rust} width={5} reveal={measure} opacity={measure} />
        <ellipse cx={776} cy={730} rx={24} ry={6} fill={color.wood} opacity="0.28" />
        <Staff {...staff} />
        <Character actor={mira} pose={actor} frame={frame} glance={mix(0.58, 0.93, examine)}
          lookDown={examine * 0.8 - 0.11 * bridge} mood={t >= 5.42 && t < 5.88 ? 'surprised' : bridge > 0.5 ? 'smile' : 'curious'} />
        <g opacity={compare}>
          <path d={`M${shadow.x} 737v6H584`} fill="none" stroke={color.rust} strokeWidth="2.4" strokeLinecap="round" />
          <Label x={566} y={748} anchor="end" size={30} strong>Terlihat</Label>
        </g>
        {Array.from({length: 7}, (_, i) => {
          const impact = between(t, demoTiming.firstPlant, 3.84);
          return <ellipse key={i} cx={776 + (i - 3) * 16 * impact} cy={731 - (12 + i % 3 * 6) * Math.sin(impact * Math.PI)}
            rx={3 + i % 3} ry="2.1" opacity={Math.sin(impact * Math.PI) * 0.67} fill="#f3cf9d" />;
        })}
      </Camera>
      <g transform={`translate(0 ${12 * (1 - hook)})`} opacity={hook}>
        <Display x={111} y={160} size={81}>Ukur Bumi</Display>
        <Display x={111} y={244} size={81}>pakai bayangan?</Display>
      </g>
      <defs><clipPath id="other-terrace"><path d={`M${split + 109} 0H1600V900H${split - 130}Z`} /></clipPath></defs>
      {reveal > 0 && (
        <g clipPath="url(#other-terrace)">
          <Terrace time={t + 8} pose={centerCamera} sun={rayAtHeight(secondMark.top, 190, nearZenith)} coast={false} name="other" />
          <GroundShadow base={secondMark.bottom} tip={otherShadow} alpha={0.6 * between(t, demoTiming.secondPlant, 10.62)} />
          <Staff {...secondStaff} />
          <Character actor={arif} pose={right} frame={frame} glance={0.6} lookDown={0.58 * secondPlant - 0.36 * bridge}
            mood={bridge > 0.5 ? 'smile' : 'curious'} />
          <g opacity={compare}>
            <Line from={pt(otherShadow.x, 737)} to={pt(otherShadow.x + 40, 704)} fill={color.ink} width={2.4} />
            <Label x={otherShadow.x + 51} y={700} size={30} strong>Nyaris hilang</Label>
          </g>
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
  const mark = between(t, 23.7, 26.1);
  const alexGlow = between(t, 16.7, 18.65);
  const ray = between(t, 10.6, 13.35);
  const rayToTip = between(t, 21.75, 24.15);
  const pointAtSun = between(t, 8.15, 10.45) * (1 - between(t, 13.22, 15.05));
  const investigate = between(t, 17.1, 20.5) * (1 - between(t, 22.0, 23.3));
  const alex = {top: pt(533, 415), bottom: pt(533, 706)};
  const aswan = {top: pt(1154, 415), bottom: pt(1154, 706)};
  const alexShadow = rayAtHeight(alex.top, alex.bottom.y, exampleAngle);
  const aswanShadow = rayAtHeight(aswan.top, aswan.bottom.y, nearZenith);
  const alexSun = rayAtHeight(alex.top, 220, exampleAngle);
  const aswanSun = rayAtHeight(aswan.top, 220, nearZenith);
  const arifFinger = pt(1248, 506);
  const pointAngle = Math.atan2(aswanSun.y - arifFinger.y, arifFinger.x - aswanSun.x) * 180 / Math.PI;
  const aswanView = cameraBetween({x: 1094, y: 424, zoom: 1.29}, {x: 1142, y: 441, zoom: 1.24},
    between(t, 7.72, 12.9));
  const alexView = cameraBetween({x: 582, y: 445, zoom: 1.21}, {x: 614, y: 505, zoom: 1.38},
    between(t, 17.0, 20.25));
  const start = t < 6 ? centerCamera : t < 16.8 ? aswanView : alexView;
  const camera = cameraBetween(start, {x: 748, y: 578, zoom: 1.56}, between(t, 20.68, 26.35));
  const triangle = `M${alex.top.x} ${alex.top.y}L${alex.bottom.x} ${alex.bottom.y}H${alexShadow.x}Z`;
  const miraPose = poseFor({
    x: 356, ground: 706, scale: 1.30,
    reach: pt(465, 590), reachWeight: 0.84 * investigate,
    gesture: 'point', handAngle: 47,
    tilt: 3 + 8 * investigate, crouch: 6 * investigate,
  });
  const arifPose = poseFor({
    x: 1354, ground: 705, scale: 1.24, facing: -1, reach: arifFinger, reachWeight: pointAtSun,
    gesture: 'point', handAngle: pointAngle,
    tilt: 3 + 5 * pointAtSun,
  });
  return (
    <Stage background={color.paper}>
      <Camera pose={camera}>
        <path d="M-240 0h1114l-168 900h-946Z" fill="#f2d1a2" />
        <path d="M874-70h1054v1070H697Z" fill="#c6d9b8" />
        <path d="M-230 625q372-56 729 26t667-9 632-5v365H-230Z" fill="#d7a474" />
        <path d="M749 657q246 24 517-37t558 52v328H674Z" fill="#a8bfa1" />
        <path d="M-240 584Q50 449 267 568T767 568L739 627H-240Z" fill="#d9a978" />
        <path d="M860 556q224-46 377 8t541-48v120H837Z" fill="#a0bb9b" />
        <path d="M-60 615q210-42 434 2t316 7m269-17q232 19 550-20" stroke="#f8dfa9" opacity=".58"
          strokeWidth="8" fill="none" />
        <Palm x={126} y={636} scale={1.18} time={t} fill="#a27254" />
        <Palm x={1474} y={654} scale={1.32} time={t + 2} fill="#6a9275" />
        <path d="M-110 686Q368 654 708 682T1710 671" fill="none" stroke={color.light} opacity="0.55" strokeWidth="5" />
        <Texture id="comparison-paper" fill="#987252" />
        <Sun {...aswanSun} radius={67} />
        <Sun {...alexSun} radius={67} />
        <g opacity={ray * 0.85}>
          {[-56, 0, 56].map((offset) => {
            const top = pt(aswan.top.x + offset, aswan.top.y);
            return <Line key={offset} from={rayAtHeight(top, 308, nearZenith)}
              to={rayAtHeight(top, aswan.bottom.y, nearZenith)} fill="#fff2be" width={5} reveal={ray} />;
          })}
        </g>
        <GroundShadow base={alex.bottom} tip={alexShadow} />
        <GroundShadow base={aswan.bottom} tip={aswanShadow} />
        <Staff {...alex} />
        <Staff {...aswan} />
        <Line from={alex.bottom} to={alexShadow} fill={color.rust} width={7} reveal={alexGlow} opacity={alexGlow} />
        <Line from={rayAtHeight(alex.top, 307, exampleAngle)} to={alexShadow} fill="#fff2be" width={5} reveal={rayToTip} />
        <Character actor={mira} pose={miraPose} frame={frame} glance={0.77} lookDown={investigate * 0.83} />
        <Character actor={arif} pose={arifPose} frame={frame} glance={0.72} lookDown={-pointAtSun * 0.75}
          mood={t > 13 ? 'smile' : 'curious'} />
        <path d={triangle} fill={color.sun} opacity={mark * 0.54} />
        <Trace d={triangle} reveal={mark} fill={color.rust} width={4} />
      </Camera>
      <g opacity={1 - between(t, 5.15, 6.1)}>
        <Display x={109} y={111} size={58}>Pengukuran Eratosthenes</Display>
        <Label x={111} y={158} size={30}>Peragaan metode</Label>
      </g>
      <g opacity={between(t, 6, 7.4) * (1 - between(t, 15.5, 16.75))}>
        <Display x={992} y={111} size={57}>Syene</Display>
        <Label x={995} y={157} size={28} fill="#305553">Kini kawasan Aswan</Label>
        <g opacity={ray}><Label x={995} y={197} size={28}>Tengah hari · sekitar solstis Juni</Label></g>
      </g>
      <g opacity={between(t, 16.75, 18.3) * (1 - between(t, 21, 22.3))}>
        <Display x={109} y={111} size={57}>Aleksandria</Display>
        <Label x={111} y={157} size={28}>Lebih ke utara</Label>
      </g>
    </Stage>
  );
}

export function Ending() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const arc = between(t, 5.32, 9.64);
  const show = between(t, 2.5, 4.4) * (1 - between(t, 8.0, 9.55));
  const camera = cameraBetween({x: 733, y: 545, zoom: 1.29}, {x: 807, y: 438, zoom: 1.01}, between(t, 4.6, 10.5));
  const staff = firstMark;
  const closingAngle = exampleAngle;
  const shadow = rayAtHeight(staff.top, staff.bottom.y, closingAngle);
  const miraPose = poseFor({
    x: 622, ground: 739, scale: 1.17, reach: pt(mix(676, 727, arc), mix(581, 555, arc)), reachWeight: show,
    gesture: 'open', handAngle: -25, turn: 0.32 + 0.2 * show, tilt: 3 + 6 * show,
  });
  const arifPose = poseFor({x: 946, ground: 750, scale: 1.14, facing: -1, turn: 0.42, tilt: 4 + 3 * show});
  const title = vignetteSpring(frame, 552);
  return (
    <Stage background={color.mint}>
      <Terrace time={t + 26} pose={camera} sun={rayAtHeight(staff.top, 212, closingAngle)} coast name="ending" />
      <Camera pose={camera}>
        <GroundShadow base={staff.bottom} tip={shadow} alpha={0.63} />
        <Line from={staff.bottom} to={shadow} fill={color.sun} width={5}
          reveal={between(t, 2.18, 3.44)} opacity={between(t, 2.18, 2.85) * 0.86} />
        <Staff {...staff} />
        <Character actor={mira} pose={miraPose} frame={frame} glance={0.65} lookDown={0.32 - 0.75 * arc} mood="smile" />
        <Character actor={arif} pose={arifPose} frame={frame} glance={0.68} lookDown={0.36 - 0.8 * arc} mood="smile" />
        <Palm x={1539} y={973} scale={1.81} time={t} fill="#3d5955" />
      </Camera>
      <g opacity={arc}>
        <circle cx={1241} cy={270} r={106} fill={color.deep} />
        {arc >= 1
          ? <circle cx={1241} cy={270} r={84} stroke={color.sun} strokeWidth="7" fill="none" />
          : <Trace d={arcPath(pt(1241, 270), 84, north, north + Math.PI * 1.999)}
            fill={color.sun} width={7} reveal={arc} />}
      </g>
      <g opacity={title}>
        <Display x={1501} y={435} fill={color.ink} size={55} anchor="end">≈ {numberId.format(exampleCircumferenceKm)} km</Display>
        <Label x={1498} y={472} fill={color.wood} anchor="end">Perkiraan dari model</Label>
      </g>
    </Stage>
  );
}
