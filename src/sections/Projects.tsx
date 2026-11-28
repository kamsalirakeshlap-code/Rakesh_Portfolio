import { useState } from 'react'
import { projectFilters, projects } from '../data/projects'
import type { ProjectCategory } from '../data/types'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ProjectCard } from '../components/ProjectCard'

type Filter = (typeof projectFilters)[number]

export function Projects() {
  const [filter, setFilter] = useState<Filter>('All')

  const visible =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.categories.includes(filter as ProjectCategory))

  return (
    <section id="projects" className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -right-56 top-1/4 size-[28rem] rounded-full bg-violux/6 blur-[120px]"
      />
      <div className="container-x relative">
        <SectionHeading
          index="03"
          eyebrow="Work"
          title="Featured Projects"
          description="Things I'm building and studying — each case study explains the problem, the approach, and my contribution."
        />

        <Reveal delay={100}>
          <div role="group" aria-label="Filter projects by category" className="mt-8 flex flex-wrap gap-2">
            {projectFilters.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={filter === option}
                onClick={() => setFilter(option)}
                data-testid={`filter-${option}`}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  filter === option
                    ? 'border-electric/50 bg-electric/15 text-snow shadow-glow-blue'
                    : 'border-white/10 bg-white/3 text-mist hover:border-white/25 hover:text-snow'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3" data-testid="projects-grid">
          {visible.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {visible.length === 0 && (
          <p className="mt-10 text-mist">No projects in this category yet — check back soon.</p>
        )}
      </div>
    </section>
  )
}
