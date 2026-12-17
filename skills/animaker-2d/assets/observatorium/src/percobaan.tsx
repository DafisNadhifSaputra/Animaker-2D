import React from 'react'
import {
  at,
  camera,
  C,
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
  T,
  Trace,
  wash,
  type Shot,
} from './panggung'
import { Cup, Person } from './pemain'
import { Orange } from './kota'

// Satu jeruk dipakai untuk tiga hal. Permukaan lokal, arah ke pusat, lalu jarak sepanjang kulit.
function Meja({ t }: { t: number }) {
  return (
    <>
      <Sky kind="papan" t={t} />
      <path d="M-150 40L950 106V305L-150 252Z" fill={C.mint} opacity=".11" />
      {list(4).map((j) => (
        <path key={j} d={`M${200 * j + 251} 0l-289 364h88L${200 * j + 342} 0`} fill={C.sun} opacity=".053" />
      ))}
      <path d="M-400 353H1460V758H-400Z" fill={wash('meja')} />
      <path d="M0 461H960M0 514H960" stroke={C.clay} strokeWidth="4" />
      <path d="M240 389Q540 375 716 424L755 483Q505 511 205 488Z" fill={C.wine} opacity=".3" />
      <ellipse cx="470" cy="439" rx="273" ry="44" fill={C.turq} />
      <ellipse cx="470" cy="427" rx="271" ry="45" fill={C.ivory} />
      <ellipse cx="470" cy="428" rx="221" ry="32" fill={C.glass} />
      {list(13).map((j) => (
        <circle
          key={j}
          cx={70 + 850 * hash(22 * j)}
          cy={313 * hash(j + 1) + 15 * sin(t + 2 * j)}
          r={1 + 3 * hash(7 * j)}
          fill={C.sun}
          opacity=".31"
        />
      ))}
    </>
  )
}
export function Isi({ x, y, r, p }: { x: number; y: number; r: number; p: number }) {
  return (
    <g transform={T(x, y, r / 100)}>
      <defs>
        <clipPath id="belah">
          <circle r={100} />
        </clipPath>
      </defs>
      <circle r={100} fill={wash('kulit')} />
      <g clipPath="url(#belah)">
        <circle r={94} fill={C.cream} />
        {list(10).map((j) => (
          <g key={j} transform={T(0, 0, 1, 36 * j + 7)}>
            <path
              d="M-1 -11L-25 -80Q-27 -87 -17 -89Q0 -93 19 -88Q27 -85 25 -79L4 -11Q1 -5 -1 -11"
              fill={j % 2 ? C.tangerine : C.gold}
            />
            <path d="M-7 -68L-5 -49M7 -72L6 -59" stroke={C.sun} opacity=".65" strokeWidth="2.4" fill="none" />
          </g>
        ))}
        <g transform={T(202 * p, 0, 1.045)}>
          <Orange r={69} />
        </g>
      </g>
    </g>
  )
}
export function Tusuk({ u, t, i, clock }: Shot) {
  const cut = i === 1 ? e(u, 0.02, 0.33) : 0
  const x = mix(515, 480, cut),
    y = mix(282, 273, cut),
    r = mix(157, 165, cut)
  const focus = i === 0 ? e(u, 0.15, 0.5) : 1
  const z = i === 0 ? 0.96 + 0.04 * focus : 1
  return (
    <>
      <Meja t={clock} />
      {i === 0 && (
        <g transform={T(-389 * e(u, 0.08, 0.52), 0)}>
          <defs>
            <clipPath id="batas-meja">
              <rect x="-160" y="-200" width="590" height="553" />
            </clipPath>
          </defs>
          <g clipPath="url(#batas-meja)">
            <Person
              t={t}
              x={151}
              y={440}
              id={0}
              s={1.68}
              pose="wonder"
              turn={0.53}
              lean={6 - 9 * e(u, 0.06, 0.27)}
              action={0.83}
            />
          </g>
          <Cup x={89} y={392} s={0.88} />
        </g>
      )}
      <g transform={camera(480, 270, z)}>
        <Isi x={x} y={y} r={r} p={cut} />
        {[-1, 1].map((j, index) => {
          const p = i === 1 ? 1 : pop(u, 0.38 + index * 0.18, 0.6 + index * 0.18),
            a = index === 0 ? -7.2 : 0
          const pos = polar(x, y, r, a)
          const reach = i === 1 ? e(u, 0.26 + 0.06 * index, 0.81 + 0.06 * index) : 0
          return (
            <g transform={T(pos.x, pos.y, 1, a)} key={index}>
              <g transform={T(0, -192 * (1 - p) + 45 * reach)}>
                <path d="M0 0V-92" stroke={C.wood} strokeWidth="9" />
                <path d="M-1 0V-92" stroke={C.cream} strokeWidth="5" />
                <circle cy="-91" r={7} fill={index === 0 ? C.rose : C.lake} />
              </g>
              {i === 0 && <Flare x={0} y={-3} scale={0.48} p={(u - 0.58 - index * 0.18) * 6} />}
              {i === 0 && (
                <g transform={T(0, -192 * (1 - p) - 141 * e(u, 0.59 + index * 0.18, 0.71 + index * 0.18))}>
                  <path d="M-14 -77Q-30 -104 -18 -169L-34 -313H21L19 -159Q36 -88 15 -71Z" fill={C.skin} />
                  <Trace d="M-14 -102Q-20 -65 -2 -62L11 -70" w={15} color={C.peach} />
                </g>
              )}
              {i === 1 && (
                <>
                  <Trace d={`M0 0V${r}`} color={C.ink} w={5} p={reach} len={r} />
                  <circle cy={r * reach} r={6} fill={C.ink} />
                </>
              )}
            </g>
          )
        })}
        {i === 1 && (
          <>
            <Flare x={x} y={y} p={(u - 0.81) * 5} />
            <circle cx={x} cy={y} r={9 * pop(u, 0.79, 0.92)} fill={C.rose} />
          </>
        )}
      </g>
      {i === 0 && (
        <g transform={T(756 + 256 * (1 - focus), 384, 1, 5 * sin(t))}>
          <path d="M-44 -85H44L35 0H-35" fill={C.cream} />
          {list(6).map((j) => (
            <path
              key={j}
              transform={T(-29 + 12 * j, -71, 1, j * 6 - 16)}
              d="M0 0V-70"
              stroke={C.sand}
              strokeWidth="6"
            />
          ))}
          <path d="M-41 -72H42L36 -19H-36Z" fill={C.rose} />
        </g>
      )}
      {i === 1 && (
        <Label x={690} y={280} size={74} color={C.sun} s={pop(u, 0.46, 0.64) * (1 - e(u, 0.77, 0.87))}>
          ?
        </Label>
      )}
    </>
  )
}
export function Kertas({ u }: { u: number }) {
  const arrive = e(u, 0, 0.12),
    leave = e(u, 0.36, 0.54),
    alpha = arrive * (1 - leave)
  const y = e(u, 0.13, 0.38) * 118
  return alpha <= 0 ? null : (
    <g opacity={alpha} transform={T(496 + 88 * (1 - arrive), 58, 1, 4 * (1 - arrive))}>
      <rect
        x="-26"
        y="-18"
        width="82"
        height="157"
        rx="5"
        fill={C.cream}
        fillOpacity=".21"
        stroke={C.white}
        strokeWidth="1.4"
      />
      <path d="M39 -18V0H56" stroke={C.cream} strokeWidth="1.6" fill="none" />
      <Trace d={`M0 0L${y * Math.tan(7.2 * rad)} ${y}`} w={2} color={C.white} />
      <g transform={T(y * Math.tan(7.2 * rad) + 165 * leave, y, 1, 43)}>
        <path d="M-4 -9V-136H4V-9L0 0Z" fill={C.red} stroke={C.wood} strokeWidth="1.6" />
        <path d="M-4 -12H4L0 0Z" fill={C.ivory} />
        <path d="M-4 -26Q-18 -28 -18 -65L-2 -133L-12 -349H52L43 -90Q45 -50 17 -37L7 -39Z" fill={C.skin} />
        <path d="M2 -32L16 -75" stroke={C.peach} strokeWidth="14" fill="none" />
      </g>
    </g>
  )
}
// Lelucon singkat. Ujung bor tidak menyentuh lantai.
export function Bor({ t, u }: Shot) {
  const recoil = e(u, 0.54, 0.76)
  return (
    <>
      <Sky kind="panas" t={t} />
      <path d="M0 324L140 258L243 324L338 270L479 321L692 264L974 330V440H0Z" fill={C.clay} opacity=".6" />
      <path d="M0 388H960V540H0Z" fill={C.wood} />
      <path d="M0 388H960" stroke={C.tan} strokeWidth="25" />
      <g transform={T(94, 0)}>
        <Person
          t={t}
          x={224}
          y={431}
          s={1.65}
          id={0}
          pose="worry"
          turn={0.55}
          lean={7 - 16 * recoil}
          action={e(u, 0.25, 0.68)}
        />
      </g>
      <ellipse cx="606" cy="426" rx="122" ry="15" fill={C.hole} opacity=".3" />
      <g transform={T(607, 420, 1, 7 * recoil)}>
        <path d="M0 0V-95M-84 -204H84" stroke={C.ink} strokeWidth="20" fill="none" />
        <path d="M-41 -198H41V-84L14 -51H-14L-41 -84Z" fill={C.gold} />
        <rect x="-48" y="-225" width="96" height="59" rx="13" fill={C.red} />
        <path d="M-40 -145H40M-40 -126H40M-35 -106H35" stroke={C.wine} strokeWidth="9" />
        <path d="M43 -194Q133 -154 119 -40Q115 7 177 -11" stroke={C.ink} strokeWidth="8" fill="none" />
        <g transform={T(185, -12, 1, -15)}>
          <rect x="-9" y="-18" width="36" height="36" fill={C.ink} rx="6" />
          <path d="M27 10H41M27 -10H41" stroke={C.cream} strokeWidth="6" />
        </g>
      </g>
      <g transform={T(604, 262, pop(u, 0.46, 0.74), -25 * recoil)}>
        <circle r="118" stroke={C.rose} fill="none" strokeWidth="20" />
        <Trace d="M-80 -80L80 80" p={e(u, 0.55, 0.74)} len={230} w={20} color={C.rose} />
      </g>
    </>
  )
}
export function Semut({ t }: { t: number }) {
  return (
    <g>
      {[-1, 0, 1].map((j) => (
        <path key={j} d={`M${j * 10} -4l${-7 + 6 * sin(21 * t + j)} 12`} stroke={C.hole} strokeWidth="3" />
      ))}
      <ellipse cx="-12" cy="-4" rx="11" ry="8" fill={C.hole} />
      <circle cy="-5" r="6" fill={C.hole} />
      <circle cx="12" cy="-6" r="10" fill={C.hole} />
      <path d="M16 -12l7 -9M9 -12l-2 -12" stroke={C.ink} strokeWidth="3" />
      <circle cx="15" cy="-7" r="2.6" fill={C.ivory} />
    </g>
  )
}
export function Benang({ i, t, u, clock }: Shot) {
  const draw = i === 1 ? e(u, 0.14, 0.82) : 1
  const progress = i === 2 ? e(u, 0.14, 0.86) : 0
  const hills = `M-1260 563Q480 -432 2220 563V1090H-1260Z`
  const sx = 90 + 765 * progress,
    sy = 65.5 + 497.5 * ((sx - 480) / 1740) ** 2
  return (
    <>
      <Sky kind="papan" t={clock} />
      <g transform={T(0, 137, 1)}>
        <path d={hills} fill={wash('kulit')} stroke={C.gold} strokeWidth="7" />
        <path d="M-68 156Q460 -15 1064 168" stroke={C.sun} strokeWidth="26" opacity=".48" fill="none" />
        {list(74).map((j) => (
          <circle
            key={j}
            cx={960 * hash(j + 6)}
            cy={144 + 284 * hash(7 * j)}
            r={4 + 5 * hash(18 * j)}
            fill={C.tangerine}
            opacity=".7"
          />
        ))}
        <path
          d={i === 2 ? 'M0 103.36Q480 27.64 960 103.36' : 'M394 66.72Q480 64.28 566 66.72'}
          stroke={C.wine}
          strokeWidth="12"
          strokeDasharray={`${i === 2 ? 974 : 173 * draw} 1120`}
          fill="none"
        />
        {(i === 1 ? [-1, 1] : [-5, -3, -1, 1, 3, 5]).map((j) => {
          const x = 86 * j,
            y = 65.5 + 497.5 * (x / 1740) ** 2
          return (
            <g key={j} transform={T(480 + x, y, j === 1 && i === 1 ? pop(u, 0.64, 0.86) : 1)}>
              <circle r="13" fill={C.cream} />
              <circle r="7" fill={C.rose} />
            </g>
          )
        })}
        {i === 2 && (
          <g
            transform={T(
              sx,
              sy - 16,
              1.65 * pop(u, 0.02, 0.19),
              Math.atan(((sx - 480) * 995) / 1740 ** 2) / rad,
            )}
          >
            <Semut t={t} />
          </g>
        )}
      </g>
      {i === 1 ? (
        <>
          <Label x={308} y={119} s={pop(u, 0.09, 0.29)}>
            Aleksandria
          </Label>
          <Label x={662} y={119} s={pop(u, 0.54, 0.78)}>
            Syene
          </Label>
          <Trace d="M332 136L394 189" len={84} w={3} />
          <Trace d="M631 136L567 189" p={draw} len={86} w={3} />
          <g transform={T(480, 330, pop(u, 0.71, 0.95))}>
            <path d="M-90 -13v-17H90V-13" fill="none" stroke={C.wood} strokeWidth="6" />
            <Label x={0} y={32} color={C.wine} size={36}>
              1 potong
            </Label>
          </g>
        </>
      ) : (
        <>
          <Label x={480} y={361} color={C.wine} size={54} s={pop(u, 0.34, 0.62)}>
            Berapa potong?
          </Label>
        </>
      )}
    </>
  )
}
