'use client'
import { useState } from 'react'
import { Search, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { answers } from '@/content/faq'
const clean = (s: string) =>
  s
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
export default function Faq() {
  const [query, setQuery] = useState('')
  const terms = clean(query)
    .split(/[^a-z0-9]+/)
    .filter(
      (s) =>
        s.length > 1 &&
        ![
          'priyen',
          'parekh',
          'with',
          'has',
          'can',
          'about',
          'the',
          'he',
          'his',
          'does',
          'how',
          'what',
          'is',
          'in',
          'to',
          'me',
          'please',
          'find',
          'tell',
          'show',
          'where',
          'which',
          'explain',
          'are',
          'work',
          'of',
          'on',
          'and',
          'him',
          'have',
          'built',
        ].includes(s),
    )
  const results = answers
    .map(([question, answer, path, tags]) => ({
      question,
      answer,
      path,
      score: terms.reduce(
        (n, t) =>
          n + (clean(question + ' ' + tags).includes(t) ? 3 : clean(answer).includes(t) ? 1 : 0),
        0,
      ),
    }))
    .filter((i) => !terms.length || i.score)
    .sort((a, b) => b.score - a.score)
  return (
    <div className="faq">
      <label>
        <Search size={19} />
        <input
          aria-label="Search portfolio questions"
          placeholder="Search for LLMs, AWS, computer vision…"
          value={query}
          type="search"
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <div className="skill-btns">
        {['LLMs', 'PyTorch', 'Research', 'AWS', 'Contact'].map((t) => (
          <button key={t} onClick={() => setQuery(t === query ? '' : t)} aria-pressed={t === query}>
            {t}
          </button>
        ))}
      </div>
      <p role="status">
        {results.length
          ? results.length + ' matching question' + (results.length === 1 ? '' : 's')
          : 'No matching answers. Try a project name or a skill.'}
      </p>
      {results.map(({ question, answer, path }) => (
        <article key={question}>
          <h2>{question}</h2>
          <div>
            <p>{answer}</p>
            <Link className="text-link" href={path} prefetch={false}>
              View{' '}
              {path
                .split('/')
                .pop()
                ?.replace('l3cv', 'L3CV')
                .replace('facet', 'FACET')
                .replace('reno', 'Reno')}{' '}
              <ArrowRight size={16} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  )
}
