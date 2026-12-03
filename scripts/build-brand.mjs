/**
 * Generates the brand files from the traced logo geometry (src/data/brand-paths.ts):
 *   public/brand/havefix-logo.svg       full lockup (diamond + HAVEFIX + Autofiksaamo), transparent
 *   public/brand/havefix-wordmark.svg   stacked wordmark without the diamond (header)
 *   public/favicon.svg, public/apple-touch-icon.png
 *   public/images/og.jpg                1200 × 630 share image (authentic premises photo + logo)
 *
 *   node scripts/build-brand.mjs   (after npm run images)
 */
import { mkdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'
import {
  AUTOFIKSAAMO_PATH,
  BRAND_ORANGE,
  DIAMOND_INNER,
  DIAMOND_OUTER,
  HAVEFIX_PATH,
  LETTER_H_CLIP,
  LOGO_VIEWBOX,
  WORDMARK_VIEWBOX,
} from '../src/data/brand-paths.ts'

const diamond = `<path d="${DIAMOND_OUTER}" fill="none" stroke="#fff" stroke-width="2.6"/><path d="${DIAMOND_INNER}" fill="none" stroke="#fff" stroke-width="2.2" stroke-dasharray="0 7.5" stroke-linecap="round"/>`
const letters = `<path d="${HAVEFIX_PATH}" fill="${BRAND_ORANGE}" fill-rule="evenodd"/><path d="${AUTOFIKSAAMO_PATH}" fill="#fff" fill-rule="evenodd"/>`

const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VIEWBOX}" role="img" aria-label="Havefix Autofiksaamo">${diamond}${letters}</svg>\n`
const wordmark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${WORDMARK_VIEWBOX}" role="img" aria-label="Havefix Autofiksaamo">${letters}</svg>\n`

// Favicon: the logo's diamond and its orange "H" on black.
const c = LETTER_H_CLIP
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#0b0b0c"/><path d="M32 5L59 32L32 59L5 32Z" fill="none" stroke="#fff" stroke-width="2"/><g transform="translate(32 32) scale(0.205) translate(${-(c.x + 4 + (c.width - 4) / 2)} ${-(c.y + 5 + 98)})"><clipPath id="h"><rect x="${c.x}" y="${c.y}" width="${c.width}" height="${c.height}"/></clipPath><path d="${HAVEFIX_PATH}" fill="${BRAND_ORANGE}" fill-rule="evenodd" clip-path="url(#h)"/></g></svg>\n`

await mkdir('public/brand', { recursive: true })
await writeFile('public/brand/havefix-logo.svg', logo)
await writeFile('public/brand/havefix-wordmark.svg', wordmark)
await writeFile('public/favicon.svg', favicon)
await sharp(Buffer.from(favicon), { density: 600 }).resize(180, 180).png().toFile('public/apple-touch-icon.png')

// Share image: the real premises (sign + building) darkened on the right, the logo on black left.
const W = 1200
const H = 630
const photo = await sharp('source-assets/original/havefix-toimitila-kyltti.jpg')
  .resize({ width: 660, height: H, fit: 'cover', position: 'right' })
  .modulate({ brightness: 0.82 })
  .toBuffer()
const fade = Buffer.from(
  `<svg width="660" height="${H}"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#0b0b0c"/><stop offset="0.38" stop-color="#0b0b0c" stop-opacity="0.55"/><stop offset="0.7" stop-color="#0b0b0c" stop-opacity="0"/></linearGradient></defs><rect width="660" height="${H}" fill="url(#g)"/></svg>`,
)
const lockup = await sharp(Buffer.from(logo), { density: 300 }).resize({ width: 560 }).png().toBuffer()
const meta = await sharp(lockup).metadata()
const caption = Buffer.from(
  `<svg width="${W}" height="${H}"><text x="56" y="586" font-family="Arial, Helvetica, sans-serif" font-size="27" fill="#ffffff" fill-opacity="0.86" letter-spacing="1.5">WAHLFORSSINKATU 1 · JOENSUU</text></svg>`,
)
await sharp({ create: { width: W, height: H, channels: 3, background: '#0b0b0c' } })
  .composite([
    { input: photo, left: W - 660, top: 0 },
    { input: fade, left: W - 660, top: 0 },
    { input: lockup, left: 28, top: Math.round((H - meta.height) / 2) - 24 },
    { input: caption, left: 0, top: 0 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile('public/images/og.jpg')

console.log('Brand files written: public/brand/*.svg, favicon.svg, apple-touch-icon.png, images/og.jpg')
