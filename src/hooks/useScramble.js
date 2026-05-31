import { useEffect, useRef, useState } from 'react'

const GLYPHS = '!<>-_\\/[]{}—=+*^?#________ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

export function useScramble(target, { duration = 1100, delay = 0 } = {}) {
  const [text, setText] = useState('')
  const frameRef = useRef(0)

  useEffect(() => {
    let mounted = true
    const startAt = performance.now() + delay
    const length = target.length

    const tick = (t) => {
      if (!mounted) return
      const elapsed = t - startAt
      if (elapsed < 0) {
        frameRef.current = requestAnimationFrame(tick)
        return
      }
      const progress = Math.min(elapsed / duration, 1)
      const settled = Math.floor(progress * length)

      let out = ''
      for (let i = 0; i < length; i++) {
        if (i < settled) out += target[i]
        else if (target[i] === ' ') out += ' '
        else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      }
      setText(out)

      if (progress < 1) frameRef.current = requestAnimationFrame(tick)
      else setText(target)
    }

    frameRef.current = requestAnimationFrame(tick)
    return () => {
      mounted = false
      cancelAnimationFrame(frameRef.current)
    }
  }, [target, duration, delay])

  return text
}
