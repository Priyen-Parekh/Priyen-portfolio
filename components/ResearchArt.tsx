import type { ResearchSlug } from '@/content/research'

const sequence = (length: number) => Array.from({ length }, (_, i) => i)

function Citations() {
  const page = 'M 0 0 H 166 L 204 38 V 218 H 0 Z'
  return (
    <g fill="none" stroke="var(--blue)" strokeWidth="1.25">
      <g opacity=".27" strokeDasharray="3 7">
        <path d="M36 62H552M36 258H552M122 10V310M460 10V310" />
        <circle cx="460" cy="160" r="112" />
      </g>
      {[3, 2, 1, 0].map((i) => (
        <g key={i} transform={`translate(${122 - i * 16} ${62 + i * 9}) skewY(-8)`}>
          <path d={page} fill="var(--surface)" strokeOpacity={1 - i * 0.22} />
          {i === 0 && (
            <>
              <path d="M166 0V38H204M24 28H105M24 34H69" />
              <path
                d="M24 55H174 M24 65H104 M24 89H150 M24 99H113 M24 123H173 M24 133H122 M24 157H153 M24 167H134 M24 191H81"
                opacity=".48"
              />
              <path
                d="M115 65H175M125 99H162M133 133H181M144 167H174M93 191H145"
                stroke="var(--mint)"
                strokeWidth="3"
              />
            </>
          )}
        </g>
      ))}
      {[
        [297, 102],
        [284, 138],
        [303, 170],
        [296, 205],
        [267, 233],
      ].map(([x, y], i) => (
        <g key={x} stroke={i === 2 ? 'var(--mint)' : 'var(--blue)'}>
          <path d={`M${x} ${y} C${x + 86} ${y} 344 ${76 + i * 42} 420 ${134 + i * 13}`} />
          <circle cx={x} cy={y} r="3.5" fill="var(--mint)" stroke="none" />
        </g>
      ))}
      {[69, 80, 90].map((r, i) => (
        <circle
          key={r}
          cx="460"
          cy="160"
          r={r}
          strokeDasharray={i === 1 ? '2 7' : undefined}
          strokeOpacity={0.55 - i * 0.13}
        />
      ))}
      <circle cx="460" cy="160" r="49" fill="var(--surface)" stroke="var(--mint)" />
      <path
        d="M439 160L454 175L482 145"
        stroke="var(--mint)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="529" cy="160" r="4" fill="var(--blue)" />
      <path d="M38 62H52M45 55V69M532 258H546M539 251V265" />
    </g>
  )
}

function Facets() {
  return (
    <g fill="none" transform="translate(300 163)" stroke="var(--mint)">
      <path d="M-268 0H268M0 -156V148" strokeDasharray="3 6" opacity=".23" />
      {[48, 96, 145].map((r) => (
        <circle key={r} r={r} opacity=".23" />
      ))}
      {sequence(5).map((group) => (
        <g key={group} transform={`rotate(${group * 72})`}>
          {sequence(6).map((i) => (
            <g key={i} transform={`rotate(${i * 7 - 17.5})`}>
              <path
                d={`M0 -144 Q${-60 + i * 5} -95 -8 -36 C30 6 75 -77 0 -144`}
                opacity={0.3 + i * 0.1}
                stroke={i < 3 ? 'var(--blue)' : 'var(--mint)'}
              />
              <circle cy="-144" r="3" fill={i < 3 ? 'var(--blue)' : 'var(--mint)'} stroke="none" />
            </g>
          ))}
          <path d="M0 -18 L0 -95" strokeDasharray="2 5" />
          <circle cy="-96" r="7" fill="var(--surface)" />
          <circle cy="-96" r="2.5" fill="var(--mint)" />
          <circle cy="-17" r="2" fill="var(--mint)" />
        </g>
      ))}
      <circle r="17" />
      <circle r="6" fill="var(--mint)" />
      {[-1, 1].map((sign) => (
        <g key={sign} transform={`scale(${sign} 1)`} stroke="var(--blue)">
          <path
            d="M148 -88Q202 0 148 88 M171 -109Q242 0 171 109 M193 -128Q280 0 193 128"
            opacity=".25"
            strokeDasharray="3 6"
          />
          <circle cx="175" r="3" fill="var(--blue)" />
          <path d="M229 0H243M236 -7V7" />
        </g>
      ))}
    </g>
  )
}

export function ResearchArt({ slug }: { slug: ResearchSlug }) {
  return (
    <svg
      viewBox="0 0 600 320"
      width="600"
      height="320"
      aria-hidden="true"
      style={{ display: 'block', width: '100%', height: 'auto' }}
    >
      {slug === 'l3cv' ? <Citations /> : <Facets />}
    </svg>
  )
}
