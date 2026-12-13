import { ResearchArticle } from '@/components/ResearchArticle'
import { meta } from '@/lib/meta'

export const metadata = meta(
  'FACET — Big Five Estimation from Life Narratives',
  'Explore the FACET preprint, co-authored by Priyen Parekh. See how facet-level contrastive learning estimates five personality traits and compare held-out results.',
  '/research/facet',
)

export default function Facet() {
  return <ResearchArticle slug="facet" />
}
