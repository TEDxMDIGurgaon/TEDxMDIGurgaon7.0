// Resolves a public-folder path against the build's base so the site works at any URL depth.
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const youtubeUrl = (id, start = 0) => `https://www.youtube.com/watch?v=${id}${start ? `&t=${start}s` : ''}`

export const mailto = (email, subject = '', body = '') => {
  const params = [subject && `subject=${encodeURIComponent(subject)}`, body && `body=${encodeURIComponent(body)}`]
  return `mailto:${email}${params.some(Boolean) ? `?${params.filter(Boolean).join('&')}` : ''}`
}

export const initials = (name) => {
  const words = name.replace(/^(dr|major|captain)\.?\s+/i, '').split(/\s+/)
  const letters = words.length > 1 ? [words[0][0], words[words.length - 1][0]] : [words[0][0]]
  return letters.join('').toUpperCase()
}
