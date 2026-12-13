import { meta } from '@/lib/meta'
import { Intro, Related } from '@/components/Inner'
import Gallery from '@/components/Gallery'
import { presentation } from '@/content/credentials'
import { studies } from '@/content/research'
export const metadata = meta(
  'Research achievements',
  'Priyen Parekh presented L3CV at ICECET 2026 in Rome. View the original oral presentation certificate and paper.',
  '/achievements',
)
export default function Achievements() {
  return (
    <div className="wrap page">
      <Intro title="Research achievements">
        I presented our work on legal citation verification at the International Conference on
        Electrical, Computer and Energy Technologies in Rome, Italy.
      </Intro>
      <section className="achievement">
        <span className="eyebrow">ICECET 2026 · Conference presentation</span>
        <h2>{studies.l3cv.title}</h2>
        <p>July 6–9, 2026 · Paper 1523</p>
      </section>
      <Gallery items={[presentation]} />
      <Related
        links={[
          ['/research/l3cv', 'View L3CV research'],
          ['/research', 'Research & publications'],
          ['/credentials', 'Certifications & courses'],
        ]}
      />
    </div>
  )
}
