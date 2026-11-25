import { useEffect, useRef, useState } from 'react'
import useInView from './useInView'
import usePrefersReducedMotion from './usePrefersReducedMotion'

// Calls `tick` every `delay` ms while the element is on screen. It pauses while the visitor hovers or
// keyboard-focuses inside it, when they press the pause button, and always for reduced-motion visitors.
export default function useAutoplay(ref, tick, delay = 4000) {
  const reduced = usePrefersReducedMotion()
  const inView = useInView(ref, { once: false })
  const [userPaused, setUserPaused] = useState(false)
  const [interacting, setInteracting] = useState(false)
  const latestTick = useRef(tick)
  latestTick.current = tick

  const running = !reduced && inView && !userPaused && !interacting
  useEffect(() => {
    if (!running) return undefined
    const id = setInterval(() => latestTick.current(), delay)
    return () => clearInterval(id)
  }, [running, delay])

  return {
    canAutoplay: !reduced,
    userPaused,
    toggle: () => setUserPaused((paused) => !paused),
    // Spread onto the element that should pause autoplay while it is being used.
    pauseProps: {
      onMouseEnter: () => setInteracting(true),
      onMouseLeave: () => setInteracting(false),
      onFocus: (event) => event.target.matches(':focus-visible') && setInteracting(true),
      onBlur: () => setInteracting(false),
    },
  }
}
