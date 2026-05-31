import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { profile, stats } from '../data/content'
import SectionHeader from '../components/SectionHeader'
import Reveal from '../components/Reveal'

function CountUp({ value, decimals = 0, suffix = '', duration = 1.6 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    const start = performance.now()
    const raf = (t) => {
      const elapsed = (t - start) / 1000
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setN(value * eased)
      if (progress < 1) requestAnimationFrame(raf)
      else setN(value)
    }
    requestAnimationFrame(raf)
  }, [inView, value, duration])

  return (
    <span ref={ref}>
      {decimals > 0 ? n.toFixed(decimals) : Math.round(n)}
      {suffix}
    </span>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-32 md:py-44">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10">
        <SectionHeader
          code="01.ABT"
          kicker="function overview"
          title="WHAT I BUILD."
        />

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: bio in spec-brief format */}
          <div className="lg:col-span-7 space-y-7">
            <Reveal>
              <p className="text-base md:text-lg leading-relaxed text-bone-dim text-pretty">
                {profile.summary}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base md:text-lg leading-relaxed text-bone-dim text-pretty">
                {profile.summary2}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-base md:text-lg leading-relaxed text-bone-dim text-pretty">
                {profile.summary3}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="text-base md:text-lg leading-relaxed text-bone-dim text-pretty">
                {profile.summary4}
              </p>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="pt-8">
                <div className="meta meta-bright mb-4">// INTERESTS — LOADED</div>
                <div className="flex flex-wrap gap-2">
                  {profile.interests.map((i) => (
                    <span
                      key={i}
                      className="pill hover:border-volt hover:text-volt transition-colors"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: stats panel + principle */}
          <div className="lg:col-span-5">
            <Reveal delay={0.2}>
              <div className="card reg">
                <div className="flex items-center justify-between px-5 py-3 border-b border-ink-line">
                  <span className="meta meta-bright">// METRICS</span>
                  <span className="meta">YTD</span>
                </div>
                <div className="grid grid-cols-2">
                  {stats.map((s, i) => (
                    <motion.div
                      key={s.label}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className={`p-6 md:p-7 ${
                        i % 2 === 0 ? 'border-r border-ink-line' : ''
                      } ${i < 2 ? 'border-b border-ink-line' : ''}`}
                    >
                      <div className="font-display text-5xl md:text-6xl text-volt leading-none tracking-tight">
                        <CountUp
                          value={s.value}
                          decimals={s.decimals || 0}
                          suffix={s.suffix}
                        />
                      </div>
                      <div className="meta mt-3">{s.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="mt-6 card p-6">
                <div className="meta meta-bright mb-3">// PRINCIPLE</div>
                <p className="text-xl md:text-2xl font-display uppercase leading-tight tracking-tight text-bone">
                  Shipping LLMs is the easy part. Making them honest is the work.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
