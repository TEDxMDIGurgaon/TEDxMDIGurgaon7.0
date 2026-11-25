import site from './site'

// Tokens usable inside any content text, e.g. "Write to {email}" or "[Watch]({youtube})".
// Everything comes from site.json, so a change there updates all the copy.
const socials = Object.fromEntries(site.socials.map((social) => [social.label.toLowerCase(), social.href]))

const tokens = {
  theme: site.theme.name,
  tagline: site.theme.tagline,
  edition: site.edition,
  email: site.contact.email,
  phone: site.contact.phoneLabel,
  phoneHref: site.contact.phoneHref,
  youtube: site.youtube.channelUrl,
  map: site.venue.mapUrl,
  ...socials,
}

export const fill = (text) => text.replace(/\{(\w+)\}/g, (match, key) => tokens[key] ?? match)

// "Educator & former IRS officer" becomes "Educator & Former IRS Officer": every word is capitalised
// except small joining words (but never the first), and existing capitals such as "IRS" are kept.
const smallWords = new Set(['a', 'an', 'and', 'at', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'with'])
export const titleCase = (text) =>
  text
    .split(' ')
    .map((word, index) =>
      index > 0 && smallWords.has(word.toLowerCase())
        ? word.toLowerCase()
        : word.replace(/(^|[-(])([a-z])/g, (match, before, letter) => before + letter.toUpperCase()),
    )
    .join(' ')
