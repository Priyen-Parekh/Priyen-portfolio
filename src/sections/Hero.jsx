import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/content'
import { useScramble } from '../hooks/useScramble'
import Magnetic from '../components/Magnetic'

function Typer({ words, speed = 70, pause = 1800 }) {
  const [idx, setIdx] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[idx]
    const t = setTimeout(
      () => {
        if (!deleting && text === word) {
          setTimeout(() => setDeleting(true), pause)
          return
        }
        if (deleting && text === '') {
          setDeleting(false)
          setIdx((idx + 1) % words.length)
          return
        }
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
      },
      deleting ? speed / 2 : speed,
    )
    return () => clearTimeout(t)
  }, [text, deleting, idx, words, speed, pause])

  return (
    <span className="text-volt">
      {text}
      <span className="inline-block w-[2px] h-[0.9em] bg-volt ml-1 align-middle animate-blink" />
    </span>
  )
}

export default function Hero() {
  // ONE NAME ONLY — settles once on load
  const name = useScramble('PRIYEN PAREKH', { duration: 1100, delay: 400 })

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-32 pb-20 overflow-hidden"
    >
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 w-full">
        {/* Header strip — spec sheet style */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-5 border-y border-ink-line"
        >
          <SpecCell label="UNIT" value="PP-001" bright />
          <SpecCell label="REV" value={profile.spec.version} />
          <SpecCell label="DOMAIN" value="LLM·CV·AGT" />
          <SpecCell label="LOC" value={profile.locationCode} />
          <SpecCell label="STATUS" value={profile.spec.status} signal />
        </motion.div>

        <div className="mt-16 md:mt-24 grid lg:grid-cols-12 gap-10 items-end">
          {/* Left: ONE big name */}
          <div className="lg:col-span-9">
            {/* Status line above name */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-3 mb-6 meta"
            >
              <span className="w-2 h-2 bg-volt animate-pulse" />
              <span>[ AVAILABLE — SUMMER 2026 INTERNSHIPS ]</span>
            </motion.div>

            {/* THE NAME — appears exactly once on the whole page */}
            <h1 className="font-display uppercase leading-[0.85] tracking-[-0.06em] text-bone">
              <span className="block text-[clamp(3.5rem,14vw,13rem)]">
                {name}
              </span>
            </h1>

            {/* Brackets row beneath */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6, duration: 0.5 }}
              className="mt-6 flex items-center gap-6 meta"
            >
              <span className="meta-bright">// {profile.designation}</span>
              <span className="hidden sm:inline">{profile.spec.cohort}</span>
              <span className="hidden md:inline">SMU</span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.5 }}
              className="mt-10 max-w-2xl text-lg md:text-2xl font-display uppercase tracking-tight text-bone leading-[1.1] text-balance"
            >
              {profile.tagline}
            </motion.p>

            {/* Typer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.0 }}
              className="mt-6 flex items-baseline gap-3 meta"
            >
              <span>$</span>
              <Typer words={profile.rolesTyping} />
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2, duration: 0.5 }}
              className="mt-12 flex flex-wrap items-center gap-4"
            >
              <Magnetic strength={0.3} radius={80}>
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-3 px-6 py-3 bg-volt text-ink-deep meta font-bold hover:bg-volt-dim transition-colors"
                >
                  <span>VIEW BUILDS</span>
                  <ArrowDown size={12} className="transition-transform group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
              <Magnetic strength={0.25} radius={70}>
                <a
                  href={profile.resumeUrl}
                  download
                  className="inline-flex items-center gap-3 px-6 py-3 border border-bone/30 text-bone meta hover:border-volt hover:text-volt transition-colors"
                >
                  DOWNLOAD SPEC.PDF
                </a>
              </Magnetic>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.4 }}
              className="mt-14 flex items-center gap-6 text-bone-muted"
            >
              <Magnetic strength={0.5} radius={40}>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-volt transition-colors block p-1">
                  <Linkedin size={16} />
                </a>
              </Magnetic>
              <Magnetic strength={0.5} radius={40}>
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-volt transition-colors block p-1">
                  <Github size={16} />
                </a>
              </Magnetic>
              <Magnetic strength={0.5} radius={40}>
                <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-volt transition-colors block p-1">
                  <Mail size={16} />
                </a>
              </Magnetic>
              <span className="h-px w-10 bg-bone-muted/40" />
              <span className="inline-flex items-center gap-2 meta">
                <MapPin size={11} />
                {profile.location}
              </span>
            </motion.div>
          </div>

          {/* Right: tiny spec block — NO repeated name */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="lg:col-span-3 hidden lg:block"
          >
            <div className="card p-6 reg">
              <div className="meta meta-bright mb-4">// SPEC SHEET</div>
              <SpecRow label="ROLE"     value={profile.spec.role} />
              <SpecRow label="COHORT"   value={profile.spec.cohort} />
              <SpecRow label="DOMAIN"   value={profile.spec.domain} />
              <SpecRow label="LANGS"    value={profile.spec.languages} />
              <SpecRow label="TIMEZONE" value={profile.spec.timezone} />

              <div className="hl my-4" />

              <div className="flex items-center justify-between">
                <span className="meta">STATUS</span>
                <span className="pill pill-volt">
                  <span className="w-1 h-1 bg-volt animate-pulse" />
                  {profile.spec.status}
                </span>
              </div>
            </div>

            {/* Bottom callout — "now" */}
            <a
              href="#research"
              className="mt-4 group flex items-center justify-between p-4 border border-volt/30 bg-volt/5 hover:bg-volt/10 transition-colors"
            >
              <div>
                <div className="meta meta-bright mb-1">[ NOW ]</div>
                <div className="text-sm text-bone">L3CV citation verification</div>
              </div>
              <span className="text-volt meta">→</span>
            </a>
          </motion.div>
        </div>

        {/* Footer rail */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6 }}
          className="mt-24 pt-6 border-t border-ink-line flex items-center justify-between meta"
        >
          <span className="flex items-center gap-3">
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="inline-block"
            >
              ↓
            </motion.span>
            <span>SCROLL · 06 RECORDS</span>
          </span>
          <span className="hidden md:inline meta-bright">
            cat /home/priyen/spec.txt
          </span>
        </motion.div>
      </div>
    </section>
  )
}

function SpecCell({ label, value, bright, signal }) {
  return (
    <div className="border-r last:border-r-0 border-ink-line px-4 md:px-6 py-3">
      <div className="meta">{label}</div>
      <div
        className={`font-mono text-sm md:text-base mt-1 ${
          bright ? 'text-volt' : signal ? 'text-amber' : 'text-bone'
        }`}
      >
        {value}
      </div>
    </div>
  )
}

function SpecRow({ label, value }) {
  return (
    <div className="grid grid-cols-12 gap-3 py-1.5 items-baseline">
      <span className="col-span-4 meta">{label}</span>
      <span className="col-span-8 text-sm text-bone font-mono">{value}</span>
    </div>
  )
}
