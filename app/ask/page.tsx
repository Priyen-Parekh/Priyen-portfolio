import { meta } from '@/lib/meta'
import Faq from '@/components/Faq'
import { Intro, Related } from '@/components/Inner'
export const metadata = meta(
  'Ask Priyen’s Portfolio',
  'Search a local FAQ about Priyen Parekh’s research, tools, education, employers and contact details.',
  '/ask',
)
export default function Ask() {
  return (
    <div className="wrap page">
      <Intro title="Ask Priyen’s Portfolio">
        Search prepared answers about my work. This FAQ runs in your browser and keeps your search
        on your device.
      </Intro>
      <Faq />
      <Related
        links={[
          ['/contact', 'Contact me'],
          ['/skills', 'Skills in Action'],
        ]}
      />
    </div>
  )
}
