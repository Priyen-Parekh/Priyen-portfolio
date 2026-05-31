import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function Magnetic({
  children,
  strength = 0.3,
  radius = 90,
  className = '',
}) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return
    const el = ref.current
    if (!el) return

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.hypot(dx, dy)
      if (dist < radius + Math.max(rect.width, rect.height) / 2) {
        setPos({ x: dx * strength, y: dy * strength })
      } else {
        setPos({ x: 0, y: 0 })
      }
    }
    const onLeave = () => setPos({ x: 0, y: 0 })

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [strength, radius])

  return (
    <motion.div
      ref={ref}
      animate={pos}
      transition={{ type: 'spring', stiffness: 160, damping: 14, mass: 0.2 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}
