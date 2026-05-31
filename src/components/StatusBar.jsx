import { motion } from 'framer-motion'
import { useClock } from '../hooks/useClock'
import { profile } from '../data/content'

export default function StatusBar() {
  const { date, time } = useClock()

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="fixed top-0 inset-x-0 z-40 bg-ink-deep/80 backdrop-blur-md border-b border-ink-line"
    >
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 py-2 flex items-center justify-between meta">
        <div className="flex items-center gap-3 md:gap-6 flex-wrap">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-volt animate-pulse" />
            <span className="meta-bright">[ PP {profile.spec.version} ]</span>
          </span>
          <span className="hidden sm:inline">{profile.locationCode}</span>
          <span className="hidden md:inline">{profile.spec.timezone}</span>
        </div>
        <div className="flex items-center gap-3 md:gap-6">
          <span>{date}</span>
          <span className="meta-bright tabular-nums">{time}</span>
        </div>
      </div>
    </motion.div>
  )
}
