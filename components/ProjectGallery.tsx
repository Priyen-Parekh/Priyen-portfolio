'use client'

import { useState, type ReactNode } from 'react'
import { ListFilter } from 'lucide-react'

type GalleryProps = {
  topics: readonly string[]
  categories: string[][]
  children: ReactNode[]
}

export function ProjectGallery({ topics, categories, children }: GalleryProps) {
  const [active, setActive] = useState('All')
  const options = ['All', ...topics]
  const results = children.filter(
    (_, index) => active === 'All' || categories[index].includes(active),
  )
  return (
    <>
      <div className="pj-filters">
        <div className="pj-options" role="group" aria-label="Filter projects by topic">
          {options.map((topic) => (
            <button
              key={topic}
              type="button"
              aria-pressed={active === topic}
              onClick={() => setActive(topic)}
            >
              {topic}
            </button>
          ))}
        </div>
        <label className="pj-select">
          <ListFilter size={18} aria-hidden />
          <select
            aria-label="Filter projects by topic"
            value={active}
            onChange={(e) => setActive(e.target.value)}
          >
            {options.map((topic) => (
              <option key={topic} value={topic}>
                {topic === 'All' ? 'All topics' : topic}
              </option>
            ))}
          </select>
        </label>
        <span className="pj-count" role="status">
          {results.length} {results.length === 1 ? 'project' : 'projects'}
        </span>
      </div>
      <div className="pj-grid">{results}</div>
    </>
  )
}
