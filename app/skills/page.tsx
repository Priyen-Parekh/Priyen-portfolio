import { meta } from '@/lib/meta'
import { Intro, Related } from '@/components/Inner'
import SkillBrowser from '@/components/SkillBrowser'
export const metadata = meta(
  'Technical skills',
  'See how Priyen Parekh has used PyTorch, TensorFlow, Flask, Python, SQL, LLMs and other tools in research and engineering.',
  '/skills',
)
export default function Skills() {
  return (
    <div className="wrap page">
      <Intro title="Technical skills">
        Choose a skill to see where I used it. Each example links to a project, study, role or
        course.
      </Intro>
      <SkillBrowser />
      <Related
        links={[
          ['/projects', 'Engineering projects'],
          ['/experience', 'Professional experience'],
          ['/ask', 'Ask Priyen’s Portfolio'],
        ]}
      />
    </div>
  )
}
