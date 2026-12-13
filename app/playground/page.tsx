import Link from 'next/link'
import { ArrowUpRight, ChartNoAxesCombined, GitFork, Network, Waves } from 'lucide-react'
import { meta } from '@/lib/meta'
import { LabNeuron, LabEvaluation, LabAgent, LabSimilarity } from '@/components/LabExperiments'
import './lab.css'

export const metadata = meta(
  'The Intelligence Lab',
  'Explore a neuron, classification metrics, a data agent and vector similarity with interactive experiments by Priyen Parekh.',
  '/playground',
)

const experiments = [
  { id: 'neuron', name: 'Single neuron', Icon: Waves, Demo: LabNeuron },
  { id: 'evaluation', name: 'Model evaluation', Icon: ChartNoAxesCombined, Demo: LabEvaluation },
  { id: 'agent', name: 'Reno workflow', Icon: GitFork, Demo: LabAgent },
  { id: 'similarity', name: 'Vector similarity', Icon: Network, Demo: LabSimilarity },
]

export default function LabPage() {
  return (
    <div className="page wrap lab-page">
      <header className="lab-intro">
        <h1>The Intelligence Lab</h1>
        <p className="lead">
          Change a weight, move a decision threshold or follow a data agent through a calculation.
          Every experiment runs in your browser with illustrative inputs.
        </p>
        <nav className="lab-jump" aria-label="Jump to an experiment">
          {experiments.map(({ id, name, Icon }) => (
            <a key={id} href={`#${id}`}>
              <Icon size={18} aria-hidden="true" />
              {name}
            </a>
          ))}
        </nav>
      </header>
      {experiments.map(({ id, name, Demo }) => (
        <section className="lab-experiment" key={id} id={id} aria-label={name}>
          <Demo />
        </section>
      ))}
      <section className="lab-more" aria-labelledby="lab-more-title">
        <h2 id="lab-more-title">Explore the research architectures</h2>
        <Link href="/research/l3cv#architecture">
          L3CV · Legal citation verification <ArrowUpRight aria-hidden="true" />
        </Link>
        <Link href="/research/facet#architecture">
          FACET · Personality estimation <ArrowUpRight aria-hidden="true" />
        </Link>
      </section>
    </div>
  )
}
