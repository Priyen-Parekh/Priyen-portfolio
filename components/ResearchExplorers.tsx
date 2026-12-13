'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import { domainMetrics, domainResults, type ResearchSlug, type Stage } from '@/content/research'

type Point = [number, number]
type Plan = { width: number; height: number; points: Point[] }
type Diagram = { wide: Plan; narrow: Plan; edges: Point[] }

// Vertices are shared by the SVG connectors and the native, keyboard-operable buttons.
const diagrams: Record<ResearchSlug, Diagram> = {
  l3cv: {
    wide: {
      width: 1000,
      height: 132,
      points: [
        [80, 48],
        [220, 48],
        [360, 48],
        [500, 48],
        [640, 48],
        [780, 48],
        [920, 48],
      ],
    },
    narrow: {
      width: 300,
      height: 344,
      points: [
        [50, 42],
        [150, 42],
        [250, 42],
        [250, 152],
        [150, 152],
        [50, 152],
        [150, 262],
      ],
    },
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
    ],
  },
  facet: {
    wide: {
      width: 1000,
      height: 244,
      points: [
        [80, 46],
        [248, 46],
        [80, 164],
        [248, 164],
        [416, 105],
        [584, 105],
        [752, 105],
        [920, 105],
      ],
    },
    narrow: {
      width: 300,
      height: 456,
      points: [
        [75, 42],
        [75, 152],
        [225, 42],
        [225, 152],
        [75, 262],
        [225, 262],
        [225, 372],
        [75, 372],
      ],
    },
    edges: [
      [0, 1],
      [2, 3],
      [1, 4],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
    ],
  },
}

function connect([x, y]: Point, [endX, endY]: Point, narrow: boolean) {
  const midX = (x + endX) / 2
  const midY = y + (endY - y) * 0.65
  return narrow
    ? `M${x} ${y} C${x} ${midY} ${endX} ${midY} ${endX} ${endY}`
    : `M${x} ${y} C${midX} ${y} ${midX} ${endY} ${endX} ${endY}`
}

function Connectors({
  diagram,
  active,
  narrow = false,
}: {
  diagram: Diagram
  active: number
  narrow?: boolean
}) {
  const { width, height, points } = narrow ? diagram.narrow : diagram.wide
  return (
    <svg
      className={narrow ? 'rs-narrow' : 'rs-wide'}
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
    >
      {diagram.edges.map(([from, to]) => (
        <g
          key={`${from}-${to}`}
          className={from === active || to === active ? 'rs-lit' : undefined}
        >
          <path d={connect(points[from], points[to], narrow)} />
          <path className="rs-flow" d={connect(points[from], points[to], narrow)} />
        </g>
      ))}
    </svg>
  )
}

function position({ points, width, height }: Plan, i: number, mode: string) {
  return {
    [`--${mode}-x`]: `${(100 * points[i][0]) / width}%`,
    [`--${mode}-y`]: `${(100 * points[i][1]) / height}%`,
  }
}

export function ResearchArchitecture({
  slug,
  workflow,
}: {
  slug: ResearchSlug
  workflow: Stage[]
}) {
  const [active, activate] = useState(0)
  const diagram = diagrams[slug]
  const current = workflow[active]
  return (
    <div className="rs-diagram">
      <div className="rs-diagram-top">
        <span>Choose a step to inspect it</span>
        <span className="rs-mono">
          {active + 1} / {workflow.length}
        </span>
      </div>
      <div
        className="rs-canvas"
        role="group"
        aria-label="Architecture steps"
        style={
          {
            '--wide-h': diagram.wide.height + 'px',
            '--narrow-h': diagram.narrow.height + 'px',
          } as CSSProperties
        }
      >
        <Connectors diagram={diagram} active={active} />
        <Connectors diagram={diagram} active={active} narrow />
        {workflow.map(({ label }, i) => (
          <button
            key={label}
            type="button"
            className="rs-node"
            aria-pressed={active === i}
            aria-controls="step-details"
            onClick={() => activate(i)}
            style={
              {
                ...position(diagram.wide, i, 'wide'),
                ...position(diagram.narrow, i, 'narrow'),
              } as CSSProperties
            }
          >
            <span>{String(i + 1).padStart(2, '0')}</span>
            <strong>{label}</strong>
          </button>
        ))}
      </div>
      <div className="rs-step">
        <div role="group" className="rs-controls" aria-label="Move through the architecture">
          <button
            type="button"
            aria-label="Previous step"
            onClick={() => activate((active + workflow.length - 1) % workflow.length)}
          >
            <ChevronLeft aria-hidden size={19} />
          </button>
          <button
            type="button"
            aria-label="Next step"
            onClick={() => activate((active + 1) % workflow.length)}
          >
            <ChevronRight aria-hidden size={19} />
          </button>
        </div>
        <div id="step-details" role="status" aria-atomic="true">
          {slug === 'facet' && (
            <span className="rs-mono">
              {active < 4
                ? 'Stage 1 · Encoding'
                : active < 6
                  ? 'Stage 2 · Facet learning'
                  : 'Stage 3 · Domain prediction'}
            </span>
          )}
          <h3>{current.title}</h3>
          <p>{current.detail}</p>
        </div>
      </div>
      <noscript>
        <ol>
          {workflow.slice(1).map((step) => (
            <li key={step.title}>
              {step.title} — {step.detail}
            </li>
          ))}
        </ol>
      </noscript>
    </div>
  )
}

type Metric = keyof typeof domainMetrics

export function ResearchChart() {
  const [metric, select] = useState<Metric>('r2')
  return (
    <figure className="rs-chart">
      <div className="rs-chart-options" role="group" aria-label="Select a performance measure">
        {(Object.keys(domainMetrics) as Metric[]).map((key) => (
          <button type="button" key={key} onClick={() => select(key)} aria-pressed={metric === key}>
            {domainMetrics[key].label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p>{domainMetrics[metric].detail}</p>
        <table aria-label={domainMetrics[metric].label + ' by domain, held-out participants'}>
          <tbody>
            {domainResults.map((result) => (
              <tr key={result.name}>
                <th scope="row">{result.name}</th>
                <td aria-hidden="true">
                  <div className="rs-rail">
                    <div style={{ width: `${result[metric] * 100}%` }} />
                  </div>
                </td>
                <td>{result[metric].toFixed(3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption>
        Full model · 266 test participants · Bars scaled from 0 to 1 ·{' '}
        <a href="https://arxiv.org/pdf/2611.23560#page=14">Table 2, FACET preprint</a>
      </figcaption>
    </figure>
  )
}
