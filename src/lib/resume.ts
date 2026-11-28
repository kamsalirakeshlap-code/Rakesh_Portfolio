import { site } from '../data/config'

export type ResumeResult = 'opened' | 'missing' | 'error'

/**
 * Opens the résumé only after verifying a real PDF is being served.
 * The content-type check also catches SPA hosts that answer 200 + HTML
 * for missing files, so visitors never land on a broken/blank tab.
 */
export async function openResume(): Promise<ResumeResult> {
  try {
    const res = await fetch(site.resumeUrl, { method: 'HEAD', cache: 'no-store' })
    const type = (res.headers.get('content-type') ?? '').toLowerCase()
    if (res.ok && type.includes('pdf')) {
      window.open(site.resumeUrl, '_blank', 'noopener,noreferrer')
      return 'opened'
    }
    return 'missing'
  } catch {
    return 'error'
  }
}
