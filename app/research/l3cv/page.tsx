import { ResearchArticle } from '@/components/ResearchArticle'
import { meta } from '@/lib/meta'

export const metadata = meta(
  'L3CV — Legal Citation Verification',
  'Priyen Parekh’s ICECET 2026 paper on legal citation verification. Explore the Flask, CourtListener and language model workflow and its evaluation on 120 citations.',
  '/research/l3cv',
)

export default function L3CV() {
  return <ResearchArticle slug="l3cv" />
}
