import { meta } from '@/lib/meta'
import { Intro, Related } from '@/components/Inner'
import Gallery from '@/components/Gallery'
import { certificates } from '@/content/credentials'
export const metadata = meta(
  'Certifications & courses',
  'View Priyen Parekh’s original Pearson and Certiport credentials, AWS training and supervised machine learning course certificate.',
  '/credentials',
)
export default function Credentials() {
  return (
    <div className="wrap page">
      <Intro title="Certifications & courses">
        Two technical certifications and two course completions in AI, databases and machine
        learning.
      </Intro>
      <Gallery items={certificates} />
      <Related
        links={[
          ['/achievements', 'ICECET oral presentation'],
          ['/education', 'Education'],
          ['/skills', 'Skills in Action'],
        ]}
      />
    </div>
  )
}
