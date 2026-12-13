import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { meta } from '@/lib/meta'
import { degrees } from '@/content/profile'
import { Intro, Related } from '@/components/Inner'
export const metadata = meta(
  'Education',
  'Computer science and AI studies at Southern Methodist University in Dallas and Gujarat Technological University in Ahmedabad.',
  '/education',
)
export default function Education() {
  return (
    <div className="wrap page">
      <Intro title="Education">
        Computer science in Ahmedabad and graduate research in artificial intelligence in Dallas.
      </Intro>
      <div className="timeline">
        {degrees.map((d, i) => (
          <article key={d.school}>
            <div className="chronology">
              <span>{d.dates}</span>
              <p>{d.place}</p>
            </div>
            <div>
              <h2>{d.school}</h2>
              {d.faculty && <h3>{d.faculty}</h3>}
              <div className="degree">
                <strong>{d.program}</strong>
                <p>{d.focus}</p>
              </div>
              <span className="eyebrow">GPA {d.gpa}</span>
              <p className="edu-desc">{d.detail}</p>
              {i === 0 && (
                <Link className="text-link" href="/research">
                  Graduate research <ArrowUpRight size={17} />
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
      <Related
        links={[
          ['/credentials', 'Certifications & courses'],
          ['/achievements', 'Conference presentations'],
        ]}
      />
    </div>
  )
}
