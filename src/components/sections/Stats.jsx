import { useEffect, useRef, useState } from 'react'
import stats from '../../content/stats.json'
import editions from '../../content/editions.json'
import Section from '../ui/Section'
import useInView from '../../hooks/useInView'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import './Stats.css'

const sum = (items, count) => items.reduce((total, item) => total + count(item), 0)

// Counts come from the real data files so they can never drift from the rest of the page.
const sources = {
  editions: editions.length,
  speakers: sum(editions, (e) => e.speakers.length),
}

const format = (number) => number.toLocaleString('en-US')

function Count({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref)
  const reduced = usePrefersReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return undefined
    if (reduced) {
      setValue(to)
      return undefined
    }
    let frame = 0
    let startTime = null
    const tick = (time) => {
      if (startTime === null) startTime = time
      const progress = Math.min(1, (time - startTime) / 1200)
      setValue(Math.round(to * (1 - (1 - progress) ** 3)))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, to, reduced])

  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {format(value)}
        {suffix}
      </span>
      <span className="sr-only">
        {format(to)}
        {suffix}
      </span>
    </span>
  )
}

export default function Stats() {
  return (
    <Section id="stats" theme="red" label={stats.label} title={stats.title}>
      <dl className="stats__grid">
        {stats.items.map((item) => (
          <div key={item.label} className="stats__item">
            <dt>{item.label}</dt>
            <dd>
              <Count to={item.source ? sources[item.source] : item.value} suffix={item.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
