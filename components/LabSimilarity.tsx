'use client'

import { useState } from 'react'
import { examples } from '@/content/lab'

const angle = ([x, y]: number[]) => Math.atan2(y, x)

function VectorPlot({ a, b }: { a: number[]; b: number[] }) {
  const x = (value: number) => 65 + value * 212
  const y = (value: number) => 248 - value * 212
  const low = Math.min(angle(a), angle(b))
  const high = Math.max(angle(a), angle(b))
  const wedge = `M65 248 l${62 * Math.cos(low)} ${-62 * Math.sin(low)} A62 62 0 0 0 ${65 + 62 * Math.cos(high)} ${248 - 62 * Math.sin(high)} Z`
  return (
    <svg
      viewBox="0 0 335 294"
      className="lab-plot lab-vectors"
      role="img"
      aria-label="Two hand-assigned vectors on text and vision axes. The angle between their directions determines the cosine similarity."
    >
      {[0, 0.25, 0.5, 0.75, 1].map((tick) => (
        <path
          key={tick}
          d={`M65 ${y(tick)} H277 M${x(tick)} 248 V36`}
          className={tick === 0 ? 'lab-axis' : 'lab-grid'}
        />
      ))}
      <path d={wedge} fill="var(--mint)" opacity=".2" />
      <path d={`M65 248 L${x(a[0])} ${y(a[1])}`} className="lab-curve" />
      <path d={`M65 248 L${x(b[0])} ${y(b[1])}`} className="lab-guides" strokeWidth={3} />
      <circle cx={x(a[0])} cy={y(a[1])} r="6" fill="var(--blue)" />
      <circle
        cx={x(b[0])}
        cy={y(b[1])}
        r="9.5"
        stroke="var(--mint)"
        fill="none"
        strokeWidth="2.5"
      />
      <text x={45} y={253}>
        0
      </text>
      <text x={45} y={41}>
        1
      </text>
      <text x={272} y={268}>
        1
      </text>
      <text x={13} y={21}>
        Vision
      </text>
      <text x={245} y={287}>
        Text
      </text>
    </svg>
  )
}

export default function LabSimilarity() {
  const [pair, setPair] = useState([0, 2])
  const [a, b] = pair.map((i) => examples[i].vector)
  const dot = a[0] * b[0] + a[1] * b[1]
  const cosine = dot / (Math.hypot(...a) * Math.hypot(...b))
  const degrees = (Math.abs(angle(a) - angle(b)) * 180) / Math.PI
  return (
    <>
      <div className="lab-controls">
        <h2>Meaning as direction</h2>
        <p>
          Compare two phrases using cosine similarity. I assigned each example a pair of
          illustrative text and vision values by hand. No embedding model generated these vectors.
        </p>
        {pair.map((selected, i) => (
          <div className="lab-picker" key={i}>
            <label htmlFor={`phrase-${i}`}>Phrase {i === 0 ? 'A' : 'B'}</label>
            <span>[{examples[selected].vector.join(', ')}]</span>
            <select
              id={`phrase-${i}`}
              value={selected}
              onChange={(event) =>
                setPair(pair.map((item, j) => (i === j ? Number(event.target.value) : item)))
              }
            >
              {examples.map(({ text }, j) => (
                <option key={text} value={j}>
                  {text}
                </option>
              ))}
            </select>
          </div>
        ))}
        <p>
          Cosine similarity divides the dot product by the product of the two lengths. Try pairing
          two vision tasks, then switch one to legal text.
        </p>
      </div>
      <div className="lab-instrument">
        <div className="lab-readout" aria-live="polite" aria-atomic="true">
          <span>
            Angle <b>{degrees.toFixed(1)}°</b>
          </span>
          <span>
            Cosine similarity <b>{cosine.toFixed(3)}</b>
          </span>
        </div>
        <VectorPlot a={a} b={b} />
        <p>
          A is solid and B is dashed. Vectors pointing the same way score 1. Perpendicular vectors
          score 0, and opposite directions score −1.
        </p>
      </div>
    </>
  )
}
