import contact from '../../content/contact.json'
import site from '../../lib/site'
import Section from '../ui/Section'
import Button from '../ui/Button'
import { useContactForm } from '../ui/ContactForm'
import { asset } from '../../lib/asset'
import './Contact.css'

export default function Contact() {
  const form = useContactForm()

  return (
    <Section id="contact" theme="dark" label={contact.label} title={contact.title} lead={contact.text} className="contact">
      <div className="contact__actions">
        <Button size="sm" icon="mail" onClick={() => form.open('enquiry')}>
          {contact.cta}
        </Button>
        <Button href={asset(site.brochureUrl)} variant="ghost" size="sm" icon="download" external>
          {contact.brochureCta}
          <span className="sr-only"> (PDF, opens in a new tab)</span>
        </Button>
      </div>
    </Section>
  )
}
