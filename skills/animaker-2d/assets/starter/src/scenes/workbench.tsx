import {useCurrentFrame} from 'remotion';
import type {ReactNode} from 'react';
import {arcCount, exampleAngle, exampleArcKm, exampleShadowCm, fullTurn, north, numberId, practiceAngle,
  practiceArcKm, radians, rayAtHeight} from '../art/earth-model';
import {Character, arif, mira, poseFor} from '../art/rig';
import {GroundShadow, Staff, Terrace} from '../art/sets';
import {Camera, Display, Label, Line, Mark, Stage, Trace, arcPath, between, cameraBetween, color, mix,
  pointAt, useShotTime} from '../art/stage';
import type {CameraPose, Point} from '../art/stage';
import {demoTiming} from '../demo-timing';

const pt = (x: number, y: number): Point => ({x, y});
const format = (value: number) => numberId.format(value);
const centimeter = new Intl.NumberFormat('id-ID', {maximumFractionDigits: 1});

function Bench({camera, time, children}: {camera: CameraPose; time: number; children: ReactNode}) {
  return (
    <Stage background={color.paper}>
      <Terrace time={time} pose={camera} sun={pt(1308, 194)} coast name="bench" />
      <Camera pose={camera}>
        <path d="M351 740q307-28 899 3l92 29q-335 50-1066 1Z" fill="#8e694f" opacity=".3" />
        <path d="M472 589H507V759H472ZM1110 589h37v170h-37Z" fill="#775044" />
        <path d="M477 592h12v167h-12Zm637 0h12v167h-12Z" fill="#a26a50" />
        <path d="M389 599 466 522h687l93 77v41H389Z" fill="#9b654c" />
        <path d="M389 599 466 522h687l93 77Z" fill="#efc486" />
        <path d="M458 544h702m-729 28h762m-799 27h845" stroke="#b37e59" strokeWidth="3" opacity=".57" />
        <path d="M412 619h806" stroke="#be8257" strokeWidth="5" strokeLinecap="round" />
        {children}
      </Camera>
    </Stage>
  );
}

export function ShadowBench() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const top = pt(808, 230);
  const base = pt(top.x, 564);
  const shadow = rayAtHeight(top, base.y, exampleAngle);
  const measureShadow = t >= demoTiming.measuringShadow;
  const heightTrack = between(t, 5.75, 8.57);
  const set = between(t, 10.7, demoTiming.rulerSet);
  const release = between(t, 13.26, 14.1);
  const reveal = between(t, 15.95, 16.55);
  const position = cameraBetween(
    {x: 775, y: 468, zoom: 1.02}, {x: 824, y: 448, zoom: 1.19}, heightTrack,
  );
  const close = cameraBetween(
    {x: 810, y: 540, zoom: 1.27}, {x: 851, y: 566, zoom: 1.63}, between(t, 11.7, 15.7),
  );
  const handle = pt(784, 579);
  const pose = poseFor({
    x: 665, ground: 757, scale: 1.48, turn: 0.62,
    reach: measureShadow ? pt(mix(720, handle.x, set), mix(516, handle.y, set)) : pt(765, mix(458, 510, heightTrack)),
    reachWeight: measureShadow ? 1 - release : between(t, 5.05, 6.23) * (1 - between(t, 8.7, 9.6)),
    gesture: measureShadow ? 'grip' : 'point', handAngle: measureShadow ? 13 : -22,
    tilt: 5 + 7 * set, crouch: 5 * set,
  });
  const inPlace = set === 1;
  const ruler = inPlace ? handle : pose.hand;
  const zero = pt(ruler.x + base.x - handle.x, ruler.y - 4);
  const scale = (base.y - top.y) / 100;
  return (
    <Bench camera={measureShadow ? close : position} time={t + 31}>
      <ellipse cx={821} cy={565} rx={61} ry={20} fill="#b4825b" opacity=".31" />
      <path d="M783 557h50l16 11h-72Z" fill="#896253" />
      <Staff top={top} bottom={base} />
      <GroundShadow base={base} tip={shadow} alpha={0.8} />
      {measureShadow ? (
        <>
          <path d={`M${ruler.x - 12} ${ruler.y - 8}h118a6 6 0 0 1 6 6v13h-130Z`}
            fill={color.sun} stroke="#865d46" strokeWidth="2" />
          {Array.from({length: 21}, (_, i) => (
            <path key={i} d={`M${zero.x + scale * i} ${zero.y - 1}v${i % 5 === 0 ? 11 : 6}`}
              stroke={color.wood} strokeWidth={i % 5 === 0 ? 2 : 1} />
          ))}
          {inPlace && (
            <g>
              <Line from={base} to={shadow} fill={color.rust} width={6} reveal={between(t, 12.8, 14.05)} />
              <Line from={shadow} to={pt(shadow.x, zero.y + 9)} fill={color.rust} width={2.4} />
              <Mark point={shadow} fill={color.sun} size={4} />
              <g opacity={reveal}><Display x={928} y={553} size={52}>≈ {centimeter.format(exampleShadowCm)} cm</Display></g>
            </g>
          )}
        </>
      ) : (
        <g opacity={between(t, 5.55, 6.1)}>
          <Line from={pt(860, top.y)} to={pt(860, base.y)} width={5} fill={color.sea} reveal={heightTrack} />
          <Line from={pt(843, top.y)} to={pt(874, top.y)} width={4} fill={color.sea} />
          <g opacity={between(t, 7.75, 8.4)}>
            <Line from={pt(843, base.y)} to={pt(874, base.y)} width={4} fill={color.sea} />
            <Display x={891} y={419} size={82}>1 m</Display>
          </g>
        </g>
      )}
      <Character actor={mira} pose={pose} frame={frame} glance={0.93} lookDown={measureShadow ? 0.67 : 0.14}
        mood={reveal > 0.5 ? 'smile' : 'curious'} />
      <Label x={measureShadow ? 495 : 439} y={measureShadow ? 337 : 208} strong>Peragaan ukuran</Label>
    </Bench>
  );
}

export function VerticalBench() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const curve = between(t, demoTiming.modelStart, 6.95);
  const tilt = radians(24 * between(t, 6.18, 9.6));
  const center = pt(817, 556);
  const r = 228;
  const base = pointAt(center, r, north - tilt);
  const top = pointAt(center, r + 80, north - tilt);
  const right = pointAt(center, r, north);
  const draw = between(t, 5.5, 9.25);
  const light = between(t, demoTiming.modelStart, 5.1) * (1 - between(t, 7.35, 8.55));
  const camera = cameraBetween({x: 780, y: 442, zoom: 1.16}, {x: 820, y: 422, zoom: 1.04}, curve);
  const pose = poseFor({x: 1026, ground: 766, scale: 1.44, facing: -1, turn: 0.57,
    reach: pt(932, 512), reachWeight: between(t, 4.7, 6.05) * (1 - between(t, 9.3, 10.3)),
    gesture: 'point', handAngle: -35, tilt: 8});
  return (
    <Bench time={t + 48} camera={camera}>
      <path d={`M${center.x - r} ${center.y}A${r} ${r} 0 0 1 ${center.x + r} ${center.y}Z`}
        fill={color.ocean} stroke="#204853" strokeWidth="8" />
      <Trace d={arcPath(center, r - 18, Math.PI, 2 * Math.PI)} fill="#8db7a0" width={4} reveal={curve} />
      <path d="M636 548h365l20 17H616Z" fill="#436c65" />
      <Line from={base} to={top} fill={color.sun} width={11} />
      <Line from={right} to={pt(right.x, right.y - 80)} fill={color.light} width={11} />
      {[-60, 0, 60].map((offset) => {
        const x = center.x + offset;
        return <Line key={offset} from={pt(x, 181)} to={pt(x, 229)}
          width={5} fill={color.ochre} reveal={light} opacity={light} />;
      })}
      <g opacity={draw}>
        <Trace d={arcPath(center, r + 6, north - tilt, north)} fill={color.coral} width={7} />
        <Label x={560} y={240} strong>Arah tegak mengikuti permukaan</Label>
      </g>
      <Character actor={arif} pose={pose} frame={frame} glance={0.94} lookDown={0.11} mood="curious" />
    </Bench>
  );
}

type ArcDemo = 'turn' | 'piece' | 'challenge';

export function ArcBench({mode}: {mode: ArcDemo}) {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const challenge = mode === 'challenge';
  const turn = mode === 'turn';
  const onePart = challenge ? practiceAngle : exampleAngle;
  const length = challenge ? practiceArcKm : exampleArcKm;
  const base = turn || challenge ? 0 : demoTiming.arcInHand;
  const camera = cameraBetween({x: 805, y: 443, zoom: 1.03}, {x: 818, y: 439, zoom: 1.28},
    between(t, base + 0.7, base + 3.35));
  const center = pt(798, 395);
  const radius = 176;
  const progress = between(t, base + 1.2, base + (turn ? 4.6 : 2.25));
  const tilt = radians(turn ? mix(0.8, fullTurn, progress) : onePart);
  const rim = pointAt(center, radius, north + tilt);
  const pivot = pt(970, 490);
  const touch = pointAt(pivot, 42, radians(mix(27, -39, progress)));
  const release = turn ? 4.6 : 2.25;
  const pose = poseFor({
    x: 1082, ground: 741, scale: 1.55, facing: -1, turn: 0.63, tilt: 8,
    reach: touch, reachWeight: between(t, base + 0.5, base + 1.2) * (1 - between(t, base + release, base + release + 0.78)),
    gesture: 'grip', handAngle: -16 - 29 * progress,
  });
  const degreesVisible = between(t, base + (turn ? 3.95 : 1.55), base + (turn ? 4.35 : 2.14));
  const lengthVisible = challenge
    ? between(t, 6.03, 6.57)
    : between(t, base + 1.0, base + 2.46);
  return (
    <Bench time={t + 57} camera={camera}>
      <path d="M658 545h280l22 24H634Z" fill="#896356" />
      <path d="M679 493h238l21 60H658Z" fill="#563f37" />
      <circle cx={center.x + 6} cy={center.y + 8} r={radius + 9} fill="#6c493d" />
      <circle cx={center.x} cy={center.y} r={radius + 9} fill="#d99c69" />
      <circle cx={center.x} cy={center.y} r={radius} fill="#2d646d" stroke={color.light} strokeWidth="3" />
      {Array.from({length: 12}, (_, i) => {
        const angle = i * Math.PI / 6;
        return <Line key={i} from={pointAt(center, radius - 13, angle)} to={pointAt(center, radius - 3, angle)}
          fill={color.mint} width={2.5} opacity={0.66} />;
      })}
      <path d="M925 472h35q16 0 16 16v15h-51Z" fill="#805b49" />
      <Line from={pivot} to={touch} width={12} fill="#7a4e40" />
      <Mark point={pivot} fill="#b68c63" size={9} />
      <g opacity={turn ? 1 : progress}>
        {turn && progress === 1
          ? <circle cx={center.x} cy={center.y} r={radius} fill="none" stroke={color.sun} strokeWidth="11" />
          : <Trace d={arcPath(center, radius, north, north + tilt)} fill={color.sun} width={11} />}
        <Line from={center} to={pointAt(center, radius - 12, north + tilt)} width={6} fill={color.sun} />
        <Mark point={rim} fill={color.coral} size={8} />
        <Mark point={center} fill={color.sun} size={10} />
      </g>
      <Character actor={challenge ? mira : arif} pose={pose} frame={frame} glance={0.96}
        lookDown={-0.16} mood={degreesVisible > 0.7 ? 'smile' : 'curious'} />
      {!turn && (
        <g opacity={lengthVisible}>
          <path d="M448 415h170v132H448Z" fill={color.light} />
          <Line from={pt(466, 511)} to={pt(598, 511)} fill={color.rust} width={4} />
          <Display x={467} y={481} size={36}>{format(length)} km</Display>
          <Label x={468} y={534} size={20}>panjang busur</Label>
        </g>
      )}
      <g opacity={degreesVisible}>
        <Display x={660} y={163} size={79}>{format(turn ? fullTurn : onePart)}°</Display>
        <Label x={654} y={198} size={30} strong>{turn ? 'Satu putaran' : challenge ? 'Contoh baru' : `Satu dari ${arcCount} potongan`}</Label>
      </g>
    </Bench>
  );
}
