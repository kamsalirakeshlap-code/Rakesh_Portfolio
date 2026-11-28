import {
  BrainCircuit,
  Code2,
  Database,
  MonitorSmartphone,
  Server,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { skillCategories } from '../data/skills'
import type { SkillCategoryIcon } from '../data/types'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { TechIcon } from '../components/TechIcon'

const categoryIcons: Record<SkillCategoryIcon, LucideIcon> = {
  code: Code2,
  frontend: MonitorSmartphone,
  backend: Server,
  database: Database,
  ai: BrainCircuit,
  tools: Wrench,
}

export function Skills() {
  return (
    <section id="skills" className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -left-56 top-1/3 size-[28rem] rounded-full bg-electric/6 blur-[120px]"
      />
      <div className="container-x relative">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="Technical Skills"
          description="The technologies I work with, grouped by where they fit in the stack — no inflated percentages, just an honest toolkit."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[category.icon]
            return (
              <Reveal key={category.id} delay={index * 70}>
                <div className="panel group h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-electric/35 hover:shadow-glow-blue">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-linear-to-br from-electric/18 to-violux/18 text-cyanic">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-base font-semibold text-snow">{category.title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <li key={skill.name} className="chip transition-colors duration-300 group-hover:border-white/15">
                        {skill.tech && <TechIcon tech={skill.tech} className="size-3.5 text-cyanic/90" />}
                        {skill.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
