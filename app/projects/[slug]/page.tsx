import { ArrowLeft, ArrowRight, ArrowUpRight, CornerLeftUp, FlaskConical } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ProjectArt } from '@/components/ProjectArt'
import { ProjectMRI, ProjectHydro, ProjectMars } from '@/components/ProjectExperiments'
import { projects, type Project } from '@/content/projects'
import { meta } from '@/lib/meta'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

function bySlug(slug: string) {
  return projects.find((p) => p.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props) {
  const project = bySlug((await params).slug)
  return meta(project.title, project.summary, '/projects/' + project.slug)
}

function Architecture({ project }: { project: Project }) {
  const parallel = project.slug === 'brain-tumor-classification'
  return (
    <section className={'pj-architecture' + (parallel ? ' pj-parallel' : '')}>
      <h2>{parallel ? 'Model designs' : 'System design'}</h2>
      <ol>
        {project.steps.map(([name, body], i) => (
          <li key={name}>
            <span className="pj-marker" aria-hidden>
              {parallel ? 'ABC'[i] : i + 1}
            </span>
            <h3>{name}</h3>
            <p>{body}</p>
            {project.slug === 'reno' && i === 3 && (
              <span className="pj-loop">
                <CornerLeftUp aria-hidden size={17} />
                Return to step 2 for another tool
              </span>
            )}
          </li>
        ))}
      </ol>
      <h3 className="pj-stack-title">Tools and techniques</h3>
      <p className="pj-stack">{project.tech.join(' · ')}</p>
    </section>
  )
}

export default async function ProjectPage({ params }: Props) {
  const project = bySlug((await params).slug)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <article className="wrap page pj-case">
      <Link href="/projects" className="text-link pj-back">
        <ArrowLeft size={17} aria-hidden />
        All projects
      </Link>
      <header className="pj-hero">
        <div>
          <p className="pj-caption">{project.kind}</p>
          <h1>{project.title}</h1>
          <p className="lead">{project.summary}</p>
          {project.source && (
            <a className="btn" href={project.source.href} target="_blank" rel="noreferrer">
              {project.source.label}
              <ArrowUpRight size={17} aria-hidden />
            </a>
          )}
          {project.slug === 'reno' && (
            <Link className="btn primary" href="/playground#agent">
              <FlaskConical size={17} aria-hidden />
              Try the agent workflow
            </Link>
          )}
        </div>
        <div className="pj-illustration">
          <ProjectArt slug={project.slug} />
        </div>
      </header>
      <div className="pj-body">
        <div className="pj-story">
          <h2>{project.question}</h2>
          <p>{project.problem}</p>
          <p>{project.approach}</p>
        </div>
        <Architecture project={project} />
        <section className="pj-evidence">
          <h2>What the work showed</h2>
          <p>{project.finding}</p>
          {project.slug === 'brain-tumor-classification' && <ProjectMRI />}
          {project.slug === 'mars-terrain-segmentation' && <ProjectMars />}
          {project.slug === 'hydro-heard' && <ProjectHydro />}
          <h3>Limitations</h3>
          <p>{project.limitations}</p>
          <h3>What I’d try next</h3>
          <p>{project.next}</p>
          {project.team && (
            <p className="pj-team">
              <strong>Project team</strong> {project.team}
            </p>
          )}
        </section>
      </div>
      <nav className="pj-next" aria-label="More projects">
        <Link href={'/projects/' + next.slug}>
          <span>Next project</span>
          <strong>{next.title}</strong>
          <ArrowRight size={26} aria-hidden />
        </Link>
      </nav>
    </article>
  )
}
