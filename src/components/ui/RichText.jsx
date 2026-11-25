import { fill } from '../../lib/text'
import { useContactForm } from './ContactForm'

const LINK = /(\[[^\]]+\]\([^)]+\))/g

// Renders a content string: {tokens} are filled from site.json and [label](url) becomes a link.
// Links starting with http open in a new tab. A mailto link opens the contact form instead of the mail app.
export default function RichText({ children, mailIntent = 'enquiry' }) {
  const form = useContactForm()
  return fill(children)
    .split(LINK)
    .map((part, index) => {
      const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (!match) return part
      const [, label, href] = match
      if (href.startsWith('mailto:')) {
        return (
          <button key={index} type="button" className="inline-link" onClick={() => form.open(mailIntent)}>
            {label}
          </button>
        )
      }
      const external = /^https?:/.test(href)
      return (
        <a key={index} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {label}
          {external && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
      )
    })
}
