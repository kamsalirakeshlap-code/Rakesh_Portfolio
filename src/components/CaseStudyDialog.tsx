import { useEffect, type ReactNode, type RefObject } from 'react'
import { ChevronRight, ExternalLink, Github, Info, X } from 'lucide-react'
import type { Project } from '../data/types'
import { TechIcon, techLabel } from './TechIcon'

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-6">
      <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-snow/90">{title}</h4>
      <div className="mt-2.5 text-sm leading-relaxed text-mist">{children}</div>
    </div>
  )
}

/**
 * Accessible native <dialog>: built-in focus trap + Escape handling.
 * Renders only honest, supplied content — empty fields are simply omitted.
 */
export function CaseStudyDialog({
  project,
  dialogRef,
}: {
  project: Project
  dialogRef: RefObject<HTMLDialogElement | null>
}) {
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const onClose = () => {
      document.body.style.overflow = ''
    }
    dialog.addEventListener('close', onClose)
    return () => dialog.removeEventListener('close', onClose)
  }, [dialogRef])

  const mlEntries = Object.entries(project.ml ?? {}).filter(([, value]) => Boolean(value))
  const hasLinks = Boolean(project.github || project.demo)

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`case-${project.id}-title`}
      className="case-dialog panel m-auto max-h-[85vh] w-[min(92vw,44rem)] overflow-y-auto rounded-2xl bg-ink-900/95 p-0 text-snow shadow-card backdrop-blur-xl"
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close()
      }}
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Case study</p>
            <h3 id={`case-${project.id}-title`} className="mt-2 font-display text-2xl font-bold text-snow">
              {project.name}
            </h3>
            <p className="mt-1 text-sm text-mist">{project.tagline}</p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="btn btn-ghost btn-sm shrink-0"
            aria-label="Close case study"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        {project.status === 'template' && (
          <p className="mt-4 rounded-xl border border-electric/20 bg-electric/8 px-4 py-3 text-sm text-mist">
            This case study is being finalized — verified details, code links, and results will be
            published here.
          </p>
        )}

        <Block title="Overview">
          <p>{project.description}</p>
        </Block>

        {project.problem && (
          <Block title="Problem">
            <p>{project.problem}</p>
          </Block>
        )}

        {project.features.length > 0 && (
          <Block title={project.status === 'verified' ? 'Key features' : 'Feature scope'}>
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <ChevronRight className="mt-0.5 size-4 shrink-0 text-cyanic" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </Block>
        )}

        {project.contribution && (
          <Block title="My contribution">
            <p>{project.contribution}</p>
          </Block>
        )}

        {mlEntries.length > 0 && (
          <Block title="Methodology">
            <dl className="space-y-3">
              {mlEntries.map(([key, value]) => (
                <div key={key}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-cyanic">{key}</dt>
                  <dd className="mt-1">{value}</dd>
                </div>
              ))}
            </dl>
          </Block>
        )}

        {project.note && (
          <p className="mt-5 flex items-start gap-2 rounded-xl border border-violux/25 bg-violux/8 px-4 py-3 text-sm text-mist">
            <Info className="mt-0.5 size-4 shrink-0 text-violux" aria-hidden="true" />
            {project.note}
          </p>
        )}

        <Block title="Technologies">
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <li key={tech} className="chip">
                <TechIcon tech={tech} className="size-3.5 text-cyanic/90" />
                {techLabel(tech)}
              </li>
            ))}
          </ul>
        </Block>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/8 pt-5">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              <Github className="size-4" aria-hidden="true" />
              View Code
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <ExternalLink className="size-4" aria-hidden="true" />
              Live Demo
            </a>
          )}
          {!hasLinks && (
            <p className="text-sm text-mist/80">Repository and demo links will be added here.</p>
          )}
        </div>
      </div>
    </dialog>
  )
}
