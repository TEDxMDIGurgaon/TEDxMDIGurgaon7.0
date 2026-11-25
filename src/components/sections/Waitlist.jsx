import waitlist from '../../content/waitlist.json'
import site from '../../lib/site'
import { mailto } from '../../lib/asset'
import Section from '../ui/Section'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import RichText from '../ui/RichText'
import './Waitlist.css'

// Uses waitlist.url from site.json (for example a Google Form) when set; otherwise opens a pre-filled email.
export default function Waitlist() {
  const { url, subject, body } = site.waitlist
  const href = url || mailto(site.contact.email, subject, body)

  return (
    <Section id="waitlist" theme="red" label={waitlist.label} labelledBy="waitlist-title" className="waitlist">
      <Reveal>
        <h2 id="waitlist-title" className="waitlist__title">
          {waitlist.title}
        </h2>
        <p className="lead">{waitlist.text}</p>
        <div className="waitlist__cta">
          <Button href={href} icon="arrow" external={Boolean(url)}>
            {waitlist.cta}
          </Button>
        </div>
        <p className="waitlist__note">
          <RichText>{waitlist.note}</RichText>
        </p>
      </Reveal>
    </Section>
  )
}
