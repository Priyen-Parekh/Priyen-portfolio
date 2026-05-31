import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile } from '../data/content'

const LINES = [
  '> init priyen.parekh.export()',
  '> loading spec_sheet v3.0.0 ...',
  '> mounting /sys/archive       [OK]',
  '> linking modules             [OK]',
  '> verifying records           [OK]',
  '> handshake complete.',
]

export default function Loader() {
  const [done, setDone] = useState(false)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    if (shown >= LINES.length) {
      const t = setTimeout(() => setDone(true), 360)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setShown(shown + 1), shown === 0 ? 200 : 130)
    return () => clearTimeout(t)
  }, [shown])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-ink-deep"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="max-w-xl w-full px-8">
            <div className="flex items-center justify-between mb-6 meta">
              <span className="meta-bright">[ {profile.spec.version} ]</span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-volt animate-pulse" />
                BOOT
              </span>
            </div>

            <div className="hl mb-6" />

            <div className="font-mono text-xs md:text-sm space-y-1.5 text-bone-dim">
              {LINES.slice(0, shown).map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.18 }}
                  className={i === shown - 1 ? 'text-bone' : ''}
                >
                  {line}
                  {i === shown - 1 && shown < LINES.length && (
                    <span className="ml-1 inline-block w-2 h-3.5 align-middle bg-volt animate-blink" />
                  )}
                </motion.div>
              ))}
            </div>

            <div className="mt-8 h-px bg-ink-line overflow-hidden">
              <motion.div
                className="h-full bg-volt"
                initial={{ width: '0%' }}
                animate={{ width: `${(shown / LINES.length) * 100}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
            <div className="mt-2 flex justify-between meta">
              <span>BOOTING</span>
              <span className="meta-bright">
                {String(Math.round((shown / LINES.length) * 100)).padStart(2, '0')}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
