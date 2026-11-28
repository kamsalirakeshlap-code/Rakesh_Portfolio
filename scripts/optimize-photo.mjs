/**
 * Optimizes YOUR portrait photo for the hero.
 * 1. Put your original at photo-source/portrait.jpg (or .jpeg/.png/.webp)
 * 2. Run: npm run photo
 * Outputs (max 1400px wide, EXIF auto-orient, no cropping/distortion):
 *   public/portrait.jpg   ← used by default
 *   public/portrait.webp  ← optional smaller file; switch photo.src in config
 */
import { existsSync, statSync } from 'node:fs'
import sharp from 'sharp'

const candidates = [
  'photo-source/portrait.jpg',
  'photo-source/portrait.jpeg',
  'photo-source/portrait.png',
  'photo-source/portrait.webp',
]
const input = candidates.find((path) => existsSync(path))

if (!input) {
  console.error(
    '✗ No source photo found.\n' +
      '  Put your original photo at photo-source/portrait.jpg then run: npm run photo\n' +
      '  (See photo-source/README.txt for tips.)',
  )
  process.exit(1)
}

const resize = { width: 1400, withoutEnlargement: true }

await sharp(input).rotate().resize(resize).jpeg({ quality: 84, mozjpeg: true }).toFile('public/portrait.jpg')
await sharp(input).rotate().resize(resize).webp({ quality: 82 }).toFile('public/portrait.webp')

const meta = await sharp(input).metadata()
console.log(`✓ Source: ${input} (${meta.width}×${meta.height})`)
console.log(`✓ public/portrait.jpg  — ${(statSync('public/portrait.jpg').size / 1024).toFixed(1)} KB`)
console.log(`✓ public/portrait.webp — ${(statSync('public/portrait.webp').size / 1024).toFixed(1)} KB`)
console.log('Tip: for an extra size win, set photo.src to "/portrait.webp" in src/data/config.ts')
