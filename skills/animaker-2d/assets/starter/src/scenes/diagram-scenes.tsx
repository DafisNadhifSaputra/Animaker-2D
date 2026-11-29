import {interpolateColors, useCurrentFrame} from 'remotion';
import egypt from '../art/egypt-map.json';
import {arcCount, exampleAngle, exampleArcKm, exampleCircumferenceKm, fullTurn, north, numberId, radians, tangentShadow}
  from '../art/earth-model';
import {Compass, MapPlate} from '../art/map';
import {Character, arif, poseFor} from '../art/rig';
import {Camera, Display, Label, Line, Mark, Stage, Texture, Trace, arcPath, between, cameraBetween, centerCamera,
  color, mix, pointAt, useShotTime}
  from '../art/stage';
import type {Point} from '../art/stage';
import {demoTiming} from '../demo-timing';
import {ArcBench, VerticalBench} from './workbench';

const pt = (x: number, y: number): Point => ({x, y});
const arcAngle = radians(exampleAngle);
const wheelCenter = pt(1109, 473);
const wheelRadius = 249;
const degrees = (value: number) => `${numberId.format(value)}°`;
const betweenPoints = (from: Point, to: Point, progress: number) => pt(mix(from.x, to.x, progress), mix(from.y, to.y, progress));

export function Geometry() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  if (t >= demoTiming.modelStart && t < demoTiming.modelEnd) return <VerticalBench />;
  const rays = between(t, 0.65, 4.42);
  const showRadials = between(t, 10.85, 14.4);
  const showSmallAngle = between(t, 17.1, 20.62);
  const showArc = between(t, 22.24, 24.73);
  const showSurface = between(t, 27.9, 32.4);
  const enlarge = between(t, 5.1, 9.85);
  const shine = between(t, 15.82, 18.62) * (1 - between(t, 20.4, 22.24));
  const center = pt(mix(694, 590, enlarge), mix(814, 776, enlarge));
  const r = 443;
  const theta = radians(mix(exampleAngle, 24, enlarge));
  const camera = cameraBetween({x: 780, y: 425, zoom: 1.04}, {x: 630, y: 522, zoom: 1.12},
    between(t, 10.8, 14.4) * (1 - between(t, 16.1, 19.7)));
  const view = cameraBetween(camera, {x: 654, y: 325, zoom: 1.14}, between(t, 28.8, 33.1));
  const rightTop = pointAt(center, r + 106, north);
  const rightBase = pointAt(center, r, north);
  const leftTop = pointAt(center, r + 106, north - theta);
  const leftBase = pointAt(center, r, north - theta);
  const foot = tangentShadow(leftTop, leftBase, theta);
  const littleArc = arcPath(leftTop, 51, Math.PI / 2 - theta, Math.PI / 2);
  return (
    <Stage background={color.deep}>
      <Texture id="geom-stipples" fill="#537272" opacity={0.15} />
      <Camera pose={view}>
        <circle cx={center.x} cy={center.y} r={r + 14} fill="none" stroke="#9bc8ae" strokeWidth="2" opacity="0.34" />
        <circle cx={center.x} cy={center.y} r={r} fill={color.ocean} stroke="#b2d3b9" strokeWidth="5" />
        <Line from={pointAt(leftBase, 68, Math.PI - theta)} to={pointAt(leftBase, 61, -theta)} fill={color.mint} width={3} />
        <Line from={pt(rightBase.x - 58, rightBase.y)} to={pt(rightBase.x + 58, rightBase.y)} fill={color.mint} width={3} />
        <Line from={leftTop} to={leftBase} fill={color.light} width={10} />
        <Line from={rightTop} to={rightBase} fill={color.light} width={10} />
        <Line from={pt(rightTop.x, 201)} to={rightBase} fill={color.sun} width={5} opacity={0.84 * shine} />
        <Line from={leftBase} to={foot} fill={color.coral} width={8} />
        <Line from={leftTop} to={foot} fill={color.sun} width={4} reveal={rays} opacity={0.78} />
        <Trace d={littleArc} fill={color.coral} width={5} reveal={showSmallAngle} />
        {[leftTop.x, mix(leftTop.x, rightTop.x, 0.55), rightTop.x].map((x, i) => (
          <g key={i} opacity={rays}>
            <Line from={pt(x, 78)} to={pt(x, i === 0 ? leftTop.y : i === 2 ? rightTop.y : rightBase.y - 25)}
              fill={color.sun} reveal={rays} width={3.5} />
            <path d={`M${x - 5} 122l5 8 5-8`} fill="none" stroke={color.sun} strokeWidth="2.8" />
          </g>
        ))}
        <Line from={leftBase} to={center} fill={color.paper} width={3} reveal={showRadials} dashed />
        <Line from={rightBase} to={center} fill={color.paper} width={3} reveal={showRadials} dashed />
        <Trace d={arcPath(center, 99, north - theta, north)} width={9} fill={color.coral} reveal={showArc} />
        <Trace d={arcPath(center, r + 18, north - theta, north)} width={27} fill={color.coral}
          reveal={showSurface} opacity={0.41 * showSurface} />
        <Trace d={arcPath(center, r + 18, north - theta, north)} width={8} fill={color.coral} reveal={showSurface} />
        <g opacity={showRadials}>
          <circle cx={center.x} cy={center.y} r="7" fill={color.light} />
          <Label x={center.x + 18} y={center.y + 10} size={25} fill={color.light}>pusat</Label>
        </g>
        <g opacity={showSmallAngle}>
          <Label x={leftTop.x - 13} y={leftTop.y + 76} size={34} anchor="end" fill={color.coral} strong>θ</Label>
        </g>
        <g opacity={showArc}>
          <Label x={center.x - 23} y={center.y - 112} size={34} anchor="middle" fill={color.coral} strong>θ</Label>
        </g>
        <g opacity={enlarge}>
          <Label x={leftBase.x - 39} y={leftBase.y - 38} size={28} anchor="end" fill={color.light}>Aleksandria</Label>
          <Label x={rightBase.x + 69} y={rightBase.y - 12} size={28} fill={color.light}>Aswan</Label>
        </g>
      </Camera>
      <g opacity={between(t, 0.6, 2.4) * (1 - between(t, 10.85, 12.2))}>
        <Label x={1081} y={176} size={29} fill={color.mint}>Cahaya Matahari</Label>
        <Display x={1078} y={247} size={59} fill={color.light}>Hampir sejajar</Display>
      </g>
      <g opacity={between(t, 15.82, 18.62) * (1 - between(t, 22.6, 24.1))}>
        <Label x={1081} y={321} size={28} fill={color.light}>Model segaris utara–selatan</Label>
        <Label x={1081} y={362} size={28} fill={color.light}>Matahari tepat di atas Aswan</Label>
      </g>
      <g opacity={showArc}>
        <path d="M1081 486h386" stroke="#70948c" strokeWidth="2" />
        <Display x={1078} y={576} size={49} fill={color.coral}>Sudut yang sama</Display>
        <Label x={1081} y={636} size={28} fill={color.light}>di tongkat dan di pusat Bumi</Label>
      </g>
      <g opacity={showSurface}>
        <Line from={pt(990, 725)} to={pt(1066, 725)} width={6} fill={color.coral} />
        <Label x={1081} y={736} size={28} fill={color.light}>Busur di permukaan</Label>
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

function MapSurvey({alex, aswan, offset}: {alex: Point; aswan: Point; offset: Point}) {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const route = between(t, 2, 5.8);
  const marker = betweenPoints(aswan, alex, route);
  const pin = pt(aswan.x + offset.x, aswan.y + offset.y);
  const point = between(t, 0.43, 1.66) * (1 - between(t, 2.2, 4));
  const pose = poseFor({x: 623, ground: 755, scale: 1.44, facing: -1, turn: 0.56,
    reach: pin, reachWeight: point, gesture: 'point', handAngle: 25, tilt: 9, crouch: 3 * point});
  const glance = cameraBetween({x: 630, y: 534, zoom: 1.03}, {x: 561, y: 346, zoom: 1.24}, between(t, 1.95, 5.5));
  const camera = cameraBetween(glance, centerCamera, between(t, 7.8, 11.58));
  return (
    <Stage background={color.night}>
      <Texture id="survey-paper" fill={color.mint} opacity={0.18} />
      <Camera pose={camera}>
        <rect x={70} y={73} width={613} height={708} rx={28} fill="#0c2933" opacity="0.75" />
        <rect x={82} y={76} width={580} height={692} rx={25} fill="#e2c08d" />
        <MapPlate id="survey-mask" x={offset.x} y={offset.y} data={egypt}>
          <Compass x={562} y={287} />
          <Line from={aswan} to={alex} width={24} fill={color.sun} reveal={route} opacity={0.38} />
          <Line from={aswan} to={alex} width={6} fill={color.rust} reveal={route} />
          {route < 1 && <Mark point={marker} fill={color.rust} size={8} />}
          <Mark point={alex} size={11} />
          <Mark point={aswan} fill={color.rust} size={11} />
          <Label x={alex.x - 15} y={alex.y + 51} size={27} anchor="end" strong>Aleksandria</Label>
          <Label x={aswan.x - 17} y={aswan.y + 27} size={27} anchor="end" strong>Aswan</Label>
        </MapPlate>
        <Character actor={arif} pose={pose} frame={frame} glance={0.93} lookDown={0.55 - route * 0.84} />
      </Camera>
      <Label x={984} y={120} size={31} fill={color.mist}>Lokasi kota sekarang</Label>
      <g transform={`translate(${21 * (1 - route)} 0)`} opacity={between(t, 2.3, 3.2)}>
        <Display x={978} y={248} size={76} fill={color.light}>Utara</Display>
        <Line from={pt(1209, 204)} to={pt(1209, 148)} width={6} fill={color.sun} />
        <path d="M1194 165l15-18 15 18" fill="none" stroke={color.sun} strokeWidth="6" strokeLinecap="round" />
      </g>
      <g opacity={between(t, 6.55, 7.38)}>
        <Label x={984} y={333} size={30} fill={color.mint}>Di model, dua kota</Label>
        <Label x={984} y={374} size={30} fill={color.mint}>dianggap segaris utara–selatan.</Label>
      </g>
    </Stage>
  );
}

export function MapJourney() {
  const frame = useCurrentFrame();
  const t = useShotTime(frame);
  const route = between(t, 5.8, 10.8);
  const transfer = between(t, demoTiming.angleTransfer, 20.45);
  const radiusReveal = between(t, 11.8, 16.42);
  const distance = between(t, 13.6, 15.7) * (1 - between(t, 23.15, 24.1));
  const full = between(t, 23.3, 27.42);
  const alex = pt(...egypt.alexandria as [number, number]);
  const aswan = pt(...egypt.aswan as [number, number]);
  const mapOffset = pt(24, 32);
  if (t < demoTiming.mapFold) return <MapSurvey alex={alex} aswan={aswan} offset={mapOffset} />;
  const alexFocus = between(t, 1.3, 3.25) * (1 - between(t, 4.4, 5.7));
  const arcStart = pointAt(wheelCenter, wheelRadius, north);
  const arcEnd = pointAt(wheelCenter, wheelRadius, north + arcAngle);
  const start = betweenPoints(pt(mapOffset.x + alex.x, mapOffset.y + alex.y), arcStart, transfer);
  const end = betweenPoints(pt(mapOffset.x + aswan.x, mapOffset.y + aswan.y), arcEnd, transfer);
  const mapMask = between(t, 18.65, 23.4);
  return (
    <Stage background={color.night}>
      <Texture id="cartographer-paper" fill="#8ba794" opacity={0.16} />
      <g opacity={1 - 0.31 * mapMask}>
      <MapPlate id="egypt-map-mask" x={mapOffset.x} y={mapOffset.y} data={egypt}>
        <Compass x={562} y={287} />
        {transfer === 0 && <Line from={aswan} to={alex} fill={color.rust} width={7} reveal={route} />}
        <circle cx={alex.x} cy={alex.y} r={13 + 14 * alexFocus} fill="none" stroke={color.rust}
          strokeWidth="2.5" opacity={0.82 * alexFocus} />
        <Mark point={alex} size={11} />
        <Mark point={aswan} fill={color.rust} size={11} />
        <Label x={alex.x - 15} y={alex.y + 51} size={27} anchor="end" strong>Aleksandria</Label>
        <Label x={aswan.x - 17} y={aswan.y + 27} size={27} anchor="end" strong>Aswan</Label>
      </MapPlate>
      </g>
      <Label x={96} y={65} size={26} fill={color.mist}>Lokasi modern · garis skematis</Label>
      <g opacity={between(t, 6.2, 8.45) * (1 - between(t, 16.6, 17.7))}>
        <Label x={wheelCenter.x} y={145} size={30} fill={color.mint} anchor="middle">Model segaris utara–selatan</Label>
      </g>
      <WheelOutline reveal={radiusReveal} />
      {transfer > 0 && transfer < 1 && <Line from={start} to={end}
        fill={interpolateColors(transfer, [0, 1], [color.rust, color.coral])} width={mix(7, 17, transfer)} />}
      <g opacity={between(transfer, 0.78, 1)}>
        <Line from={wheelCenter} to={arcStart} fill={color.mint} width={3} />
        <Line from={wheelCenter} to={arcEnd} fill={color.mint} width={3} />
        {transfer === 1 && <Trace d={arcPath(wheelCenter, wheelRadius, north, north + arcAngle)} fill={color.coral} width={17} />}
        <Display x={wheelCenter.x + 31} y={wheelCenter.y - 123} size={63} fill={color.coral}>{degrees(exampleAngle)}</Display>
      </g>
      <g opacity={distance}>
        <Display x={wheelCenter.x} y={550} size={82} fill={color.light} anchor="middle">{numberId.format(exampleArcKm)} km</Display>
        <Label x={wheelCenter.x} y={599} size={30} fill={color.mist} anchor="middle">jarak contoh sepanjang busur</Label>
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
  if (t < demoTiming.wheelTurnEnd) return <ArcBench mode="turn" />;
  if (t >= demoTiming.arcInHand && t < demoTiming.arcBack) return <ArcBench mode="piece" />;
  const progress = Math.max(0, Math.min(1, (t - demoTiming.wheelCountStart) / (demoTiming.wheelCountEnd - demoTiming.wheelCountStart)));
  const count = 1 + Math.floor((arcCount - 1) * progress);
  const ratio = between(t, demoTiming.wheelCountEnd, demoTiming.wheelCountEnd + 0.5);
  const formulaOut = between(t, 15.85, 16.55);
  const multiply = between(t, 16.6, 18.1);
  const result = between(t, demoTiming.wheelResult, demoTiming.wheelResult + 0.55);
  const note = between(t, 23.9, 26.1);
  const arcLength = between(t, 12.3, 14.38) * (1 - between(t, 16.0, 16.7));
  const equation = between(t, 5.45, 6.45);
  const view = cameraBetween(
    {x: 779, y: 442, zoom: 1.045}, {x: 869, y: 447, zoom: 1.07},
    between(t, demoTiming.wheelCountStart, demoTiming.wheelCountEnd) * (1 - between(t, 16.55, 19.3)),
  );
  return (
    <Stage background={color.night}>
      <Texture id="loop-stipples" fill="#90ae9c" opacity={0.18} />
      <Camera pose={view}>
      <WheelOutline />
      <circle cx={wheelCenter.x} cy={wheelCenter.y} r={wheelRadius} fill="none" stroke="#4f7f79" strokeWidth="9" />
      <circle cx={wheelCenter.x} cy={wheelCenter.y} r={wheelRadius} fill="none" stroke={color.coral}
        strokeWidth={48} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - count / arcCount}
        transform={`rotate(-90 ${wheelCenter.x} ${wheelCenter.y})`} />
      {Array.from({length: arcCount}, (_, i) => {
        const angle = north + i * arcAngle;
        return <Line key={i} from={pointAt(wheelCenter, wheelRadius - 24, angle)}
          to={pointAt(wheelCenter, wheelRadius + 24, angle)} fill={color.night} width={1.8} opacity={0.63} />;
      })}
      <Display x={wheelCenter.x} y={485} size={142} fill={color.light} anchor="middle">{count}</Display>
      <Label x={wheelCenter.x} y={550} size={35} fill={color.mint} anchor="middle">potongan busur</Label>
      <g opacity={arcLength}>
        <Trace d={arcPath(wheelCenter, wheelRadius + 14, north, north + arcAngle)} fill={color.sun} width={7} />
        <Line from={pt(1171, 231)} to={pt(1223, 196)} fill={color.sun} width={2.6} />
        <Label x={1238} y={202} size={36} strong fill={color.sun}>{numberId.format(exampleArcKm)} km</Label>
      </g>
      </Camera>
      <g opacity={1 - equation}>
        <Label x={111} y={284} size={32} fill={color.mint}>Satu putaran penuh</Label>
        <Display x={106} y={401} size={108} fill={color.light}>{degrees(fullTurn)}</Display>
      </g>
      <g opacity={equation * (1 - formulaOut)} transform={`translate(0 ${-20 * formulaOut})`}>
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
