import { useId } from 'react'

const series = (count: number) => Array.from({ length: count }, (_, i) => i)
const palettes: Record<string, [string, string]> = {
  reno: ['#75b5ff', '#a3f6e1'],
  'brain-tumor-classification': ['#8dbafa', '#d5faff'],
  'mars-terrain-segmentation': ['#fa8d65', '#ffce9d'],
  rumblr: ['#4edab8', '#b4f6df'],
  'hydro-heard': ['#67cffc', '#afe1ff'],
  'sentiment-fairness': ['#aaadfc', '#aaf6ed'],
}

function Agent({ accent }: { accent: string }) {
  return (
    <>
      <g transform="rotate(-17 320 160)">
        {[0, 1, 2].map((i) => (
          <ellipse
            key={i}
            cx="320"
            cy="160"
            rx={232 - i * 12}
            ry={96 - i * 9}
            strokeDasharray={i ? '2 5' : undefined}
            opacity={0.52 - i * 0.14}
          />
        ))}
        <circle cx="88" cy="160" r="5" fill={accent} />
        <circle cx="552" cy="160" r="5" fill={accent} />
      </g>
      {[2, 1, 0].map((i) => (
        <g key={i} transform={'translate(320 ' + (101 + i * 57) + ')'}>
          <path
            d="M-140 0 0-64 140 0 0 64Z"
            fill={['#154584', '#0d2f64', '#0e2843'][i]}
            stroke={i === 0 ? accent : undefined}
            strokeWidth="1.6"
          />
          {series(13).map((j) => {
            const y = j * 8.6 - 51.6
            const w = 138 - Math.abs(y) * 2.18
            return (
              <path
                key={j}
                opacity=".67"
                d={'M-' + w + ' ' + y + ' h' + w * 2}
                strokeDasharray="2 7"
                strokeWidth="2"
              />
            )
          })}
          <path d="M-140 4 0 68 140 4 M-140 9 0 73 140 9" opacity=".55" />
        </g>
      ))}
      <g stroke={accent} strokeWidth="2" strokeLinecap="round">
        <path d="M-1 101 L-1 68" transform="translate(320 0)" />
        <path
          d="M281 223 281 263 242 281 H149 M355 225 V242 L415 270 H477 M442 100 L501 74 H609 M196 101 L146 78 H63"
          opacity=".7"
        />
        {[
          [319, 101],
          [242, 281],
          [415, 270],
          [501, 74],
          [146, 78],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="3" fill={accent} />
        ))}
      </g>
    </>
  )
}

function Cortex({ accent }: { accent: string }) {
  return (
    <g transform="translate(320 160)">
      <circle r="142" strokeDasharray="2 6" />
      <circle r="137" opacity=".45" />
      <path d="M-245 0 H245 M0-152 V152 M-180 0 H-132 M180 0 H132" opacity=".65" />
      {[-1, 1].map((s) => (
        <g key={s} transform={'scale(' + s + ' 1)'}>
          {series(18).map((i) => (
            <path
              key={i}
              transform={
                'translate(' +
                i * 2.85 +
                ' ' +
                Math.round(i * 0.7) +
                ') scale(' +
                (1 - i * 0.049) +
                ')'
              }
              d="M7-105 C11-126 46-123 55-103 C79-103 95-84 94-65 C115-62 119-25 111-16 C131 2 114 40 102 42 C102 65 88 88 72 88 C61 118 14 129 7 101 C0 80 26 66 12 55 C0 45 5 18 19 10 Q36-6 23-25 C5-34 1-50 11-69 Q17-83 7-105Z"
              opacity={1 - i * 0.036}
              strokeWidth={i % 4 === 0 ? 2 : 1.2}
            />
          ))}
          <path
            stroke={accent}
            strokeWidth="2"
            d="M20-95 Q71-69 36-37 Q13-16 36-4 C53 11 43 31 21 52 M64-57 Q105-16 72 10 C52 28 39 56 64 83"
          />
          <path
            stroke={accent}
            opacity=".63"
            d="M-3-32 H-202 V-87 H-172 M-170-35 V-29 M-138-35 V-29 M-195 73 H-215 V44 M-160 73 H-186"
          />
        </g>
      ))}
      <g stroke={accent}>
        <circle r="17" cx="61" cy="-48" />
        <circle r="3" cx="61" cy="-48" fill={accent} />
        <path d="M76-56 148-106 H245" />
      </g>
    </g>
  )
}

function Terrain({ accent }: { accent: string }) {
  return (
    <>
      <circle cx="425" cy="117" r="71" fill="currentColor" fillOpacity=".17" />
      <circle cx="425" cy="117" r="59" strokeDasharray="1 3" />
      {series(31).map((i) => {
        const y = 112 + i * 6.6
        const path =
          'M0 ' +
          Math.round(y + 27) +
          ' ' +
          series(41)
            .map((j) => {
              const x = j * 16
              const height =
                Math.sin(x * 0.02 + i * 0.1) * 12 +
                Math.cos(x * 0.053 + i * 0.02) * 3 +
                48 * Math.exp(-(((x - 225 - i * 6) / 98) ** 2)) +
                38 * Math.exp(-(((x - 540 - i * 3) / 80) ** 2))
              return x + ' ' + Math.round(y + 23 + Math.sin(i * 0.12) * 24 - height)
            })
            .join(' ') +
          ' V340 H0 Z'
        return (
          <path
            key={i}
            d={path}
            stroke={i % 6 === 0 ? accent : undefined}
            strokeOpacity={0.88 - i * 0.011}
            fill="#211923"
          />
        )
      })}
    </>
  )
}

function Calls({ accent }: { accent: string }) {
  return (
    <g strokeLinecap="round">
      {series(99).map((i) => {
        const x = 30 + i * 5.95
        const env =
          3 +
          67 * Math.exp(-(((x - 198) / 61) ** 2)) +
          120 * Math.exp(-(((x - 339) / 57) ** 2)) +
          43 * Math.exp(-(((x - 464) / 43) ** 2))
        const h = Math.round(env * (0.33 + 0.67 * Math.abs(Math.sin(i * 0.63))))
        return (
          <path
            key={i}
            d={'M' + x.toFixed(1) + ' ' + (160 - h) + 'v' + h * 2}
            strokeWidth={i % 3 === 0 ? 3 : 2}
            strokeOpacity={i % 3 === 0 ? 0.88 : 0.45}
          />
        )
      })}
      {series(6).map((i) => (
        <path
          key={i}
          d={
            'M20 ' +
            (162 + i * 3) +
            ' C176 162 149 ' +
            (62 + i * 15) +
            ' 240 152 S332 ' +
            (305 - i * 24) +
            ' 398 167 S454 112 487 153 Q542 188 620 154'
          }
          stroke={accent}
          opacity={1 - i * 0.13}
        />
      ))}
    </g>
  )
}

function Rain({ accent }: { accent: string }) {
  return (
    <>
      {series(24).map((i) => (
        <ellipse
          key={i}
          rx={20 + i * 12}
          ry={7 + i * 4}
          cx="320"
          cy="204"
          strokeWidth={i % 5 === 0 ? 2 : 1}
          opacity={0.97 - i * 0.035}
        />
      ))}
      {series(40).map((i) => {
        const x = 110 + ((i * 89) % 420)
        const y = 26 + ((i * 39) % 141)
        return (
          <path
            key={i}
            d={'M' + x + ' ' + y + 'v' + (18 + ((i * 17) % 64))}
            strokeDasharray={i % 3 === 0 ? '2 4' : undefined}
            strokeOpacity={0.17 + (i % 6) * 0.062}
          />
        )
      })}
      <path
        d="M320 26 C314 64 269 100 269 132 A51 51 0 0 0 371 132 C371 100 326 64 320 26Z"
        fill="#173451"
        stroke={accent}
        strokeWidth="2"
      />
      {series(8).map((i) => (
        <path
          key={i}
          d="M320 26 C314 64 269 100 269 132 A51 51 0 0 0 371 132 C371 100 326 64 320 26Z"
          transform={'translate(320 0) scale(' + (1 - i * 0.125) + ' 1) translate(-320 0)'}
          opacity={0.82 - i * 0.07}
        />
      ))}
    </>
  )
}

function NameSwap({ accent }: { accent: string }) {
  return (
    <>
      {[0, 1].map((i) => (
        <g
          key={i}
          transform={i ? 'translate(0 320) scale(1 -1)' : undefined}
          stroke={i ? accent : undefined}
        >
          {series(18).map((j) => (
            <path
              key={j}
              d={
                'M104 ' +
                (53 + j * 3) +
                ' C309 ' +
                (53 - j * 1.2) +
                ' 317 ' +
                (264 + j * 1.2) +
                ' 536 ' +
                (267 - j * 3)
              }
              strokeOpacity={1 - j * 0.034}
            />
          ))}
          <path d="M137 72 H503" strokeDasharray="2 4" opacity=".5" />
          {series(5).map((j) => (
            <circle
              key={j}
              cx={104 + j * 108}
              cy="72"
              r={j === 0 || j === 4 ? 8 : 3}
              fill={i ? accent : 'currentColor'}
            />
          ))}
        </g>
      ))}
    </>
  )
}

/** Original editorial illustrations. None of the artwork contains study data. */
export function ProjectArt({ slug }: { slug: string }) {
  const id = useId()
  const [color, accent] = palettes[slug] ?? palettes.reno
  const Art =
    {
      reno: Agent,
      'brain-tumor-classification': Cortex,
      'mars-terrain-segmentation': Terrain,
      rumblr: Calls,
      'hydro-heard': Rain,
      'sentiment-fairness': NameSwap,
    }[slug] ?? Agent
  return (
    <svg
      viewBox="0 0 640 320"
      width="640"
      height="320"
      style={{ display: 'block', width: '100%', height: 'auto', color }}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
    >
      <defs>
        <radialGradient id={id + 'a'}>
          <stop stopColor={color} stopOpacity=".22" />
          <stop offset="1" stopColor={color} stopOpacity=".02" />
        </radialGradient>
        <pattern id={id + 'b'} width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r=".86" fill={color} stroke="none" />
        </pattern>
      </defs>
      <g stroke="none">
        <path d="M0 0H640V320H0Z" fill="#09111e" />
        <path d="M0 0H640V320H0Z" fill={'url(#' + id + 'a)'} />
        <path d="M0 0H640V320H0Z" fill={'url(#' + id + 'b)'} opacity=".27" />
      </g>
      <Art accent={accent} />
    </svg>
  )
}
