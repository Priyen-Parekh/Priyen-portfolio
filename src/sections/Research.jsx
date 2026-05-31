import { motion } from 'framer-motion'
import { FileText, ArrowUpRight } from 'lucide-react'
import { research } from '../data/content'
import SectionHeader from '../components/SectionHeader'
import Reveal from '../components/Reveal'

export default function Research() {
  return (
    <section id="research" className="relative py-32 md:py-44">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10">
        <SectionHeader
          code="02.RES"
          kicker="papers index"
          title="DEEP WORK."
          lead="Two threads on factuality and multimodal alignment — both live, both in the index."
        />

        <div className="space-y-6">
          {research.map((r, i) => (
            <Reveal key={r.code} delay={i * 0.1}>
              <motion.article
                whileHover={{ x: 2 }}
                transition={{ duration: 0.25 }}
                className="group relative card p-8 md:p-12 hover:border-volt/40 transition-colors"
              >
                {/* Top metadata bar */}
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-ink-line">
                  <div className="flex items-center gap-4">
                    <span className="meta meta-bright">{r.code}</span>
                    <span className="meta">·</span>
                    <span className="meta">{r.venue}</span>
                    <span className="meta hidden md:inline">·</span>
                    <span className="meta hidden md:inline">{r.period}</span>
                  </div>
                  <span
                    className={`pill ${
                      r.status === 'PRESENTED' ? 'pill-volt' : 'pill-amber'
                    }`}
                  >
                    <span
                      className={`w-1 h-1 ${
                        r.status === 'PRESENTED' ? 'bg-volt' : 'bg-amber animate-pulse'
                      }`}
                    />
                    {r.status}
                  </span>
                </div>

                <h3 className="font-display uppercase text-2xl md:text-4xl text-bone leading-tight tracking-tight mb-5 group-hover:text-volt transition-colors duration-500">
                  {r.title}
                </h3>

                <p className="text-bone-dim leading-relaxed mb-7 max-w-4xl text-pretty">
                  {r.description}
                </p>

                <div className="meta meta-bright mb-3">// CONTRIBUTIONS</div>
                <ul className="space-y-2 mb-7">
                  {r.contributions.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-3 text-sm text-bone-dim"
                    >
                      <span className="text-volt mt-1 font-mono text-[10px]">▸</span>
                      <span className="text-pretty">{c}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex flex-wrap gap-2">
                    {r.tags.map((t) => (
                      <span key={t} className="pill">{t}</span>
                    ))}
                  </div>
                  {r.paperUrl && (
                    <a
                      href={r.paperUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-1.5 border border-volt/60 text-volt meta sweep"
                    >
                      <FileText size={11} />
                      <span>READ PAPER</span>
                    </a>
                  )}
                </div>

                <ArrowUpRight
                  size={18}
                  className="absolute top-6 right-6 text-bone-muted group-hover:text-volt group-hover:rotate-12 transition-all duration-500"
                />
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
