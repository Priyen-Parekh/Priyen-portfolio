import { Mail, Linkedin, Github, MapPin } from 'lucide-react'
import { profile } from '../data/content'
import SectionHeader from '../components/SectionHeader'
import Reveal from '../components/Reveal'

export default function Contact() {
  return (
    <section id="endpoints" className="relative py-32 md:py-44">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10">
        <SectionHeader
          code="06.COM"
          kicker="endpoints"
          title="OPEN A CHANNEL."
          lead="Open to ML/AI research internships, software engineering roles, and interesting collaborations. The fastest channel is email."
        />

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Endpoint list */}
          <div className="lg:col-span-7">
            <EndpointRow
              method="GET"
              path="/email"
              icon={<Mail size={14} />}
              value={profile.email}
              href={`mailto:${profile.email}`}
            />
            <EndpointRow
              method="GET"
              path="/linkedin"
              icon={<Linkedin size={14} />}
              value="priyen-parekh-smu"
              href={profile.linkedin}
            />
            <EndpointRow
              method="GET"
              path="/github"
              icon={<Github size={14} />}
              value="priyen-parekh"
              href={profile.github}
            />
            <EndpointRow
              method="GET"
              path="/location"
              icon={<MapPin size={14} />}
              value={profile.location}
            />
          </div>

          {/* Side cards */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal delay={0.2}>
              <div className="card p-6 reg">
                <div className="meta meta-bright mb-3">// RESPONSE TIME</div>
                <p className="text-sm text-bone-dim leading-relaxed">
                  24–48 hours typical. For recruiters: prioritizing ML research,
                  LLM evaluation, computer vision, and applied AI roles for
                  Summer 2026.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="card p-6">
                <div className="meta meta-bright mb-3">// CURRENT FOCUS</div>
                <p className="text-xl font-display uppercase tracking-tight text-bone leading-tight">
                  Multimodal contrastive learning. Citation factuality. Honest agents.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Footer — minimal, no repeated name */}
      <Footer />
    </section>
  )
}

function EndpointRow({ method, path, icon, value, href }) {
  const inner = (
    <div className="group grid grid-cols-12 items-center gap-4 py-5 border-b border-ink-line hover:border-volt/50 transition-colors">
      <div className="col-span-2 flex items-center gap-2">
        <span className="pill pill-volt text-[9px]">{method}</span>
      </div>
      <div className="col-span-3 meta">{path}</div>
      <div className="col-span-1 text-bone-muted group-hover:text-volt transition-colors">
        {icon}
      </div>
      <div className="col-span-5 text-sm md:text-base text-bone group-hover:text-volt transition-colors break-all font-mono">
        {value}
      </div>
      <div className="col-span-1 text-right meta text-volt opacity-0 group-hover:opacity-100 transition-all">
        →
      </div>
    </div>
  )
  return href ? (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
      {inner}
    </a>
  ) : inner
}

function Footer() {
  return (
    <footer className="mt-32 md:mt-44 border-t border-ink-line">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 py-12">
        {/* Tiny "[P]" mark, no big repeated name */}
        <div className="flex items-center justify-between mb-10">
          <span className="font-mono text-base font-bold text-volt">[P]</span>
          <span className="meta">[ END OF FILE ]</span>
        </div>

        <div className="hl mb-8" />

        <div className="grid md:grid-cols-4 gap-8 meta">
          <FooterCell label="UNIT"     value={`PP / v${profile.spec.version}`} />
          <FooterCell label="BUILD"    value={new Date().toISOString().slice(0, 10).replace(/-/g, '.')} />
          <FooterCell label="LICENSE"  value="MIT — code · CC-BY content" />
          <FooterCell label="ARCHIVE"  value="github.com/priyen-parekh" />
        </div>

        <div className="hl mt-10 mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 meta">
          <span>© {new Date().getFullYear()} · [P] · ALL SYSTEMS NOMINAL</span>
          <span className="meta-bright">cat /dev/null</span>
        </div>
      </div>
    </footer>
  )
}

function FooterCell({ label, value }) {
  return (
    <div>
      <div className="text-bone-muted mb-1">{label}</div>
      <div className="text-bone font-mono">{value}</div>
    </div>
  )
}
