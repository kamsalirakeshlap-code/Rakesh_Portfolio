/**
 * Generates static brand assets with sharp:
 *   - public/portrait.jpg          → clearly-marked placeholder (NEVER overwrites an existing photo unless --force)
 *   - public/og-image.png          → 1200x630 social sharing card
 *   - public/apple-touch-icon.png  → 180x180 from favicon.svg
 * Run: npm run assets
 */
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import sharp from 'sharp'

// Personalize the sharing card with the name from the central config.
const configSrc = readFileSync('src/data/config.ts', 'utf8')
const siteName = configSrc.match(/const name = '([^']+)'/)?.[1] ?? ''
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const ogSubtitle = siteName ? `${esc(siteName)} · Portfolio` : 'Projects · Skills · Education · Contact'

const force = process.argv.includes('--force')
mkdirSync('public', { recursive: true })

const grid = (w, h, step) => {
  let lines = ''
  for (let x = step; x < w; x += step) lines += `<line x1="${x}" y1="0" x2="${x}" y2="${h}"/>`
  for (let y = step; y < h; y += step) lines += `<line x1="0" y1="${y}" x2="${w}" y2="${y}"/>`
  return `<g stroke="#94a3b8" stroke-opacity="0.07">${lines}</g>`
}

/* 1 ── Portrait placeholder (880x1100, 4:5) */
const portraitPath = 'public/portrait.jpg'
if (!existsSync(portraitPath) || force) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="1100" viewBox="0 0 880 1100">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#071329"/><stop offset="1" stop-color="#0b1c3a"/>
    </linearGradient>
    <linearGradient id="line" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0ea5ff"/><stop offset="1" stop-color="#8b5cf6"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.35" r="0.75">
      <stop offset="0" stop-color="#0ea5ff" stop-opacity="0.14"/>
      <stop offset="1" stop-color="#0ea5ff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="880" height="1100" fill="url(#bg)"/>
  ${grid(880, 1100, 110)}
  <rect width="880" height="1100" fill="url(#glow)"/>
  <g fill="none" stroke="url(#line)" stroke-width="5" stroke-linecap="round" opacity="0.75">
    <circle cx="440" cy="400" r="130"/>
    <path d="M 215 830 Q 215 640 440 640 Q 665 640 665 830"/>
  </g>
  <text x="440" y="952" text-anchor="middle" fill="#f8fafc" font-family="DejaVu Sans" font-size="40" font-weight="bold" letter-spacing="6">YOUR PHOTO HERE</text>
  <text x="440" y="1006" text-anchor="middle" fill="#a7b4c8" font-family="DejaVu Sans" font-size="25">Replace public/portrait.jpg</text>
  <text x="440" y="1048" text-anchor="middle" fill="#64748b" font-family="DejaVu Sans" font-size="20">4:5 portrait · npm run photo</text>
</svg>`
  await sharp(Buffer.from(svg)).jpeg({ quality: 85, mozjpeg: true }).toFile(portraitPath)
  console.log('✓ placeholder portrait →', portraitPath, `(${statSync(portraitPath).size} bytes)`)
} else {
  console.log('• public/portrait.jpg already exists — left untouched (use --force to regenerate placeholder)')
}

/* 2 ── Open Graph sharing card (1200x630) */
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0ea5ff"/><stop offset="1" stop-color="#8b5cf6"/>
    </linearGradient>
    <radialGradient id="glowB" cx="0.15" cy="0.2" r="0.8">
      <stop offset="0" stop-color="#0ea5ff" stop-opacity="0.16"/><stop offset="1" stop-color="#0ea5ff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowV" cx="0.9" cy="0.85" r="0.8">
      <stop offset="0" stop-color="#8b5cf6" stop-opacity="0.18"/><stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#030712"/>
  ${grid(1200, 630, 60)}
  <rect width="1200" height="630" fill="url(#glowB)"/>
  <rect width="1200" height="630" fill="url(#glowV)"/>
  <g transform="translate(90, 96)">
    <rect width="84" height="84" rx="20" fill="url(#g)" opacity="0.18"/>
    <path d="M32 28 L18 42 L32 56" stroke="url(#g)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M52 28 L66 42 L52 56" stroke="url(#g)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M46 22 L38 62" stroke="#22d3ee" stroke-width="6" stroke-linecap="round"/>
  </g>
  <text x="90" y="270" fill="#22d3ee" font-family="DejaVu Sans" font-size="26" font-weight="bold" letter-spacing="8">ASPIRING SOFTWARE ENGINEER</text>
  <text x="90" y="352" fill="#f8fafc" font-family="DejaVu Sans" font-size="64" font-weight="bold">Building Practical Solutions</text>
  <text x="90" y="432" fill="#f8fafc" font-family="DejaVu Sans" font-size="64" font-weight="bold">Through Code.</text>
  <text x="90" y="530" fill="#a7b4c8" font-family="DejaVu Sans" font-size="28">${ogSubtitle}</text>
  <rect x="90" y="560" width="180" height="5" rx="2.5" fill="url(#g)"/>
</svg>`
await sharp(Buffer.from(og)).png().toFile('public/og-image.png')
console.log('✓ social sharing card → public/og-image.png', `(${statSync('public/og-image.png').size} bytes)`)

/* 3 ── Apple touch icon */
await sharp('public/favicon.svg').resize(180, 180).png().toFile('public/apple-touch-icon.png')
console.log('✓ apple-touch-icon → public/apple-touch-icon.png')
