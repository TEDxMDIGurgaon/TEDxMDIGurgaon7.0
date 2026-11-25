import { useEffect, useRef } from 'react'

// Calls onProgress(0..1, rect) as the element scrolls through its range (top reaches viewport top -> bottom reaches viewport bottom).
// Throttled with requestAnimationFrame and never touches React state itself.
export default function useScrollProgress(ref, onProgress, enabled = true) {
  const callback = useRef(onProgress)
  callback.current = onProgress

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return undefined
    let frame = 0

    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const range = rect.height - window.innerHeight
      const progress = range > 0 ? Math.min(1, Math.max(0, -rect.top / range)) : 0
      callback.current(progress, rect)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [ref, enabled])
}
