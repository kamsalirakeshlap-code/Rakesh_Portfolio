/**
 * Real Lighthouse measurement (mobile preset) against the production build,
 * using the Playwright Chromium binary. No assumed scores — measured only.
 * Usage:
 *   npm run build && npm run preview   (separate terminal)
 *   npm run lighthouse
 */
import { chromium } from 'playwright'
import lighthouse from 'lighthouse'
import { mkdirSync, writeFileSync } from 'node:fs'

const URL = process.env.LH_URL ?? 'http://localhost:4173'
mkdirSync('qa-artifacts', { recursive: true })

const browser = await chromium.launch({
  args: ['--remote-debugging-port=9222', '--no-sandbox'],
})

try {
  const runnerResult = await lighthouse(URL, {
    port: 9222,
    output: 'json',
    logLevel: 'error',
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
  })
  if (!runnerResult) throw new Error('Lighthouse returned no result')

  const { lhr } = runnerResult
  const scores = Object.fromEntries(
    Object.entries(lhr.categories).map(([key, cat]) => [key, Math.round((cat.score ?? 0) * 100)]),
  )
  const metrics = {
    FCP: lhr.audits['first-contentful-paint']?.displayValue,
    LCP: lhr.audits['largest-contentful-paint']?.displayValue,
    TBT: lhr.audits['total-blocking-time']?.displayValue,
    CLS: lhr.audits['cumulative-layout-shift']?.displayValue,
    SpeedIndex: lhr.audits['speed-index']?.displayValue,
  }
  writeFileSync('qa-artifacts/lighthouse.json', JSON.stringify(lhr, null, 2))
  writeFileSync(
    'qa-artifacts/lighthouse-summary.json',
    JSON.stringify({ url: URL, scores, metrics, lighthouseVersion: lhr.lighthouseVersion }, null, 2),
  )
  console.log('Lighthouse (mobile preset):', JSON.stringify(scores))
  console.log('Metrics:', JSON.stringify(metrics))
} finally {
  await browser.close()
}
