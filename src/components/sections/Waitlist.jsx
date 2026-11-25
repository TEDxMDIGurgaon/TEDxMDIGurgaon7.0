import waitlist from '../../content/waitlist.json'
import site from '../../lib/site'
import Section from '../ui/Section'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import RichText from '../ui/RichText'
import { useContactForm } from '../ui/ContactForm'
import './Waitlist.css'

// Uses waitlist.url from site.json (for example a Google Form) when set; otherwise opens the contact form.
export default function Waitlist() {
  const form = useContactForm()
  const { url } = site.waitlist

  return (
    <Section id="waitlist" theme="red" label={waitlist.label} labelledBy="waitlist-title" className="waitlist">
      <Reveal>
        <h2 id="waitlist-title" className="waitlist__title">
          {waitlist.title}
        </h2>
        <p className="lead">{waitlist.text}</p>
        <div className="waitlist__cta">
          {url ? (
            <Button href={url} icon="arrow" external>
              {waitlist.cta}
            </Button>
          ) : (
            <Button icon="arrow" onClick={() => form.open('waitlist')}>
              {waitlist.cta}
            </Button>
          )}
        </div>
        <p className="waitlist__note">
          <RichText mailIntent="waitlist">{waitlist.note}</RichText>
        </p>
      </Reveal>
    </Section>
  )
}
