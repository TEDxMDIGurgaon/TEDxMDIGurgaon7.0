import { useRef, useState } from 'react'
import editions from '../../content/editions.json'
import theme from '../../content/theme.json'
import site from '../../lib/site'
import useAutoplay from '../../hooks/useAutoplay'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion'
import Section from '../ui/Section'
import Reveal from '../ui/Reveal'
import SlideControls from '../ui/SlideControls'
import SpeakerCard from '../ui/SpeakerCard'
import './PastSpeakers.css'

// One carousel with every past speaker, newest edition first. Add speakers to an edition in
// editions.json and they appear in the right place; editions without speakers are skipped.
const listed = editions.filter((edition) => edition.speakers.length > 0).reverse()
const cards = listed.flatMap((edition) => edition.speakers.map((speaker) => ({ ...speaker, edition: edition.number })))
const firstCardOf = Object.fromEntries(listed.map((edition) => [edition.number, cards.findIndex((card) => card.edition === edition.number)]))

export default function PastSpeakers() {
  const reduced = usePrefersReducedMotion()
  const root = useRef(null)
  const track = useRef(null)
  const [activeNumber, setActiveNumber] = useState(listed[0].number)
  const active = listed.find((edition) => edition.number === activeNumber)
  const behavior = reduced ? 'auto' : 'smooth'

  const maxLeft = () => track.current.scrollWidth - track.current.clientWidth
  const atEnd = () => track.current.scrollLeft >= maxLeft() - 2
  const step = () => track.current.children[1].offsetLeft - track.current.children[0].offsetLeft

  // Remember where the last smooth scroll is heading, so quick repeated steps (autoplay) don't start from
  // a half-finished position and shrink.
  const aim = useRef({ left: 0, at: 0 })
  const current = () => (Date.now() - aim.current.at > 900 ? track.current.scrollLeft : aim.current.left)
  const scrollTo = (left) => {
    const target = Math.min(left, maxLeft())
    aim.current = { left: target, at: Date.now() }
    track.current.scrollTo({ left: target, behavior })
  }

  const next = () => scrollTo(current() >= maxLeft() - 2 ? 0 : current() + step())
  const prev = () => scrollTo(current() < 2 ? maxLeft() : current() - step())
  const goToEdition = (number) => scrollTo(track.current.children[firstCardOf[number]].offsetLeft)

  // The edition of the first card in view (or of the last card once scrolled to the end) is the active one.
  const onScroll = () => {
    const { scrollLeft, children } = track.current
    const first = [...children].findIndex((child) => child.offsetLeft + child.offsetWidth / 2 > scrollLeft)
    setActiveNumber(cards[atEnd() ? cards.length - 1 : first].edition)
  }

  const autoplay = useAutoplay(root, next, 2000)

  return (
    <Section id="past" theme="light" label="Past editions" title="Voices who have stood on our stage.">
      <div className="theme__journey">
        <Reveal>
          <h3 className="theme__sub">{theme.journeyLabel}</h3>
        </Reveal>
        <ol className="theme__editions">
          {editions.map((edition, index) => (
            <Reveal as="li" key={edition.number} delay={index * 70} className="theme__edition">
              <span className="theme__num">{edition.number}</span>
              <span className="theme__year">{edition.year}</span>
              <span className="theme__name">{edition.theme}</span>
            </Reveal>
          ))}
          <Reveal as="li" delay={editions.length * 70} className="theme__edition theme__edition--next">
            <span className="theme__num">7.0</span>
            <span className="theme__year">{site.date.label}</span>
            <span className="theme__name">{site.theme.name}</span>
          </Reveal>
        </ol>
      </div>

      <div ref={root} className="past" {...autoplay.pauseProps}>
        <div className="past__bar">
          <div className="past__editions" role="group" aria-label="Jump to an edition">
            {listed.map((edition) => (
              <button
                key={edition.number}
                type="button"
                className="tab"
                aria-pressed={edition.number === activeNumber}
                onClick={() => goToEdition(edition.number)}
              >
                {site.name} {edition.number}
              </button>
            ))}
          </div>
          <SlideControls label="Past speakers carousel" onPrev={prev} onNext={next} autoplay={autoplay} />
        </div>

        <div className="past__meta">
          <h3 className="past__theme">{active.theme}</h3>
          <p>
            {active.date}
            {active.note && ` · ${active.note}`}
          </p>
        </div>

        <ul ref={track} className="past__track" onScroll={onScroll} tabIndex={0} aria-label="Past speakers, scrolls sideways">
          {cards.map((card) => (
            <li key={card.name}>
              <SpeakerCard {...card} tag={`${site.name} ${card.edition}`} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
