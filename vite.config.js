import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const site = JSON.parse(readFileSync(new URL('./src/content/site.json', import.meta.url), 'utf8'))

// Fills {{token}} placeholders in index.html from site.json and emits sitemap/robots,
// so the page <head> and SEO files always match the editable content.
// The page title and description are built from site.json, so changing the theme there updates them too.
const values = {
  title: `${site.name} ${site.edition.replace('TEDx', '')} · ${site.theme.name}`,
  description: `${site.edition} by ${site.name}: ${site.theme.name}. ${site.theme.tagline}. An independently organised TEDx event by students of MDI Gurgaon.`,
  edition: site.edition,
  themeName: site.theme.name,
  url: site.url,
  name: site.name,
  email: site.contact.email,
}

function siteMeta() {
  return {
    name: 'site-meta',
    transformIndexHtml: (html) => html.replace(/{{(\w+)}}/g, (_, key) => values[key] ?? ''),
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site.url}/</loc></url></urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`,
      })
    },
  }
}

// base './' keeps asset paths relative, so the build works from a domain root or any sub-folder.
export default defineConfig({
  base: './',
  plugins: [react(), siteMeta()],
  build: { target: 'es2019', sourcemap: false },
})
