'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { scores } from '@/content/lab'

function ScorePlot({ threshold }: { threshold: number }) {
  const x = (score: number) => 85 + 398 * score
  return (
    <svg
      className="lab-plot"
      viewBox="0 0 510 124"
      role="img"
      aria-label={`Synthetic scores for ten actual positives and ten actual negatives. Scores of ${threshold.toFixed(2)} or more are predicted positive.`}
    >
      <rect
        x={x(threshold)}
        y={7}
        width={398 * (1 - threshold)}
        height={84}
        fill="var(--blue)"
        opacity=".1"
      />
      {[0, 0.25, 0.5, 0.75, 1].map((tick) => (
        <g key={tick}>
          <path d={`M${x(tick)} 7 V91`} className="lab-grid" />
          <text x={x(tick)} y={113} textAnchor="middle">
            {tick}
          </text>
        </g>
      ))}
      <text x={0} y={35}>
        Actual +
      </text>
      <text x={0} y={74}>
        Actual −
      </text>
      <path d={`M${x(threshold)} 5 V93`} stroke="var(--blue)" strokeWidth="2" />
      {scores.positive.map((score) => (
        <circle key={score} cx={x(score)} cy={30} r={6.2} fill="var(--mint)">
          <title>{`Positive · ${score}`}</title>
        </circle>
      ))}
      {scores.negative.map((score) => (
        <rect key={score} x={x(score) - 5.5} y={63.5} width={11} height={11} fill="var(--ink)">
          <title>{`Negative · ${score}`}</title>
        </rect>
      ))}
    </svg>
  )
}

function percentage(n: number, d: number) {
  return d ? `${((n / d) * 100).toFixed(1)}%` : 'Undefined'
}

export default function LabEvaluation() {
  const [threshold, setThreshold] = useState(0.5)
  const tp = scores.positive.filter((score) => score >= threshold).length
  const fp = scores.negative.filter((score) => score >= threshold).length
  const fn = scores.positive.length - tp
  const tn = scores.negative.length - fp
  return (
    <>
      <div className="lab-controls">
        <h2>Where to draw the line</h2>
        <p>
          Twenty synthetic predictions, ten positives and ten negatives. A score at or above the
          blue line counts as a positive prediction.
        </p>
        <div className="lab-range">
          <label htmlFor="lab-threshold">Decision threshold</label>
          <span>{threshold.toFixed(2)}</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={threshold}
            id="lab-threshold"
            onChange={(event) => setThreshold(event.target.valueAsNumber)}
          />
        </div>
        <dl className="lab-metrics">
          <div>
            <dt>Precision</dt>
            <dd>Share of positive predictions that are correct.</dd>
          </div>
          <div>
            <dt>Recall</dt>
            <dd>Share of actual positives that the model finds.</dd>
          </div>
          <div>
            <dt>F1</dt>
            <dd>Harmonic mean of precision and recall. Computed here as 2TP / (2TP + FP + FN).</dd>
          </div>
        </dl>
        <Link className="text-link" href="/projects/brain-tumor-classification">
          See the MRI comparison <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="lab-instrument">
        <div className="lab-readout" aria-live="polite" aria-atomic="true">
          <span>
            Precision <b>{percentage(tp, tp + fp)}</b>
          </span>
          <span>
            Recall <b>{percentage(tp, tp + fn)}</b>
          </span>
          <span>
            F1 <b>{percentage(2 * tp, 2 * tp + fp + fn)}</b>
          </span>
        </div>
        <ScorePlot threshold={threshold} />
        <table className="lab-matrix" aria-label="Confusion matrix">
          <thead>
            <tr>
              <td />
              <th scope="col">Predicted +</th>
              <th scope="col">Predicted −</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Actual +</th>
              <td className="lab-correct">{tp} TP</td>
              <td>{fn} FN</td>
            </tr>
            <tr>
              <th scope="row">Actual −</th>
              <td>{fp} FP</td>
              <td className="lab-correct">{tn} TN</td>
            </tr>
          </tbody>
        </table>
        <p>
          {tp + fp === 0
            ? 'Precision is undefined because no sample is predicted positive.'
            : `The model catches ${tp} of 10 positives and raises ${fp} false alarm${fp === 1 ? '' : 's'}. The shaded region contains its positive predictions.`}
        </p>
      </div>
    </>
  )
}
