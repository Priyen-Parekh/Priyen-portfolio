import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { nav } from '../data/content'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [activeId, setActiveId] = useState('hero')

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      const p = total > 0 ? window.scrollY / total : 0
      setProgress(Math.min(Math.max(p, 0), 1))

      const offset = 160
      const ids = ['hero', ...nav.map((n) => n.id)]
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= window.scrollY + offset) current = id
      }
      setActiveId(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const activeCode = nav.find((n) => n.id === activeId)?.code || '00.HOME'

  return (
    <motion.aside
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 2.2, duration: 0.6 }}
      className="fixed left-6 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-center gap-5"
    >
      <span className="meta meta-bright">{activeCode}</span>

      <div className="relative w-px h-44 bg-ink-line">
        <motion.div
          className="absolute top-0 left-0 w-full bg-volt"
          style={{ height: `${progress * 100}%` }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        />
        {nav.map((n, i) => {
          const pct = (i + 1) / (nav.length + 1)
          const isActive = n.id === activeId
          return (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-label={`Jump to ${n.label}`}
              className="absolute -left-[3px] -translate-y-1/2 group"
              style={{ top: `${pct * 100}%` }}
            >
              <span
                className={`block w-[7px] h-[7px] transition-all duration-300 ${
                  isActive ? 'bg-volt scale-150' : 'bg-bone-deep group-hover:bg-volt'
                }`}
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 meta meta-bright whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none">
                {n.code}
              </span>
            </a>
          )
        })}
      </div>

      <span className="meta tabular-nums">
        {String(Math.round(progress * 100)).padStart(2, '0')}/100
      </span>
    </motion.aside>
  )
}
