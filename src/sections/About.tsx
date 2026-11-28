import { BookOpen, Building2, GraduationCap, MapPin, Sparkles, Target, type LucideIcon } from 'lucide-react'
import { site } from '../data/config'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

function FactRow({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  // dl > div > (dt, dd) keeps definition-list semantics valid for assistive tech.
  return (
    <div className="grid grid-cols-[auto_1fr] gap-x-3">
      <span
        aria-hidden="true"
        className="row-span-2 grid size-9 shrink-0 place-items-center rounded-lg border border-white/8 bg-white/4"
      >
        <Icon className="size-4 text-electric" />
      </span>
      <dt className="text-xs uppercase tracking-wider text-mist/80">{label}</dt>
      <dd className="mt-0.5 text-sm font-medium text-snow">{value}</dd>
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-x">
        <SectionHeading index="01" eyebrow="About" title="About Me" />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <Reveal delay={100}>
            <div className="space-y-5">
              {site.about.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-base leading-relaxed text-mist sm:text-[1.05rem]">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-cyanic/25 bg-cyanic/8 px-4 py-2 text-sm font-medium text-cyanic">
              <Sparkles className="size-4" aria-hidden="true" />
              Open to internships &amp; entry-level roles
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="panel rounded-2xl p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-snow">At a glance</h3>
              <dl className="mt-5 space-y-4">
                <FactRow icon={GraduationCap} label="Degree" value={site.degree} />
                <FactRow icon={BookOpen} label="Branch" value={site.branch} />
                <FactRow icon={Building2} label="College" value={site.college} />
                <FactRow icon={MapPin} label="Location" value={site.location} />
              </dl>
              <div className="mt-6 border-t border-white/8 pt-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-snow">
                  <Target className="size-4 text-electric" aria-hidden="true" />
                  Current focus
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {site.about.focus.map((focus) => (
                    <li key={focus} className="chip">
                      {focus}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
