import { BadgeCheck, ExternalLink } from 'lucide-react'
import { certifications } from '../data/certifications'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

/** Hidden entirely (section + nav link) until verified entries exist. */
export function Certifications() {
  if (certifications.length === 0) return null

  return (
    <section id="certifications" className="section-pad">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Credentials"
          title="Certifications & Achievements"
          description="Verified learning milestones and technical activities."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certification, index) => (
            <Reveal key={certification.title} delay={index * 70}>
              <div className="panel h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyanic/35">
                <BadgeCheck className="size-6 text-cyanic" aria-hidden="true" />
                <h3 className="mt-4 font-display text-base font-semibold text-snow">
                  {certification.title}
                </h3>
                <p className="mt-1 text-sm text-mist">
                  {certification.issuer} · {certification.date}
                </p>
                {certification.description && (
                  <p className="mt-3 text-sm leading-relaxed text-mist">{certification.description}</p>
                )}
                {certification.url && (
                  <a
                    href={certification.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-cyanic transition-colors hover:text-snow"
                  >
                    Verify credential
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
