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
} from './panggung'
import { Semut } from './percobaan'
import { Gerhana, Teras, Dek } from './langit'
import { Walker, Person, Pencil } from './pemain'
import { Orange, Boat, Town } from './kota'

function Tablet({ u, t, i }: { u: number; t: number; i: number }) {
  const z = e(u, 0.23, 0.75)
  return (
    <g transform={T(i === 1 ? 607 : 475, 264, i === 1 ? 0.75 : 1.04 + 0.13 * z, -6 + 3 * z)}>
      <path
        d="M-132 -169L-126 -196L89 -199L149 -154L148 180L97 196L-123 183L-151 128Z"
        fill={C.clay}
        stroke={C.wood}
        strokeWidth="12"
      />
      <path d="M-136 -151L-113 -192L91 -190L137 -151L125 156L65 171L-118 158Z" fill={C.tan} />
      {list(42).map((j) => (
        <path
          key={j}
          d="M0 0l10 4L0 8ZM4 12l9 -2l-1 5Z"
          transform={T(-104 + 16 * (j % 14), -165 + Math.floor(j / 14) * 19, 1, (j % 2) * 14)}
          opacity=".66"
          fill={C.wood}
        />
      ))}
      <g transform="translate(0 26)" fill="none" stroke={C.wood} strokeWidth="4">
        <circle r="104" />
        <circle r="88" />
        <rect x="-35" y="-38" width="73" height="28" rx="3" fill={i === 3 ? C.gold : C.sand} />
        <path d="M-18 -85L-14 -38M5 -85L3 -38M-14 -10L-8 72M4 -10L9 69M-39 55L36 51M-33 63L35 60" />
        {list(7).map((j) => (
          <g key={j} transform={`rotate(${(j * 360) / 7 + 8})`}>
            <circle cy="-63" r="8" />
            <path d="M-12 -104L0 -128L13 -104" />
          </g>
        ))}
        {i === 3 && (
          <>
            <Trace d="M-7 -88L0 67" p={e(u, 0.25, 0.5)} len={158} w={9} color={C.sea} />
            <circle
              r="96"
              fill="none"
              stroke={C.lake}
              strokeWidth="12"
              strokeDasharray={`${604 * e(u, 0.51, 0.93)} 650`}
            />
          </>
        )}
      </g>
      {i === 2 && (
        <g transform={T(62 * cos(t * 3), 58 + 44 * sin(t * 2), 1, 35)}>
          <path d="M0 0L13 -211L48 -202L14 3Z" fill={C.wood} />
          <path d="M5 -40L21 -35L8 6Z" fill={C.cream} />
          <path d="M9 -170Q88 -204 135 -143L749 -137V-19L87 -61Q17 -36 9 -103Z" fill={C.skin} />
        </g>
      )}
    </g>
  )
}

function Moon({ x, y, r, p }: { x: number; y: number; r: number; p: number }) {
  return (
    <g transform={T(x, y, r / 100)}>
      <defs>
        <clipPath id="disc">
          <circle r="100" />
        </clipPath>
      </defs>
      <circle r="147" fill="url(#glow)" opacity=".28" />
      <circle r="100" fill={C.ivory} />
      <g clipPath="url(#disc)">
        {list(15).map((j) => (
          <circle
            key={j}
            cx={79 * sin(j * 5.43)}
            cy={74 * cos(3.43 * j)}
            r={7 + 15 * hash(j)}
            opacity=".31"
            fill={C.tan}
          />
        ))}
        <circle
          cx={-336 + 174 * p}
          cy={58}
          r="230"
          fill={C.hole}
          opacity=".88"
          stroke={C.red}
          strokeWidth={p > 0.02 ? 3 : 0}
        />
      </g>
    </g>
  )
}
function Cinema({ i, t, u }: Shot) {
  const d = t * 70,
    x = i === 2 ? 142 + 1.6 * d : mix(126, 813, e(u, 0.04, 0.96))
  return (
    <>
      <Sky kind="ruang" t={t} />
      <path d="M-80 390L200 56H769L967 360Z" opacity=".45" fill={C.gold} />
      <rect x="178" y="42" width="604" height="303" rx="9" fill={C.cream} />
      <path d="M179 304L364 202L470 265L558 176L782 302V345H179Z" fill={C.clay} />
      <Sun x={515} y={153} r={52} />
      <defs>
        <clipPath id="layar">
          <rect x="178" y="42" width="604" height="303" rx="9" />
        </clipPath>
      </defs>
      <g clipPath="url(#layar)" fill={C.ink} opacity=".89">
        {i === 2 ? (
          <g transform={T(480 + 1.16 * (x - 480), 170 + 4 * cos((4 * pi * d) / 58))}>
            <path d="M-54 64Q-155 78 -155 209H158Q151 90 48 62Z" />
            <circle r="94" />
            <path d="M-81 -37Q-41 -143 61 -70L134 -33L64 -25Z" />
          </g>
        ) : (
          <circle cx={x} cy="224" r={225 * pop(u, 0, 0.45)} />
        )}
      </g>
      {i === 2 && <Walker id={0} x={142} t={t} y={478} s={1.6} speed={70} />}
      {list(10).map((j) => (
        <g key={j} transform={T(112 * j - 34, 558 - 15 * sin(t * 2 + j))}>
          <rect width={105} y={-103} height={101} rx={33} fill={C.wine} />
          <circle cx={53} cy={-117} r={45} fill={C.hole} />
        </g>
      ))}
    </>
  )
}

export function Museum(q: Shot) {
  const { k, i, u, t, clock } = q,
    m = e(u, 0.17, 0.78),
    p = pop(u, 0.12, 0.42)
  if (k === 'tanah' || k === 'datar') {
    if ((k === 'tanah' && i === 0) || (k === 'datar' && i > 1))
      return (
        <>
          <Town t={t} night={k === 'datar' && i === 3} ancient people agora />
          <Person id={3} x={291} y={492} s={1.8} t={t} turn={0.46} pose="wonder" action={p} />
          <Person
            id={4}
            x={676}
            y={496}
            dir={-1}
            s={1.68}
            t={t + 0.4}
            pose={i === 3 ? 'look' : 'point'}
            action={e(u, 0.4, 0.72)}
          />
          {i === 2 && (
            <>
              <ellipse cx={481} cy={158} rx={129 * p} ry={29 * p} fill={C.wood} />
              <ellipse cx={481} cy={144} rx={129 * p} ry={29 * p} fill={C.lime} />
              <Label x={294} y={90} size={27} color={C.navy} s={pop(u, 0.45, 0.76)}>
                Anaximenes
              </Label>
            </>
          )}
        </>
      )
    if (k === 'datar' && i === 1)
      return (
        <>
          <Sky kind="papan" t={t} />
          <g transform={T(480, 270, 0.94 + 0.19 * m, -8 + 17 * m)}>
            <rect x="-282" y="-167" width="564" height="334" rx="37" fill={C.dark} />
            <rect x="-263" y="-148" width="526" height="296" rx="26" fill={C.mint} />
            <path
              d="M-242 -128L-108 -75L-64 49L86 19L240 126M-237 90L-64 49L79 -132"
              fill="none"
              stroke={C.white}
              strokeWidth="23"
            />
            <path d="M-136 143Q-130 13 33 54T201 -145" stroke={C.lake} strokeWidth="22" fill="none" />
            <path d="M74 18Q-2 -99 75 -101Q144 -98 74 18" fill={C.rose} transform={T(0, -44 * (1 - p))} />
            <circle cx="73" cy={-62 - 44 * (1 - p)} r="16" fill={C.ivory} />
          </g>
        </>
      )
    return (
      <>
        <Sky t={t} kind="ruang" />
        <Tablet u={u} t={t} i={k === 'datar' ? 0 : i} />
        {i === 1 && (
          <g transform={T(500, 108)}>
            <Trace d="M0 0h-25V308H0" w={4} p={e(u, 0.25, 0.75)} len={363} />
            <Label x={-49} y={163} align="end" size={28} color={C.ivory} s={pop(u, 0.61, 0.9)}>
              12,2 cm
            </Label>
          </g>
        )}
        {i === 1 && (
          <g transform={T(241 + 13 * m, 449, 2.25 * pop(u, 0.12, 0.46), -4)}>
            <Pencil />
            <Label x={-51} y={-102} size={14} color={C.sun} s={p}>
              18 cm
            </Label>
          </g>
        )}
        {i === 3 && (
          <>
            <Label x={189} y={252} s={p}>
              Babilon
            </Label>
            <Trace p={m} len={199} d="M258 244L443 262" />
            <Label x={727} y={381} s={pop(u, 0.64, 0.91)}>
              Lautan
            </Label>
          </>
        )}
        {k === 'datar' && (
          <Label x={718} y={236} s={p} size={104} color={C.gold}>
            ?
          </Label>
        )}
      </>
    )
  }
  if (k === 'malam') {
    const phase = i === 0 ? 0 : i === 1 ? 0.77 * m : i === 2 ? 0.77 + 0.07 * m : 0.84 + 0.05 * m
    return (
      <>
        <Sky kind="malam" stars t={t} />
        <Moon
          x={i === 0 ? 720 - 136 * m : i === 1 ? 584 : 480}
          y={i === 0 ? 246 - 39 * m : i === 1 ? 207 : 258}
          r={i === 0 ? 69 + 58 * m : i === 1 ? 127 : 188 + 24 * m}
          p={phase}
        />
        {i < 2 && (
          <>
            <path d="M0 370L47 335L149 373L301 310L378 359L455 331L796 394L960 291V540H0Z" fill={C.navy} />
            {list(14).map((j) => (
              <g key={j} transform={T(j * 80 - 30, 446 - 52 * hash(j))}>
                <path d="M-7 0L45 -43L94 0V145H-7Z" fill={C.dark} />
                <path d="M16 16h19v23H16Z" fill={j % 3 === 1 ? C.gold : C.wood} />
              </g>
            ))}
            <Person
              id={1}
              t={clock}
              s={1.38}
              back
              x={i === 0 ? 396 - 182 * e(u, 0.2, 0.61) : 214}
              y={568}
              pose="look"
              action={m}
              lean={-6 * m}
            />
            {i === 0 && <Teras t={t} u={u} />}
          </>
        )}
        {i === 3 && (
          <>
            <Trace
              d={`M207 159L${480 + (-336 + 174 * phase + Math.sqrt(230 ** 2 - 83 ** 2)) * (1.88 + 0.24 * m)} ${258 - 25 * (1.88 + 0.24 * m)}`}
              w={4}
              p={m}
              len={335}
            />
            <Label x={185} y={128} s={p}>
              Lengkung?
            </Label>
          </>
        )}
      </>
    )
  }
  if (k === 'gerhana') {
    if (i >= 2) return <Cinema {...q} />
    return <Gerhana {...q} />
  }
  if (k === 'koin') {
    const fruit = i >= 2,
      turn = i === 1 ? 1 - 0.78 * m : 1
    return (
      <>
        <Sky kind="ruang" t={t} />
        <path d="M0 183L877 27V491L0 338Z" fill={C.sun} opacity={0.19 + 0.4 * e(u, 0, 0.24)} />
        <rect x="593" y="50" width="283" height="396" rx="13" fill={C.cream} />
        <ellipse
          cx={737}
          cy={247}
          rx={109 * turn}
          ry={109}
          fill={C.ink}
          opacity={i === 0 ? e(u, 0.36, 0.55) : 1}
        />
        <g transform="translate(96 258)">
          <rect x="-130" y="-27" width="127" height="54" fill={C.navy} />
          <path d="M-28 -35L21 -61V61L-28 35Z" fill={C.turq} />
          <rect x="14" y="-57" width="16" height="114" rx="7" fill={C.white} />
        </g>
        {fruit ? (
          <Orange
            x={373}
            y={250}
            leaf={false}
            r={i === 2 ? -57 * e(u, 0.09, 0.37) + 421 * e(u, 0.4, 0.9) : 4 + 29 * sin(t * 2.4)}
          />
        ) : (
          <g transform={`translate(362 ${i === 0 ? 572 - 322 * pop(u, 0.08, 0.4) : 250}) scale(${turn} 1)`}>
            <circle r="88" fill={C.tan} stroke={C.gold} strokeWidth="9" />
            <circle r="64" fill="none" stroke={C.gold} strokeWidth="3" />
            <Label x={0} y={18} size={62} color={C.gold}>
              Rp
            </Label>
          </g>
        )}
        {i === 3 && (
          <g transform={T(737, 247, pop(u, 0.57, 0.74))}>
            <ellipse rx="24" ry="109" fill="none" stroke={C.gold} strokeWidth="5" strokeDasharray="7 8" />
          </g>
        )}
        <Label x={736} y={408} color={C.ink} s={pop(u, 0.52, 0.76)}>
          {i === 1 ? 'Lonjong' : fruit ? 'Tetap bulat' : 'Bulat'}
        </Label>
      </>
    )
  }
  if (k === 'bintang' && i === 0)
    return (
      <>
        <Sky kind="malam" stars t={t} />
        <Moon x={648} y={223} r={126} p={0.63 + 0.21 * m} />
        <Person
          t={t}
          x={249}
          y={536}
          s={1.78}
          id={8}
          pose="wonder"
          action={m}
          turn={0.35 + 0.48 * e(u, 0.2, 0.52)}
          lean={6 * sin(pi * u)}
          eyes={1}
        />
        <Label x={228} y={91} s={p * (1 - e(u, 0.58, 0.69))}>
          Aristoteles
        </Label>
        <Label x={228} y={125} size={23} color={C.gold} s={p * (1 - e(u, 0.58, 0.69))}>
          Abad ke-4 SM
        </Label>
      </>
    )
  if (k === 'bintang' || (k === 'pelaut' && i === 2))
    return (
      <>
        <Sky kind="malam" stars t={t} />
        <g
          transform={T(
            k === 'pelaut' ? 303 : i === 1 ? 648 : i === 2 ? 697 : 595,
            421 - 247 * (i === 1 ? 0.5 * m : i === 2 ? 0.5 + 0.5 * m : 1),
          )}
        >
          {[
            [-85, 0],
            [-46, 21],
            [0, 0],
            [21, -54],
            [69, -66],
          ].map(([x, y], j) => (
            <g key={j} transform={T(x, y, 1 + 0.12 * sin(t * 3 + j), 12)}>
              <path d="M0 -14L4 -3L15 0L4 3L0 14L-4 4L-15 0L-4 -4Z" fill={C.sun} />
            </g>
          ))}
          <Trace d="M-85 0L-46 21L0 0L21 -54L69 -66" w={1.8} color={C.gold} p={e(u, 0.42, 0.84)} len={218} />
        </g>
        {(i === 3 || k === 'pelaut') && <Dek t={t} u={u} left={k === 'pelaut'} />}
        {waves(t, 334, 8)}
        {(i === 3 || k === 'pelaut') && (
          <g transform={T(0, 5 * sin(t * 1.23), 1, 1.3 * sin(t * 1.4))}>
            <path d="M-70 466H1060V612H-70Z" fill={C.wood} />
            <path d="M-70 454H1060M-70 498H1060" stroke={C.sand} strokeWidth="7" />
            <path d="M85 421V540M833 418V540" stroke={C.clay} strokeWidth="31" />
            <path d="M-70 422H1060" stroke={C.tan} strokeWidth="12" />
          </g>
        )}
        {i === 3 || k === 'pelaut' ? (
          <Person
            id={6}
            x={k === 'pelaut' ? 675 : 245}
            dir={k === 'pelaut' ? -1 : 1}
            t={clock}
            y={543 + 5 * sin(t * 1.23)}
            s={2}
            pose="look"
            lean={5 * sin(t)}
            back
            action={m}
          />
        ) : (
          <Boat t={clock} x={i === 1 ? 98 + 126 * m : 224 + 186 * m} y={397} s={i === 1 ? 0.82 : 1.55} />
        )}
        <Trace
          d={k === 'pelaut' ? 'M55 332H492' : 'M486 332H944'}
          p={e(u, 0.45, 0.68)}
          w={2}
          color={C.ivory}
          len={470}
        />
        {i === 1 && (
          <Label x={213} y={96} s={p * (1 - e(u, 0.39, 0.49))}>
            Langit selatan
          </Label>
        )}
      </>
    )
  const antAngle = -27 + 54 * e(u, 0.06, 0.91)
  const angle = i === 0 ? 18 : i === 1 ? 18 + 24 * m : i === 3 ? 42 + 11 * m : 42
  return (
    <>
      <Sky kind="malam" t={t} stars />
      <g transform={T(480, 473, i === 0 ? 1 : i === 1 ? 1 - 0.18 * m : 0.82)}>
        <Orange s={2.69} r={95} />
        {[-1, 1].map((j, n) => (
          <g key={j} transform={`rotate(${j * angle})`}>
            <Person
              id={n}
              x={0}
              y={-257}
              t={t}
              dir={-j}
              s={i === 0 ? 0.61 * pop(u, 0.04 + n * 0.37, 0.32 + n * 0.37) : 0.61}
              pose="wonder"
            />
            <Trace d="M0 -401V-518" w={4} p={i === 0 ? 0 : i === 1 ? e(u, 0.25, 0.77) : 1} len={120} />
            <path
              d="M-9 -497L0 -518L9 -497"
              stroke={C.gold}
              fill="none"
              strokeWidth="4"
              opacity={i === 0 ? 0 : i === 1 ? e(u, 0.63, 0.8) : 1}
            />
          </g>
        ))}
      </g>
      {i === 3 && (
        <g transform={T(480, 473, 0.82, antAngle)}>
          <g transform={T(0, -281, 2.74)}>
            <Semut t={t} />
          </g>
        </g>
      )}
      {i === 3 && (
        <Label x={480} y={386} color={C.ink} size={65} s={p}>
          ?
        </Label>
      )}
    </>
  )
}
