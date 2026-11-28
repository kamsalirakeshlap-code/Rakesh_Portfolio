import { Award, Building2, CalendarDays, MapPin } from 'lucide-react'
import { education } from '../data/education'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

export function Education() {
  return (
    <section id="education" className="section-pad">
      <div className="container-x">
        <SectionHeading index="04" eyebrow="Education" title="Education" />

        <div className="mt-12 space-y-10">
          {education.map((entry, index) => (
            <Reveal key={index} delay={100}>
              <div className="relative pl-8 sm:pl-10">
                {/* Timeline marker */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1 grid size-6 place-items-center rounded-full border border-electric/40 bg-ink-900"
                >
                  <span className="size-2 rounded-full bg-linear-to-r from-electric to-violux" />
                </span>
                <span
                  aria-hidden="true"
                  className="absolute left-3 top-8 h-[calc(100%-1.5rem)] w-px bg-linear-to-b from-electric/40 to-transparent"
                />

                <div className="panel rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-snow">
                        {entry.degree} · {entry.branch}
                      </h3>
                      <p className="mt-1.5 flex items-center gap-2 text-mist">
                        <Building2 className="size-4 shrink-0 text-electric" aria-hidden="true" />
                        {entry.college}
                      </p>
                    </div>
                    <span className="chip text-cyanic">
                      <CalendarDays className="size-3.5" aria-hidden="true" />
                      Class of {entry.graduationYear}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist">
                    <span className="flex items-center gap-2">
                      <MapPin className="size-4 shrink-0 text-electric" aria-hidden="true" />
                      {entry.location}
                    </span>
                    {entry.startYear && (
                      <span className="flex items-center gap-2">
                        <CalendarDays className="size-4 shrink-0 text-electric" aria-hidden="true" />
                        {entry.startYear} — {entry.graduationYear}
                      </span>
                    )}
                    {entry.cgpa && (
                      <span className="flex items-center gap-2">
                        <Award className="size-4 shrink-0 text-cyanic" aria-hidden="true" />
                        CGPA: {entry.cgpa}
                      </span>
                    )}
                  </div>

                  {entry.coursework && entry.coursework.length > 0 && (
                    <div className="mt-6 border-t border-white/8 pt-5">
                      <p className="text-sm font-semibold text-snow">Relevant coursework</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {entry.coursework.map((course) => (
                          <li key={course} className="chip">
                            {course}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {entry.achievements && entry.achievements.length > 0 && (
                    <div className="mt-6 border-t border-white/8 pt-5">
                      <p className="text-sm font-semibold text-snow">Academic achievements</p>
                      <ul className="mt-3 space-y-2 text-sm text-mist">
                        {entry.achievements.map((achievement) => (
                          <li key={achievement} className="flex items-start gap-2">
                            <Award className="mt-0.5 size-4 shrink-0 text-cyanic" aria-hidden="true" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
