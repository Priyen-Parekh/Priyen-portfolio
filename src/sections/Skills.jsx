import { motion } from 'framer-motion'
import { skillGroups, softSkills } from '../data/content'
import SectionHeader from '../components/SectionHeader'
import Reveal from '../components/Reveal'

export default function Skills() {
  const allTech = skillGroups.flatMap((g) => g.items)

  return (
    <section id="modules" className="relative py-32 md:py-44">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10">
        <SectionHeader
          code="05.MOD"
          kicker="loaded modules"
          title="STACK."
          lead="From research-grade PyTorch and transformers to production Flask, REST APIs, and containerized deployment."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink-line border border-ink-line mb-12">
          {skillGroups.map((group, i) => (
            <Reveal key={group.code} delay={i * 0.05}>
              <motion.div
                whileHover={{ scale: 1.003 }}
                className="bg-ink-surface p-7 h-full group hover:bg-ink-raised transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="meta meta-bright">{group.code}</span>
                  <span className="w-1.5 h-1.5 bg-volt/70 group-hover:bg-volt animate-pulse" />
                </div>
                <h3 className="font-mono text-sm font-bold tracking-tight uppercase text-bone mb-5">
                  {group.label}
                </h3>
                <div className="space-y-1 font-mono text-xs text-bone-dim">
                  {group.items.map((item, j) => (
                    <div key={item} className="flex items-baseline gap-2 hover:text-volt transition-colors">
                      <span className="text-bone-deep">{String(j + 1).padStart(2, '0')}</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Marquee */}
        <Reveal>
          <div className="marquee py-8 border-y border-ink-line">
            <div className="marquee-track">
              {[...allTech, ...allTech].map((t, i) => (
                <span
                  key={`${t}-${i}`}
                  className="font-display uppercase text-3xl md:text-5xl tracking-tight text-bone/10 whitespace-nowrap flex items-center gap-10"
                >
                  {t}
                  <span className="text-volt text-xl">/</span>
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Soft skills */}
        <Reveal delay={0.2}>
          <div className="mt-16 max-w-3xl">
            <div className="meta meta-bright mb-4">// SOFT MODULES</div>
            <div className="flex flex-wrap gap-2">
              {softSkills.map((s) => (
                <span key={s} className="pill hover:border-volt hover:text-volt transition-colors">{s}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
