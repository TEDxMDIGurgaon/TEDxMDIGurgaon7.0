import site from '../lib/site'
import Logo from './ui/Logo'
import Icon from './ui/Icon'
import { useContactForm } from './ui/ContactForm'
import './Footer.css'

export default function Footer() {
  const form = useContactForm()
  const { contact, venue, socials } = site

  return (
    <footer className="footer" data-theme="dark">
      <div className="container footer__grid">
        <div>
          <Logo className="footer__logo" alt={site.name} />
          <p className="footer__text">{site.edition} · {site.theme.name}</p>
          <ul className="footer__social">
            {socials.map((social) => (
              <li key={social.label}>
                <a className="icon-btn" href={social.href} target="_blank" rel="noopener noreferrer">
                  <Icon name={social.icon} />
                  <span className="sr-only">{social.label} (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <address className="footer__contact">
          <button type="button" onClick={() => form.open('enquiry')}>
            <Icon name="mail" /> {contact.email}
          </button>
          <a href={`tel:${contact.phoneHref}`}>
            <Icon name="phone" /> {contact.phoneLabel}
          </a>
          <a href={venue.mapUrl} target="_blank" rel="noopener noreferrer">
            <Icon name="pin" /> {venue.address}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </address>
      </div>

      <div className="container footer__legal">
        <p>
          <strong>{site.descriptor}.</strong> In the spirit of ideas worth spreading, TEDx is a
          program of local, self-organized events that bring people together to share a TED-like experience.
        </p>
        <p>{site.licenseLine}</p>
        <p>© {new Date().getFullYear()} {site.name}. Management Development Institute, Gurgaon.</p>
        <p className="footer__credit">
          <a href={site.credit.href} target="_blank" rel="noopener noreferrer">
            {site.credit.label}
            <span className="sr-only"> (LinkedIn, opens in a new tab)</span>
          </a>
        </p>
      </div>
    </footer>
  )
}
