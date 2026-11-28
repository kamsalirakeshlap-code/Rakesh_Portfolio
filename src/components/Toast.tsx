import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react'

type Tone = 'info' | 'success' | 'error'

interface ToastItem {
  id: number
  message: string
  tone: Tone
}

type PushFn = (message: string, tone?: Tone) => void

const ToastContext = createContext<PushFn>(() => {})

export function useToast(): PushFn {
  return useContext(ToastContext)
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const push = useCallback<PushFn>((message, tone = 'info') => {
    const id = Date.now() + Math.random()
    setToasts((current) => [...current.slice(-2), { id, message, tone }])
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id))
    }, 5200)
  }, [])

  return (
    <ToastContext.Provider value={push}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-5 z-[90] flex flex-col items-center gap-2 px-4"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className="panel pointer-events-auto flex max-w-md items-start gap-2.5 rounded-xl bg-ink-900/95 px-4 py-3 text-sm text-snow shadow-card backdrop-blur-xl"
          >
            {toast.tone === 'success' ? (
              <CheckCircle2 className="size-4.5 shrink-0 text-cyanic" aria-hidden="true" />
            ) : toast.tone === 'error' ? (
              <AlertTriangle className="size-4.5 shrink-0 text-amber-400" aria-hidden="true" />
            ) : (
              <Info className="size-4.5 shrink-0 text-electric" aria-hidden="true" />
            )}
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
