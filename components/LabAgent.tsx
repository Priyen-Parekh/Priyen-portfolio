'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Pause, Play, RotateCcw } from 'lucide-react'
import { requests, workflow } from '@/content/lab'

function summarize(times: (number | null)[], method: 'mean' | 'median') {
  const valid = times.filter((time) => time !== null).sort((a, b) => a - b)
  if (method === 'mean') return valid.reduce((sum, t) => sum + t, 0) / valid.length
  return (valid[Math.floor((valid.length - 1) / 2)] + valid[Math.floor(valid.length / 2)]) / 2
}

const last = workflow.length - 1
const sampleCount = requests.reduce((count, row) => count + row.times.length, 0)
const missing = requests.reduce(
  (count, row) => count + row.times.filter((t) => t === null).length,
  0,
)

export default function LabAgent() {
  const [method, setMethod] = useState<'mean' | 'median'>('mean')
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const summary = requests.map(({ name, times }) => ({ name, ms: summarize(times, method) }))
  const slowest = summary.reduce((a, b) => (a.ms > b.ms ? a : b))
  const objective = `Which endpoint has the highest ${method} response time?`
  const details = [
    `Read ${sampleCount} synthetic timings from ${requests.length} endpoints. The logs include ${missing} missing values and one unusually slow request.`,
    'Group timings by endpoint. Drop missing observations, keep slow requests and compare each group using the selected statistic.',
    method === 'mean'
      ? 'Mean tool · Add the valid times for each endpoint and divide by the number of valid requests.'
      : 'Median tool · Sort each group by response time. Use the middle value or the average of the two middle values.',
    `${sampleCount - missing} valid observations. The 520 ms search request pulls the mean up, while the middle timing changes much less.`,
    `${slowest.name} has the highest ${method} response time at ${slowest.ms.toFixed(1)} ms. Try the other statistic to see how the ranking changes.`,
  ]
  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      setStep(step + 1)
      if (step + 1 >= last) setPlaying(false)
    }, 2700)
    return () => window.clearTimeout(timer)
  }, [playing, step])

  function jump(index: number) {
    setPlaying(false)
    setStep(index)
  }

  return (
    <>
      <div className="lab-controls">
        <h2>Follow Reno’s workflow</h2>
        <p>
          This illustrative data agent uses preset steps and real calculations on synthetic request
          logs. It runs locally without an LLM.
        </p>
        <div className="lab-options" role="group" aria-label="Statistic to compare">
          {(['mean', 'median'] as const).map((key) => (
            <button key={key} aria-pressed={key === method} onClick={() => setMethod(key)}>
              {key === 'mean' ? 'Mean' : 'Median'}
            </button>
          ))}
        </div>
        <p className="lab-question">{objective}</p>
        <div className="lab-actions">
          <button
            className="btn primary"
            onClick={() => {
              if (step === last) setStep(0)
              setPlaying(!playing)
            }}
          >
            {playing ? (
              <Pause size={16} aria-hidden="true" />
            ) : step === last ? (
              <RotateCcw size={16} aria-hidden="true" />
            ) : (
              <Play size={16} aria-hidden="true" />
            )}
            {playing
              ? 'Pause'
              : step === last
                ? 'Replay'
                : step === 0
                  ? 'Run workflow'
                  : 'Continue'}
          </button>
          <button className="btn" onClick={() => jump(step === last ? 0 : step + 1)}>
            {step === last ? 'Start over' : 'Next step'}
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
        <Link href="/projects/reno" className="text-link">
          Read the Reno case study <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="lab-instrument">
        <div className="lab-workflow" role="group" aria-label="Workflow steps">
          {workflow.map((label, index) => (
            <button
              key={label}
              aria-current={index === step ? 'step' : undefined}
              className={index <= step ? 'lab-reached' : undefined}
              onClick={() => jump(index)}
            >
              <span aria-hidden="true">{index + 1}</span>
              {label}
            </button>
          ))}
        </div>
        <p className="lab-step" aria-live="polite" aria-atomic="true">
          {details[step]}
        </p>
        {step < 3 ? (
          <table className="lab-dataset">
            <caption>Synthetic response times in ms</caption>
            <tbody>
              {requests.map((row) => (
                <tr key={row.name}>
                  <th scope="row">{row.name}</th>
                  <td>{row.times.map((v) => v ?? '—').join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="lab-bars">
            <p>{method === 'mean' ? 'Mean' : 'Median'} response time in ms</p>
            {summary.map((row) => (
              <div key={row.name}>
                <span>{row.name}</span>
                <div className="lab-track">
                  <div
                    style={{
                      width: `${(row.ms / slowest.ms) * 100}%`,
                      background: row === slowest ? 'var(--mint)' : 'var(--blue)',
                    }}
                  />
                </div>
                <b>{row.ms.toFixed(1)}</b>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
