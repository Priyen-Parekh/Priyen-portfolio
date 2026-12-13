import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  BookOpen,
  Presentation,
  Award,
  FlaskConical,
} from 'lucide-react'
import { profile, highlights } from '@/content/profile'
import { projects } from '@/content/projects'
import { meta, person } from '@/lib/meta'
import { Contact, DownloadResume, Socials } from '@/components/Common'
import { ResearchArt } from '@/components/ResearchArt'
import { ProjectArt } from '@/components/ProjectArt'
import './home.css'
import './portrait.css'
export const metadata = meta(
  'Priyen Parekh | AI & Machine Learning Engineer in Dallas',
  'Explore Priyen Parekh’s work in agentic AI, legal citation verification, computer vision and multimodal learning at Southern Methodist University in Dallas.',
  '/',
)
const articles = [
  {
    slug: 'l3cv',
    label: 'IEEE · ICECET 2026',
    title: 'L3CV',
    subtitle: 'Legal citation verification',
    body: 'A real court case can still be the wrong evidence. L3CV checks whether a citation exists and whether the case supports the claim.',
  },
  {
    slug: 'facet',
    label: 'arXiv preprint · 2026',
    title: 'FACET',
    subtitle: 'Personality estimation from life narratives',
    body: 'Can the language of a life story help estimate personality? FACET learns 30 facets before combining them into five broader traits.',
  },
] as const
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ProfilePage',
            url: profile.url,
            mainEntity: person,
          }),
        }}
      />
      <section className="hero">
        <div className="field" aria-hidden="true" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            {profile.availability && (
              <p className="available">
                <span />
                {profile.availability}
              </p>
            )}
            <h1>{profile.name}</h1>
            <p className="job">{profile.title}</p>
            <p className="hero-intro">{profile.intro}</p>
            <div className="hero-buttons">
              <Link href="#work" className="btn primary">
                Explore My Work <ArrowRight />
              </Link>
              <DownloadResume />
            </div>
            <Socials />
          </div>
          <div className="portrait">
            <Image
              src="/priyen-parekh.jpeg"
              alt="Priyen Parekh in a navy suit"
              width={1312}
              height={1199}
              preload
            />
          </div>
        </div>
      </section>
      <section aria-label="Professional highlights" className="milestones">
        <div className="wrap">
          {highlights.map(({ value, label, path }, i) => {
            const Icon = [BriefcaseBusiness, BookOpen, Presentation, Award][i]
            return (
              <Link href={path} key={path} prefetch={false}>
                <Icon size={31} strokeWidth={1.55} />
                <div>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
      <div className="wrap">
        <section className="home-block" id="work">
          <div className="block-head">
            <h2>Selected research</h2>
            <Link href="/research" className="text-link">
              All research <ArrowRight size={18} />
            </Link>
          </div>
          <div className="featured-studies">
            {articles.map((a) => (
              <Link href={'/research/' + a.slug} key={a.slug} prefetch={false}>
                <div className="study-art">
                  <ResearchArt slug={a.slug} />
                </div>
                <span className="eyebrow">{a.label}</span>
                <h3>
                  {a.title} <ArrowUpRight />
                </h3>
                <h4>{a.subtitle}</h4>
                <p>{a.body}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="home-block">
          <div className="block-head">
            <h2>Engineering projects</h2>
            <Link href="/projects" className="text-link">
              All projects <ArrowRight size={18} />
            </Link>
          </div>
          {projects.slice(0, 3).map((project) => (
            <Link
              className="home-project"
              href={'/projects/' + project.slug}
              key={project.slug}
              prefetch={false}
            >
              <div className="proj-thumb">
                <ProjectArt slug={project.slug} />
              </div>
              <div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <small>{project.tech.slice(0, 3).join(' · ')}</small>
              </div>
              <ArrowUpRight size={26} />
            </Link>
          ))}
        </section>
        <section className="home-lab">
          <div>
            <span className="eyebrow">
              <FlaskConical size={17} /> Interactive demos
            </span>
            <h2>The Intelligence Lab</h2>
            <p>
              Adjust a neuron’s weights, explore a decision threshold or follow a data agent through
              an analysis.
            </p>
          </div>
          <Link href="/playground" className="btn">
            Enter the lab <ArrowRight />
          </Link>
        </section>
        <div className="recruit">
          <div>
            <h2>Looking for a specific skill?</h2>
            <p>Find the research, projects and roles where I’ve used it.</p>
          </div>
          <div>
            <Link className="text-link" href="/skills">
              Skills in Action <ArrowRight size={17} />
            </Link>
            <Link className="text-link" href="/ask">
              Ask Priyen’s Portfolio <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
      <Contact />
    </>
  )
}
