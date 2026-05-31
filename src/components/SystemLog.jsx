import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LOG = [
  'idle :: 1.2 mb/s',
  'cache hit ratio :: 0.94',
  'thermal :: nominal',
  'uptime :: 8,732d',
  'integrity :: ok',
  'gc :: paused',
  'pid 0x4f3a :: alive',
  'records indexed :: 7,431',
  'last sync :: 00:00:32',
  'mem :: 41% utilised',
]

export default function SystemLog() {
  const [idx, setIdx] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let mounted = true
    let timer

    const cycle = (delay) => {
      timer = setTimeout(() => {
        if (!mounted) return
        setVisible(true)
        timer = setTimeout(() => {
          if (!mounted) return
          setVisible(false)
          timer = setTimeout(() => {
            if (!mounted) return
            setIdx((p) => (p + 1) % LOG.length)
            cycle(3500)
          }, 700)
        }, 4500)
      }, delay)
    }

    cycle(2500)
    return () => {
      mounted = false
      clearTimeout(timer)
    }
  }, [])

  return (
    <div
      className="fixed bottom-6 left-6 z-30 hidden md:block pointer-events-none"
      aria-hidden
    >
      <AnimatePresence mode="wait">
        {visible && (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3 }}
            className="meta flex items-center gap-2 px-3 py-1.5 border-l-2 border-volt bg-ink-deep/70 backdrop-blur-sm"
          >
            <span className="w-1 h-1 bg-volt animate-pulse" />
            <span>{LOG[idx]}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
