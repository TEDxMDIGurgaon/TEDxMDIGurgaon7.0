import { useState } from 'react'
import speakers from '../../content/speakers.json'
import Section from '../ui/Section'
import Reveal from '../ui/Reveal'
import RichText from '../ui/RichText'
import SpeakerCard from '../ui/SpeakerCard'
import './Speakers.css'

// With no speakers in speakers.json, shows an interactive "x" that reveals "yet to be announced".
// As soon as speakers are added to the file, they are displayed instead (featured ones get larger cards).
function Teaser({ teaser }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="teaser">
      <button
        type="button"
        className={`teaser__x ${open ? 'is-open' : ''}`}
        aria-expanded={open}
        aria-controls="speakers-message"
        aria-label={teaser.buttonLabel}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path d="M15 15 49 49M49 15 15 49" />
        </svg>
      </button>
      <div id="speakers-message" className="teaser__caption" aria-live="polite">
        {open ? (
          <>
            <p className="teaser__title">{teaser.message}</p>
            <p>
              <RichText>{teaser.detail}</RichText>
            </p>
          </>
        ) : (
          <p className="teaser__hint">{teaser.hint}</p>
        )}
      </div>
    </div>
  )
}

export default function Speakers() {
  const featured = speakers.speakers.filter((s) => s.featured)
  const others = speakers.speakers.filter((s) => !s.featured)

  return (
    <Section
      id="speakers"
      theme="dark"
      label={speakers.label}
      title={speakers.title}
      className={speakers.speakers.length === 0 ? 'speakers--teaser' : undefined}
    >
      {speakers.speakers.length === 0 ? (
        <Teaser teaser={speakers.teaser} />
      ) : (
        <>
          {featured.length > 0 && (
            <ul className="speakers__grid speakers__grid--featured">
              {featured.map((speaker, index) => (
                <Reveal as="li" key={speaker.name} delay={(index % 3) * 100}>
                  <SpeakerCard {...speaker} />
                </Reveal>
              ))}
            </ul>
          )}
          {others.length > 0 && (
            <ul className={`speakers__grid ${featured.length > 0 ? 'speakers__grid--more' : ''}`}>
              {others.map((speaker, index) => (
                <Reveal as="li" key={speaker.name} delay={index * 100}>
                  <SpeakerCard {...speaker} />
                </Reveal>
              ))}
            </ul>
          )}
        </>
      )}
    </Section>
  )
}
