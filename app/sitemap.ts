import type { MetadataRoute } from 'next'
import { projects } from '@/content/projects'
import { canonical } from '@/lib/meta'
export const dynamic = 'force-static'
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/about',
    '/experience',
    '/credentials',
    '/achievements',
    '/skills',
    '/education',
    '/playground',
    '/ask',
    '/resume',
    '/contact',
    '/research',
    '/research/l3cv',
    '/research/facet',
    '/projects',
    ...projects.map((p) => '/projects/' + p.slug),
  ].map((path) => ({ url: canonical(path) }))
}
