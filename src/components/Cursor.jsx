import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const xRef = useRef(null)
  const yRef = useRef(null)
  const dotRef = useRef(null)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return

    const xLine = xRef.current
    const yLine = yRef.current
    const dot = dotRef.current
    if (!xLine || !yLine || !dot) return

    const onMove = (e) => {
      const x = e.clientX
      const y = e.clientY
      xLine.style.transform = `translateY(${y}px)`
      yLine.style.transform = `translateX(${x}px)`
      dot.style.transform = `translate3d(${x - 3}px, ${y - 3}px, 0)`
    }

    const onOver = (e) => {
      const t = e.target
      setHovering(
        !!t.closest('a, button, [role="button"], input, textarea, label'),
      )
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [])

  return (
    <>
      {/* Horizontal line — full width */}
      <div
        ref={xRef}
        className={`fixed top-0 left-0 right-0 h-px pointer-events-none z-[80] hidden md:block transition-colors duration-200 ${
          hovering ? 'bg-volt/40' : 'bg-volt/10'
        }`}
      />
      {/* Vertical line — full height */}
      <div
        ref={yRef}
        className={`fixed top-0 left-0 bottom-0 w-px pointer-events-none z-[80] hidden md:block transition-colors duration-200 ${
          hovering ? 'bg-volt/40' : 'bg-volt/10'
        }`}
      />
      {/* Center dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 pointer-events-none z-[81] hidden md:block transition-all duration-150 ${
          hovering
            ? 'w-1.5 h-1.5 bg-volt'
            : 'w-1.5 h-1.5 bg-volt'
        }`}
      />
    </>
  )
}
