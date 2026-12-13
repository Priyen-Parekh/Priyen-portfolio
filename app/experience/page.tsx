import { ChevronDown } from 'lucide-react'
import { meta } from '@/lib/meta'
import { roles } from '@/content/profile'
import { Intro, Related } from '@/components/Inner'
export const metadata = meta(
  'Professional experience',
  'Engineering at Maxgen Technologies, operations at Shreeji Polymers and university IT support at SMU.',
  '/experience',
)
export default function Experience() {
  return (
    <div className="wrap page">
      <Intro title="Professional experience">
        I’ve trained predictive models, built reporting tools for manufacturing and helped
        university staff resolve technical problems.
      </Intro>
      <div className="timeline">
        {roles.map((role) => (
          <article key={role.id} id={role.id}>
            <div className="chronology">
              <span>{role.dates}</span>
              <p>{role.place}</p>
            </div>
            <details open>
              <summary>
                <h2>
                  {role.title}
                  <span>{role.company}</span>
                </h2>
                <ChevronDown aria-hidden />
              </summary>
              <ul>
                {role.tasks.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
              <div className="techrow">
                {role.skills.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </details>
          </article>
        ))}
      </div>
      <Related
        links={[
          ['/skills', 'Skills in Action'],
          ['/education', 'Education'],
          ['/resume', 'View résumé'],
        ]}
      />
    </div>
  )
}
