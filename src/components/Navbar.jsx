import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import { nav, profile } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'

export default function Navbar() {
  const active = useActiveSection(nav.map((n) => n.id))
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className={`fixed top-[34px] inset-x-0 z-40 transition-all duration-500 ${
        scrolled ? 'bg-ink-deep/85 backdrop-blur-md border-b border-ink-line' : ''
      }`}
    >
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 py-3 flex items-center justify-between">
        {/* Brand — [P] mark only */}
        <a href="#hero" className="flex items-center gap-3 group">
          <span className="font-mono text-base font-bold text-volt">[P]</span>
          <span className="meta hidden sm:inline">pp::main</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative px-3 py-2 meta transition-colors ${
                active === item.id ? 'text-volt' : 'text-bone-muted hover:text-bone'
              }`}
            >
              {item.code}
              {active === item.id && (
                <motion.span
                  layoutId="nav-bar"
                  className="absolute inset-x-2 -bottom-1 h-px bg-volt"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.resumeUrl}
            download
            className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 border border-volt/60 text-volt meta sweep"
          >
            <Download size={11} />
            <span>spec.pdf</span>
          </a>
          <button
            className="lg:hidden p-2 text-bone"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden border-t border-ink-line bg-ink-deep/95 backdrop-blur-md"
        >
          <nav className="px-6 py-5 flex flex-col gap-1">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-4 py-2.5 meta ${
                  active === item.id ? 'text-volt' : 'text-bone-dim'
                }`}
              >
                <span className="w-16">{item.code}</span>
                {item.label}
              </a>
            ))}
            <a
              href={profile.resumeUrl}
              download
              className="mt-3 inline-flex items-center justify-center gap-2 px-3 py-2 border border-volt text-volt meta"
            >
              <Download size={11} /> Download spec.pdf
            </a>
          </nav>
        </motion.div>
      )}
    </motion.header>
  )
}
