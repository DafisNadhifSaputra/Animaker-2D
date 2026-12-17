import React from 'react'
import {
  at,
  C,
  camera,
  clip,
  cos,
  e,
  Flare,
  frac,
  hash,
  Label,
  list,
  mix,
  pi,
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
import { Person, Walker, Pencil, Cup } from './pemain'
export function Palm({ x, y, s, t }: { x: number; y: number; s: number; t: number }) {
  return (
    <g transform={T(x, y, s)}>
      <path d="M-15 0Q15 -119 0 -225L10 -225Q25 -120 10 0Z" fill={C.wood} />
      {list(8).map((j) => (
        <g key={j} transform={T(7, -222, 1, j * 45 + 5 * sin(t * 1.7 + j))}>
          <path
            d="M0 0Q-4 -64 89 -44Q57 -40 40 -22L35 -28L33 -18Q14 -15 0 0"
            fill={[C.pine, C.leaf, C.lime][j % 3]}
          />
        </g>
      ))}
    </g>
  )
}
export function Boat({
  x,
  y,
  s,
  t,
  big = false,
}: {
  x: number
  y: number
  s: number
  t: number
  big?: boolean
}) {
  return (
    <g transform={T(x, y + 3 * sin(2 * t), s, 2 * sin(t * 2))}>
      <path d="M-95 -44L98 -43Q74 9 17 4L-55 4Q-82 -2 -95 -44" fill={C.wood} />
      <path d="M-91 -29Q0 -9 89 -30L82 -17Q-8 2 -84 -18Z" fill={C.gold} />
      <Trace d="M-9 -40V-174M-56 -39V-122" w={6} color={C.ink} />
      <path d="M-2 -168Q52 -127 77 -52L-3 -65Q23 -100 -2 -168" fill={C.ivory} />
      <path d="M-54 -120L-18 -143L-22 -64L-79 -52Q-50 -91 -54 -120" fill={C.cream} />
      {big && (
        <>
          <path d="M-61 -129L32 -148Q61 -116 35 -84L-63 -72Q-34 -106 -61 -129" fill={C.white} />
          <path d="M-11 -135V-86M-34 -103L11 -111" stroke={C.red} strokeWidth="9" />
        </>
      )}
      <path d={`M-10 -173l34 ${3 + sin(t * 5) * 5}l-34 13Z`} fill={C.red} />
      <Trace d="M-100 3h56m25 0h91" w={4} color={C.glass} />
    </g>
  )
}
export function Town({
  t,
  ancient = false,
  river = false,
  people = false,
  night = false,
  inland = false,
  agora = false,
  tower = 598,
  noon = false,
}: {
  t: number
  ancient?: boolean
  river?: boolean
  people?: boolean
  night?: boolean
  inland?: boolean
  agora?: boolean
  tower?: number
  noon?: boolean
}) {
  return (
    <>
      <Sky kind={night ? 'malam' : ancient ? 'panas' : 'siang'} stars={night} t={t} />
      {noon ? (
        <circle cx="508" cy="-40" r="264" fill="url(#glow)" />
      ) : (
        <Sun x={742} y={110} r={night ? 33 : 62} />
      )}
      {list(4).map((j) => (
        <path
          key={j}
          transform={T(-145 + 350 * j + 16 * sin(0.4 * t + j), 132 - 17 * (j % 3), 0.8 + j * 0.15)}
          d="M0 0q4 -26 48 -21q23 -52 64 -7q47 -12 49 28Z"
          fill={C.ivory}
          opacity=".61"
        />
      ))}
      <g transform={T(-10 * sin(t * 0.32), 0)}>
        <path
          d="M-700 300Q20 154 180 242Q280 155 461 244Q701 157 906 239L1400 140V388H-700Z"
          fill={night ? C.navy : C.leaf}
          opacity=".64"
        />
        {list(15).map((j) => {
          const v = hash(j + 82),
            h = 53 + v * 89
          return (
            <g key={j} transform={T(j * 82 - 130, 339)}>
              <rect
                x="-48"
                y={-h}
                height={h + 10}
                width="96"
                fill={[C.sand, C.ivory, C.tan, C.cream][j % 4]}
              />
              <path
                d={ancient ? `M-50 ${-h}h103v12H-50Z` : `M-57 ${-h + 8}L-6 ${-h - 38}L55 ${-h + 8}Z`}
                fill={ancient ? C.tan : C.red}
              />
              <path d={`M-47 ${-h + 10}h21V0H-47Z`} fill={C.wine} opacity=".24" />
              <path
                d={`M-16 ${-h + 20}v21M20 ${-h + 20}v21M0 0v-35`}
                stroke={night ? C.gold : C.wood}
                strokeWidth="16"
              />
            </g>
          )
        })}
      </g>
      {inland && (
        <g>
          <path d="M0 203L158 134L284 178L365 150L493 215L709 115L814 160L970 137V348H0Z" fill={C.clay} />
          <path
            d="M0 198L158 134L284 178L365 150L493 215L709 115L814 160L970 137L980 171L844 193L709 156L491 264L342 195L292 212L148 168L0 246Z"
            fill={C.sand}
          />
          {list(7).map((j) => (
            <g key={j} transform={T(j * 153, 348, 1)}>
              <path d="M-43 0L-39 -102H41L48 0" fill={j % 2 ? C.sand : C.cream} />
              <path d="M-48 -104H49V-90H-47Z" fill={C.wood} />
              <rect x="-12" y="-53" width="23" height="53" fill={C.wood} />
            </g>
          ))}
        </g>
      )}
      {agora && (
        <g transform={T(546, 299)}>
          <path d="M-201 -132L5 -213L201 -132V-110H-201Z" fill={C.ivory} />
          <path d="M-161 -136L5 -197L168 -136Z" fill={C.clay} />
          <path d="M-188 -105H186V10H-188Z" fill={C.wood} />
          {list(8).map((j) => (
            <path
              key={j}
              transform={T(j * 49 - 172, 0)}
              d="M-20 -109H20V-98H13V6H-13V-98H-20Z"
              fill={C.cream}
            />
          ))}
          <rect x={-209} width={418} y={3} height={18} fill={C.ivory} />
        </g>
      )}
      {ancient && !inland && !agora && (
        <g transform={T(tower, 295)}>
          <path fill={C.ivory} d="M-48 12L-31 -113H-20L-15 -171H-10V-208H10V-171H16L20 -113H32L51 12Z" />
          <path d="M0 12V-206H11L14 -171L25 -111L35 -108L50 12" fill={C.tan} />
          <path d="M-37 -111H37M-23 -169H23M-17 -208H17" stroke={C.wood} strokeWidth="7" />
          <path d="M-14 -75v18m0 12v18" stroke={C.navy} strokeWidth="9" />
        </g>
      )}
      {inland && waves(t, 348, 2)}
      {(ancient || river) && !inland && (
        <>
          {waves(t, 317, 4)}
          <Boat t={t} x={228 + 20 * t} y={348} s={0.68} />
          <Boat t={t + 2} x={829 - 8 * t} y={367} s={0.91} />
        </>
      )}
      <path d="M-1200 398H2160V960H-1200Z" fill={night ? C.navy : wash('pasir')} />
      {list(9).map((j) => (
        <path
          key={j}
          d={`M${j * 147 - 99} 398l${(j - 4) * 21} 170`}
          stroke={C.wood}
          opacity=".13"
          strokeWidth="3"
        />
      ))}
      <Palm t={t} x={95} y={407} s={1.33} />
      <Palm t={t + 0.4} x={855} y={417} s={0.88} />
      {people &&
        list(9).map((j) => {
          const dir = j % 3 ? 1 : -1,
            scale = 0.39 + 0.027 * j,
            pace = 39 + 16 * hash(j * 7)
          const x = -134 + 1230 * frac(j * 0.618 + (dir * pace * t) / 1230)
          return (
            <Walker
              key={j}
              x={x - dir * pace * t}
              t={t}
              id={ancient ? [3, 5, 7, 4, 6, 3, 4, 7, 5][j] : [9, 1, 10, 11, 1, 12, 9, 10, 12][j]}
              y={407 + 5 * j}
              dir={dir}
              s={scale}
              speed={pace / scale}
              prop={j % 3 === 1 ? 'basket' : undefined}
            />
          )
        })}
    </>
  )
}
export const Orange = ({
  x = 0,
  y = 0,
  s = 1,
  r = 0,
  leaf = true,
}: {
  x?: number
  y?: number
  s?: number
  r?: number
  leaf?: boolean
}) => (
  <g transform={T(x, y, s, r)}>
    <circle r="96" fill={wash('kulit')} />
    <path d="M-90 20Q0 118 90 -25Q97 72 22 93Q-67 114 -90 20" fillOpacity=".23" fill={C.rose} />
    {leaf && (
      <>
        <path d="M-11 -91Q-4 -133 68 -123Q62 -81 -11 -91" fill={C.leaf} />
        <Trace d="M-11 -91Q14 -111 33 -111" w={3} color={C.pine} />
      </>
    )}
    <path d="M-73 -22Q-58 -62 -24 -64" fill="none" stroke={C.sun} strokeLinecap="round" strokeWidth="11" />
    {list(28).map((j) => (
      <circle
        key={j}
        cx={sin(j * 7) * Math.sqrt(j + 1) * 15}
        cy={cos(j * 7) * Math.sqrt(j + 1) * 15}
        r="2.6"
        fill={C.red}
        fillOpacity=".42"
      />
    ))}
  </g>
)
function Awning({ t }: { t: number }) {
  return (
    <g>
      <path d="M40 0V532M910 0V532" stroke={C.wood} strokeWidth="33" />
      <path d="M0 0H960V118Q401 72 0 117Z" fill={C.wine} opacity=".2" />
      {list(13).map((j) => (
        <path
          key={j}
          transform={T(j * 80 - 40, -5, 1, 1.1 * sin(t + j * 0.4))}
          d="M0 -30H81V57C73 97 11 96 0 57Z"
          fill={j % 2 ? C.ivory : C.red}
        />
      ))}
    </g>
  )
}
export function Warung({ k, i, u, t, clock, h }: Shot) {
  const finale = k === 'penutup',
    local = k === 'pontianak',
    open = k === 'warung',
    msg = k === 'pesan',
    street = k === 'lapak'
  const m = e(u, 0.32, 0.78),
    z = e(u, 0.14, 0.84),
    tip = local
      ? i < 2
        ? 0
        : i === 2
          ? 24 * m
          : 24 + 15 * m
      : open && i === 0
        ? 110 * (1 - e(u, 0.55, 0.81))
        : 0
  const calc = (open && i === 2) || (local && i === 3)
  const photo = msg || finale
  const target = calc
    ? [505, 394, 2.13 + 0.48 * m]
    : open && i === 0
      ? [492, 265, 1.16 + 0.15 * m]
      : open && i === 1
        ? [481, 304, 1.13]
        : local && i === 1
          ? [480, 251, 1]
          : photo
            ? [395 + 31 * z, 240, 1.23 - 0.14 * m]
            : [480 + 18 * (z - 0.5), 270, 1.01 + 0.055 * m]
  const xx = open && i === 1 ? 624 + 162 * m : open && i === 0 ? 624 : 786
  if (open && i === 1 && t < 1.88)
    return (
      <>
        <Sky t={t} kind="ruang" />
        <path d="M-50 392H1000V550H-50Z" fill={C.wood} />
        <path d="M113 1V453M848 1V453" stroke={C.clay} strokeWidth="75" />
        <g transform={T(509, 346 + 59 * (1 - e(t, 0, 0.38)), 1.13, 8 * sin(t * 2.7))}>
          <ellipse cy="96" rx="171" ry="20" fill={C.hole} />
          <ellipse cy="24" rx="132" ry="71" fill={C.tangerine} />
          <path d="M-82 -45L-99 -142L-30 -95Q7 -103 34 -96L99 -140L87 -26Q40 56 -47 24Z" fill={C.gold} />
          {[-1, 1].map((j) => (
            <g key={j} transform={T(44 * j, -44)}>
              <ellipse rx="12" ry={12 - 11 * e(t, 1.2, 1.45)} fill={C.dark} />
              <path
                d={`M${23 * j} 22l${48 * j} -12M${23 * j} 32l${48 * j} 12`}
                stroke={C.cream}
                strokeWidth="4"
              />
            </g>
          ))}
          <path d="M-9 -24H9L0 -15Z" fill={C.wine} />
          <path d="M95 45Q213 47 170 -31Q146 -63 178 -94" stroke={C.tangerine} strokeWidth="25" fill="none" />
        </g>
        <rect width="960" height="57" fill={C.clay} />
      </>
    )
  if (street && i < 2)
    return (
      <>
        <Town people t={t} />
        <path d="M398 397H560L1240 590H-360Z" fill={C.ink} />
        {[0, 1, 2, 3].map((j) => (
          <path
            key={j}
            d={`M480 ${402 + j * j * 11}v${4 + j * 6}`}
            stroke={C.cream}
            strokeWidth={3 + j * 2}
          />
        ))}
        <Person
          s={1.83}
          id={0}
          x={150 + 37 * z}
          t={t}
          y={532}
          pose={i ? 'wonder' : 'point'}
          action={pop(u)}
          turn={i ? 0.3 : 0.7}
        />
        {i === 1 && (
          <g transform={T(480, 401, 1 + 0.3 * m)}>
            <Trace d="M-149 0Q0 -25 159 0" color={C.gold} w={5} p={e(u, 0.2, 0.6)} len={315} />
            <Label x={0} y={-40} size={55} s={pop(u, 0.45, 0.74)} shadow>
              ?
            </Label>
          </g>
        )}
      </>
    )
  if (street)
    return (
      <>
        <Sky kind="papan" t={t} />
        <g transform={camera(480, i === 2 ? 303 - 64 * z : 239, i === 2 ? 1 + 2.23 * z : 3.23 - 0.28 * z)}>
          <Orange x={480} y={320} s={1.42} r={62} leaf={false} />
        </g>
        {i === 3 && (
          <g
            transform={T(
              480 + 189 * (2 * z - 1),
              270 +
                81 * (3.23 - 0.28 * z) -
                Math.sqrt((136.32 * (3.23 - 0.28 * z)) ** 2 - (189 * (2 * z - 1)) ** 2) -
                17,
              1.91,
              Math.asin((189 * (2 * z - 1)) / (136.32 * (3.23 - 0.28 * z))) / rad,
            )}
          >
            {[-1, 0, 1].map((j) => (
              <path
                key={j}
                d={`M${j * 9} -1l${-5 + 3 * sin(21 * t + j)} 11`}
                stroke={C.ink}
                strokeWidth="3"
              />
            ))}
            <ellipse cx="-10" rx="10" ry="7" fill={C.ink} />
            <circle cx="9" cy="-2" r="8" fill={C.ink} />
            <path d="M9 -9l6 -9M4 -8l-2 -9" stroke={C.ink} strokeWidth="2" />
            <circle cx="12" cy="-3" r="1.6" fill={C.white} />
          </g>
        )}
      </>
    )
  if ((msg && i === 2) || (finale && i === 3)) {
    const p = pop(u, 0, 0.28),
      r = finale ? -7 : 7
    return (
      <>
        <Sky kind="papan" t={t} />
        <g transform={T(500, 280, 1.05 + 0.12 * p, r * (1 - 0.5 * z))}>
          <rect x="-126" y="-209" width="252" height="422" rx="36" fill={C.hole} />
          <rect x="-112" y="-187" width="224" height="372" rx="24" fill={C.glass} />
          <rect x="-31" y="-182" width="62" height="11" rx="5" fill={C.hole} />
          <g transform={T(0, 0, p)}>
            <rect x="-95" y="-129" width="190" height="208" rx="11" fill={wash('meja')} />
            <Trace d={`M-42 39l${111 * e(u, 0.18, 0.55)} -28`} w={10} color={C.wood} />
            <Pencil x={-42} y={39} s={0.76} />
            <Flare x={67} y={13} p={(u - 0.46) * 3} scale={0.54} />
            <Label x={0} y={126} color={C.ink} size={22}>
              {finale ? 'Di tempatmu?' : 'Tengah hari'}
            </Label>
          </g>
        </g>
        <path d="M756 569Q587 396 628 326Q654 291 700 339L937 541" fill={C.skin} />
      </>
    )
  }
  if (msg && i === 3)
    return (
      <>
        <Sky kind="malam" stars t={t} />
        <g transform={T(488, 282, 0.95 + 0.16 * z)}>
          <circle r="177" fill={C.lake} />
          <path
            d="M-149 -94Q-83 -172 -23 -137L57 -89L12 -63L48 -20L-63 9L-61 73L-95 95L-127 10L-170 -38ZM109 -82L153 -49L170 28L137 76L61 25Z"
            fill={C.lime}
          />
          <path d="M-158 73Q-126 158 3 173Q136 173 173 27Q52 94 -158 73" fill={C.sea} opacity=".5" />
          <ellipse
            rx="222"
            ry="66"
            stroke={C.gold}
            strokeDasharray={`${1050 * e(u, 0.16, 0.8)} 1200`}
            strokeWidth="6"
            fill="none"
            transform="rotate(-26)"
          />
        </g>
        <Label x={708} y={129} size={72} s={pop(u, 0.62, 0.88)} color={C.sun}>
          ?
        </Label>
      </>
    )
  if (finale && i === 0)
    return (
      <>
        <Town t={t} ancient inland noon />
        <Person t={t} x={241} y={465} s={1.78} id={4} pose="wonder" action={m} turn={0.6} />
        <Trace d="M590 456V161" color={C.wood} w={18} />
        <ellipse cx={590} cy={460} rx={17} ry={6} fill={C.ink} />
      </>
    )
  if (finale && i === 1)
    return (
      <>
        <Sky kind="pasir" t={t} />
        {[0, 1].map((j) => (
          <g
            key={j}
            transform={T(
              250 + j * 451 + (j ? 489 * (1 - e(u, 0.06, 0.31)) : 0),
              382 - 26 * sin(pi * e(u, 0.06, 0.31)) * j,
              1.3,
            )}
          >
            <Trace d={`M0 0H${j * 72 * m}`} w={10} color={C.wood} />
            <Pencil s={1.12} />
            <Flare x={j * 72} y={0} scale={0.6} p={(u - (j ? 0.69 : 0.14)) * 4} />
            <circle cy={0} r={j ? 0 : 3} fill={C.ink} />
            {j === 1 && (
              <g transform={T(0, 0, pop(u, 0.38, 0.7))}>
                <Trace d="M0 21V34M0 27H72M72 21V34" w={3} color={C.wine} />
              </g>
            )}
            <Label x={0} y={-242} color={C.ink}>
              {j ? 'Aleksandria' : 'Syene'}
            </Label>
          </g>
        ))}
      </>
    )
  return (
    <>
      <g transform={camera(target[0], target[1], target[2])}>
        {calc ? (
          <>
            <rect width="960" height="400" fill={C.lake} />
            <path d="M251 311H324M411 327h50m85 -18h44m19 24h72" stroke={C.glass} strokeWidth="4" />
          </>
        ) : (
          <>
            <Town t={t} river noon />
            <Awning t={t} />
          </>
        )}
        {!calc && (
          <Person
            x={271}
            y={487}
            s={1.91}
            id={0}
            t={clock}
            turn={photo ? 0.37 + 0.17 * sin(t * 1.6) : 0.27 + 0.45 * e(u, 0.1, 0.34) - 0.36 * e(u, 0.59, 0.9)}
            lean={open && i === 1 ? 9 * sin(pi * u) : 3}
            pose={photo ? 'carry' : open && i === 3 ? 'write' : 'wonder'}
            prop={photo ? 'phone' : undefined}
            action={photo ? 0.74 + 0.23 * e(u, 0.08, 0.31) : 0.21 + 0.77 * e(u, 0.18, 0.48)}
            eyes={0.56 + 0.39 * sin(3 * t)}
          />
        )}
        <path d="M-200 346H1150V720H-200Z" fill={wash('meja')} />
        <path d="M-200 357H1150M-200 463H1150" stroke={C.clay} strokeWidth="4" />
        {!calc && <rect x="-80" y="346" width="1152" height="288" fill="url(#linen)" />}
        <g opacity=".69">
          <Trace d={`M494 412l${(local ? 1 : -1) * tip} ${tip * 0.1}`} w={12} color={C.wood} />
        </g>
        <ellipse cx="494" cy="413" rx="12" ry="4" fill={C.ink} />
        <Pencil x={494} y={411 - (open && i === 0 ? 92 * (1 - e(t, 0, 0.62)) : 0)} s={1.23} />
        <Flare x={494} y={414} p={(u - 0.8) * 5} scale={open && i === 0 ? 1 : 0} />
        {!calc && (
          <>
            <ellipse cx={xx} cy="417" rx={58} ry={9} fill={C.wine} opacity=".27" />
            <Cup x={xx} y={421} s={1.26} r={open && i === 1 ? sin(m * pi) * 6 : 0} />
          </>
        )}
        {open && i === 1 && (
          <g transform={T(xx + 23 + 125 * (1 - e(u, 0.07, 0.29)), 359)}>
            <path d="M384 52L28 21Q-9 20 -7 -12Q-12 -34 21 -40L363 -102" fill={C.skin} />
            <Trace d="M-13 -5L40 -8" color={C.peach} w={21} />
          </g>
        )}
        {open && i === 3 && (
          <g transform={T(794 + 12 * cos(t * 5), 319, 1, -10 + 6 * sin(t * 5))}>
            <Trace d="M0 0L-22 -117" w={9} color={C.ink} />
            <path
              d="M284 -284L-34 -155Q-62 -137 -43 -106Q-24 -81 -1 -95L15 -91L40 -111L320 -182"
              fill={C.peach}
            />
            <path d="M-20 -119L17 -134" stroke={C.skin} strokeWidth="13" />
          </g>
        )}
        {calc && (
          <g>
            {open ? (
              <circle
                cx="494"
                cy="413"
                r={26 - 5 * m}
                fill="none"
                stroke={C.ivory}
                strokeDasharray="6 4"
                strokeWidth="1.6"
                opacity={e(u, 0.18, 0.45) - e(u, 0.84, 1)}
              />
            ) : (
              <Trace d={`M494 429v9m0 -4h${tip}m0 -5v9`} color={C.ivory} p={m} w={2} len={68} />
            )}
          </g>
        )}
      </g>
      {local && i === 1 && (
        <g transform={T(718, 359, pop(u, 0.15, 0.38))}>
          <circle r={62} fill={C.ivory} stroke={C.navy} strokeWidth="8" />
          {list(12).map((j) => (
            <path key={j} d="M0 -45v-9" stroke={C.navy} strokeWidth="4" transform={T(0, 0, 1, j * 30)} />
          ))}
          <Trace
            d={`M0 0L${30 * sin((-30 + 25 * e(u, 0.3, 0.63)) * rad)} ${-30 * cos((-30 + 25 * e(u, 0.3, 0.63)) * rad)}`}
            color={C.ink}
            w={8}
          />
          <Trace
            d={`M0 0L${49 * sin(300 * e(u, 0.3, 0.63) * rad)} ${-49 * cos(300 * e(u, 0.3, 0.63) * rad)}`}
            color={C.rose}
            w={5}
          />
          <circle r="5" fill={C.wine} />
        </g>
      )}
      {local && i === 1 && (
        <g transform={T(646, 191, pop(u, 0, 0.21), -3)}>
          <rect x="-201" y="-87" width="402" height="179" rx="19" fill={C.navy} />
          <Label x={0} y={-36} size={25}>
            Pontianak · 20 Maret 2026
          </Label>
          <Label x={0} y={46} size={68} color={C.sun} s={pop(u, 0.43, 0.64)}>
            11.50 WIB
          </Label>
        </g>
      )}
      {local && i === 2 && (
        <g transform={T(688, 170, pop(u, 0.28, 0.55), -4)}>
          <rect x="-123" y="-54" width="246" height="103" rx="17" fill={C.navy} />
          <Label x={0} y={15} size={42} color={C.sun}>
            12.00 WIB
          </Label>
        </g>
      )}
      {msg && i === 0 && (
        <rect width="960" height="540" fill={C.white} opacity={0.46 * Math.exp(-58 * Math.abs(u - 0.31))} />
      )}
      {msg && i === 0 && (
        <path
          d="M80 138V76H160M800 76H880V138M80 388V450H160M800 450H880V388"
          stroke={C.white}
          strokeWidth="6"
          opacity={0.85 * e(u, 0.04, 0.24)}
          fill="none"
        />
      )}
      {msg && i === 0 && (
        <g
          transform={T(
            450 + 549 * e(u, 0.51, 0.91),
            191 - 303 * e(u, 0.51, 0.91),
            pop(u, 0.38, 0.55),
            -19 * e(u, 0.46, 0.75),
          )}
        >
          <path d="M-39 -16L50 -29L8 31L-7 10L-27 17L-18 1Z" fill={C.ivory} stroke={C.ink} strokeWidth="3" />
          <path d="M-18 1L50 -29L-7 10L-27 17Z" fill={C.lake} />
        </g>
      )}
      {msg && i === 1 && (
        <g transform={T(702, 228, pop(u, 0.12, 0.4))}>
          <circle r="92" fill={C.navy} />
          <path d="M-25 48L0 -62L25 48L0 31Z" fill={C.red} />
          <Label x={0} y={-100} color={C.ink}>
            Utara
          </Label>
        </g>
      )}
    </>
  )
}
