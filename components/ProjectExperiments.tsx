'use client'

import { useState } from 'react'

const measures = {
  Accuracy: [75.12, 85.56, 95.31],
  'Macro precision': [77.59, 87.15, 95.66],
  'Macro recall': [75.12, 85.56, 95.31],
  'Macro F1': [74.73, 85.13, 95.2],
  'Glioma recall': [52.5, 62.5, 82.5],
}

const explanations = {
  Accuracy: 'Share of all 1,600 test images assigned the correct label.',
  'Macro precision':
    'For each predicted class, the fraction that was correct, averaged equally across the four classes.',
  'Macro recall':
    'For each true class, the fraction identified correctly. The balanced test set makes this equal to accuracy here.',
  'Macro F1':
    'The mean of the four class-level F1 scores. Each F1 is the harmonic mean of precision and recall.',
  'Glioma recall':
    'Share of the 400 glioma images correctly identified. The best model missed 70 of them.',
}

export function ProjectMRI() {
  type Metric = keyof typeof measures
  const [metric, setMetric] = useState<Metric>('Accuracy')
  return (
    <section className="pj-panel">
      <h3>Compare the three models</h3>
      <div className="pj-options" role="group" aria-label="Evaluation metric">
        {(Object.keys(measures) as Metric[]).map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === metric}
            onClick={() => setMetric(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {['Baseline CNN', 'Frozen Swin', 'Tuned Swin'].map((model, i) => (
          <div key={model} className="pj-bar">
            <span>{model}</span>
            <span aria-hidden>
              <i style={{ width: measures[metric][i] + '%' }} />
            </span>
            <strong>{measures[metric][i].toFixed(2)}%</strong>
          </div>
        ))}
        <p className="pj-note">{explanations[metric]}</p>
      </div>
    </section>
  )
}

export function ProjectHydro() {
  const [area, setArea] = useState(100000)
  const [rain, setRain] = useState(3)
  const format = (n: number) => n.toLocaleString('en-US')
  return (
    <section className="pj-panel">
      <h3>Estimate monthly collection</h3>
      <p className="pj-note">Try an example roof with the prototype’s 80% collection efficiency.</p>
      <label className="pj-range">
        Roof area <strong>{format(area)} ft²</strong>
        <input
          type="range"
          min="10000"
          max="500000"
          step="5000"
          value={area}
          onChange={(event) => setArea(Number(event.target.value))}
          aria-valuetext={format(area) + ' square feet'}
        />
      </label>
      <label className="pj-range">
        Rainfall <strong>{rain.toFixed(1)} in</strong>
        <input
          type="range"
          min="0"
          max="12"
          step="0.1"
          value={rain}
          onChange={(event) => setRain(Number(event.target.value))}
          aria-valuetext={rain + ' inches'}
        />
      </label>
      <output className="pj-output">{format(Math.round(area * rain * 0.62 * 0.8))} gallons</output>
      <p className="pj-note">
        The calculation uses 0.62 gallons per square foot per inch of rain, before storage limits.
      </p>
    </section>
  )
}

// Synthetic rock silhouette. Each pair holds the start column and width of a row.
const silhouette = [
  [7, 3],
  [6, 6],
  [6, 7],
  [5, 9],
  [4, 10],
  [5, 8],
  [8, 3],
]

export function ProjectMars() {
  const [offset, setOffset] = useState(3)
  const area = silhouette.reduce((sum, [, width]) => sum + width, 0)
  const overlap = silhouette.reduce(
    (sum, [, width]) => sum + Math.max(0, width - Math.abs(offset)),
    0,
  )
  const union = 2 * area - overlap
  return (
    <section className="pj-panel">
      <h3>How mask overlap is scored</h3>
      <p className="pj-note">
        Slide the predicted rock mask across a synthetic annotation. This example illustrates
        intersection over union (IoU) using one shape.
      </p>
      <svg className="pj-mask" viewBox="0 0 360 180" aria-hidden>
        {Array.from({ length: 9 * 18 }, (_, i) => {
          const col = i % 18,
            row = Math.floor(i / 18)
          const [start, width] = silhouette[row - 1] ?? [0, 0]
          const actual = col >= start && col < start + width
          const predicted = col - offset >= start && col - offset < start + width
          const color =
            actual && predicted ? '#c5f3e1' : actual ? '#fc9d67' : predicted ? '#70aefc' : '#19273b'
          return (
            <rect
              key={i}
              x={col * 20 + 1}
              y={row * 20 + 1}
              width="18"
              height="18"
              rx="2"
              fill={color}
            />
          )
        })}
      </svg>
      <div className="pj-legend">
        <span>Label only</span>
        <span>Overlap</span>
        <span>Prediction only</span>
      </div>
      <label className="pj-range">
        Mask offset <strong>{offset} px</strong>
        <input
          type="range"
          min="-4"
          max="4"
          step="1"
          value={offset}
          onChange={(event) => setOffset(Number(event.target.value))}
          aria-valuetext={offset + ' pixels'}
        />
      </label>
      <output className="pj-output">IoU {(overlap / union).toFixed(3)}</output>
      <p className="pj-note">
        {overlap} shared pixels divided by {union} pixels covered by either mask. A score of 1 means
        perfect overlap.
      </p>
    </section>
  )
}
