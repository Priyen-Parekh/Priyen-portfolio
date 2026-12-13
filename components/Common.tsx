import Link from 'next/link'
import { Mail, ArrowUpRight, MapPin, Download } from 'lucide-react'
import { profile } from '@/content/profile'
import Mark from './Mark'
import CopyEmail from './CopyEmail'
export function Socials() {
  return (
    <div className="socials">
      <a href={profile.github} aria-label="GitHub">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .9a11.4 11.4 0 0 0-3.6 22.2c.57.1.78-.24.78-.55v-2.1c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.03-.7.08-.7.08-.7 1.14.09 1.75 1.19 1.75 1.19 1.01 1.76 2.67 1.25 3.32.95.1-.75.4-1.25.72-1.54-2.54-.3-5.21-1.28-5.21-5.65 0-1.25.44-2.27 1.17-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.3 3.15 1.18a11 11 0 0 1 5.73 0c2.18-1.48 3.14-1.18 3.14-1.18.63 1.57.23 2.73.12 3.02.73.8 1.17 1.82 1.17 3.07 0 4.39-2.68 5.35-5.24 5.64.42.36.78 1.05.78 2.12v3.12c0 .31.2.66.8.55A11.4 11.4 0 0 0 12 .9Z" />
        </svg>
      </a>
      <a href={profile.linkedin} aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M3.5 1.5h17a2 2 0 0 1 2 2v17a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2v-17a2 2 0 0 1 2-2ZM5 9h3v10H5Zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Zm3.7 5h3v1.4a3.4 3.4 0 0 1 3.1-1.7c3.1 0 3.7 2 3.7 4.7V19h-3.1v-5c0-1.2 0-2.6-1.7-2.6-1.6 0-1.9 1.25-1.9 2.5V19h-3.1Z"
          />
        </svg>
      </a>
      <a href={'mailto:' + profile.email} aria-label="Email Priyen">
        <Mail strokeWidth={1.8} />
      </a>
      <span className="locale">
        <MapPin size={16} />
        {profile.location}
      </span>
    </div>
  )
}
export function DownloadResume({ primary = false }: { primary?: boolean }) {
  return (
    <a className={primary ? 'btn primary' : 'btn'} href={profile.resume} download>
      <Download />
      Download Resume
    </a>
  )
}
export function Contact({ page = false }: { page?: boolean }) {
  const Heading = page ? 'h1' : 'h2'
  return (
    <section className={'contact-strip' + (page ? ' contact-whole' : '')}>
      <div className="wrap">
        <Heading>Let’s Build Something Intelligent.</Heading>
        <p>
          I’m interested in AI engineering roles, applied machine learning and research
          collaborations with teams building reliable systems.
        </p>
        <div className="contact-row">
          <a className="email" href={'mailto:' + profile.email}>
            {profile.email} <ArrowUpRight />
          </a>
          <CopyEmail />
        </div>
        {profile.phone && <a href={'tel:' + profile.phone}>{profile.phone}</a>}
        {page && (
          <>
            <Socials />
            <a className="text-link" href={profile.url}>
              www.priyen.xyz <ArrowUpRight size={16} />
            </a>
          </>
        )}
      </div>
    </section>
  )
}
export function Footer() {
  return (
    <footer className="sitefoot">
      <div className="wrap">
        <div className="foot-top">
          <Mark />
          <span>Priyen Parekh</span>
          <Socials />
        </div>
        <nav aria-label="Explore portfolio">
          {Object.entries({
            '/about': 'About',
            '/experience': 'Experience',
            '/research': 'Research',
            '/projects': 'Projects',
            '/skills': 'Skills',
            '/education': 'Education',
            '/credentials': 'Credentials',
            '/achievements': 'Achievements',
            '/playground': 'Lab',
            '/resume': 'Resume',
            '/ask': 'Ask Priyen’s Portfolio',
            '/contact': 'Contact',
          }).map(([path, label]) => (
            <Link prefetch={false} key={path} href={path}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Priyen Parekh</span>
          <span>Research. Engineer. Deploy.</span>
        </div>
      </div>
    </footer>
  )
}
