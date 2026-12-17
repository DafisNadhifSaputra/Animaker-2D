import React from 'react'
import {
  at,
  C,
  camera,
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
  type Shot,
} from './panggung'
import { Person, Walker, Pencil } from './pemain'
import { Orange, Town } from './kota'
import { Selisih } from './layar'
import { NileMap } from './samudra'
import { Benang, Bor, Isi, Kertas, Semut, Tusuk } from './percobaan'

export const divisions = 50,
  angle = 360 / divisions,
  stadia = 5000,
  km = 800
export function pointLight(l: number, x: number, height: number, top: number) {
  if (height <= top) throw Error('Sumber cahaya harus lebih tinggi dari benda')
  return x + (top * (x - l)) / (height - top)
}
function Desk({ u, i, k, t }: Shot) {
  const far = k === 'jauh',
    setup = !far && i === 0
  const rise = far
    ? 0.35 + 0.65 * e(u, 0.04, 0.91)
    : i === 3
      ? 0.05 * e(u, 0.35, 0.62) + 0.3 * e(u, 0.67, 0.96)
      : 0
  const base = 401,
    height = 299 + 2230 * rise,
    l = 284
  const scale = 1 - 0.16 * rise
  const switchOn = setup ? e(u, 0.045, 0.074) : 1
  const origin = base - height
  return (
    <>
      <Sky kind="ruang" t={t} />
      <g transform={camera(474, 271 - 71 * rise, scale)}>
        <rect x="-510" y={base} width="2140" height="290" fill={wash('meja')} />
        <rect x="-510" y={base} width="2140" height="25" fill={C.clay} />
        <path d="M0 478H1000M0 519H1000" stroke={C.wood} strokeWidth="3" />
        <path
          d={`M${l} ${origin}L${-300 - 11700 * rise} 401H${1680 + 11700 * rise}Z`}
          fill={C.gold}
          fillOpacity={0.19 * switchOn}
        />
        <path d={`M${l} -3050V${origin - 24}`} stroke={C.dark} strokeWidth="12" />
        <path d={`M${l} ${origin - 45}L${l + 77} ${origin - 66}`} stroke={C.red} strokeWidth="14" />
        <path
          d={`M${l + 77} ${origin - 66}V${origin + 27 - 11 * switchOn}`}
          stroke={C.gold}
          strokeWidth="3"
        />
        <circle cx={l + 77} cy={origin + 27 - 11 * switchOn} r="10" fill={C.red} />
        {[284, setup ? 390 + 146 * e(u, 0.69, 0.926) : 536].map((x, j) => {
          const land = j ? 0.69 : 0.32,
            enter = setup ? e(u, land - 0.14, land) : 1
          const top = 128,
            end = pointLight(l, x, height, top)
          const path = `M${l} ${origin}L${end} ${base}`
          const travel = e(u, 0.11 + 0.25 * j, 0.57 + 0.24 * j),
            lit = far || i === 3 ? 1 : i === 2 ? e(u, 0.04, 0.28) : 0
          const focal =
            i === 1 && !far
              ? e(u, j ? 0.52 : 0.19, j ? 0.61 : 0.28) - e(u, j ? 0.89 : 0.46, j ? 0.96 : 0.52)
              : 0
          const ty = base - 445 * (1 - enter)
          const arm = setup ? (j ? e(u, 0.92, 1) : e(u, land + 0.012, land + 0.15)) : 1
          return (
            <g key={j}>
              {lit > 0 && (
                <path
                  d={path}
                  stroke={C.sun}
                  strokeWidth="3"
                  strokeDasharray="9 9"
                  strokeOpacity={0.45 * lit}
                />
              )}
              {i === 2 && (
                <>
                  <Trace d={path} color={C.gold} w={5} p={travel} len={Math.hypot(end - l, height)} />
                  <g transform={T(l + (end - l) * travel, origin + height * travel, sin(pi * travel))}>
                    <circle r="51" fill="url(#glow)" />
                    <circle r="9" fill={C.sun} />
                  </g>
                </>
              )}
              {enter > 0.99 && (
                <>
                  <path d={`M${x} ${base + 3}H${end}`} stroke={C.ink} strokeWidth="10" />
                  <ellipse cx={x} cy={base} rx={7} ry="3.6" fill={C.ink} />
                </>
              )}
              {enter > 0 && <Pencil x={x} y={ty} s={top / 187} />}
              {setup && enter > 0 && arm < 1 && (
                <g transform={T(x + 315 * arm, ty - 63 - 164 * arm, 1, -7 * arm)}>
                  <path
                    d="M11 -26Q23 -53 72 -46L871 -424L913 -316L100 17Q66 40 15 24Q-3 20 11 -26Z"
                    fill={C.skin}
                  />
                  <path d="M36 -28L-1 -17Q-20 -7 -2 4L22 -1" fill={C.peach} />
                  <path d="M10 7L27 3" stroke={C.tan} strokeWidth="8" />
                </g>
              )}
              {focal > 0 && (
                <ellipse
                  cx={(x + end) / 2}
                  cy={base + 2}
                  rx={(end - x) / 2 + 24}
                  ry={18 + 6 * focal}
                  stroke={C.white}
                  fill="none"
                  strokeWidth="3"
                  strokeOpacity={focal}
                />
              )}
              {setup && <Flare x={x} y={base} p={(u - land) * 10} scale={0.62} />}
              {i === 3 && !far && j === 1 && (
                <Trace d={`M536 433H${end}M536 424V442M${end} 424V442`} w={4} color={C.wine} />
              )}
            </g>
          )
        })}
        <g transform={T(l, origin)}>
          <circle r={116 * switchOn} fill="url(#glow)" />
          <circle r="25" fill={switchOn > 0.3 ? C.sun : C.tan} />
          <path d="M-59 -9L-29 -67H29L59 -9Z" fill={C.red} />
          <path d="M-58 -9H58" stroke={C.gold} strokeWidth="7" />
        </g>
        {far && <Trace d="M281 436H547" w={3} p={e(u, 0.19, 0.68)} color={C.ivory} len={267} />}
      </g>
      {far && (
        <Label x={698} y={90} size={31} s={pop(u, 0.68, 0.92)}>
          Makin jauh
        </Label>
      )}
      {!far && i === 1 && (
        <g transform={T(636, 179, pop(u, 0.76, 0.91))}>
          <Label x={0} y={0} size={40}>
            Meja datar
          </Label>
          <Trace d="M134 19Q187 63 184 209L171 191M184 209L198 191" p={e(u, 0.81, 0.96)} w={4} len={280} />
        </g>
      )}
    </>
  )
}
export function geometry() {
  const O = at(542, 422),
    R = 237,
    a = polar(O.x, O.y, R, -angle),
    b = polar(O.x, O.y, R, 0),
    top = polar(O.x, O.y, 367, -angle)
  const baseY = a.y + (top.x - a.x) * Math.tan(-angle * rad)
  return { O, R, a, b, top, baseY }
}
function Cross({ k, i, u, t }: Shot) {
  const { O, R, a, b, top, baseY } = geometry(),
    trans = k === 'jiplak',
    dig = trans || i > 0 ? (trans ? 1 : i === 1 ? e(u, 0.09, 0.66) : 1) : 0
  const bridge = !trans && i === 2 ? e(u, 0.04, 0.34) : 1
  const follow = trans ? (i === 0 ? e(u, 0.57, 0.96) : 1) : 0
  const wedgeX = mix(top.x, O.x, follow),
    wedgeY = mix(top.y, O.y, follow)
  const left = polar(0, 0, 124, -angle),
    shape = `M0 0V-124A124 124 0 0 0 ${left.x} ${left.y}Z`
  const close = !trans && i === 3 ? e(u, 0.12, 0.89) : trans && i === 0 ? 1 - follow : 0
  const lift = trans && i === 0 ? e(u, 0.3, 0.52) * (1 - follow) : 0
  const rods = trans || i > 0 ? 1 : e(u, 0.04, 0.56),
    beams = trans || i > 2 ? 1 : i === 2 ? e(u, 0.12, 0.63) : 0
  return (
    <>
      <Sky kind="malam" t={t} stars />
      <g
        transform={camera(
          mix(542, 509 - 9 * close, bridge),
          mix(418, 263 - 118 * close - 117 * lift, bridge),
          mix(165 / R, 1 + 1.03 * close, bridge),
        )}
      >
        <circle cx={O.x} cy={O.y} r={R} fill={wash('teluk')} stroke={C.glass} strokeWidth="3" />
        <path
          d="M329 350Q344 296 382 283L432 305L411 357L390 363L389 395L354 403L360 369Z M690 268L746 345L686 392L621 355L661 332Z"
          fill={C.mint}
          opacity=".41"
        />
        {list(3).map((j) => (
          <circle
            key={j}
            cx={O.x}
            cy={O.y}
            r={94 + j * 36}
            fill="none"
            stroke={C.glass}
            opacity=".18"
            strokeDasharray="5 8"
          />
        ))}
        {bridge < 1 && (
          <g opacity={1 - bridge}>
            <Isi x={O.x} y={O.y} r={R} p={1} />
          </g>
        )}
        {[a, b].map((pt, j) => (
          <g key={j}>
            <Trace d={`M${pt.x} ${pt.y}L${O.x} ${O.y}`} p={dig} len={R} color={C.ivory} w={3} />
            <Trace
              d={`M${pt.x} ${pt.y}L${j ? b.x : top.x} ${j ? top.y - 367 * (1 - cos(angle * rad)) : top.y}`}
              p={rods}
              len={132}
              w={6}
              color={C.red}
            />
          </g>
        ))}
        <Trace d={`M${a.x} ${a.y}L${top.x} ${baseY}`} p={rods} len={18} color={C.gold} w={6} />
        {[top.x, b.x].map((x, j) => (
          <g key={j} opacity={beams}>
            <Trace d={`M${x} -200V${j ? b.y : baseY}`} w={2} color={C.sun} />
            <path d={`M${x - 4} 24l4 9l4 -9`} fill="none" stroke={C.gold} strokeWidth="2.1" />
          </g>
        ))}
        {!trans &&
          i === 1 &&
          [a, b].map((pt, index) => (
            <circle
              key={index}
              cx={mix(pt.x, O.x, dig)}
              cy={mix(pt.y, O.y, dig)}
              r={8}
              fill={C.sun}
              opacity={1 - e(dig, 0.91, 1)}
            />
          ))}
        {!trans && i === 1 && <Flare x={O.x} y={O.y} p={(u - 0.6) * 3} scale={0.84} />}
        {!trans &&
          i === 2 &&
          [top.x, b.x].map((x, j) => (
            <g key={j} transform={T(x, 12 + 159 * ((u * 2.7 + 0.07 * j) % 1))}>
              <path d="M-7 -8L0 0L7 -8" strokeWidth="3" stroke={C.sun} fill="none" />
            </g>
          ))}
        {dig > 0 && (
          <circle cx={O.x} cy={O.y} r={5 * dig + 7 * (1 - bridge)} fill={bridge < 0.6 ? C.rose : C.gold} />
        )}
        {bridge < 1 && <Flare x={O.x} y={O.y} p={(u - 0.055) * 5} scale={1.25} />}
        {(trans || i === 3) && (
          <>
            <path transform={T(top.x, top.y + 1, 1, 180)} d={shape} fill={C.sun} opacity=".85" />
            {trans && (
              <g transform={T(wedgeX, wedgeY, 1, 180 * (1 - (i === 0 ? e(u, 0.37, 0.6) : 1)))}>
                <path d={shape} fill={C.gold} opacity=".91" stroke={C.sun} strokeWidth="1.8" />
                <circle r={4.4} fill={C.sun} />
              </g>
            )}
          </>
        )}
        {trans && i === 0 && <Kertas u={u} />}
        <Label
          x={414}
          y={trans ? 111 : 218}
          size={19}
          color={C.ivory}
          align="end"
          shadow
          s={trans && i === 2 ? 0 : rods * bridge}
        >
          Aleksandria
        </Label>
        <Label
          x={trans && i === 0 ? 625 : 587}
          y={189}
          size={19}
          align="start"
          shadow
          s={trans && i === 2 ? 0 : rods * bridge * (1 - e(lift, 0.21, 0.5))}
        >
          Syene
        </Label>
      </g>
      {trans && (i === 1 || i === 2) && (
        <g transform={T(199, 257, i === 2 ? 1 : pop(u, 0.08, 0.32))}>
          <circle r="111" fill={C.deep} stroke={C.sea} strokeWidth="4" />
          <g transform={T(0, 83, 1.37)}>
            <path d={shape} fill={C.tangerine} stroke={C.ivory} strokeWidth="1.6" />
            <g transform={T(0, 0, 1, 31 * (i === 1 ? 1 - e(u, 0.22, 0.69) : 0))}>
              <path d={shape} fill={C.sun} stroke={C.gold} strokeWidth="1.7" />
              <circle r="5" fill={C.ivory} />
            </g>
          </g>
          <Label x={0} y={154} size={28} color={C.ivory} s={i === 2 ? 1 : pop(u, 0.6, 0.84)}>
            Sama besar
          </Label>
        </g>
      )}
      {trans && i === 2 && <Perbandingan u={u} />}
      {trans && i === 3 && (
        <g transform={T(783, 264, pop(u, 0.32, 0.55))}>
          <circle r="88" fill={C.navy} stroke={C.turq} strokeWidth="4" />
          <path d="M0 0V-86A86 86 0 0 0 -10.78 -85.32Z" fill={C.gold} />
          <Label x={0} y={33} size={20}>
            Satu sudut
          </Label>
        </g>
      )}
      {trans && (i === 1 || i === 2) && (
        <>
          <Trace d="M276 177L470 122" len={211} w={2} p={i === 2 ? 1 : e(u, 0.19, 0.48)} />
          <Trace d="M290 320L503 352" len={224} w={2} p={i === 2 ? 1 : e(u, 0.42, 0.72)} />
        </>
      )}
      {trans && i === 3 && (
        <g>
          <path d={`M${a.x - 29} ${a.y + 7}L513 429V192Z`} fill={C.sun} opacity={0.56 * e(u, 0.12, 0.32)} />
          <Trace d="M483 194Q498 190 513 192" w={9} len={32} p={e(u, 0.1, 0.29)} />
          <Trace d="M505 185Q640 135 755 204" p={e(u, 0.17, 0.47)} len={286} w={3} />
        </g>
      )}
      {!trans && i === 2 && (
        <Label x={711} y={97} size={25} s={pop(u, 0.36, 0.68)}>
          Sinar sejajar
        </Label>
      )}
      <Label
        x={764}
        y={455}
        size={20}
        shadow
        s={(trans ? 0 : 1) * bridge * (k === 'tegak' && i === 2 ? 1 - e(u, 0.43, 0.56) : 1)}
      >
        Model · tongkat diperbesar
      </Label>
    </>
  )
}
export const segmen = (p: number, j: number) => clip(50 * p - j)
function Loop({ k, i, u, clock: t }: Shot) {
  const model = k === 'ruas',
    ex = k === 'hasil',
    unit = ex ? 'km' : 'stadia'
  const z = i + u,
    show = ex ? e(z, 1.04, 1.48) : e(z, 1.07, 1.94)
  const p = model ? (i === 0 ? 0.02 * e(u, 0.1, 0.55) : 0.1 + 0.9 * e(u, 0.02, 0.8)) : 0.02 + 0.98 * show
  const count = Math.round(p * 50),
    read = model ? e(u, 0.46, 0.88) : ex ? e(z, 1.47, 1.73) : e(z, 2.01, 2.61)
  const enter = model ? e(u, 0.01, 0.38) : e(z, 0.06, 0.57)
  const settle = model ? e(u, 0.22, 0.67) : e(z, 0.35, 0.96)
  const r = 185,
    zoom = model && i === 3 ? 1 + 2.35 * (1 - enter) : 1 + 0.12 * (1 - enter)
  const pan = model && i === 3 ? 0 : 1,
    center = 480 - 197 * settle * pan
  const thread = polar(0, 0, r + 6, 360 * p),
    tipX = center + thread.x,
    tipY = 272 + thread.y
  const color = ex ? C.gold : C.ivory
  return (
    <>
      <Sky kind={ex ? 'papan' : model ? 'malam' : 'ruang'} stars={model} t={t} />
      {!model && (
        <g transform="rotate(-14 480 270)">
          {list(10).map((j) => (
            <path
              key={j}
              d={`M-200 ${j * 97 - 187}H1210`}
              stroke={C.cream}
              strokeOpacity=".052"
              strokeWidth={4}
            />
          ))}
        </g>
      )}
      <g transform={camera(480 + (zoom - 1) * 32, 270 - 58 * (zoom - 1), zoom)}>
        <g transform={T(center, 272)}>
          {model ? (
            <Orange s={r / 96} leaf={false} />
          ) : (
            <g>
              <circle r={r} fill={C.sea} />
              <path
                d="M-156 -66Q-119 -161 -30 -148L-43 -91L-8 -35L-65 -9L-72 43L-109 12ZM31 44L47 -69L93 -88L146 -26L111 58L72 109Z"
                fill={C.mint}
                fillOpacity=".63"
              />
              <path
                d="M-157 -96Q-176 60 30 138Q88 139 153 101A184 184 0 0 1 -157 -96Z"
                fill={C.ink}
                fillOpacity=".17"
              />
            </g>
          )}
          {list(divisions).map((j) => (
            <g key={j} transform={T(0, 0, 1, j * angle)}>
              <Trace d="M0 -188V-196" w={3} color={C.ivory} />
              <Trace
                d="M0 -191A191 191 0 0 1 23.94 -189.49"
                color={j % 5 ? color : C.red}
                w={10}
                len={24.04}
                p={segmen(p, j)}
              />
              {segmen(p, j) > 0.99 && <circle r={j % 5 ? 3 : 5} cy="-191" fill={C.rose} />}
            </g>
          ))}
          {model && i === 0 && (
            <>
              <path d="M0 0V-185L23.19 -183.54Z" fill={C.wine} fillOpacity=".83" />
              <circle r="7" fill={C.wine} />
              <Trace d="M0 -185V0L23.19 -183.54" w={3} len={370} p={enter} color={C.wine} />
            </>
          )}
          {model && i === 3 && (
            <g transform={T(0, 0, 1, p * 360)}>
              <g transform={T(0, -210, 1.42)}>
                <Semut t={t} />
              </g>
            </g>
          )}
        </g>
        {!model && z < 2 && (
          <g transform={T(tipX, tipY)}>
            <circle r={20} fill="url(#glow)" />
            <circle r="7" fill={C.sun} />
          </g>
        )}
      </g>
      {model && i === 3 ? (
        <g transform={T(480, 273, enter)}>
          <circle r="105" fill={C.cream} />
          <Label x={0} y={15} size={84} color={C.wine}>
            {count}
          </Label>
          <Label x={0} y={57} size={31} color={C.ink}>
            potong
          </Label>
        </g>
      ) : model ? (
        <g transform={T(688, 253, settle)}>
          <Trace d="M-138 1H130" w={5} color={C.cream} p={read} len={268} />
          <Label x={0} y={-37} size={45}>
            360° ÷ 50
          </Label>
          <Label x={0} y={97} s={read} size={77} color={C.gold}>
            7,2°
          </Label>
        </g>
      ) : (
        <>
          <g transform={T(686 + 412 * (1 - settle), 265, 1, -3 + 3 * show)}>
            <path d="M-182 -166H182V159L125 178L78 165L26 172L-104 161L-182 172Z" fill={wash('kertas')} />
            <rect x="-192" y="-182" width="387" height="32" rx="12" fill={C.tan} />
            <Label x={0} y={-99} color={C.wood} size={23}>
              {ex ? 'Contoh pembulatan' : 'Versi Cleomedes'}
            </Label>
            <Label x={0} y={-40} color={C.navy} size={39}>
              {ex ? '800 km' : '5.000 stadia'}
            </Label>
            <Label x={111} y={12} size={39} color={C.wine} align="end" s={e(z, 1, 1.19)}>
              × {count}
            </Label>
            <Trace d="M-143 39H140" color={C.clay} len={285} p={show} w={4} />
            <Label x={0} y={108} s={read} size={ex ? 48 : 35} color={C.wine}>
              {ex ? '40.000 km' : '250.000 stadia'}
            </Label>
          </g>

          {!ex && i === 2 && (
            <g transform={T(283, 272, read)}>
              <circle r="78" fill={C.pine} />
              <Trace d="M-33 -1l21 21 45 -47" color={C.sun} p={e(u, 0.48, 0.86)} len={117} w={14} />
            </g>
          )}
        </>
      )}
    </>
  )
}
function Penggaris({ u, ulang }: { u: number; ulang: boolean }) {
  const slide = ulang ? e(u, 0.18, 0.58) : e(u, 0.1, 0.46)
  return (
    <g transform={T(0, 0, 1, -11 + 8 * slide)}>
      <path d="M-147 -74V117" stroke={C.ivory} strokeDasharray="6 9" strokeWidth="3" fill="none" />
      {[0, 1].map((j) => {
        const length = j === 0 ? 276 : mix(293, 199, slide)
        return (
          <g key={j} transform={T(-147 + (j ? 1 : -1) * 420 * (ulang ? 0 : 1 - slide), j ? 45 : -42)}>
            <rect width={length} y="-31" height="62" fill={j ? C.gold : C.cream} rx="7" />
            {list(21).map((h) => (
              <path
                key={h}
                d={`M${8 + (h * (length - 16)) / 20} -30v${h % 5 === 0 ? 25 : 12}`}
                stroke={C.wine}
                strokeWidth="3"
              />
            ))}
            <Label x={length / 2} y={20} size={22} color={C.wine}>
              {j ? 'meter' : '1 stadion'}
            </Label>
          </g>
        )
      })}
      <Label x={120} y={72} size={61} color={C.sun} s={pop(u, 0.48, 0.81)}>
        ?
      </Label>
    </g>
  )
}
export function Ukur(q: Shot) {
  const { k, i, u, t, clock } = q,
    m = e(u, 0.13, 0.8)
  if (k === 'lampu' || (k === 'jauh' && i === 0)) return <Desk {...q} />
  if (k === 'curiga' && i !== 3) {
    return (
      <>
        <g
          transform={camera(
            i === 0 ? 510 + 78 * m : 465,
            i === 0 ? 322 + 67 * m : 286,
            i === 0 ? 1.24 + 0.81 * m : 1.1,
          )}
        >
          <Town t={clock} ancient tower={298} noon />
          <path d="M561 438V121" stroke={C.wood} strokeWidth="16" />
          <path d={`M561 438h${317 * Math.tan(angle * rad)}`} stroke={C.hole} strokeWidth="11" />
          <Person
            t={t}
            x={351}
            y={454}
            id={2}
            s={1.46}
            pose={i === 0 ? 'point' : 'wonder'}
            action={m}
            turn={0.61}
          />
          {i > 0 && (
            <g transform={T(584, 121)}>
              <Trace d="M-23 0H0" color={C.wood} w={6} />
              <g transform={T(0, 0, 1, i === 1 ? 18 * Math.exp(-4 * u) * sin(u * 19) : 0)}>
                <Trace d="M0 0V271" color={C.ink} w={3} />
                <path d="M0 270L-12 289L0 305L12 289Z" fill={C.navy} />
              </g>
            </g>
          )}
          {i === 0 && (
            <Walker x={1185} y={466} s={1.58} t={t} id={3} dir={-1} speed={604 / (1.58 * q.seconds * 0.76)} />
          )}
        </g>
        {i === 2 && (
          <Label x={679} y={195} color={C.wine} size={89} s={pop(u, 0.4, 0.7)}>
            ?
          </Label>
        )}
      </>
    )
  }
  if (k === 'curiga')
    return (
      <>
        <Sky t={t} kind="ruang" />
        <Person t={t} id={0} x={303} y={596} s={2.43} pose="point" action={m} />
        <rect y={406} height={170} width={960} fill={C.wood} />
        <g transform={T(661, 406, pop(u, 0.43, 0.61))}>
          <Pencil x={-38} s={0.86} />
          <Pencil x={111} s={0.86} />
          <Label x={38} y={-209} size={102} color={C.sun} s={pop(u, 0.71, 0.86)}>
            ?
          </Label>
        </g>
      </>
    )
  if (k === 'jauh' && i === 1)
    return (
      <>
        <Sky kind="malam" stars t={t} />
        <Sun x={-18} y={260} r={144} />
        <g transform={T(816, 265, 1, 26 * m)}>
          <circle r={58} fill={C.lake} />
          <path d="M-49 -24L-27 -47L17 -39L-4 1L-29 17Z M19 -13L49 -11L38 24L15 41L8 6Z" fill={C.lime} />
        </g>
        <g transform={T(132 + 622 * e(u, 0.44, 0.88), 265)}>
          <circle r="34" fill="url(#glow)" />
          <circle r="7" fill={C.sun} />
        </g>
        {[-1, 0, 1].map((j, a) => (
          <Trace
            d={`M132 ${265 + j * 27}H764`}
            key={j}
            p={e(u, 0.13 + 0.07 * a, 0.58 + 0.07 * a)}
            w={3}
            len={638}
            color={C.sun}
          />
        ))}
        <Label x={455} y={158} size={40} s={pop(u, 0.2, 0.54)}>
          150 juta km
        </Label>
        <Label x={485} y={423} size={20}>
          Ukuran dan jarak tidak berskala
        </Label>
      </>
    )
  if (k === 'jauh')
    return (
      <>
        <Sky kind="ruang" stars t={t} />
        <Person id={2} x={192} y={496} s={1.68} t={t} pose="wonder" action={m} />
        <g
          transform={T(
            609,
            265,
            i === 3 ? 1.27 - 0.62 * e(u, 0.28, 0.57) + 1.23 * e(u, 0.68, 0.95) : 1.2 + 0.07 * m,
          )}
        >
          <Orange r={13 * sin(t)} leaf={false} />
          {i === 2 &&
            [-1, 0, 1].map((j) => (
              <Trace
                key={j}
                d={`M${j * 57} -209V${-Math.sqrt(96 * 96 - j * j * 57 * 57)}`}
                w={4}
                len={149}
                p={e(u, 0.35 + 0.035 * j, 0.65 + 0.03 * j)}
                color={C.sun}
              />
            ))}
        </g>
        {i === 3 && (
          <Label x={799} y={134} s={pop(u, 0.48, 0.86)} size={72}>
            ?
          </Label>
        )}
      </>
    )
  if (k === 'tegak' && i < 2) return <Tusuk {...q} />
  if (k === 'jiplak' && i === 3 && u > 0.62) return <Bor {...q} u={(u - 0.62) / 0.38} />
  if (k === 'tegak' || k === 'jiplak') return <Cross {...q} />
  if (k === 'ruas' && (i === 1 || i === 2)) return <Benang {...q} />
  if (k === 'ragu' && i === 3 && u > 0.35) return <Selisih {...q} />
  if (k === 'ragu' && i >= 2) return <NileMap {...q} />
  if (k === 'ragu' || (k === 'stadia' && i === 3) || (k === 'hasil' && i >= 2)) {
    const modern = k === 'hasil'
    return (
      <>
        <Sky kind="ruang" t={t} />
        <g transform={T(302, 258, 1.1 + 0.08 * m)}>
          {!modern && i !== 0 ? (
            <Penggaris u={u} ulang={k === 'ragu'} />
          ) : modern ? (
            <>
              <circle r={155} fill={C.sea} />
              <path
                d="M-132 -69Q-94 -137 -25 -134L-34 -79L-12 -39L-50 -7L-66 44L-91 12ZM28 39L40 -59L89 -71L119 -20L100 50L60 103Z"
                fill={C.mint}
                fillOpacity=".52"
              />
              <ellipse
                ry={155}
                rx={58}
                stroke={C.gold}
                strokeWidth={5}
                strokeDasharray={`${735 * (i === 2 ? m : 1)} 765`}
                fill="none"
              />
              <path d="M0 -173V173" stroke={C.glass} strokeDasharray="4 6" strokeWidth="2" />
              {[-1, 1].map((d) => (
                <g key={d}>
                  <circle cy={d * 155} r="7" fill={C.ivory} />
                  <circle
                    cy={d * 155}
                    r={7 + 13 * e(u, 0.15, 0.64)}
                    fill="none"
                    stroke={C.sun}
                    strokeWidth="2"
                    opacity={1 - e(u, 0.29, 0.7)}
                  />
                </g>
              ))}
              <circle
                cx={58 * sin(2 * pi * (i === 2 ? m : 1))}
                cy={-155 * cos(2 * pi * (i === 2 ? m : 1))}
                r="7"
                fill={C.sun}
              />
            </>
          ) : (
            <>
              <rect x="-152" y="-147" width="304" height="294" fill={C.cream} />
              {[-149, 135].map((y) => (
                <rect x="-172" y={y} key={y} width={344} height={24} fill={C.sand} rx={10} />
              ))}
              {list(5).map((j) => (
                <path
                  d={`M-99 ${-84 + j * 34}h${154 + (j % 2) * 36}`}
                  stroke={C.clay}
                  key={j}
                  strokeWidth="9"
                  opacity=".49"
                />
              ))}
            </>
          )}
        </g>
        <g
          transform={T(
            702,
            213,
            (modern && i === 2) || (!modern && k === 'ragu') ? pop(u, 0.31, 0.48) : pop(u, 0.06, 0.37),
          )}
        >
          <Label x={0} y={-28} size={26}>
            {modern
              ? i === 2
                ? 'Lewat kedua kutub'
                : 'Selisih contoh'
              : i === 0
                ? 'Catatan lain'
                : k === 'stadia'
                  ? '250.000 stadia'
                  : 'Panjang satu stadion'}
          </Label>
          <Label x={0} y={42} size={44} s={modern && i === 2 ? pop(u, 0.47, 0.63) : 1} color={C.gold}>
            {modern
              ? i === 2
                ? '40.008 km'
                : '8 km'
              : i === 0
                ? '252.000 stadia'
                : k === 'stadia'
                  ? '? km'
                  : '? meter'}
          </Label>
          <Label x={0} y={101} size={23} s={pop(u, 0.55, 0.91)}>
            {modern
              ? i === 2
                ? 'Model modern'
                : 'Galat aslinya belum pasti'
              : i === 0
                ? 'Bandingkan 250.000'
                : 'Masih diperdebatkan'}
          </Label>
        </g>
      </>
    )
  }
  return <Loop {...q} />
}

// Salinan memakai besar sudut yang sama dengan gambar utama.
function Perbandingan({ u }: { u: number }) {
  const { top, O, b } = geometry(),
    r = 116,
    w = polar(0, 0, r, -angle)
  const shape = `M0 0V-${r}A${r} ${r} 0 0 0 ${w.x} ${w.y}Z`
  const fall = e(u, 0.08, 0.37),
    repeat = e(u, 0.19, 0.485),
    move = e(u, 0.57, 0.886)
  const x0 = top.x - 29,
    y0 = top.y + 7,
    x1 = O.x - 29,
    y1 = O.y + 7
  return (
    <>
      {[top.x - 29, b.x - 29].map((x, j) => (
        <g key={j}>
          <Trace d={`M${x} 9V193`} p={fall} color={C.sun} w={4} len={184} />
          {[fall, repeat].map((p, h) => (
            <g key={h} transform={T(x, 20 + 168 * p, Math.max(0.001, sin(pi * p)))}>
              <circle r={44} fill="url(#glow)" />
              <path d="M-11 -10L0 4L11 -10" stroke={C.gold} strokeWidth={5} fill="none" />
            </g>
          ))}
        </g>
      ))}
      <g transform={T(794, 237, 0.9 * e(u, 0.064, 0.215))}>
        <circle r="128" fill={C.navy} stroke={C.sea} strokeWidth="5" />
        {[-1, 1].map((j) => (
          <g key={j} transform={T(45 * j, 0)}>
            <Trace d="M0 -74V64" color={C.sun} p={fall} w={6} len={140} />
            <Trace d="M-11 52L0 65L11 52" color={C.sun} p={repeat} w={6} len={36} />
          </g>
        ))}
        <Label x={0} y={175} size={32} s={e(u, 0.26, 0.45)}>
          Sejajar
        </Label>
      </g>
      <Trace d={`M${x0} ${y0}L${x1} ${y1}`} p={move} w={3} color={C.gold} len={369} />
      <g transform={T(mix(x0, x1, move), mix(y0, y1, move), 1 + 0.12 * sin(move * pi), 180 * (1 - move))}>
        <path
          d={shape}
          fill={C.sun}
          fillOpacity={e(u, 0.44, 0.56)}
          stroke={C.gold}
          strokeWidth="2"
          strokeOpacity={e(u, 0.44, 0.56)}
        />
        <circle r={8 * e(u, 0.48, 0.56)} fill={C.ivory} />
      </g>
      <Flare x={x1} y={y1} p={(u - 0.88) * 8} scale={0.84} />
    </>
  )
}
