'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { activations } from '@/content/lab'

// Separate chunks for the lower experiments keep the first interaction small.
export const LabEvaluation = dynamic(() => import('./LabEvaluation'))
export const LabAgent = dynamic(() => import('./LabAgent'))
export const LabSimilarity = dynamic(() => import('./LabSimilarity'))

type Activation = keyof typeof activations

function ActivationPlot({ name, z }: { name: Activation; z: number }) {
  const { apply, ticks } = activations[name]
  // The inputs and slider limits keep z within [-5.6, 5.6].
  const x = (value: number) => 276 + value * 38
  const y = (value: number) => 229 - ((value - ticks[0]) / (ticks[2] - ticks[0])) * 201
  const path = Array.from({ length: 241 }, (_, i) => {
    const signal = i / 20 - 6
    return `${i ? 'L' : 'M'}${x(signal).toFixed(2)} ${y(apply(signal)).toFixed(2)}`
  }).join(' ')
  const cx = x(z)
  const cy = y(apply(z))

  return (
    <svg
      viewBox="0 0 530 274"
      className="lab-plot"
      role="img"
      aria-label={`${name} curve. Weighted sum ${z.toFixed(2)} gives output ${apply(z).toFixed(3)}.`}
    >
      {ticks.map((tick) => (
        <g key={tick}>
          <path d={`M48 ${y(tick)} H504`} className={tick === 0 ? 'lab-axis' : 'lab-grid'} />
          <text x={38} y={y(tick) + 5} textAnchor="end">
            {tick}
          </text>
        </g>
      ))}
      {[-6, -4, -2, 0, 2, 4, 6].map((tick) => (
        <g key={tick}>
          <path d={`M${x(tick)} 18 V238`} className={tick === 0 ? 'lab-axis' : 'lab-grid'} />
          <text x={x(tick)} y={259} textAnchor="middle">
            {tick}
          </text>
        </g>
      ))}
      <path d={path} className="lab-curve" />
      <path d={`M48 ${cy} H${cx} V237`} className="lab-guides" />
      <circle cx={cx} cy={cy} r="14" fill="var(--mint)" opacity=".2" />
      <circle cx={cx} cy={cy} r="6" fill="var(--mint)" stroke="var(--surface)" strokeWidth="2" />
    </svg>
  )
}

const defaults = [1.2, -0.5, -0.25]

export function LabNeuron() {
  const [values, setValues] = useState(defaults)
  const [name, setName] = useState<Activation>('Sigmoid')
  const z = Number((0.8 * values[0] - 0.4 * values[1] + values[2]).toFixed(6))
  const output = activations[name].apply(z)
  return (
    <>
      <div className="lab-controls">
        <h2>Inside a neuron</h2>
        <p>
          Hold the two inputs at 0.8 and −0.4. Adjust their weights and the bias, then choose how to
          transform the sum.
        </p>
        <div className="lab-options" role="group" aria-label="Activation function">
          {(Object.keys(activations) as Activation[]).map((item) => (
            <button key={item} aria-pressed={name === item} onClick={() => setName(item)}>
              {item}
            </button>
          ))}
        </div>
        {['Weight 1', 'Weight 2', 'Bias'].map((label, i) => (
          <div className="lab-range" key={label}>
            <label htmlFor={`neuron-${i}`}>{label}</label>
            <span>{values[i].toFixed(2)}</span>
            <input
              type="range"
              min={i === 2 ? -2 : -3}
              max={i === 2 ? 2 : 3}
              step="0.05"
              value={values[i]}
              id={`neuron-${i}`}
              onChange={(event) =>
                setValues(values.map((value, j) => (i === j ? event.target.valueAsNumber : value)))
              }
            />
          </div>
        ))}
        <button
          className="lab-reset"
          onClick={() => {
            setValues(defaults)
            setName('Sigmoid')
          }}
        >
          <RotateCcw size={15} aria-hidden="true" />
          Reset neuron
        </button>
      </div>
      <div className="lab-instrument">
        <div className="lab-readout" aria-live="polite" aria-atomic="true">
          <span>
            Weighted sum <b>{z.toFixed(2)}</b>
          </span>
          <span>
            {name} output <b>{output.toFixed(3)}</b>
          </span>
        </div>
        <ActivationPlot name={name} z={z} />
        <p className="lab-equation">z = 0.8 × w₁ − 0.4 × w₂ + bias</p>
        <p>{activations[name].note}</p>
      </div>
    </>
  )
}
