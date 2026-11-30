import {useCurrentFrame} from 'remotion';
import {demoTiming} from '../demo-timing';
import {exampleAngle, exampleCircumferenceKm, north, numberId, rayAtHeight} from '../art/earth-model';
import {Character, poseFor} from '../art/rig';
import {eratosthenes, riverObserver} from '../art/ptolemaic-cast';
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

function walkThrough(time: number, start: number, end: number) {
  const elapsed = Math.max(0, Math.min(end - start, time - start));
  const ramp = 0.24;
  const distance = end - start - ramp;
  if (elapsed < ramp) return elapsed * elapsed / (2 * ramp * distance);
  const remaining = end - start - elapsed;
  if (remaining < ramp) return 1 - remaining * remaining / (2 * ramp * distance);
  return (elapsed - ramp / 2) / distance;
}

export function Courtyard() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const walk = walkThrough(t, 0.18, 2.75);
  const plant = between(t, 2.72, demoTiming.firstPlant);
  const examine = between(t, 4.37, 6.3) * (1 - between(t, 12.9, 15.0));
  const reveal = between(t, 7.75, 11.1);
  const measure = between(t, 4.55, 6.5);
  const compare = between(t, 12.35, 14.25);
  const bridge = between(t, 16.25, 18.35);
  const release = between(t, 3.42, 4.17);
  const approach = cameraBetween({x: 594, y: 489, zoom: 1.20}, {x: 755, y: 489, zoom: 1.29}, between(t, 0.32, 3.34));
  const pose = t < 4.2 ? approach : cameraBetween(
    {x: 770, y: 622, zoom: 2.12}, {x: 787, y: 660, zoom: 2.3}, between(t, 4.2, 7.15));
  const camera = cameraBetween(pose, {x: 802, y: 456, zoom: 1.015}, reveal);
  const grip = pt(510 + 280 * walk - 14 * plant, mix(555, 589, plant));
  const actor = poseFor({
    x: 407, ground: 730, scale: 1.23, walking: {distance: 280, progress: walk},
    turn: mix(0.95, 0.74, between(t, 2.45, 3.37)),
    reach: release < 1 ? grip : pt(805, 704), reachWeight: 1 - release + 0.92 * examine,
    gesture: release < 1 ? 'grip' : 'open', handAngle: mix(3 * (1 - plant), 46, examine),
    crouch: 50 * examine, tilt: 6 + 6 * (plant - release) + 30 * examine - 2 * bridge,
  });
  const staff = plant === 1 ? firstMark : heldStaff(actor.hand, 0.25 * (1 - plant), 112, 141);
  const secondWalk = walkThrough(t, 7.8, 9.47);
  const secondPlant = between(t, 9.41, demoTiming.secondPlant);
  const secondObserve = between(t, 11.1, 12.78) * (1 - between(t, 14.85, 16.26));
  const secondRelease = between(t, 10.33, 11.04);
  const right = poseFor({
    x: 1490, ground: 744, scale: 1.20, facing: -1,
    walking: {distance: 142, progress: secondWalk}, turn: mix(0.95, 0.74, between(t, 9.29, 10.4)),
    reach: secondRelease < 1 ? pt(mix(1417, 1255, secondWalk) + 10 * (1 - secondPlant), mix(567, 604, secondPlant))
      : pt(1274, 720),
    reachWeight: 1 - secondRelease + 0.85 * secondObserve,
    gesture: secondRelease < 1 ? 'grip' : 'open', handAngle: mix(0, 45, secondObserve),
    crouch: 44 * secondObserve, tilt: 4 + 6 * secondPlant + 29 * secondObserve - 7 * bridge,
  });
  const secondStaff = secondPlant === 1 ? secondMark : heldStaff(right.hand, -0.23 * (1 - secondPlant), 113, 140);
  const shadow = rayAtHeight(firstMark.top, firstMark.bottom.y, exampleAngle);
  const otherShadow = rayAtHeight(secondMark.top, secondMark.bottom.y, nearZenith);
  const split = mix(1615, 919, reveal);
  const hook = between(t, 0.65, 1.6) * (1 - between(t, 3.52, 4.21));
  return (
    <Stage>
      <Terrace time={t} pose={camera} sun={rayAtHeight(firstMark.top, 190, exampleAngle)} coast name="hook" />
      <Camera pose={camera}>
        <GroundShadow base={rayAtHeight(staff.bottom, 730, exampleAngle)}
          tip={rayAtHeight(staff.top, 730, exampleAngle)} alpha={0.71} />
        <Line from={firstMark.bottom} to={shadow} fill={color.rust} width={5} reveal={measure} opacity={measure} />
        <ellipse cx={776} cy={730} rx={24} ry={6} fill={color.wood} opacity={0.28 * plant} />
        <Staff {...staff} />
        <Character actor={eratosthenes} pose={actor} frame={frame} headTurn={mix(0.96, 0.76, examine)}
          glance={0.76} lookDown={0.12 + 0.8 * examine} mood="surprised"
          reaction={0.58 * between(t, 5.26, 5.57) * (1 - between(t, 5.8, 6.22))} />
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
          <GroundShadow base={rayAtHeight(secondStaff.bottom, 744, nearZenith)}
            tip={rayAtHeight(secondStaff.top, 744, nearZenith)} alpha={0.64} />
          <Staff {...secondStaff} />
          <Character actor={riverObserver} pose={right} frame={frame} glance={0.65}
            headTurn={mix(0.96, 0.78, secondObserve)} lookDown={0.09 + 0.83 * secondObserve} />
          <g opacity={compare}>
            <Line from={pt(otherShadow.x, 749)} to={pt(otherShadow.x + 43, 791)} fill={color.ink} width={2.4} />
            <Label x={otherShadow.x + 54} y={807} size={30} strong>Nyaris hilang</Label>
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
  const shadeEyes = between(t, 7.5, 8.72) * (1 - between(t, 11.53, 12.85));
  const inspect = between(t, 12.45, 14.3) * (1 - between(t, 15.2, 16.75));
  const introduce = between(t, 0.75, 2.41) * (1 - between(t, 4.7, 5.82));
  const investigate = Math.max(introduce, between(t, 17.1, 20.5) * (1 - between(t, 22.0, 23.3)));
  const alex = {top: pt(533, 415), bottom: pt(533, 706)};
  const aswan = {top: pt(1154, 415), bottom: pt(1154, 706)};
  const alexShadow = rayAtHeight(alex.top, alex.bottom.y, exampleAngle);
  const aswanShadow = rayAtHeight(aswan.top, aswan.bottom.y, nearZenith);
  const alexSun = rayAtHeight(alex.top, 220, exampleAngle);
  const aswanSun = rayAtHeight(aswan.top, 220, nearZenith);
  const aswanView = cameraBetween({x: 1094, y: 424, zoom: 1.29}, {x: 1142, y: 441, zoom: 1.24},
    between(t, 7.72, 12.9));
  const alexView = cameraBetween({x: 582, y: 445, zoom: 1.21}, {x: 614, y: 505, zoom: 1.38},
    between(t, 17.0, 20.25));
  const alexIntro = cameraBetween({x: 495, y: 493, zoom: 1.42}, {x: 579, y: 527, zoom: 1.46}, between(t, 0.5, 5.8));
  const start = t < 6 ? alexIntro : t < 16.8 ? aswanView : alexView;
  const camera = cameraBetween(start, {x: 748, y: 578, zoom: 1.56}, between(t, 20.68, 26.35));
  const triangle = `M${alex.top.x} ${alex.top.y}L${alex.bottom.x} ${alex.bottom.y}H${alexShadow.x}Z`;
  const coastPose = poseFor({
    x: 447, ground: 706, scale: 1.25, turn: 0.8,
    reach: pt(560, 697), reachWeight: investigate,
    gesture: 'point', handAngle: 51,
    tilt: 8 + 29 * investigate, crouch: 54 * investigate,
  });
  const riverPose = poseFor({
    x: 1268, ground: 706, scale: 1.24, facing: -1, turn: 0.83,
    reach: pt(mix(1223, 1173, inspect), mix(459, 695, inspect)),
    reachWeight: Math.max(shadeEyes, 0.85 * inspect),
    gesture: 'open', handAngle: mix(-12, 53, inspect),
    tilt: 6 + 27 * inspect, crouch: 50 * inspect,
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
        <Character actor={eratosthenes} pose={coastPose} frame={frame} headTurn={0.82} glance={0.71}
          lookDown={0.49 + 0.48 * investigate} />
        <Character actor={riverObserver} pose={riverPose} frame={frame} headTurn={0.87} glance={0.72}
          lookDown={0.28 + 0.69 * inspect} />
        <path d={triangle} fill={color.sun} opacity={mark * 0.54} />
        <Trace d={triangle} reveal={mark} fill={color.rust} width={4} />
      </Camera>
      <g opacity={between(t, demoTiming.nameReveal - 0.16, demoTiming.nameReveal) * (1 - between(t, 5.15, 6.1))}>
        <Display x={109} y={111} size={58}>Eratosthenes</Display>
        <Label x={111} y={158} size={30}>Peragaan · Aleksandria, abad ke-3 SM</Label>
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
  const mark = between(t, 1.05, 3.68);
  const lift = between(t, 3.77, 5.34);
  const crouch = between(t, 0, 2.61) * (1 - between(t, 4.2, 7.2));
  const camera = cameraBetween({x: 769, y: 621, zoom: 1.72}, {x: 810, y: 480, zoom: 1.12}, between(t, 3.9, 10.88));
  const staff = firstMark;
  const closingAngle = exampleAngle;
  const shadow = rayAtHeight(staff.top, staff.bottom.y, closingAngle);
  const observer = poseFor({
    x: 718, ground: 735, scale: 1.23,
    reach: pt(mix(779, shadow.x, mark), mix(662, shadow.y - 7, mark)), reachWeight: 1 - lift,
    gesture: 'grip', handAngle: mix(28, 57, mark), turn: 0.8,
    tilt: 9 + 31 * crouch, crouch: 57 * crouch,
  });
  const pebble = mark === 1 ? pt(shadow.x, shadow.y - 7) : observer.hand;
  const title = vignetteSpring(frame, 552);
  return (
    <Stage background={color.mint}>
      <Terrace time={t + 26} pose={camera} sun={rayAtHeight(staff.top, 212, closingAngle)} coast name="ending" />
      <Camera pose={camera}>
        <GroundShadow base={staff.bottom} tip={shadow} alpha={0.63} />
        <Line from={staff.bottom} to={shadow} fill={color.sun} width={5}
          reveal={between(t, 2.18, 3.44)} opacity={between(t, 2.18, 2.85) * 0.86} />
        <Staff {...staff} />
        <path d={`M${pebble.x - 7} ${pebble.y + 3}q2-9 8-9 6 1 7 8-7 4-15 1Z`} fill="#a65242" />
        <Character actor={eratosthenes} pose={observer} frame={frame} headTurn={0.85 - arc * 0.12}
          glance={0.72} lookDown={0.54 + crouch * 0.4 - lift * 0.22} mood="smile" reaction={0.72 * lift} />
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
