import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, Download } from 'lucide-react'
import { citationResults, conference, studies, type ResearchSlug } from '@/content/research'
import { canonical, person } from '@/lib/meta'
import { ResearchArchitecture, ResearchChart } from './ResearchExplorers'

function AcademicRecord({ slug }: { slug: ResearchSlug }) {
  const study = studies[slug]
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    '@id': study.record,
    headline: study.title,
    name: study.title,
    author: study.byline.map((name) => ({
      '@type': 'Person',
      name,
      ...(name.startsWith('Priyen ') ? { '@id': person['@id'] } : {}),
    })),
    url: study.record,
    subjectOf: { '@type': 'WebPage', url: canonical('/research/' + slug) },
    datePublished: study.published,
    identifier: study.identifier,
    ...(slug === 'l3cv'
      ? {
          publisher: { '@type': 'Organization', name: 'IEEE' },
          isPartOf: { '@type': 'CreativeWork', name: conference.title },
          pageStart: '1',
          pageEnd: '6',
        }
      : { creativeWorkStatus: 'Preprint', isPartOf: { '@type': 'CreativeWork', name: 'arXiv' } }),
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  )
}

function ConferenceRecord() {
  return (
    <section className="rs-row">
      <h2>Oral presentation</h2>
      <div>
        <h3>{conference.title}</h3>
        <p>{conference.details}</p>
        <div className="rs-links">
          <Link className="text-link" href="/achievements">
            View certificate <ArrowRight aria-hidden size={17} />
          </Link>
          <a className="text-link" href={conference.certificate} download>
            Download PDF <Download aria-hidden size={16} />
          </a>
          <a className="text-link" href={conference.url}>
            Conference <ArrowUpRight aria-hidden size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}

export function ResearchArticle({ slug }: { slug: ResearchSlug }) {
  const study = studies[slug]
  const isLegal = slug === 'l3cv'
  const next = studies[isLegal ? 'facet' : 'l3cv']
  return (
    <article className="rs-study">
      <AcademicRecord slug={slug} />
      <header className="rs-intro">
        <Link href="/research" className="text-link rs-back">
          <ArrowLeft aria-hidden size={17} />
          All research
        </Link>
        <p className="rs-mono">{study.status}</p>
        <h1>
          <span>
            {study.name}
            <span className="rs-hidden">: </span>
          </span>
          {study.title.slice(study.name.length + 2)}
        </h1>
        <p className="lead">{study.summary}</p>
        <p className="rs-time">Academic Researcher · Dallas, Texas · {study.dates}</p>
        <div className="rs-links">
          <a className="btn primary" href={study.record}>
            {isLegal ? 'Read IEEE paper' : 'Read preprint'} <ArrowUpRight aria-hidden size={17} />
          </a>
          <a className="btn" href="#architecture">
            Explore architecture
          </a>
          <a className="text-link" href="#citation">
            Cite this work
          </a>
        </div>
      </header>
      <section className="rs-columns">
        <div>
          <h2>{study.question}</h2>
          <p>{study.challenge}</p>
        </div>
        <div>
          <h2>My contribution</h2>
          <p>{study.contribution}</p>
        </div>
      </section>
      <section id="architecture" className="rs-block">
        <h2>System architecture</h2>
        <p>{study.architecture}</p>
        <ResearchArchitecture slug={slug} workflow={study.workflow} />
      </section>
      <section id="results" className="rs-block">
        <h2>Evaluation &amp; results</h2>
        <p>{study.evaluation}</p>
        {isLegal ? (
          <>
            <dl className="rs-facts">
              {citationResults.map(([value, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="rs-note">
              Study results reported in <Link href="/resume">my résumé</Link>. These figures
              describe citation checks only. Overall legal reasoning remains a separate question.
            </p>
          </>
        ) : (
          <ResearchChart />
        )}
      </section>
      <section className="rs-row">
        <h2>Limitations</h2>
        <p>{study.limits}</p>
      </section>
      {isLegal && <ConferenceRecord />}
      <section id="citation" className="rs-row">
        <h2>Citation &amp; sources</h2>
        <div>
          <h3>{study.title}</h3>
          <p>{study.byline.join(' · ')}</p>
          {!isLegal && <p>Balakrishnan Arumugam and Priyen Parekh contributed equally.</p>}
          <p className="rs-note">
            {isLegal
              ? 'IEEE · ICECET · July 2026 · pp. 1–6'
              : 'Preprint · Submitted November 17, 2026'}
          </p>
          <a className="rs-record" href={study.record}>
            {study.identifier}
          </a>
          <div className="rs-links">
            <a
              className="text-link"
              href={'data:application/x-bibtex;charset=utf-8,' + encodeURIComponent(study.bibtex)}
              download={slug + '.bib'}
            >
              Download BibTeX <Download aria-hidden size={16} />
            </a>
            <a className="text-link" href={study.source}>
              {isLegal ? 'Source code' : 'Repository cited in the preprint'}{' '}
              <ArrowUpRight aria-hidden size={17} />
            </a>
          </div>
          <details>
            <summary>View BibTeX</summary>
            <pre>{study.bibtex}</pre>
          </details>
        </div>
      </section>
      <div className="rs-tail">
        <Link className="text-link" href="/research">
          <ArrowLeft aria-hidden size={17} />
          All research
        </Link>
        <Link className="text-link" href={'/research/' + next.slug}>
          Explore {next.name} <ArrowRight aria-hidden size={17} />
        </Link>
      </div>
    </article>
  )
}
