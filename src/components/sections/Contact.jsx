import contact from '../../content/contact.json'
import site from '../../lib/site'
import { mailto } from '../../lib/asset'
import Section from '../ui/Section'
import Button from '../ui/Button'
import './Contact.css'

export default function Contact() {
  return (
    <Section id="contact" theme="dark" label={contact.label} title={contact.title} lead={contact.text} className="contact">
      <div className="contact__actions">
        <Button href={mailto(site.contact.email, contact.subject)} size="sm" icon="mail">
          {contact.cta}
        </Button>
        <Button href={site.brochureUrl} variant="ghost" size="sm" icon="download" external>
          {contact.brochureCta}
          <span className="sr-only"> (PDF, opens in a new tab)</span>
        </Button>
      </div>
    </Section>
  )
}
