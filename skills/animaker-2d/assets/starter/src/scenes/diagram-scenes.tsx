import {interpolateColors, useCurrentFrame} from 'remotion';
import egypt from '../art/egypt-map.json';
import {arcCount, exampleAngle, exampleArcKm, exampleCircumferenceKm, fullTurn, north, numberId, radians, tangentShadow}
  from '../art/earth-model';
import {Compass, MapPlate} from '../art/map';
import {Display, Label, Line, Mark, Stage, Texture, Trace, arcPath, between, color, mix, pointAt, useShotTime}
  from '../art/stage';
import type {Point} from '../art/stage';
import {demoTiming} from '../demo-timing';

const pt = (x: number, y: number): Point => ({x, y});
const arcAngle = radians(exampleAngle);
const wheelCenter = pt(1109, 473);
const wheelRadius = 249;
const degrees = (value: number) => `${numberId.format(value)}°`;
const betweenPoints = (from: Point, to: Point, progress: number) => pt(mix(from.x, to.x, progress), mix(from.y, to.y, progress));

export function Geometry() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const rays = between(t, 0.52, 3.1);
  const showRadials = between(t, 5.3, 8.06);
  const showArc = between(t, 7.15, 10.5);
  const enlarge = between(t, 1.7, 5.25);
  const center = pt(mix(694, 590, enlarge), mix(814, 776, enlarge));
  const r = 443;
  const theta = radians(mix(exampleAngle, 24, enlarge));
  const rightTop = pointAt(center, r + 106, north);
  const rightBase = pointAt(center, r, north);
  const leftTop = pointAt(center, r + 106, north - theta);
  const leftBase = pointAt(center, r, north - theta);
  const foot = tangentShadow(leftTop, leftBase, theta);
  const littleArc = arcPath(leftTop, 51, Math.PI / 2 - theta, Math.PI / 2);
  return (
    <Stage background={color.deep}>
      <Texture id="geom-stipples" fill="#537272" opacity={0.15} />
      <g>
        <circle cx={center.x} cy={center.y} r={r + 14} fill="none" stroke="#9bc8ae" strokeWidth="2" opacity="0.34" />
        <circle cx={center.x} cy={center.y} r={r} fill={color.ocean} stroke="#b2d3b9" strokeWidth="5" />
        <Line from={pointAt(leftBase, 68, Math.PI - theta)} to={pointAt(leftBase, 61, -theta)} fill={color.mint} width={3} />
        <Line from={pt(rightBase.x - 58, rightBase.y)} to={pt(rightBase.x + 58, rightBase.y)} fill={color.mint} width={3} />
        <Line from={leftTop} to={leftBase} fill={color.light} width={10} />
        <Line from={rightTop} to={rightBase} fill={color.light} width={10} />
        <Line from={leftBase} to={foot} fill={color.coral} width={8} />
        <Line from={leftTop} to={foot} fill={color.sun} width={4} reveal={rays} opacity={0.78} />
        <Trace d={littleArc} fill={color.coral} width={5} reveal={showArc} />
        {[leftTop.x, mix(leftTop.x, rightTop.x, 0.55), rightTop.x].map((x, i) => (
          <g key={i} opacity={rays}>
            <Line from={pt(x, 78)} to={pt(x, i === 0 ? leftTop.y : i === 2 ? rightTop.y : rightBase.y - 25)}
              fill={color.sun} reveal={rays} width={3.5} />
            <path d={`M${x - 5} 122l5 8 5-8`} fill="none" stroke={color.sun} strokeWidth="2.8" />
          </g>
        ))}
        <Line from={leftBase} to={center} fill={color.paper} width={3} reveal={showRadials} dashed />
        <Line from={rightBase} to={center} fill={color.paper} width={3} reveal={showRadials} dashed />
        <Trace d={arcPath(center, 99, north - theta, north)} width={5} fill={color.coral} reveal={showArc} />
        <Trace d={arcPath(center, r + 18, north - theta, north)} width={8} fill={color.coral} reveal={showArc} />
        <g opacity={showRadials}>
          <circle cx={center.x} cy={center.y} r="7" fill={color.light} />
          <Label x={center.x + 18} y={center.y + 10} size={25} fill={color.light}>pusat</Label>
        </g>
        <g opacity={showArc}>
          <Label x={leftTop.x - 13} y={leftTop.y + 76} size={34} anchor="end" fill={color.coral} strong>θ</Label>
          <Label x={center.x - 23} y={center.y - 112} size={34} anchor="middle" fill={color.coral} strong>θ</Label>
        </g>
      </g>
      <g opacity={between(t, 0.6, 2.4)}>
        <Label x={1081} y={176} size={29} fill={color.mint}>Cahaya Matahari</Label>
        <Display x={1078} y={247} size={59} fill={color.light}>Hampir sejajar</Display>
      </g>
      <g opacity={between(t, 3.3, 5.05)}>
        <Label x={1081} y={321} size={28} fill={color.light}>Model segaris utara–selatan</Label>
        <Label x={1081} y={362} size={28} fill={color.light}>Matahari tepat di atas Aswan</Label>
      </g>
      <g opacity={showArc}>
        <path d="M1081 486h386" stroke="#70948c" strokeWidth="2" />
        <Display x={1078} y={576} size={52} fill={color.coral}>Sudut yang sama</Display>
        <Label x={1081} y={636} size={28} fill={color.light}>di tongkat dan di pusat Bumi</Label>
      </g>
      <Label x={1081} y={96} size={25} fill={color.mist}>Penampang skematis · sudut diperbesar</Label>
    </Stage>
  );
}

function WheelOutline({reveal = 1}: {reveal?: number}) {
  return (
    <g opacity={reveal}>
      <circle cx={wheelCenter.x} cy={wheelCenter.y} r={wheelRadius + 22} fill="none" stroke="#759187"
        strokeWidth="1.7" strokeDasharray="2 11" />
      <circle cx={wheelCenter.x} cy={wheelCenter.y} r={wheelRadius} fill="#245460" stroke="#87a899" strokeWidth="3" />
      <circle cx={wheelCenter.x} cy={wheelCenter.y} r={wheelRadius - 47} fill="none" stroke="#56968d" strokeWidth="1.6" />
      <circle cx={wheelCenter.x} cy={wheelCenter.y} r="7" fill={color.mint} />
    </g>
  );
}

export function MapJourney() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const route = between(t, 1.0, 4.45);
  const transfer = between(t, demoTiming.angleTransfer, 7.7);
  const radiusReveal = between(t, 5.4, 8.45);
  const full = between(t, 8.02, 10.57);
  const alex = pt(...egypt.alexandria as [number, number]);
  const aswan = pt(...egypt.aswan as [number, number]);
  const mapOffset = pt(24, 32);
  const arcStart = pointAt(wheelCenter, wheelRadius, north);
  const arcEnd = pointAt(wheelCenter, wheelRadius, north + arcAngle);
  const start = betweenPoints(pt(mapOffset.x + alex.x, mapOffset.y + alex.y), arcStart, transfer);
  const end = betweenPoints(pt(mapOffset.x + aswan.x, mapOffset.y + aswan.y), arcEnd, transfer);
  return (
    <Stage background={color.night}>
      <Texture id="cartographer-paper" fill="#8ba794" opacity={0.16} />
      <MapPlate id="egypt-map-mask" x={mapOffset.x} y={mapOffset.y} data={egypt}>
        <Compass x={562} y={287} />
        {transfer === 0 && <Line from={alex} to={aswan} fill={color.rust} width={7} reveal={route} />}
        <Mark point={alex} size={11} />
        <Mark point={aswan} fill={color.rust} size={11} />
        <Label x={alex.x - 15} y={alex.y + 51} size={27} anchor="end" strong>Aleksandria</Label>
        <Label x={aswan.x - 17} y={aswan.y + 27} size={27} anchor="end" strong>Aswan</Label>
        <g transform={`translate(177 ${mix(455, 427, route)})`} opacity={route}>
          <rect x="-14" y="-49" width="217" height="77" rx="11" fill={color.paper} opacity="0.95" />
          <Display x={0} y={0} size={51} fill={color.rust}>{numberId.format(exampleArcKm)} km</Display>
          <Label x={1} y={22} size={20} fill={color.ink}>jarak contoh</Label>
        </g>
      </MapPlate>
      <Label x={96} y={65} size={26} fill={color.mist}>Lokasi modern · garis skematis</Label>
      <WheelOutline reveal={radiusReveal} />
      {transfer > 0 && transfer < 1 && <Line from={start} to={end}
        fill={interpolateColors(transfer, [0, 1], [color.rust, color.coral])} width={mix(7, 17, transfer)} />}
      <g opacity={between(transfer, 0.78, 1)}>
        <Line from={wheelCenter} to={arcStart} fill={color.mint} width={3} />
        <Line from={wheelCenter} to={arcEnd} fill={color.mint} width={3} />
        {transfer === 1 && <Trace d={arcPath(wheelCenter, wheelRadius, north, north + arcAngle)} fill={color.coral} width={17} />}
        <Display x={wheelCenter.x + 31} y={wheelCenter.y - 123} size={63} fill={color.coral}>{degrees(exampleAngle)}</Display>
      </g>
      <g opacity={full}>
        <circle cx={wheelCenter.x} cy={wheelCenter.y} r={wheelRadius + 39} fill="none" stroke={color.sun}
          strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - full}
          transform={`rotate(-90 ${wheelCenter.x} ${wheelCenter.y})`} />
        <Display x={wheelCenter.x} y={563} size={93} fill={color.light} anchor="middle">{degrees(fullTurn)}</Display>
        <Label x={wheelCenter.x} y={608} size={28} fill={color.mist} anchor="middle">satu putaran</Label>
      </g>
    </Stage>
  );
}

export function Wheel() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const progress = Math.max(0, Math.min(1, (t - demoTiming.wheelCountStart) / (demoTiming.wheelCountEnd - demoTiming.wheelCountStart)));
  const count = 1 + Math.floor((arcCount - 1) * progress);
  const ratio = between(t, demoTiming.wheelCountEnd, 2.65);
  const multiply = between(t, 4.12, 5.54);
  const result = between(t, 6.55, 7.04);
  const note = between(t, 8.85, 10.68);
  return (
    <Stage background={color.night}>
      <Texture id="loop-stipples" fill="#90ae9c" opacity={0.18} />
      <WheelOutline />
      <circle cx={wheelCenter.x} cy={wheelCenter.y} r={wheelRadius} fill="none" stroke="#4f7f79" strokeWidth="9" />
      <circle cx={wheelCenter.x} cy={wheelCenter.y} r={wheelRadius} fill="none" stroke={color.coral}
        strokeWidth={17} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - count / arcCount}
        transform={`rotate(-90 ${wheelCenter.x} ${wheelCenter.y})`} />
      {Array.from({length: arcCount}, (_, i) => {
        const angle = north + i * arcAngle;
        return <Line key={i} from={pointAt(wheelCenter, wheelRadius - 8.5, angle)}
          to={pointAt(wheelCenter, wheelRadius + 8.5, angle)} fill={color.night} width={1.6} opacity={0.63} />;
      })}
      <Display x={wheelCenter.x} y={485} size={142} fill={color.light} anchor="middle">{count}</Display>
      <Label x={wheelCenter.x} y={550} size={35} fill={color.mint} anchor="middle">potongan busur</Label>
      <g opacity={1 - multiply}>
        <Label x={111} y={284} size={32} fill={color.mint}>Berapa potongan?</Label>
        <Display x={106} y={401} size={91} fill={color.light}>{degrees(fullTurn)} ÷ {degrees(exampleAngle)}</Display>
        <g opacity={ratio} transform={`translate(0 ${20 * (1 - ratio)})`}>
          <path d="M109 456h498" stroke="#62968d" strokeWidth="3" />
          <Display x={108} y={564} size={104} fill={color.coral}>= {arcCount}</Display>
        </g>
      </g>
      <g opacity={multiply}>
        <Label x={112} y={311} size={37} fill={color.mint}>{arcCount} × {numberId.format(exampleArcKm)} km</Label>
        <path d="M110 365h493" stroke="#62968d" strokeWidth="3" />
        <g opacity={result} transform={`translate(0 ${26 * (1 - result)})`}>
          <Display x={103} y={506} size={110} fill={color.sun}>≈ {numberId.format(exampleCircumferenceKm)}</Display>
          <Display x={108} y={585} size={68} fill={color.light}>kilometer</Display>
          <g opacity={note}>
            <Label x={112} y={693} size={29} fill={color.mist}>Bumi dianggap bulat · jarak contoh</Label>
          </g>
        </g>
      </g>
    </Stage>
  );
}
