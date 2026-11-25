// Builds the logo and icons from public/img/TEDxMDIGurgaonLogo.png. Run: npm run icons
//  - public/img/logo.png        the wordmark with its dark background made transparent (for dark surfaces)
//  - public/favicon.ico         16, 32 and 48 px icons ("TEDx" on black)
//  - public/apple-touch-icon.png
import sharp from 'sharp'
import { writeFileSync } from 'node:fs'

const publicDir = new URL('../public/', import.meta.url).pathname
const source = `${publicDir}img/TEDxMDIGurgaonLogo.png`

// Transparent logo: the more a pixel differs from the dark background, the more opaque it is.
const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
for (let i = 0; i < data.length; i += 4) {
  const brightest = Math.max(data[i], data[i + 1], data[i + 2])
  data[i + 3] = Math.max(0, Math.min(255, ((brightest - 45) / (140 - 45)) * 255))
}
const logo = sharp(data, { raw: info })
await logo.clone().png({ compressionLevel: 9 }).toFile(`${publicDir}img/logo.png`)

// Icons: the red "TEDx" part of the wordmark, centred on a black square.
const mark = await logo.clone().extract({ left: 0, top: 0, width: 305, height: info.height }).png().toBuffer()
const markOnBlack = async (size) => {
  const inner = Math.round(size * 0.86)
  const resized = await sharp(mark).resize({ width: inner }).png().toBuffer()
  return sharp({ create: { width: size, height: size, channels: 4, background: '#000' } })
    .composite([{ input: resized, gravity: 'centre' }])
    .png()
    .toBuffer()
}

// An .ico file is a small header plus PNG images.
const sizes = [16, 32, 48]
const images = await Promise.all(sizes.map(markOnBlack))
const header = Buffer.alloc(6 + sizes.length * 16)
header.writeUInt16LE(1, 2) // type: icon
header.writeUInt16LE(sizes.length, 4)
let offset = header.length
sizes.forEach((size, i) => {
  const entry = 6 + i * 16
  header.writeUInt8(size, entry)
  header.writeUInt8(size, entry + 1)
  header.writeUInt16LE(1, entry + 4) // colour planes
  header.writeUInt16LE(32, entry + 6) // bits per pixel
  header.writeUInt32LE(images[i].length, entry + 8)
  header.writeUInt32LE(offset, entry + 12)
  offset += images[i].length
})
writeFileSync(`${publicDir}favicon.ico`, Buffer.concat([header, ...images]))
writeFileSync(`${publicDir}apple-touch-icon.png`, await markOnBlack(180))
console.log('Wrote img/logo.png, favicon.ico, apple-touch-icon.png')
