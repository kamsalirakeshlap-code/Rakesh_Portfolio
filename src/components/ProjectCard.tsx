import { useRef } from 'react'
import { BookOpen, ExternalLink, Github } from 'lucide-react'
import type { Project } from '../data/types'
import { Reveal } from './Reveal'
import { ProjectCover } from './ProjectCover'
import { CaseStudyDialog } from './CaseStudyDialog'
import { TechIcon, techLabel } from './TechIcon'

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const openCaseStudy = () => {
    dialogRef.current?.showModal()
    document.body.style.overflow = 'hidden'
  }

  return (
    <Reveal delay={index * 80} className="h-full">
      <article className="panel group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/35 hover:shadow-card">
        <div className="relative aspect-16/10 overflow-hidden">
          <ProjectCover kind={project.cover} accent={project.accent} id={project.id} />
          {project.status === 'template' && (
            <span className="absolute right-3 top-3 rounded-full border border-white/12 bg-ink-950/75 px-2.5 py-1 text-[10.5px] font-medium text-mist backdrop-blur-sm">
              Case study soon
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-cyanic/90">
            {project.categories.join(' · ')}
          </p>
          <h3 className="mt-2 font-display text-lg font-semibold text-snow">{project.name}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-mist">{project.description}</p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((tech) => (
              <li key={tech} className="chip px-2 py-0.5 text-[11px]">
                <TechIcon tech={tech} className="size-3 text-cyanic/80" />
                {techLabel(tech)}
              </li>
            ))}
            {project.tech.length > 4 && (
              <li className="chip px-2 py-0.5 text-[11px]">+{project.tech.length - 4}</li>
            )}
          </ul>

          <div className="mt-auto flex items-center gap-2 pt-5">
            <button
              type="button"
              onClick={openCaseStudy}
              className="btn btn-outline btn-sm"
              data-testid={`case-study-${project.id}`}
            >
              <BookOpen className="size-4" aria-hidden="true" />
              Case Study
            </button>
            <div className="ml-auto flex items-center gap-1">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm px-2"
                  aria-label={`${project.name} source code on GitHub`}
                >
                  <Github className="size-4.5" aria-hidden="true" />
                </a>
              ) : (
                <span
                  className="grid size-9 place-items-center text-mist/40"
                  title="GitHub link coming soon"
                >
                  <Github className="size-4.5" aria-hidden="true" />
                  <span className="sr-only">GitHub link coming soon</span>
                </span>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm px-2"
                  aria-label={`${project.name} live demo`}
                >
                  <ExternalLink className="size-4.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>

      <CaseStudyDialog project={project} dialogRef={dialogRef} />
    </Reveal>
  )
}
