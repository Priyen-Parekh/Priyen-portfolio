'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { mapSkill, skillGroups } from '@/content/skills'
export default function SkillBrowser() {
  const [active, setActive] = useState('PyTorch')
  const related = mapSkill(active)
  function select(name: string) {
    setActive(name)
    if (window.matchMedia('(max-width: 840px)').matches)
      document.getElementById('applied')?.scrollIntoView({ block: 'start' })
  }
  return (
    <div className="skill-browser">
      <div>
        {skillGroups.map(([group, items]) => (
          <section key={group}>
            <h2>{group}</h2>
            <div className="skill-btns">
              {items.map((name) =>
                mapSkill(name).length ? (
                  <button
                    key={name}
                    aria-controls="applied"
                    aria-pressed={name === active}
                    onClick={() => select(name)}
                  >
                    {name}
                  </button>
                ) : null,
              )}
            </div>
            {items.some((it) => !mapSkill(it).length) && (
              <p className="more-skills">
                {items.filter((it) => !mapSkill(it).length).join(' · ')}
              </p>
            )}
          </section>
        ))}
      </div>
      <aside id="applied" aria-live="polite" aria-atomic="true">
        <span className="eyebrow">Skills in Action</span>
        <h2>{active}</h2>
        <select
          aria-label="Explore another skill"
          className="skill-quick"
          value={active}
          onChange={(event) => setActive(event.target.value)}
        >
          {skillGroups.map(([group, items]) => (
            <optgroup key={group} label={group}>
              {items
                .filter((name) => mapSkill(name).length)
                .map((name) => (
                  <option key={name}>{name}</option>
                ))}
            </optgroup>
          ))}
        </select>
        {related.map((item) => (
          <Link href={item.path} key={item.path} prefetch={false}>
            <h3>
              {item.title} <ArrowUpRight size={18} />
            </h3>
            <p>{item.summary}</p>
          </Link>
        ))}
      </aside>
    </div>
  )
}
