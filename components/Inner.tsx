import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
export function Intro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="intro">
      <h1>{title}</h1>
      <p className="lead">{children}</p>
    </header>
  )
}
export function Related({ links }: { links: string[][] }) {
  return (
    <nav className="related" aria-label="Continue exploring">
      {links.map(([path, title]) => (
        <Link className="text-link" href={path} key={path}>
          {title}
          <ArrowRight size={17} />
        </Link>
      ))}
    </nav>
  )
}
