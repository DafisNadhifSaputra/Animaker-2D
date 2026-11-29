import {useCurrentFrame} from 'remotion';
import egypt from '../art/egypt-map.json';
import {Compass, MapPlate} from '../art/map';
import {Sun} from '../art/sets';
import {Display, Label, Line, Mark, Stage, Texture, Trace, arcPath, between, color, mix, pointAt, useShotTime}
  from '../art/stage';
import type {Point} from '../art/stage';

const pt = (x: number, y: number): Point => ({x, y});
const north = -Math.PI / 2;
const turn = 2 * Math.PI;
const arcAngle = turn / 50;
const wheelCenter = pt(1109, 473);
const wheelRadius = 249;

export function Geometry() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const cut = between(t, 0, 1.12);
  const rays = between(t, 0.66, 3.1);
  const showRadials = between(t, 5.3, 8.06);
  const showArc = between(t, 7.15, 10.5);
  const center = pt(655, mix(1006, 778, between(t, 2.35, 5.25)));
  const r = 467;
  const theta = 0.43;
  const rightTop = pointAt(center, r + 106, north);
  const rightBase = pointAt(center, r, north);
  const leftTop = pointAt(center, r + 106, north - theta);
  const leftBase = pointAt(center, r, north - theta);
  const foot = pt(leftTop.x, leftBase.y + (leftBase.x - leftTop.x) * Math.tan(theta));
  const littleArc = arcPath(leftTop, 51, Math.PI / 2 - theta, Math.PI / 2);
  return (
    <Stage background={color.deep}>
      <Texture id="geom-stipples" fill="#537272" opacity={0.15} />
      <g opacity={cut}>
        <circle cx={center.x} cy={center.y} r={r + 14} fill="none" stroke="#9bc8ae" strokeWidth="2" opacity="0.34" />
        <circle cx={center.x} cy={center.y} r={r} fill={color.ocean} stroke="#b2d3b9" strokeWidth="5" />
        <circle cx={center.x} cy={center.y} r={r * 0.73} fill="#285764" stroke="#5f9792" strokeWidth="2" />
        <circle cx={center.x} cy={center.y} r={r * 0.49} fill="#367079" stroke="#609c94" strokeWidth="2" />
        <circle cx={center.x} cy={center.y} r={r * 0.24} fill="#4b9290" stroke="#91b7a3" strokeWidth="2" />
        <Line from={leftTop} to={leftBase} fill={color.light} width={10} />
        <Line from={rightTop} to={rightBase} fill={color.light} width={10} />
        <Line from={leftBase} to={foot} fill={color.coral} width={8} />
        <Line from={leftTop} to={foot} fill={color.sun} width={4} reveal={rays} opacity={0.78} />
        <Trace d={littleArc} fill={color.coral} width={5} reveal={showArc} />
        {[leftTop.x, mix(leftTop.x, rightTop.x, 0.55), rightTop.x].map((x, i) => (
          <g key={i} opacity={rays}>
            <Line from={pt(x, 77)} to={pt(x, (i === 0 ? leftTop.y : rightTop.y) - 13)} fill={color.sun} reveal={rays} width={3} />
            <path d={`M${x - 5} 119l5 8 5-8`} fill="none" stroke={color.sun} strokeWidth="2.4" />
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
      </g>
      <g opacity={between(t, 0.6, 2.3)}>
        <Sun x={1268} y={153} radius={60} />
        <Label x={1020} y={303} size={31} fill={color.mint}>Cahaya Matahari</Label>
        <Display x={1018} y={370} size={63} fill={color.light}>Hampir sejajar</Display>
      </g>
      <g opacity={showArc}>
        <path d="M1030 486h398" stroke="#70948c" strokeWidth="2" />
        <Display x={1020} y={583} size={55} fill={color.coral}>Sudut yang sama</Display>
        <Label x={1023} y={645} size={28} fill={color.light}>di tongkat dan di pusat Bumi</Label>
      </g>
      <Label x={108} y={843} size={25} fill={color.mist}>Penampang · sudut diperbesar</Label>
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
  const transfer = between(t, 4.85, 7.7);
  const radiusReveal = between(t, 5.4, 8.45);
  const full = between(t, 8.02, 10.57);
  const alex = pt(...egypt.alexandria as [number, number]);
  const aswan = pt(...egypt.aswan as [number, number]);
  const curve = `M${alex.x} ${alex.y}Q${alex.x + 35} ${(alex.y + aswan.y) / 2} ${aswan.x} ${aswan.y}`;
  const mapOffset = pt(24, 32);
  const launch = pt(mapOffset.x + alex.x + 56, mapOffset.y + (alex.y + aswan.y) / 2);
  const arcStart = pointAt(wheelCenter, wheelRadius, north);
  const fly = pt(mix(launch.x, arcStart.x, transfer), mix(launch.y, arcStart.y, transfer) - 100 * Math.sin(transfer * Math.PI));
  return (
    <Stage background={color.night}>
      <Texture id="cartographer-paper" fill="#8ba794" opacity={0.16} />
      <MapPlate id="egypt-map-mask" x={mapOffset.x} y={mapOffset.y} data={egypt}>
        <Compass x={562} y={287} />
        <Trace d={curve} fill={color.rust} width={9} reveal={route} />
        <Mark point={alex} size={11} />
        <Mark point={aswan} fill={color.rust} size={11} />
        <Label x={alex.x - 15} y={alex.y + 51} size={27} anchor="end" strong>Aleksandria</Label>
        <Label x={aswan.x - 17} y={aswan.y + 27} size={27} anchor="end" strong>Aswan</Label>
        <g transform={`translate(177 ${mix(455, 427, route)})`} opacity={route}>
          <rect x="-14" y="-49" width="217" height="77" rx="11" fill={color.paper} opacity="0.95" />
          <Display x={0} y={0} size={51} fill={color.rust}>800 km</Display>
          <Label x={1} y={22} size={20} fill={color.ink}>jarak contoh</Label>
        </g>
      </MapPlate>
      <Label x={96} y={810} size={25} fill={color.mist}>Peta skematis · titik memakai nama modern</Label>
      <WheelOutline reveal={radiusReveal} />
      {transfer > 0 && transfer < 1 && <Mark point={fly} size={14} />}
      <g opacity={transfer}>
        <Line from={wheelCenter} to={arcStart} fill={color.mint} width={3} />
        <Line from={wheelCenter} to={pointAt(wheelCenter, wheelRadius, north + arcAngle)} fill={color.mint} width={3} />
        <Trace d={arcPath(wheelCenter, wheelRadius, north, north + arcAngle)} width={17} reveal={transfer} />
        <Display x={wheelCenter.x + 31} y={wheelCenter.y - 123} size={63} fill={color.coral}>7,2°</Display>
      </g>
      <g opacity={full} transform={`translate(0 ${18 * (1 - full)})`}>
        <Trace d={arcPath(wheelCenter, wheelRadius + 39, north + 0.05, north + turn - 0.085)}
          width={4} fill={color.sun} reveal={full} />
        <Display x={wheelCenter.x} y={563} size={93} fill={color.light} anchor="middle">360°</Display>
        <Label x={wheelCenter.x} y={608} size={28} fill={color.mist} anchor="middle">satu putaran</Label>
      </g>
    </Stage>
  );
}

export function Wheel() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const count = Math.min(50, 1 + Math.floor(49 * between(t, 0.58, 4.8)));
  const ratio = between(t, 4.8, 5.15);
  const result = between(t, 5.05, 7.8);
  const note = between(t, 8.7, 10.7);
  return (
    <Stage background={color.night}>
      <Texture id="loop-stipples" fill="#90ae9c" opacity={0.18} />
      <WheelOutline />
      {Array.from({length: 50}, (_, i) => (
        <Trace key={i} d={arcPath(wheelCenter, wheelRadius, north + i * arcAngle, north + (i + 1) * arcAngle - 0.016)}
          fill={i < count ? color.coral : '#4f7f79'} width={i < count ? 17 : 9} />
      ))}
      <Display x={wheelCenter.x} y={485} size={142} fill={color.light} anchor="middle">{count}</Display>
      <Label x={wheelCenter.x} y={550} size={38} fill={color.mint} anchor="middle">potong busur</Label>
      <g opacity={1 - result}>
        <Label x={111} y={284} size={32} fill={color.mint}>Berapa potongan?</Label>
        <Display x={106} y={401} size={91} fill={color.light}>360° ÷ 7,2°</Display>
        <g opacity={ratio} transform={`translate(0 ${20 * (1 - ratio)})`}>
          <path d="M109 456h498" stroke="#62968d" strokeWidth="3" />
          <Display x={108} y={564} size={104} fill={color.coral}>= 50</Display>
        </g>
      </g>
      <g opacity={result} transform={`translate(0 ${32 * (1 - result)})`}>
        <Label x={112} y={311} size={34} fill={color.mint}>50 × 800 km</Label>
        <path d="M110 365h493" stroke="#62968d" strokeWidth="3" />
        <Display x={103} y={506} size={110} fill={color.sun}>≈ 40.000</Display>
        <Display x={108} y={585} size={68} fill={color.light}>kilometer</Display>
        <Label x={112} y={693} size={27} fill={color.mist}>Bumi dianggap bulat · jarak contoh</Label>
      </g>
      <g opacity={note}>
        <Trace d="M682 685h100l131-68" fill={color.mint} reveal={note} width={2.4} />
      </g>
    </Stage>
  );
}
