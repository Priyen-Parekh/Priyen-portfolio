'use client'
import { useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, ZoomIn, ZoomOut, X, ChevronLeft, ChevronRight, Download } from 'lucide-react'
import type { Certificate } from '@/content/credentials'
export default function Gallery({ items }: { items: Certificate[] }) {
  const [position, setPosition] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [active, setActive] = useState(false)
  const viewer = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  function change(idx: number) {
    setPosition((idx + items.length) % items.length)
    setZoom(1)
    stage.current?.scrollTo(0, 0)
  }
  function launch(idx: number) {
    change(idx)
    setActive(true)
    viewer.current?.showModal()
  }
  const item = items[position]
  const zoomIn = () => setZoom((z) => Math.min(z + 0.5, 3))
  const zoomOut = () => setZoom((z) => Math.max(z - 0.5, 1))
  return (
    <>
      <div className="gallery">
        {items.map((c, i) => (
          <article key={c.id} className="cert">
            <button
              aria-label={'Preview ' + c.title}
              className="cert-image"
              onClick={() => launch(i)}
            >
              <Image
                src={'/certificates/' + c.id + '-thumb.webp'}
                alt=""
                width={620}
                height={480}
              />
              <ZoomIn />
            </button>
            <div className="cert-body">
              <span className="eyebrow">{c.category}</span>
              <h2>{c.title}</h2>
              <p>
                {c.issuer}
                {c.notes && ' · ' + c.notes}
              </p>
              <p>
                {c.date}
                {c.through && ' · Expires ' + c.through}
              </p>
              <div className="cert-links">
                <button className="btn" onClick={() => launch(i)}>
                  View certificate
                </button>
                {c.verify && (
                  <a className="text-link" href={c.verify}>
                    {c.id === 'supervised-ml' ? 'Verify course' : 'Verification portal'}{' '}
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <dialog
        aria-labelledby="doc-title"
        className="doc-dialog"
        ref={viewer}
        onClose={() => setActive(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' && zoom === 1) {
            change(position + 1)
            e.preventDefault()
          }
          if (e.key === 'ArrowLeft' && zoom === 1) {
            change(position - 1)
            e.preventDefault()
          }
          if (e.key === '+' || e.key === '=') zoomIn()
          if (e.key === '-') zoomOut()
        }}
      >
        <div className="doc-head">
          <h2 id="doc-title" aria-live="polite">
            {item.title}
          </h2>
          <button
            className="iconbtn"
            aria-label="Close viewer"
            onClick={() => viewer.current?.close()}
          >
            <X />
          </button>
        </div>
        <div
          className="doc-stage"
          role="region"
          aria-label="Certificate preview"
          tabIndex={0}
          ref={stage}
        >
          {active && (
            <div style={{ width: zoom * 100 + '%', height: zoom * 100 + '%' }}>
              <Image
                src={'/certificates/' + item.id + '.webp'}
                alt={item.title + ' awarded to Priyen Parekh by ' + item.issuer + ', ' + item.date}
                width={1800}
                height={1400}
                loading="eager"
              />
            </div>
          )}
        </div>
        <div className="doc-tools">
          {items.length > 1 && (
            <div>
              <button
                aria-label="Previous certificate"
                className="iconbtn"
                onClick={() => change(position - 1)}
              >
                <ChevronLeft />
              </button>
              <span>
                {position + 1} / {items.length}
              </span>
              <button
                className="iconbtn"
                aria-label="Next certificate"
                onClick={() => change(position + 1)}
              >
                <ChevronRight />
              </button>
            </div>
          )}
          <div>
            <button
              className="iconbtn"
              aria-label="Zoom out"
              disabled={zoom <= 1}
              onClick={zoomOut}
            >
              <ZoomOut size={19} />
            </button>
            <span aria-live="polite">{zoom * 100}%</span>
            <button className="iconbtn" aria-label="Zoom in" disabled={zoom >= 3} onClick={zoomIn}>
              <ZoomIn size={19} />
            </button>
          </div>
          <div>
            <a
              className="text-link"
              href={'/certificates/' + item.id + '.pdf'}
              target="_blank"
              rel="noopener"
            >
              Open PDF <ArrowUpRight size={16} />
            </a>
            <a className="btn" download href={'/certificates/' + item.id + '.pdf'}>
              <Download /> Download PDF
            </a>
          </div>
        </div>
      </dialog>
    </>
  )
}
