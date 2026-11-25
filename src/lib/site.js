import site from '../content/site.json'

// Which sections are switched on in site.json. Used by the page and the navigation.
const enabled = new Set(site.sections.filter((s) => s.enabled).map((s) => s.id))
export const isEnabled = (id) => enabled.has(id)
export const enabledSections = site.sections.filter((s) => s.enabled).map((s) => s.id)

export default site
