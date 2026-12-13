import type { Metadata } from 'next'
import { profile } from '@/content/profile'

export const canonical = (path: string) =>
  profile.url + (path === '/' ? '/' : path.replace(/\/$/, '') + '/')
export function meta(title: string, description: string, path: string): Metadata {
  const heading = path === '/' ? title : title + ' | Priyen Parekh'
  const url = canonical(path)
  const image = profile.url + '/social.jpg'
  return {
    title: heading,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: heading,
      description,
      url,
      siteName: 'Priyen Parekh',
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: profile.name + ' — ' + profile.title }],
    },
    twitter: { card: 'summary_large_image', title: heading, description, images: [image] },
  }
}
export const person = {
  '@type': 'Person',
  '@id': profile.url + '/#person',
  name: profile.name,
  url: profile.url,
  jobTitle: profile.title,
  sameAs: [profile.linkedin, profile.github],
  image: profile.url + '/priyen-parekh.jpeg',
  email: 'mailto:' + profile.email,
  homeLocation: { '@type': 'City', name: 'Dallas, Texas, United States' },
  knowsAbout: [
    'Machine learning',
    'Agentic AI',
    'Computer vision',
    'Legal citation verification',
    'Multimodal learning',
  ],
  affiliation: { '@type': 'EducationalOrganization', name: 'Southern Methodist University' },
  alumniOf: { '@type': 'EducationalOrganization', name: 'Gujarat Technological University' },
}
