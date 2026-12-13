import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ResearchArt } from '@/components/ResearchArt'
import { studies } from '@/content/research'
import { meta } from '@/lib/meta'

export const metadata = meta(
  'Research & Publications',
  'Explore Priyen Parekh’s research at SMU on verifying legal citations with L3CV and estimating Big Five traits from life narratives with FACET.',
  '/research',
)

export default function ResearchPage() {
  return (
    <>
      <header className="rs-heading">
        <p className="eyebrow">Southern Methodist University</p>
        <h1>Research &amp; publications</h1>
        <p className="lead">
          I study what language models can tell us about a piece of text and how to test their
          answers against independent evidence.
        </p>
      </header>
      {Object.values(studies).map((study) => (
        <article key={study.slug} className="rs-item">
          <div className="rs-art">
            <ResearchArt slug={study.slug} />
          </div>
          <div className="rs-preview">
            <p className="rs-mono">{study.status}</p>
            <h2>{study.name}</h2>
            <h3>{study.question}</h3>
            <p>{study.summary}</p>
            <div className="rs-links">
              <Link className="text-link" href={'/research/' + study.slug}>
                Explore {study.name} <ArrowRight aria-hidden size={17} />
              </Link>
              <a className="text-link" href={study.record}>
                {study.slug === 'l3cv' ? 'IEEE paper' : 'arXiv preprint'}{' '}
                <ArrowUpRight aria-hidden size={17} />
              </a>
            </div>
          </div>
        </article>
      ))}
      <div className="rs-tail">
        <Link className="text-link" href="/achievements">
          Conference presentation <ArrowRight aria-hidden size={17} />
        </Link>
        <Link className="text-link" href="/playground">
          The Intelligence Lab <ArrowRight aria-hidden size={17} />
        </Link>
      </div>
    </>
  )
}
