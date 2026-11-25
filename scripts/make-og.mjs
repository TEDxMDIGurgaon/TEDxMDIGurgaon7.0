// Generates public/og.jpg (1200x630), the image shown when the site is shared.
// Edit the text below and run: npm run og
import sharp from 'sharp'
import { readFileSync } from 'node:fs'

const site = JSON.parse(readFileSync(new URL('../src/content/site.json', import.meta.url), 'utf8'))
const { theme } = site
const publicPath = (file) => new URL(`../public/${file}`, import.meta.url).pathname

const svg = `
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica, Arial, sans-serif">
  <rect width="1200" height="630" fill="rgba(0,0,0,0.35)"/>
  <text x="80" y="330" font-size="150" font-weight="800" fill="#fff" letter-spacing="-6">${site.edition}</text>
  <text x="80" y="430" font-size="64" font-weight="700" fill="#ed0028">${theme.name}</text>
  <text x="80" y="500" font-size="36" font-weight="600" fill="#fff">${theme.tagline}</text>
  <text x="80" y="580" font-size="22" fill="#fff" opacity="0.8">${site.descriptor}</text>
</svg>`

const logo = await sharp(publicPath('img/logo.png')).resize({ width: 460 }).toBuffer()

await sharp(publicPath('img/bg/hero-meraki.webp'))
  .resize(1200, 630, { fit: 'cover' })
  .composite([{ input: Buffer.from(svg) }, { input: logo, left: 80, top: 70 }])
  .jpeg({ quality: 82 })
  .toFile(publicPath('og.jpg'))

console.log('Wrote public/og.jpg')
