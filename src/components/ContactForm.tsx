import { useState, type FormEvent } from 'react'
import { AlertTriangle, CheckCircle2, Loader2, Send } from 'lucide-react'

const endpoint = (import.meta.env.VITE_CONTACT_ENDPOINT ?? '').trim()

/** The form renders ONLY when a real submission endpoint is configured. */
export const contactFormEnabled = endpoint.length > 0

type Status = 'idle' | 'sending' | 'success' | 'error'

interface FieldErrors {
  name?: string
  email?: string
  message?: string
}

const inputClasses =
  'w-full rounded-xl border border-white/12 bg-ink-950/60 px-4 py-3 text-sm text-snow placeholder:text-mist/70 transition-colors focus:border-electric/60'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [serverError, setServerError] = useState('')

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const honeypot = String(data.get('company') ?? '')
    if (honeypot) return // silent bot rejection

    const nextErrors: FieldErrors = {}
    if (name.length < 2) nextErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Please enter a valid email address.'
    if (message.length < 10) nextErrors.message = 'Please write at least 10 characters.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setStatus('sending')
    setServerError('')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })
      if (response.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
        setServerError('The form service returned an error. Please try again, or email me directly.')
      }
    } catch {
      setStatus('error')
      setServerError('Network error — your message was NOT sent. Please try again, or email me directly.')
    }
  }

  if (status === 'success') {
    return (
      <div className="panel h-full rounded-2xl p-8 text-center" role="status" data-testid="contact-success">
        <CheckCircle2 className="mx-auto size-10 text-cyanic" aria-hidden="true" />
        <h3 className="mt-4 font-display text-xl font-semibold text-snow">Message sent</h3>
        <p className="mt-2 text-sm leading-relaxed text-mist">
          Thanks for reaching out — I&apos;ll get back to you as soon as I can.
        </p>
        <button type="button" className="btn btn-outline btn-sm mt-6" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="panel h-full rounded-2xl p-6 sm:p-8" data-testid="contact-form">
      <h3 className="font-display text-lg font-semibold text-snow">Send a message</h3>

      {/* Honeypot — invisible to humans, tempting to bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium text-snow">
            Name
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className={inputClasses}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'cf-name-error' : undefined}
          />
          {errors.name && (
            <p id="cf-name-error" className="mt-1.5 text-xs text-amber-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-sm font-medium text-snow">
            Email
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={inputClasses}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'cf-email-error' : undefined}
          />
          {errors.email && (
            <p id="cf-email-error" className="mt-1.5 text-xs text-amber-400">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium text-snow">
            Message
          </label>
          <textarea
            id="cf-message"
            name="message"
            required
            rows={5}
            placeholder="Hi! I'd like to talk about…"
            className={`${inputClasses} resize-y`}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'cf-message-error' : undefined}
          />
          {errors.message && (
            <p id="cf-message-error" className="mt-1.5 text-xs text-amber-400">
              {errors.message}
            </p>
          )}
        </div>
      </div>

      <div aria-live="polite">
        {status === 'error' && (
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-400/25 bg-amber-400/8 px-4 py-3 text-sm text-amber-200">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {serverError}
          </p>
        )}
      </div>

      <button type="submit" disabled={status === 'sending'} className="btn btn-primary mt-6 w-full sm:w-auto">
        {status === 'sending' ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send className="size-4" aria-hidden="true" />
            Send Message
          </>
        )}
      </button>
    </form>
  )
}
