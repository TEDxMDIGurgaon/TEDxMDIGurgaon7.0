import { fill } from '../../lib/text'

const LINK = /(\[[^\]]+\]\([^)]+\))/g

// Renders a content string: {tokens} are filled from site.json and [label](url) becomes a link.
// Links starting with http open in a new tab; "#section", "mailto:" and "tel:" links stay in place.
export default function RichText({ children }) {
  return fill(children)
    .split(LINK)
    .map((part, index) => {
      const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (!match) return part
      const [, label, href] = match
      const external = /^https?:/.test(href)
      return (
        <a key={index} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {label}
          {external && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
      )
    })
}
