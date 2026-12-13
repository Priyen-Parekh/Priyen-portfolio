import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { ProjectArt } from '@/components/ProjectArt'
import { ProjectGallery } from '@/components/ProjectGallery'
import { projects, topics } from '@/content/projects'
import { meta } from '@/lib/meta'

export const metadata = meta(
  'Engineering projects',
  'Explore Priyen Parekh’s engineering case studies in agentic AI, computer vision, bioacoustics, NLP and geospatial data.',
  '/projects',
)

export default function Projects() {
  return (
    <section className="wrap page pj-index">
      <h1>Engineering projects</h1>
      <p className="lead">
        How I design, test and refine systems that work with tables, images, audio and language.
      </p>
      <ProjectGallery topics={topics} categories={projects.map((project) => project.topics)}>
        {projects.map((project) => (
          <article key={project.slug} className="pj-item">
            <Link href={'/projects/' + project.slug}>
              <div className="pj-illustration">
                <ProjectArt slug={project.slug} />
              </div>
              <p className="pj-caption">{project.kind}</p>
              <h2>
                {project.title}
                <ArrowUpRight aria-hidden size={25} />
              </h2>
              <p className="pj-summary">{project.summary}</p>
            </Link>
          </article>
        ))}
      </ProjectGallery>
    </section>
  )
}
