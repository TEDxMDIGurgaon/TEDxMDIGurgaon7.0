import { useRef, useState } from 'react'
import story from '../../content/story.json'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import useScrollProgress from '../../hooks/useScrollProgress'
import './Story.css'

const steps = story.steps
const pad = (n) => String(n).padStart(2, '0')
// The first statement fades in when the section's top edge passes this fraction of the viewport height.
const ENTER_AT = 0.35

// Pinned scroll-story: one statement is always on screen, so there is never empty scroll space.
// Reduced-motion visitors get the same statements as a plain list.
export default function Story() {
  const reduced = usePrefersReducedMotion()
  const ref = useRef(null)
  // -1 means "not entered yet": nothing is shown until the section has scrolled well into view.
  const [active, setActive] = useState(-1)

  useScrollProgress(
    ref,
    (progress, rect) => {
      const entered = rect.top < window.innerHeight * ENTER_AT
      setActive(entered ? Math.min(steps.length - 1, Math.floor(progress * steps.length)) : -1)
      ref.current?.style.setProperty('--p', progress.toFixed(3))
    },
    !reduced,
  )

  return (
    <section
      id="story"
      ref={ref}
      data-theme="dark"
      className={`story ${reduced ? 'story--static' : ''} ${active < 0 ? 'story--idle' : ''}`}
      style={{ '--n': steps.length }}
      aria-label={story.label}
    >
      <div className="story__stage">
        <div className="container story__inner">
          <p className="eyebrow">{story.label}</p>
          <ol className="story__steps">
            {steps.map((step, index) => (
              <li key={step.key} className={`story__step ${index === active ? 'is-active' : ''}`}>
                <span className="story__lead">{step.lead}</span>
                <span className="story__key accent">{step.key}</span>
                <span className="story__note">{step.note}</span>
              </li>
            ))}
          </ol>
          <div className="story__meter" aria-hidden="true">
            <span className="story__count">
              {pad(Math.max(active, 0) + 1)} / {pad(steps.length)}
            </span>
            <span className="story__bar" />
          </div>
        </div>
      </div>
    </section>
  )
}
