import { useState } from 'react'
import { Download, Loader2 } from 'lucide-react'
import { openResume } from '../lib/resume'
import { useToast } from './Toast'
import { site } from '../data/config'

/**
 * Résumé action that verifies a real PDF exists before opening it.
 * Missing file → honest toast, never a broken tab or fake download.
 */
export function ResumeButton({
  variant = 'outline',
  size = 'md',
  className = '',
}: {
  variant?: 'primary' | 'outline'
  size?: 'md' | 'sm'
  className?: string
}) {
  const toast = useToast()
  const [busy, setBusy] = useState(false)

  const handleClick = async () => {
    setBusy(true)
    const result = await openResume()
    setBusy(false)
    if (result === 'missing') {
      toast(`Résumé coming soon — the PDF hasn't been added yet (public${site.resumeUrl}).`, 'info')
    } else if (result === 'error') {
      toast('Could not check the résumé file right now. Please try again.', 'error')
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={busy}
      data-testid="resume-button"
      className={`btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${className}`}
    >
      {busy ? (
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        <Download className="size-4" aria-hidden="true" />
      )}
      Download Résumé
    </button>
  )
}
