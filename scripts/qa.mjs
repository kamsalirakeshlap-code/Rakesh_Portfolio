/**
 * Automated QA with Playwright against the PRODUCTION build.
 * Usage:
 *   npm run build
 *   npm run preview          (in another terminal — serves dist on :4173)
 *   npm run qa
 * Optional: QA_BASE_URL=http://localhost:4173 npm run qa
 * Results + screenshots land in qa-artifacts/.
 */
import { chromium } from 'playwright'
import { mkdirSync, writeFileSync, copyFileSync, renameSync, existsSync } from 'node:fs'
import sharp from 'sharp'

const BASE = process.env.QA_BASE_URL ?? 'http://localhost:4173'
const DIR = 'qa-artifacts'
mkdirSync(DIR, { recursive: true })

const results = []
const record = (name, pass, detail = '') => {
  results.push({ name, pass, detail })
  console.log(`${pass ? '✓' : '✗ FAIL'} ${name}${detail ? ` — ${detail}` : ''}`)
}

const consoleErrors = []
const pageErrors = []
const browser = await chromium.launch()

async function newPage(viewport, options = {}) {
  const context = await browser.newContext({ viewport, ...options })
  const page = await context.newPage()
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(`[${viewport.width}px] ${msg.text()}`)
  })
  page.on('pageerror', (err) => pageErrors.push(`[${viewport.width}px] ${err.message}`))
  return { context, page }
}

async function autoScroll(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 120))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(600)
}

try {
  /* ── 1. Responsive layout across 5 viewports ── */
  for (const vp of [
    { width: 360, height: 740 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1280, height: 800 },
    { width: 1600, height: 900 },
  ]) {
    const { context, page } = await newPage(vp)
    await page.goto(BASE, { waitUntil: 'networkidle' })
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    record(`no horizontal overflow @ ${vp.width}px`, overflow <= 1, `delta=${overflow}px`)
    record(`h1 visible @ ${vp.width}px`, await page.getByRole('heading', { level: 1 }).isVisible())
    record(`portrait frame visible @ ${vp.width}px`, await page.getByTestId('portrait-frame').isVisible())
    const imgOk = await page
      .getByTestId('portrait-image')
      .evaluate((img) => img.complete && img.naturalWidth > 0)
    record(`portrait image loads @ ${vp.width}px`, imgOk)
    record(`hero CTA visible @ ${vp.width}px`, await page.getByTestId('hero-projects-cta').isVisible())
    const faceBox = await page.getByTestId('portrait-frame').boundingBox()
    record(
      `portrait keeps 4:5-ish proportions @ ${vp.width}px`,
      faceBox && Math.abs(faceBox.width / faceBox.height - 0.8) < 0.12,
      faceBox ? `${Math.round(faceBox.width)}×${Math.round(faceBox.height)}` : 'no box',
    )
    await context.close()
  }

  /* ── 2. Desktop interactions ── */
  {
    const { context, page } = await newPage({ width: 1280, height: 800 })
    await page.goto(BASE, { waitUntil: 'networkidle' })

    // Anchor navigation + active section indicator
    await page.locator('header nav a[href="#projects"]').click()
    await page.waitForTimeout(1100)
    const projectsTop = await page.locator('#projects').evaluate((el) => el.getBoundingClientRect().top)
    record('nav anchor scrolls to Projects', projectsTop > -50 && projectsTop < 200, `top=${Math.round(projectsTop)}px`)
    const ariaCurrent = await page.locator('header nav a[href="#projects"]').getAttribute('aria-current')
    record('active-section indicator updates', ariaCurrent === 'true')

    // Project filters
    await page.getByTestId('filter-AI/ML').click()
    await page.waitForTimeout(400)
    const mlCount = await page.locator('[data-testid="projects-grid"] article').count()
    record('AI/ML filter shows 1 project (RakeshAi)', mlCount === 1, `count=${mlCount}`)
    await page.getByTestId('filter-Data Analytics').click()
    await page.waitForTimeout(400)
    const dataCount = await page.locator('[data-testid="projects-grid"] article').count()
    record('Data Analytics filter shows 1 project', dataCount === 1, `count=${dataCount}`)
    await page.getByTestId('filter-All').click()
    await page.waitForTimeout(400)
    const allCount = await page.locator('[data-testid="projects-grid"] article').count()
    record('All filter restores 3 projects', allCount === 3, `count=${allCount}`)

    // Real repository links
    const smartbankHref = await page
      .locator('article a[aria-label="SmartBank source code on GitHub"]')
      .getAttribute('href')
    record(
      'SmartBank links to the real repo',
      smartbankHref === 'https://github.com/kamsalirakeshlap-code/banking_dashboard',
      smartbankHref ?? 'missing',
    )

    // Case-study dialog
    await page.getByTestId('case-study-smartbank').click()
    await page.waitForTimeout(300)
    record('case study dialog opens', (await page.locator('dialog[open]').count()) === 1)
    const dialogText = await page.locator('dialog[open]').textContent()
    record('SmartBank shows simulated-banking disclaimer', dialogText.includes('not a real financial service'))
    await page.keyboard.press('Escape')
    await page.waitForTimeout(300)
    record('Escape closes dialog', (await page.locator('dialog[open]').count()) === 0)
    const bodyOverflow = await page.evaluate(() => document.body.style.overflow)
    record('body scroll restored after dialog', bodyOverflow === '')

    // Résumé — the real PDF ships with the site → opens in a new tab.
    // Headless shell has no PDF viewer, so we capture the exact URL passed to window.open.
    await page.evaluate(() => {
      window.__openedUrls = []
      const original = window.open.bind(window)
      window.open = (url, target, features) => {
        window.__openedUrls.push(String(url))
        return original(url, target, features)
      }
    })
    const popupPromise = page.waitForEvent('popup', { timeout: 8000 }).catch(() => null)
    await page.locator('header [data-testid="resume-button"]').click()
    await page.waitForFunction(() => window.__openedUrls.length > 0, null, { timeout: 8000 })
    const openedUrl = await page.evaluate(() => window.__openedUrls[0])
    const popup = await popupPromise
    record(
      'résumé opens the real PDF in a new tab',
      openedUrl.includes('K_Rakesh_Achari_Resume.pdf') && popup !== null,
      `window.open("${openedUrl}")`,
    )
    if (popup) await popup.close().catch(() => {})

    // Résumé — honest missing-file state (temporarily hide the real PDF)
    const realResume = 'dist/K_Rakesh_Achari_Resume.pdf'
    const hiddenResume = 'dist/_resume_hidden.pdf'
    renameSync(realResume, hiddenResume)
    await page.locator('section#home [data-testid="resume-button"]').click()
    const toast = page.getByRole('status').filter({ hasText: 'Résumé coming soon' })
    await toast.waitFor({ timeout: 5000 })
    record('résumé missing → honest toast (no fake download)', await toast.isVisible())
    renameSync(hiddenResume, realResume)

    // Keyboard: skip link is the first tabbable element in DOM order, and it activates.
    // (Tab presses after a mouse click resume from the click position in Chromium,
    // so we assert DOM tab order + activation instead of a raw Tab press.)
    const firstTabbable = await page.evaluate(() => {
      const el = document.querySelector('a[href], button, input, select, textarea, [tabindex]')
      return el?.textContent?.trim() ?? ''
    })
    record('skip link is first tabbable element', firstTabbable.includes('Skip to main content'))
    await page.locator('.skip-link').focus()
    await page.keyboard.press('Enter')
    await page.waitForTimeout(400)
    const hash = await page.evaluate(() => location.hash)
    record('skip link activates and targets #main', hash === '#main', hash)

    // Back to top
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
    await page.waitForTimeout(300)
    await page.getByRole('button', { name: 'Back to top' }).click()
    await page.waitForTimeout(1300)
    const scrollY = await page.evaluate(() => window.scrollY)
    record('back-to-top returns to top', scrollY < 5, `scrollY=${Math.round(scrollY)}`)

    // SEO basics
    const title = await page.title()
    record('SEO title set from config', title.includes('Aspiring Software Engineer'), title)
    const metaDesc = await page.locator('meta[name="description"]').getAttribute('content')
    record('meta description present', Boolean(metaDesc && metaDesc.length > 40))
    const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content')
    record('og:image present', Boolean(ogImage))
    const lang = await page.locator('html').getAttribute('lang')
    record('html lang set', lang === 'en')
    const h1Count = await page.locator('h1').count()
    record('exactly one h1', h1Count === 1)
    const imgsMissingAlt = await page.evaluate(
      () => Array.from(document.images).filter((img) => !img.hasAttribute('alt')).length,
    )
    record('all <img> have alt attributes', imgsMissingAlt === 0)
    const unnamedButtons = await page.evaluate(
      () =>
        Array.from(document.querySelectorAll('button')).filter(
          (b) => !(b.textContent?.trim() || b.getAttribute('aria-label') || b.getAttribute('title')),
        ).length,
    )
    record('all buttons have accessible names', unnamedButtons === 0)

    // Screenshots (scroll through first so reveals have fired)
    await autoScroll(page)
    await page.screenshot({ path: `${DIR}/hero-desktop.png` })
    await page.screenshot({ path: `${DIR}/full-desktop.png`, fullPage: true })
    await context.close()
  }

  /* ── 3. Mobile menu @ 390px ── */
  {
    const { context, page } = await newPage({ width: 390, height: 844 })
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.getByTestId('menu-toggle').click()
    await page.waitForTimeout(350)
    const menu = page.locator('#mobile-nav')
    record('mobile menu opens', await menu.isVisible())
    const focusInside = await page.evaluate(() =>
      document.getElementById('mobile-nav')?.contains(document.activeElement),
    )
    record('focus moves into menu', Boolean(focusInside))
    await menu.locator('a[href="#about"]').click()
    await page.waitForTimeout(1100)
    record('menu closes after navigation', (await page.locator('#mobile-nav').count()) === 0)
    const aboutTop = await page.locator('#about').evaluate((el) => el.getBoundingClientRect().top)
    record('mobile anchor scroll works', aboutTop > -50 && aboutTop < 250, `top=${Math.round(aboutTop)}px`)
    await page.getByTestId('menu-toggle').click()
    await page.waitForTimeout(300)
    await page.keyboard.press('Escape')
    await page.waitForTimeout(300)
    record('Escape closes mobile menu', (await page.locator('#mobile-nav').count()) === 0)
    const focusReturned = await page.evaluate(
      () => document.activeElement?.getAttribute('data-testid') === 'menu-toggle',
    )
    record('focus returns to menu toggle', focusReturned)
    await autoScroll(page)
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.waitForTimeout(400)
    await page.screenshot({ path: `${DIR}/hero-mobile.png` })
    await page.screenshot({ path: `${DIR}/full-mobile.png`, fullPage: true })
    await context.close()
  }

  /* ── 4. Real-photo pipeline: swap in a test photo, verify render, restore ── */
  {
    const { context, page } = await newPage({ width: 1280, height: 800 })
    const testPhoto = `${DIR}/test-portrait.jpg`
    await sharp({
      create: { width: 880, height: 1100, channels: 3, background: { r: 30, g: 90, b: 160 } },
    })
      .jpeg({ quality: 80 })
      .toFile(testPhoto)
    copyFileSync(testPhoto, 'dist/portrait.jpg')
    // The hero serves WebP by default — swap that too so the test exercises the real path.
    await sharp(testPhoto).webp({ quality: 80 }).toFile(`${DIR}/test-portrait.webp`)
    copyFileSync(`${DIR}/test-portrait.webp`, 'dist/portrait.webp')
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.waitForTimeout(600)
    const natural = await page.getByTestId('portrait-image').evaluate((img) => img.naturalWidth)
    record('replaced photo renders (naturalWidth=880)', natural === 880, `naturalWidth=${natural}`)
    const placeholderGone = (await page.getByTestId('portrait-placeholder').count()) === 0
    record('placeholder hidden once photo loads', placeholderGone)
    const objectFit = await page.getByTestId('portrait-image').evaluate((img) => getComputedStyle(img).objectFit)
    record('portrait uses object-fit: cover', objectFit === 'cover')
    // restore the real shipped photo assets
    copyFileSync('public/portrait.jpg', 'dist/portrait.jpg')
    if (existsSync('public/portrait.webp')) copyFileSync('public/portrait.webp', 'dist/portrait.webp')
    await context.close()
  }

  /* ── 5. Reduced motion ── */
  {
    const { context, page } = await newPage({ width: 1280, height: 800 }, { reducedMotion: 'reduce' })
    await page.goto(BASE, { waitUntil: 'networkidle' })
    const revealOpacity = await page
      .locator('.reveal')
      .first()
      .evaluate((el) => getComputedStyle(el).opacity)
    record('reduced motion: content never hidden', revealOpacity === '1', `opacity=${revealOpacity}`)
    const animDuration = await page
      .getByTestId('portrait-frame')
      .locator('.animate-float')
      .first()
      .evaluate((el) => getComputedStyle(el).animationDuration)
    const seconds = animDuration.endsWith('ms')
      ? parseFloat(animDuration) / 1000
      : parseFloat(animDuration)
    record('reduced motion: float animation disabled', seconds < 0.001, animDuration)
    await context.close()
  }

  /* ── 6. Console & runtime errors ── */
  record('zero console errors', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '))
  record('zero uncaught page errors', pageErrors.length === 0, pageErrors.slice(0, 3).join(' | '))
} finally {
  // always restore the real photo assets if temp files lingered
  if (existsSync('dist') && existsSync('public/portrait.jpg')) {
    copyFileSync('public/portrait.jpg', 'dist/portrait.jpg')
  }
  if (existsSync('dist') && existsSync('public/portrait.webp')) {
    copyFileSync('public/portrait.webp', 'dist/portrait.webp')
  }
  if (existsSync('dist/_resume_hidden.pdf')) {
    renameSync('dist/_resume_hidden.pdf', 'dist/K_Rakesh_Achari_Resume.pdf')
  }
  await browser.close()
}

const passed = results.filter((r) => r.pass).length
const failed = results.length - passed
writeFileSync(`${DIR}/qa-results.json`, JSON.stringify({ base: BASE, passed, failed, results }, null, 2))
console.log(`\n${passed}/${results.length} checks passed${failed ? ` — ${failed} FAILED` : ''}`)
process.exit(failed ? 1 : 0)
