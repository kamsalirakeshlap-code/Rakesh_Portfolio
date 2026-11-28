import { useEffect, useRef, type RefObject } from 'react'
import { navItems } from '../data/navigation'
import { ResumeButton } from './ResumeButton'

/**
 * Accessible mobile navigation: focus trap, Escape to close,
 * body scroll lock, and focus returned to the toggle on close.
 */
export function MobileMenu({
  active,
  onClose,
  returnFocusRef,
}: {
  active: string
  onClose: () => void
  returnFocusRef: RefObject<HTMLButtonElement | null>
}) {
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const panel = panelRef.current
    const focusables = () =>
      panel
        ? Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))
        : []

    focusables()[0]?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key === 'Tab') {
        const elements = focusables()
        if (elements.length === 0) return
        const first = elements[0]
        const last = elements[elements.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      ;(returnFocusRef.current ?? previouslyFocused)?.focus()
    }
  }, [onClose, returnFocusRef])

  return (
    <div
      id="mobile-nav"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-40 lg:hidden"
    >
      <div
        className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        className="panel absolute inset-x-4 top-20 animate-menu-in rounded-2xl bg-ink-900/95 p-4 shadow-card backdrop-blur-xl"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={onClose}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    active === item.id
                      ? 'bg-electric/10 text-snow'
                      : 'text-mist hover:bg-white/5 hover:text-snow'
                  }`}
                >
                  {item.label}
                  {active === item.id && (
                    <span className="size-1.5 rounded-full bg-cyanic" aria-hidden="true" />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-3 border-t border-white/8 pt-3">
          <ResumeButton className="w-full" />
        </div>
      </div>
    </div>
  )
}
