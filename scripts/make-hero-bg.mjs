// Generates the hero background (public/img/bg/hero-meraki.webp): fingerprint-like ripples,
// "a piece of yourself" in everything you create, with a warm red glow. Run: npm run hero-bg
import sharp from 'sharp'

const W = 1920
const H = 1080
const [cx, cy] = [1420, 470]
const wobble = (theta, r) =>
  1 + 0.05 * Math.sin(3 * theta + r * 0.018) + 0.035 * Math.sin(5 * theta - r * 0.027) + 0.02 * Math.sin(8 * theta + r * 0.05)

const ripples = []
for (let r = 30; r < 900; r += 24) {
  const points = Array.from({ length: 181 }, (_, i) => {
    const theta = (i / 180) * Math.PI * 2
    const radius = r * wobble(theta, r)
    return `${(cx + radius * Math.cos(theta) * 1.18).toFixed(1)},${(cy + radius * Math.sin(theta)).toFixed(1)}`
  })
  const opacity = Math.max(0.05, 0.3 - r / 3200).toFixed(3)
  ripples.push(`<polygon points="${points.join(' ')}" fill="none" stroke="#fff" stroke-opacity="${opacity}" stroke-width="1.3"/>`)
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="glow" cx="${cx}" cy="${cy}" r="620" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#ed0028" stop-opacity="0.55"/>
      <stop offset="0.45" stop-color="#ed0028" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#ed0028" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="#070707"/>
  <rect width="100%" height="100%" fill="url(#glow)"/>
  ${ripples.join('\n  ')}
</svg>`

await sharp(Buffer.from(svg)).resize(1600, 900).webp({ quality: 78 }).toFile(new URL('../public/img/bg/hero-meraki.webp', import.meta.url).pathname)
console.log('Wrote public/img/bg/hero-meraki.webp')
