import { motion } from 'framer-motion'
import { education } from '../data/content'
import SectionHeader from '../components/SectionHeader'
import Reveal from '../components/Reveal'

export default function Education() {
  return (
    <section id="credentials" className="relative py-32 md:py-44">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10">
        <SectionHeader
          code="04.EDU"
          kicker="training log"
          title="CREDENTIALS."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((ed, idx) => (
            <Reveal key={ed.code} delay={idx * 0.1}>
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ duration: 0.3 }}
                className="group h-full card p-8 md:p-10 hover:border-volt/40 transition-colors relative reg"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="meta meta-bright">{ed.code}</span>
                  <span className={`pill ${ed.status === 'COMPLETE' ? 'pill-volt' : 'pill-amber'}`}>
                    <span className={`w-1 h-1 ${ed.status === 'COMPLETE' ? 'bg-volt' : 'bg-amber animate-pulse'}`} />
                    {ed.status}
                  </span>
                </div>

                <div className="hl mb-6" />

                <div className="meta mb-3">// {ed.degree}</div>

                <h3 className="font-display uppercase text-2xl md:text-3xl text-bone leading-tight tracking-tight group-hover:text-volt transition-colors duration-500">
                  {ed.school}
                </h3>

                <p className="mt-2 text-sm text-bone-dim">{ed.college}</p>
                <p className="mt-1 meta">{ed.location} · {ed.period}</p>

                <div className="grid grid-cols-2 gap-px bg-ink-line border border-ink-line mt-7">
                  <div className="bg-ink-surface p-4">
                    <div className="meta">GPA</div>
                    <div className="font-display text-3xl text-volt mt-1">{ed.gpa}</div>
                  </div>
                  <div className="bg-ink-surface p-4">
                    <div className="meta">COURSES</div>
                    <div className="font-display text-3xl text-bone mt-1">{ed.coursework.length}</div>
                  </div>
                </div>

                <div className="meta meta-bright mt-7 mb-3">// COURSEWORK</div>
                <div className="flex flex-wrap gap-1.5">
                  {ed.coursework.map((c) => (
                    <span key={c} className="pill text-[10px]">{c}</span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
