import { Code2 } from 'lucide-react'
import { site } from '../data/config'

export function Logo({ withName = true }: { withName?: boolean }) {
  return (
    <a href="#home" className="group flex items-center gap-2.5" aria-label={`${site.name} — back to top`}>
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-linear-to-br from-electric to-violux shadow-glow-blue transition-transform duration-300 group-hover:scale-105">
        <Code2 className="size-4.5 text-ink-950" strokeWidth={2.6} aria-hidden="true" />
      </span>
      {withName && (
        <span className="font-display text-[0.95rem] font-semibold tracking-tight text-snow">
          {site.name}
        </span>
      )}
    </a>
  )
}
