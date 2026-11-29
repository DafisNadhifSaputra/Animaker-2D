import {useCurrentFrame} from 'remotion';
import {exampleAngle, exampleShadowCm, fullTurn, north, numberId, practiceAngle, practiceArcKm,
  practiceCircumferenceKm, practiceCount, radians, rayAtHeight} from '../art/earth-model';
import {Camera, Display, Label, Line, Mark, Stage, Texture, Trace, arcPath, between, cameraBetween, color,
  pointAt, useShotTime}
  from '../art/stage';
import {demoTiming} from '../demo-timing';
import {ArcBench, ShadowBench} from './workbench';

const formatCm = new Intl.NumberFormat('id-ID', {maximumFractionDigits: 1});
const degree = (angle: number) => `${numberId.format(angle)}°`;

export function Measure() {
  const t = useShotTime(useCurrentFrame());
  if (t >= demoTiming.measuringHeight && t < demoTiming.returnToAngle) return <ShadowBench />;
  const tip = {x: 465, y: 196};
  const base = {x: tip.x, y: 650};
  const shadow = rayAtHeight(tip, base.y, exampleAngle);
  const height = between(t, 5.8, 8.2);
  const ground = between(t, 10, 13.2);
  const turn = between(t, demoTiming.returnToAngle, 23.9);
  const answer = between(t, 25.8, 26.7);
  const angleArc = arcPath(tip, 165, Math.PI / 2 - radians(exampleAngle), Math.PI / 2);
  return (
    <Stage background={color.paper}>
      <path d="M0 0H1600V119Q1176 101 863 139T0 128Z" fill="#ede0b8" />
      <path d="M0 650H1600V900H0Z" fill="#e7c58f" />
      <Texture id="measure-grain" fill="#987252" opacity={0.22} />
      <Label x={105} y={89} strong>Ukur bayangannya</Label>
      <path d={`M${tip.x} ${tip.y}V${base.y}H${shadow.x}Z`} fill={color.sun} opacity={0.69 * between(t, 1, 4.4)} />
      <Line from={{x: 100, y: base.y}} to={{x: 1490, y: base.y}} width={4} fill="#9c694d" />
      <Line from={tip} to={base} width={13} fill={color.wood} />
      <Line from={base} to={shadow} width={11} fill={color.rust} />
      <Line from={rayAtHeight(tip, 157, exampleAngle)} to={shadow} width={5} fill={color.ochre}
        reveal={between(t, 0.35, 2.9)} />
      <path d={`M${base.x} ${base.y - 23}h23v23`} stroke={color.ink} strokeWidth="2.5" fill="none"
        opacity={between(t, 2.7, 4.1)} />
      <g opacity={height * (1 - 0.33 * turn)}>
        <Line from={{x: 398, y: tip.y}} to={{x: 398, y: base.y}} width={3} fill={color.sea} reveal={height} />
        <path d={`M386 ${tip.y}h42M386 ${base.y}h42`} stroke={color.sea} strokeWidth="4" strokeLinecap="round" />
        <Label x={364} y={423} size={29} anchor="end">Tinggi tongkat</Label>
        <Display x={364} y={490} size={79} anchor="end">1 m</Display>
      </g>
      <g opacity={ground * (1 - 0.33 * turn)}>
        <path d={`M${base.x} 671v22H${shadow.x}v-22`} fill="none" stroke={color.rust} strokeWidth="3.5"
          strokeLinecap="round" />
        <Line from={{x: (base.x + shadow.x) / 2, y: 693}} to={{x: 618, y: 716}} width={3} fill={color.rust} reveal={ground} />
        <Label x={638} y={728} size={31} strong fill={color.rust}>Panjang bayangan</Label>
        <Display x={961} y={730} size={59} fill={color.ink}>
          {t < 16.3 ? '… cm' : `≈ ${formatCm.format(exampleShadowCm)} cm`}
        </Display>
      </g>
      <Trace d={angleArc} fill={color.rust} width={6} reveal={turn} />
      <Line from={{x: 477, y: 361}} to={{x: 700, y: 405}} fill={color.rust} width={3} reveal={turn} />
      <g opacity={turn}>
        <Label x={732} y={405} size={34}>Sudut dari garis tegak</Label>
        <Display x={728} y={517} size={133} fill={color.rust}>{answer === 0 ? 'θ' : degree(exampleAngle)}</Display>
      </g>
      <g opacity={answer}>
        <path d="M735 565h449" stroke="#bb9574" strokeWidth="2" />
        <Label x={735} y={610} size={34}>Dari garis tegak ke arah sinar</Label>
      </g>
    </Stage>
  );
}

export function Practice() {
  const t = useShotTime(useCurrentFrame());
  if (t < demoTiming.practiceCardEnd) return <ArcBench mode="challenge" />;
  const center = {x: 1109, y: 473};
  const radius = 249;
  const firstAngle = north + radians(practiceAngle);
  const arcStart = pointAt(center, radius, north);
  const arcEnd = pointAt(center, radius, firstAngle);
  const draw = between(t, 0.25, 3.4);
  const length = between(t, 6.0, 7.1);
  const countIn = between(t, 13.1, 16.15);
  const drawn = 1 + Math.floor((practiceCount - 1) * countIn);
  const multiply = between(t, 18.4, 19.7);
  const result = between(t, demoTiming.practiceResult, demoTiming.practiceResult + 0.5);
  const prompt = between(t, 8.9, 9.7) * (1 - between(t, 12.45, 12.96));
  const pulse = 1 + 0.32 * Math.sin((t - 9.7) * 1.8) * prompt;
  const camera = cameraBetween({x: 764, y: 450, zoom: 1.05}, {x: 822, y: 474, zoom: 1.13},
    between(t, 13.02, 16.15));

  return (
    <Stage background="#e1e9d1">
      <path d="M718 0H1600V900H761Q893 715 769 515Q612 254 718 0Z" fill="#b9d7c3" />
      <Texture id="practice-grain" fill="#749287" opacity={0.20} />
      <Label x={109} y={109} size={29} strong>Latihan · angka contoh</Label>
      <Camera pose={camera}>
      <circle cx={center.x} cy={center.y} r={radius + 20} fill="none" stroke="#7fa89c"
        strokeWidth="2" strokeDasharray="2 9" />
      <circle cx={center.x} cy={center.y} r={radius} fill="#eff3db" stroke="#68948b" strokeWidth="4" />
      <Line from={center} to={arcStart} fill="#719089" width={3} reveal={draw} />
      <Line from={center} to={arcEnd} fill="#719089" width={3} reveal={draw} />
      <Trace d={arcPath(center, 80, north, firstAngle)} fill={color.rust} width={4} reveal={draw} />
      <Trace d={arcPath(center, radius, north, firstAngle)} fill={color.rust} width={10 * pulse} reveal={draw} />
      <Mark point={center} fill={color.sea} size={5} />
      <g opacity={draw}>
        <Line from={{x: 1155, y: 362}} to={{x: 1119, y: 387}} fill={color.rust} width={2} />
        <Label x={1166} y={358} size={39} fill={color.rust} strong>{degree(practiceAngle)}</Label>
      </g>
      {drawn > 1 && (
        <circle cx={center.x} cy={center.y} r={radius} fill="none" stroke={color.rust}
          strokeWidth="33" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - drawn / practiceCount}
          transform={`rotate(-90 ${center.x} ${center.y})`} />
      )}
      {Array.from({length: countIn > 0 ? drawn : 0}, (_, i) => {
        const part = north + i * radians(practiceAngle);
        return <Line key={i} from={pointAt(center, radius - 17, part)} to={pointAt(center, radius + 17, part)}
          width={2} fill={color.light} />;
      })}
      </Camera>
      <g opacity={draw * (1 - between(t, 12.6, 13))}>
        <Display x={102} y={324} size={100} fill={color.rust}>{degree(practiceAngle)}</Display>
        <g opacity={length}>
          <Label x={110} y={391} size={32}>Satu potongan sepanjang</Label>
          <Display x={105} y={498} size={79}>{numberId.format(practiceArcKm)} km</Display>
        </g>
      </g>
      <g opacity={prompt}>
        <Label x={109} y={638} size={36} strong>Kalau lingkarannya lengkap?</Label>
      </g>
      <g opacity={between(t, 13.05, 13.6)}>
        <Label x={110} y={289} size={30}>Banyak potongan</Label>
        <Display x={104} y={391} size={78}>
          {degree(fullTurn)} ÷ {degree(practiceAngle)}{drawn === practiceCount ? ` = ${practiceCount}` : ''}
        </Display>
      </g>
      <g opacity={multiply}>
        <path d="M107 454h487" stroke="#81a49b" strokeWidth="3" />
        <Label x={109} y={517} size={30}>Keliling pada latihan</Label>
        <Display x={104} y={608} size={72}>{practiceCount} × {numberId.format(practiceArcKm)} km</Display>
      </g>
      <g opacity={result}>
        <Display x={104} y={708} size={85} fill={color.rust}>= {numberId.format(practiceCircumferenceKm)} km</Display>
      </g>
    </Stage>
  );
}
