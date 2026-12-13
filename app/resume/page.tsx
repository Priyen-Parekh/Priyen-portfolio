import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { DownloadResume } from '@/components/Common'
import { Related } from '@/components/Inner'
import { meta } from '@/lib/meta'
import { profile, roles, degrees } from '@/content/profile'
import { projects } from '@/content/projects'
export const metadata = meta(
  'Résumé',
  'Preview or download Priyen Parekh’s one-page résumé with AI research, professional experience, projects and education.',
  '/resume',
)
export default function Resume() {
  return (
    <div className="wrap page">
      <div className="resume-top">
        <h1>Résumé</h1>
        <DownloadResume primary />
      </div>
      <div className="resume-content">
        <div className="resume-copy">
          <h2>Priyen Parekh</h2>
          <p className="lead">{profile.title}</p>
          <a href={'mailto:' + profile.email} className="text-link">
            {profile.email}
          </a>
          <h3>Research</h3>
          <Link href="/research/l3cv">L3CV · IEEE conference paper, ICECET 2026</Link>
          <Link href="/research/facet">FACET · arXiv preprint, 2026</Link>
          <h3>Experience</h3>
          {roles.map((r) => (
            <Link href={'/experience#' + r.id} key={r.id}>
              {r.title}
              <p>{r.company}</p>
              <p>{r.dates}</p>
            </Link>
          ))}
          <h3>Selected projects</h3>
          {projects.slice(0, 3).map((p) => (
            <Link href={'/projects/' + p.slug} key={p.slug}>
              {p.title}
              <p>{p.tech.slice(0, 3).join(' · ')}</p>
            </Link>
          ))}
          <h3>Education</h3>
          {degrees.map((d) => (
            <Link href="/education" key={d.school}>
              {d.school}
              <p>
                {d.program} · {d.gpa}
              </p>
            </Link>
          ))}
        </div>
        <a href={profile.resume} className="resume-preview" target="_blank" rel="noopener">
          <Image
            src="/resume.webp"
            width={1224}
            height={1584}
            alt="Preview of Priyen Parekh’s one-page résumé"
            preload
          />
          <span className="text-link">
            Open full PDF <ArrowUpRight size={16} />
          </span>
        </a>
      </div>
      <Related
        links={[
          ['/skills', 'Skills in Action'],
          ['/credentials', 'View credentials'],
          ['/contact', 'Contact me'],
        ]}
      />
    </div>
  )
}
