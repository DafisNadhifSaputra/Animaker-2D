import {useCurrentFrame} from 'remotion';
import {demoTiming} from '../demo-timing';
import {exampleAngle, radians, rayAtHeight} from '../art/earth-model';
import {Character, arif, mira, poseFor} from '../art/rig';
import {GroundShadow, Palm, Staff, Sun, Terrace} from '../art/sets';
import {Camera, Display, Label, Line, Stage, Texture, Trace, arcPath, between, cameraBetween, centerCamera, color, mix, useShotTime, vignetteSpring}
  from '../art/stage';
import type {Point} from '../art/stage';

const pt = (x: number, y: number): Point => ({x, y});
const nearZenith = 0.6;
const firstMark = {top: pt(776, 477), bottom: pt(776, 730)};
const secondMark = {top: pt(1255, 498), bottom: pt(1255, 744)};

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
  const reveal = between(t, 7.35, 9.9);
  const release = between(t, 3.42, 4.17);
  const approach = cameraBetween({x: 690, y: 459, zoom: 1.08}, {x: 767, y: 481, zoom: 1.16}, between(t, 0.55, 3.3));
  const pose = cameraBetween(approach, {x: 801, y: 514, zoom: 1.28}, between(t, 3.2, 7));
  const camera = cameraBetween(pose, centerCamera, reveal);
  const grip = pt(mix(510, 790, walk) - 14 * plant, mix(558, 589, plant));
  const actor = poseFor({
    x: 407, ground: 730, scale: 1.23, walking: {distance: 280, progress: walk},
    reach: grip, reachWeight: 1 - release,
    gesture: 'grip', handAngle: 3 * (1 - plant),
    crouch: 4 * examine, tilt: 4 + 6 * (plant - release) + 7 * examine,
  });
  const staff = plant === 1 ? firstMark : heldStaff(actor.hand, 0.08 * (1 - plant), 112, 141);
  const secondPlant = between(t, 8.55, demoTiming.secondPlant);
  const right = poseFor({
    x: 1159, ground: 744, scale: 1.20, reach: pt(mix(1235, 1255, secondPlant), mix(567, 604, secondPlant)),
    reachWeight: 1 - between(t, 10.88, 11.65), gesture: 'grip', handAngle: 0, tilt: 3 + 7 * secondPlant,
  });
  const secondStaff = secondPlant === 1 ? secondMark : heldStaff(right.hand, 0.23 * (1 - secondPlant), 106, 140);
  const shadow = rayAtHeight(firstMark.top, firstMark.bottom.y, exampleAngle);
  const otherShadow = rayAtHeight(secondMark.top, secondMark.bottom.y, nearZenith);
  const split = mix(1615, 919, reveal);
  const hook = between(t, 4.65, 5.95) * (1 - between(t, 7.75, 8.55));
  return (
    <Stage>
      <Terrace time={t} pose={camera} sun={rayAtHeight(firstMark.top, 190, exampleAngle)} coast name="hook" />
      <Camera pose={camera}>
        <GroundShadow base={firstMark.bottom} tip={shadow} alpha={between(t, demoTiming.firstPlant, 3.72) * 0.73} />
        <ellipse cx={776} cy={730} rx={24} ry={6} fill={color.wood} opacity="0.28" />
        <Staff {...staff} />
        <Character actor={mira} pose={actor} frame={frame} glance={mix(0.58, 0.93, examine)}
          lookDown={examine * 0.8} mood={t >= 5.42 && t < 5.76 ? 'surprised' : 'curious'} />
        {Array.from({length: 7}, (_, i) => {
          const impact = between(t, demoTiming.firstPlant, 3.84);
          return <ellipse key={i} cx={776 + (i - 3) * 16 * impact} cy={731 - (12 + i % 3 * 6) * Math.sin(impact * Math.PI)}
            rx={3 + i % 3} ry="2.1" opacity={Math.sin(impact * Math.PI) * 0.67} fill="#f3cf9d" />;
        })}
      </Camera>
      <g transform={`translate(0 ${12 * (1 - hook)})`} opacity={hook}>
        <Display x={111} y={160} size={88}>Seberapa besar</Display>
        <Display x={111} y={249} size={88}>Bumi?</Display>
      </g>
      <defs><clipPath id="other-terrace"><path d={`M${split + 109} 0H1600V900H${split - 130}Z`} /></clipPath></defs>
      {reveal > 0 && (
        <g clipPath="url(#other-terrace)">
          <Terrace time={t + 8} pose={centerCamera} sun={rayAtHeight(secondMark.top, 190, nearZenith)} coast={false} name="other" />
          <GroundShadow base={secondMark.bottom} tip={otherShadow} alpha={0.6 * between(t, demoTiming.secondPlant, 10.97)} />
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
  const alex = {top: pt(533, 415), bottom: pt(533, 706)};
  const aswan = {top: pt(1154, 415), bottom: pt(1154, 706)};
  const alexShadow = rayAtHeight(alex.top, alex.bottom.y, exampleAngle);
  const aswanShadow = rayAtHeight(aswan.top, aswan.bottom.y, nearZenith);
  const alexSun = rayAtHeight(alex.top, 220, exampleAngle);
  const aswanSun = rayAtHeight(aswan.top, 220, nearZenith);
  const arifFinger = pt(1248, 506);
  const pointAngle = Math.atan2(aswanSun.y - arifFinger.y, arifFinger.x - aswanSun.x) * 180 / Math.PI;
  const camera = cameraBetween(centerCamera, {x: 644, y: 530, zoom: 1.57}, between(t, 11.5, 14));
  const triangle = `M${alex.top.x} ${alex.top.y}L${alex.bottom.x} ${alex.bottom.y}H${alexShadow.x}Z`;
  const angleMark = arcPath(alex.top, 97, Math.PI / 2 - radians(exampleAngle), Math.PI / 2);
  const miraPose = poseFor({
    x: 356, ground: 706, scale: 1.30,
    reach: pt(mix(428, 452, measure), mix(529, 550, measure)), reachWeight: raise,
    gesture: 'grip', handAngle: -12 + 25 * measure,
    tilt: 3 + 7 * measure, crouch: 3 * measure,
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
          <Line from={rayAtHeight(alex.top, 307, exampleAngle)} to={alexShadow} fill="#fff2be" width={5} reveal={ray} />
        </g>
        <GroundShadow base={alex.bottom} tip={alexShadow} />
        <GroundShadow base={aswan.bottom} tip={aswanShadow} />
        <Staff {...alex} />
        <Staff {...aswan} />
        {t > 7 && (
          <g opacity={between(t, 7.1, 7.7)}>
            <Line from={miraPose.hand} to={alex.bottom} fill={color.wood} width={5} reveal={measure} />
            <Line from={alex.bottom} to={alexShadow} fill={color.coral} width={8} reveal={measure} />
          </g>
        )}
        <Character actor={mira} pose={miraPose} frame={frame} glance={0.77} lookDown={measure * 0.7} />
        <Character actor={arif} pose={arifPose} frame={frame} glance={0.72} lookDown={-pointAtSun * 0.75}
          mood={t > 4.5 ? 'smile' : 'curious'} />
        <path d={triangle} fill={color.sun} opacity={mark * 0.54} />
        <Trace d={triangle} reveal={mark} fill={color.rust} width={4} />
        <g opacity={between(t, 11.6, 12.9)}>
          <path d={`M${alex.bottom.x} ${alex.bottom.y - 13}h13v13`} fill="none" stroke={color.rust} strokeWidth="2.5" />
          <Trace d={angleMark} fill={color.rust} width={4.5} />
          <Line from={pt(alex.top.x + 115, alex.top.y + 84)} to={pt(alex.top.x + 17, alex.top.y + 96)} fill={color.rust} width={2.3} />
          <Label x={alex.top.x + 122} y={alex.top.y + 90} size={26} strong fill={color.rust}>Sudut dari bayangan</Label>
          <Line from={pt(603, 602)} to={pt(544, 610)} fill={color.rust} width={1.8} />
          <Label x={613} y={607} size={23} fill={color.ink}>Tinggi tongkat</Label>
          <Line from={pt(602, 680)} to={pt(561, 705)} fill={color.rust} width={1.8} />
          <Label x={612} y={681} size={23} fill={color.ink}>Panjang bayangan</Label>
        </g>
      </Camera>
      <g opacity={1 - between(t, 11.5, 13.4)}>
        <Display x={109} y={111} size={55}>Aleksandria</Display>
        <Label x={111} y={157} size={29}>Bayangan terlihat</Label>
        <Display x={992} y={111} size={55}>Kawasan Aswan</Display>
        <Label x={995} y={157} size={29} fill="#305553">Bayangan nyaris hilang</Label>
        <Label x={111} y={204} size={23} fill={color.ink}>Tengah hari setempat</Label>
        <Label x={111} y={235} size={23} fill={color.ink}>Sekitar solstis Juni</Label>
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
  const staff = {top: pt(756, 537), bottom: pt(756, 740)};
  const closingAngle = -23;
  const shadow = rayAtHeight(staff.top, staff.bottom.y, closingAngle);
  const miraPose = poseFor({
    x: 622, ground: 739, scale: 1.17, reach: pt(mix(676, 727, arc), mix(581, 555, arc)), reachWeight: show,
    gesture: 'open', handAngle: -25, turn: 0.32 + 0.2 * show, tilt: 3 + 6 * show,
  });
  const arifPose = poseFor({x: 946, ground: 750, scale: 1.14, facing: -1, turn: 0.42, tilt: 4 + 3 * show});
  const title = vignetteSpring(frame, 420);
  return (
    <Stage background={color.mint}>
      <Terrace time={t + 26} pose={camera} sun={rayAtHeight(staff.top, 212, closingAngle)} coast dusk name="ending" />
      <Camera pose={camera}>
        <GroundShadow base={staff.bottom} tip={shadow} alpha={0.63} />
        <Line from={staff.bottom} to={shadow} fill={color.sun} width={5}
          reveal={between(t, 2.18, 3.44)} opacity={between(t, 2.18, 2.85) * 0.86} />
        <Trace d={`M${shadow.x} ${shadow.y}C413 697 492 449 774 412C1067 385 1306 479 1231 606C1166 713 948 756 ${staff.bottom.x} ${staff.bottom.y}`}
          width={6} fill={color.sun} reveal={arc} />
        <Staff {...staff} />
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
