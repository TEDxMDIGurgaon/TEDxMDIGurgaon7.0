import { useState } from 'react'
import speakers from '../../content/speakers.json'
import waitlist from '../../content/waitlist.json'
import site from '../../lib/site'
import Section from '../ui/Section'
import Reveal from '../ui/Reveal'
import SpeakerCard from '../ui/SpeakerCard'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import { useContactForm } from '../ui/ContactForm'
import { asset } from '../../lib/asset'
import './Speakers.css'

// With no speakers in speakers.json, shows an interactive "x" that reveals the event split.
// As soon as speakers are added to the file, they are displayed instead (featured ones get larger cards).
function Teaser({ teaser }) {
  const [open, setOpen] = useState(false)
  const form = useContactForm()
  const { url } = site.waitlist
  return (
    <div className={`teaser ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        className={`teaser__x ${open ? 'is-open' : ''}`}
        aria-expanded={open}
        aria-controls="event-split"
        aria-label={teaser.buttonLabel}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <path d="M15 15 49 49M49 15 15 49" />
        </svg>
      </button>
      {!open && <p className="teaser__hint">{teaser.hint}</p>}
      <div id="event-split" className="teaser__split" aria-hidden={!open}>
        <a className="teaser__play" href="#experience" tabIndex={open ? 0 : -1}>
          <Logo className="teaser__logo" alt="TEDxMDIGurgaon" />
          <p>{teaser.play}</p>
        </a>
        <a className="teaser__kvizz" href="#experience" tabIndex={open ? 0 : -1}>
          <img
            src={asset(teaser.photo)}
            alt={teaser.photoAlt}
            width="900"
            height="900"
          />
          <span className="teaser__catchline">{teaser.catchline}</span>
        </a>
      </div>
      {open &&
        (url ? (
          <Button href={url} icon="arrow" external>
            {waitlist.cta}
          </Button>
        ) : (
          <Button icon="arrow" onClick={() => form.open('waitlist')}>
            {waitlist.cta}
          </Button>
        ))}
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
