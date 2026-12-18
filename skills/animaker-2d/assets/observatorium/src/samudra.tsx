import { menoleh } from './gerak'
import React from 'react'
import {
  C,
  clip,
  cos,
  e,
  Flare,
  hash,
  Label,
  list,
  mix,
  pi,
  polar,
  pop,
  rad,
  sin,
  Sky,
  Sun,
  T,
  Trace,
  wash,
  waves,
  camera,
  type Shot,
  type P,
} from './panggung'
import { Bongkar } from './pelabuhan'
import { Walker, Person } from './pemain'
import { Boat, Town, Palm } from './kota'
import { Berlayar, Sampai } from './layar'
import land from './world-land.json'
import nile from './egypt-map.json'

export function Archive({ i, u, clock:t, k, t:local }: Shot) {
  const m = k==='kota'?e(u,.12,.72):e(i+u,.21,.81)-.72*e(i+u,1.32,1.92),
    p = pop(u, 0.18, 0.48),
    old = k === 'kota'
  return (
    <>
      <Sky t={t} kind="ruang" />
      <g transform={camera(480 + 15 * m, 260, 1.02 + 0.05 * m)}>
        {list(5).map((j) => (
          <g key={j} transform={T(-40, 15 + j * 87)}>
            <rect width="1050" height="86" fill={j % 2 ? C.wood : C.wine} />
            {list(22).map((n) => (
              <g key={n} transform={T(28 + 48 * n, 54 + 4 * hash(n + j), 0.9 + 0.1 * hash(n * j))}>
                <circle r={21} fill={C.sand} />
                <circle r={14} fill={C.clay} />
                <Trace d="M-15 1C-15 -13 10 -16 10 1S-9 13 -7 2Q-6 -4 0 -1" w={3} color={C.cream} />
              </g>
            ))}
            <rect width={1050} height="13" y="73" fill={C.wood} />
            <rect width={1050} height="5" y="74" fill={C.tan} />
          </g>
        ))}
        <rect width="960" height="540" fill={C.dark} opacity=".37" />
        <path d="M651 0L140 540H530L843 0Z" fill={C.cream} opacity=".17" />
        <Person
          id={old ? 2 : 7}
          x={old ? 315 : 677}
          dir={old ? 1 : -1}
          y={530}
          s={2.13}
          t={t}
          pose={old ? 'carry' : 'write'}
          prop="scroll"
          turn={old ? 0.68 - 0.4 * e(u, 0.67, 0.88) : 0.51}
          tanggap={menoleh(local-(old?2.43:i===0?1.08:2.5),old||i===0?-1:1,.77)}
          down={1 - m}
          lean={7 - 6 * m}
          action={0.6 + 0.36 * m}
          wrist={{ x: 45+4*m, y: -61 - 13*m }}
        />
        <path d="M-60 402H1020V570H-60Z" fill={C.wood} />
        <rect y="406" width="960" height="22" fill={C.tan} />
        <path d="M244 387L583 383L677 455H158Z" fill={C.ivory} />
        {list(4).map((j) => (
          <Trace
            key={j}
            d={`M${237 - j * 12} ${398 + j * 13}h${226 + 18 * j}`}
            color={C.clay}
            w={4}
            p={
              old
                ? 1
                : i === 0
                  ? 1 - e(u, 0.14 + j * 0.11, 0.52 + j * 0.12)
                  : e(u, 0.04 + j * 0.11, 0.43 + j * 0.1)
            }
            len={292}
          />
        ))}
      </g>
      {old && i === 2 && (
        <>
          <g transform={T(678,159,e(u,.51,.74))}>
            <path d="M-205 -35H205L191 1L205 38H-205L-191 -2Z" fill={C.navy} opacity=".96"/>
          </g>
          <Label x={678} y={177} size={48} s={e(u, 0.575, 0.82)} color={C.ivory} shadow>
            Eratosthenes
          </Label>
          <Trace d="M537 194Q662 179 814 193" len={291} p={e(u, 0.72, 0.94)} />
        </>
      )}
      {!old && i === 0 && (
        <g transform={T(292, 226, 1, -6)}>
          <rect x="-142" y="-99" width="284" height="203" fill={C.sand} opacity={1 - m} />
          <Label x={0} y={16} size={83} s={p}>
            ?
          </Label>
        </g>
      )}
      {!old && i === 1 && (
        <g transform={T(290,182,e(u,.57,.79))}>
          <path d="M-178 -36H179L166 1L179 39H-178L-166 -2Z" fill={C.navy}/>
          <Label x={0} y={18} size={49}>Cleomedes</Label>
        </g>
      )}
    </>
  )
}
// Jalur hanya mencakup segmen sungai pada data. Kota di delta ditandai terpisah.
const stream = nile.rivers[2]
  .slice(1)
  .split('L')
  .map((v) => v.split(' ').map(Number))
  .reverse()
const pieces = stream.slice(1).map(([x, y], j) => Math.hypot(x - stream[j][0], y - stream[j][1]))
const riverLength = pieces.reduce((a, b) => a + b, 0)
export function riverAt(p: number) {
  let position = clip(p) * riverLength
  for (let i = 0; i < pieces.length; i++) {
    if (position <= pieces[i] && pieces[i] > 0)
      return stream[i].map((x, h) => mix(x, stream[i + 1][h], position / pieces[i]))
    position -= pieces[i]
  }
  return stream.at(-1)!
}
export function NileMap({ t, u: progress, k, i }: Shot) {
  const u =
    k === 'ragu' && i === 3
      ? 1
      : k === 'jejak' && i === 2
        ? progress * 0.38
        : k === 'jejak'
          ? 0.38 + 0.62 * progress
          : progress
  const trip = k === 'jejak' ? e(u, 0.51, 0.94) : e(u, 0.05, 0.74),
    [bx, by] = riverAt(trip)
  const a = nile.alexandria,
    b = nile.aswan,
    move = e(u, 0.08, 0.69),
    seg = k === 'jarak',
    actual = k === 'ragu'
  const follow = e(u, 0.21, 0.63),
    slide = actual && i === 3 ? 1 : follow
  const pts = `M${a[0]} ${a[1]}V${b[1]}H${b[0]}`
  return (
    <>
      <Sky kind="laut" t={t} />
      <g transform={camera(480 + 38 * (1 - slide), 208 + 62 * slide, 1 + 0.32 * (1 - slide))}>
        <g transform={T(216 - 15 * move, -19, 0.741)}>
          <defs>
            <clipPath id="batas">
              <rect x="70" y="55" width="552" height="676" rx="11" />
            </clipPath>
          </defs>
          <g clipPath="url(#batas)">
            <rect x="70" y="55" width="552" height="676" fill={C.lake} />
            {nile.land.map((d, j) => (
              <path key={j} d={d} fill={C.sand} stroke={C.cream} strokeWidth="4" />
            ))}
            {nile.rivers.map((d, j) => (
              <Trace key={j} d={d} w={6} color={C.sea} />
            ))}
            <path
              d="M158 55V731M250 55V731M342 55V731M434 55V731M526 55V731M70 261H622M70 446H622M70 631H622"
              stroke={C.wood}
              opacity=".23"
              strokeWidth="2"
            />
            {((k === 'jejak' && i === 3) || (seg && i === 2)) && (
              <>
                <Trace
                  d={'M' + stream.map((p) => p.join(' ')).join('L')}
                  p={trip}
                  len={riverLength}
                  w={8}
                  color={C.red}
                />
                <g transform={T(bx, by, e(trip, 0.002, 0.09) * (1 - e(trip, 0.9, 1)))}>
                  <path d="M-22 -4H22L12 10H-14Z" fill={C.navy} />
                  <path d="M0 -7V-34L18 -8Z" fill={C.white} />
                </g>
                {seg && (
                  <Trace d="M478.5 575.6L402.9 256.7" w={4} p={e(u, 0.57, 0.9)} len={332} color={C.ivory} />
                )}
              </>
            )}
            {(actual || (seg && i === 3)) && (
              <>
                <Trace d={pts} p={move} color={C.wine} len={514} w={5} />
                <path
                  d="M478 175V656"
                  stroke={C.wine}
                  strokeWidth="3"
                  strokeDasharray="9 13"
                  opacity={move}
                />
              </>
            )}
          </g>
          {[a, b].map(([x, y], j) => (
            <g key={j} transform={T(x, y, e(u, 0.05 + 0.38 * j, 0.27 + 0.38 * j))}>
              <circle r="18" fill={C.ivory} />
              <circle r="11" fill={C.rose} />
              <path d={j ? 'M16 0H104' : 'M-16 0H-130'} strokeWidth="4" stroke={C.wine} />
            </g>
          ))}
        </g>
        <Label x={338 - 15 * move} y={139} align="end" size={27} s={pop(u, 0.44, 0.62)} shadow>
          Aleksandria
        </Label>
        <Label x={659 - 15 * move} y={408} align="start" size={24} s={pop(u, 0.53, 0.76)} shadow>
          {k === 'jejak' ? 'Syene · Aswan' : 'Aswan'}
        </Label>
      </g>
      <g transform={T(792, 121)}>
        <path d="M-15 10L0 -35L15 10L0 2Z" fill={C.gold} />
        <Label x={0} y={46} size={21}>
          Utara
        </Label>
      </g>
      {actual && i === 3 && (
        <g transform={T(797, 287, pop(progress, 0.01, 0.17))}>
          <Trace d="M-71 0H61M45 -13L61 0L45 13" w={5} />
          <Label x={0} y={41} size={25} color={C.sun}>
            Timur
          </Label>
        </g>
      )}
    </>
  )
}
type Geo = [number, number]
const city: Geo = [-6.4, 36.8],
  port: Geo = [127.4, 0.68]
const routes: Geo[][] = [
  [
    city,
    [-17, 28],
    [-26, 10],
    [-37, -14],
    [-47, -29],
    [-55, -43],
    [-67.7, -52.8],
    [-73.5, -53.4],
    [-78, -51],
    [-91, -37],
    [-115, -22],
    [-148, -8],
    [-180, 1],
  ],
  [[180, 1], [162, 5], [145, 13], [136, 12], [124.1, 10.4], [122.3, 6], [126.4, 2], port],
  [
    port,
    [128, -5],
    [125, -13],
    [106, -22],
    [85, -28],
    [56, -34],
    [39, -36],
    [18, -36],
    [10, -27],
    [-4, -9],
    [-23, 15],
    [-17, 26],
    city,
  ],
]
const proj = ([lon, lat]: Geo) => ({ x: 800 + lon * 3.86, y: 453 - lat * 3.22 })
export function course(path: Geo[], p: number) {
  const points = path.map(proj),
    end = clip(p) * (points.length - 1),
    j = Math.min(points.length - 2, Math.floor(end)),
    a = points[j],
    b = points[j + 1]
  const pos = { x: mix(a.x, b.x, end - j), y: mix(a.y, b.y, end - j) }
  return {
    pos,
    d: [...points.slice(0, j + 1), pos].map(({ x, y }, k) => `${k ? 'L' : 'M'}${x} ${y}`).join(''),
  }
}
function Voyage({ k, i, u, t }: Shot) {
  const leg = k === 'pulang' ? (i === 2 ? 0 : 1) : 2,
    m = i === 2 && k === 'tidore' ? 1 : e(u, 0.03, 0.91),
    end = course(routes[leg], m).pos
  const follow = leg === 1 ? e(u, 0.04, 0.32) : e(u, 0.09, 0.37) - e(u, 0.66, 0.91)
  const z = leg === 1 ? 0.91 + 0.27 * follow : 0.635 + 0.64 * follow
  const x = leg === 1 ? 1175 + (end.x - 1175) * 0.52 * follow : mix(800, end.x, follow)
  const y = leg === 1 ? 442 : mix(453, end.y, follow)
  const showOrigin = leg === 0 ? 1 - e(u, 0.05, 0.19) : e(u, 0.78, 0.94)
  const ph = proj([124.1, 10.4]),
    mal = proj(port)
  const pos = (pt: P) => ({ x: 480 + z * (pt.x - x), y: 270 + z * (pt.y - y) })
  return (
    <>
      <Sky kind="laut" t={t} />
      <g transform={camera(x, y, z)}>
        {list(12).map((j) => (
          <path
            key={j}
            d={`M${105 + j * 126} 123V775M76 ${183 + j * 49}H1519`}
            stroke={C.glass}
            opacity=".12"
            strokeWidth="1.4"
          />
        ))}
        <path d={land.paths.join('')} fill={C.sand} stroke={C.cream} strokeWidth="1.7" fillRule="evenodd" />
        {routes.map((r, j) =>
          j <= leg ? (
            <Trace key={j} d={course(r, j === leg ? m : 1).d} w={7} color={j === leg ? C.red : C.rose} />
          ) : null,
        )}
        {[city, port].map((v, j) => (
          <circle
            key={j}
            cx={proj(v).x}
            cy={proj(v).y}
            r="10"
            fill={C.wine}
            stroke={C.ivory}
            strokeWidth="4"
          />
        ))}
        <Boat x={end.x} y={end.y} s={0.53} t={t} big />
      </g>
      <Label x={66} y={71} size={34} shadow align="start">
        {leg === 0 ? '1519–1521' : leg === 1 ? '1521' : i === 2 ? 'Spanyol · 1522' : 'Victoria'}
      </Label>
      <Label x={898} y={459} size={20} align="end" shadow>
        Skema pelayaran
      </Label>
      {leg === 1 && (
        <>
          <Label x={775} y={204} size={29} shadow s={pop(u, 0.02, 0.25)}>
            Filipina
          </Label>
          <Trace
            d={`M713 201L${pos(ph).x} ${pos(ph).y}`}
            p={e(u, 0.19, 0.42)}
            len={146}
            w={2.3}
            color={C.ivory}
          />
          <Trace
            d={`M${pos(mal).x} ${pos(mal).y}L685 313`}
            p={e(u, 0.58, 0.8)}
            len={96}
            color={C.ivory}
            w={2.3}
          />
          <Label x={748} y={323} s={pop(u, 0.62, 0.85)} shadow>
            Tidore
          </Label>
        </>
      )}
      {(leg === 0 || leg === 2) && showOrigin > 0.001 && (
        <g opacity={showOrigin}>
          <Label x={375} y={205} size={25} shadow>
            Spanyol
          </Label>
          <Trace d={`M425 198L${pos(proj(city)).x} ${pos(proj(city)).y}`} w={2.5} color={C.ivory} />
          {i === 2 && k === 'tidore' && (
            <g transform={T(582, 404, pop(u, 0.41, 0.72))}>
              <Trace d="M-94 39H91" w={3} len={190} p={e(u, 0.65, 0.88)} />
              <Label x={-7} y={27} size={24}>
                Hampir 3 tahun
              </Label>
            </g>
          )}
        </g>
      )}
    </>
  )
}
export function Samudra(q: Shot) {
  const { k, i, u, t, clock } = q,
    m = e(u, 0.06, 0.8)
  if(k==='kota'&&i===1)return <Bongkar {...q}/>
  if (k === 'pulang' && i === 0) return <Berlayar {...q} />
  if (k === 'tidore' && i === 2) return <Sampai {...q} />
  if ((k === 'kota' && i === 2) || (k === 'jejak' && i < 2)) return <Archive {...q} />
  if ((k === 'jejak' && i >= 2) || (k === 'jarak' && i !== 1)) return <NileMap {...q} />
  if ((k === 'pulang' && i >= 2) || (k === 'tidore' && i === 1)) return <Voyage {...q} />
  if (k === 'tidore' && i === 0)
    return (
      <>
        <Sky t={t} kind="senja" />
        <Sun x={488} y={194} />
        <path d="M0 385Q190 300 296 149L333 136L470 245Q650 198 749 94L802 83L960 292V540H0Z" fill={C.pine} />
        {waves(t, 327, 8)}
        <Boat x={691 - 90 * m} y={403} t={t} s={1.37} big />
        <Palm x={82} y={461} t={t} s={1.66} />
        <Label x={242} y={99} size={47} shadow>
          Tidore
        </Label>
        <g transform={T(220, 524 - 159 * m, 1.3, -22)}>
          <ellipse cx="62" cy="-16" rx="137" ry="109" fill={C.cream} stroke={C.gold} strokeWidth="6" />
          {list(4).map((j) => (
            <g key={j} transform={T(39 * j, 21 * sin(j * 3), 1, j * 14 - 25)}>
              <path d="M-4 30L-7 -44L-15 -59L0 -54L16 -59L6 -40L3 29Z" fill={C.wood} />
              <circle cy="-59" r="12" fill={C.clay} />
            </g>
          ))}
        </g>
      </>
    )
  if (k === 'pulang' || (k === 'jarak' && i === 1))
    return (
      <>
        <Sky t={t} kind={i ? 'siang' : 'sore'} />
        <Sun x={307} y={203} />
        <path d="M-100 341Q219 213 370 304Q702 198 996 294V394H-100Z" fill={C.leaf} />
        {waves(t, 317, 10)}
        {list(k === 'pulang' && i === 1 ? 5 : 1).map((j) => (
          <Boat
            key={j}
            x={k === 'jarak' ? 109 + 723 * e(u, 0.03, 0.95) : 57 + j * 173 + 93 * m}
            t={t + j}
            y={k === 'pulang' && i === 1 ? 360 + 32 * (j % 3) : 395 + 36 * sin(u * 3 * pi)}
            s={k === 'pulang' && i === 1 ? 0.61 + j * 0.087 : 1.71}
            big={k === 'pulang'}
          />
        ))}
        <Label x={475} y={90} size={38} shadow s={pop(u, 0.18, 0.52)}>
          {k === 'jarak' ? 'Sungai Nil' : i ? 'Spanyol · 1519' : ''}
        </Label>
      </>
    )
  if (k === 'sumur' && i === 2)
    return (
      <>
        <Sky kind="pasir" t={t} />
        <g transform={T(480, 261, 0.79 + 0.32 * m)}>
          <circle r="214" fill={C.clay} />
          {list(14).map((j) => (
            <path
              key={j}
              d="M-37 -204L36 -204L27 -149L-26 -149Z"
              fill={j % 2 ? C.sand : C.tan}
              transform={`rotate(${(360 * j) / 14})`}
            />
          ))}
          <circle r="159" fill={C.navy} />
          <circle r="116" fill={C.sea} />
          <circle r={91 * m} fill="url(#glow)" />
          <circle r={41 * m} fill={C.sun} />
          {[0, 1, 2].map((j) => (
            <circle
              key={j}
              r={45 + 60 * ((t * 0.58 + j / 3) % 1)}
              fill="none"
              stroke={C.glass}
              strokeWidth="3"
              opacity={0.7 * (1 - ((t * 0.58 + j / 3) % 1))}
            />
          ))}
        </g>
      </>
    )
  if (k === 'sumur' || k === 'tidore') {
    const north = i === 3,
      dx = north ? 283 * Math.tan(7.2 * rad) : i === 0 ? 76 - 55 * m : 20 * (1 - m) + 1
    return (
      <>
        <g transform={camera(498 + 75 * (i===1 ? 1 : m), 299, 1.16 + 0.09 * (i===1 ? 1 : m))}>
          <Town t={clock} ancient inland={!north} tower={298} noon />
          <path
            d={`M${604 - (dx * 179) / 283} -25L604 154L${604 + dx} 437`}
            fill="none"
            stroke={C.sun}
            strokeWidth="6"
            opacity={i===1?1:m}
          />
          {[0, 1].map((j) => (
            <g
              key={j}
              transform={T(604 - ((147-j*70)*dx)/283, 7+70*j,1,-Math.atan2(dx,283)/rad)}
              opacity={i===1?1:e(u, 0.09, 0.37)}
            >
              <path d="M-9 -9L0 0L9 -9" stroke={C.clay} strokeWidth="4" fill="none" />
            </g>
          ))}
          <path d="M604 437V154" stroke={C.wood} strokeWidth="15" />
          <path d={`M604 437h${dx}`} stroke={C.ink} strokeWidth="10" />
          <Person
            t={clock}
            id={north ? 2 : 4}
            x={387}
            y={449}
            s={1.37}
            pose={i === 0 ? 'wonder' : 'point'}
            tunjuk={27}
            wrist={i!==0?{x:36+15*m,y:-50-23*m}:undefined}
            action={i===0?m*(1-e(u,.71,1)):m}
            lean={8*(i===1?1:m)}
            down={i===1?1:m}
            tanggap={menoleh(t-(north?1.37:i===1?2.32:1.11),1,north?.96:.64)}
            turn={0.62}
          />
          <Flare x={604 + dx} y={437} scale={0.62} p={(u - 0.65) * 4} />
        </g>
        {!north && i === 0 && (
          <g transform={T(356, 75, pop(u, 0.32, 0.69))}>
            <Label x={0} y={0} color={C.ink} size={25}>
              Titik balik Juni
            </Label>
          </g>
        )}
        <Label x={748} y={89} size={31} color={C.navy}>
          {north ? 'Aleksandria' : 'Syene'}
        </Label>
      </>
    )
  }
  return (
    <>
      <g transform={camera(480 - 47 * m, 267, 1.14 + 0.08 * m)}>
        <Town t={clock * 0.86} ancient people />
        {k === 'jejak' ? null : i === 3 ? (
          <Walker x={241} y={475} t={t} id={2} s={1.59} speed={54} />
        ) : (
          <Walker x={982} y={483} dir={-1} t={t} s={1.14} prop="basket" />
        )}
        {k === 'jejak' && <Person x={258} y={487} s={1.8} t={t} id={2} pose="point" action={m} />}
      </g>
      {i === 0 && (
        <g transform={T(466, 107, e(u, 0.67, 0.89))}>
          <Label x={0} y={0} size={52} color={C.navy}>
            Aleksandria
          </Label>
          <Label x={0} y={35} size={25} color={C.navy}>
            Abad ke-3 SM
          </Label>
        </g>
      )}
    </>
  )
}
