import { ExternalLink, Github, Linkedin } from 'lucide-react'
import { site } from '../data/config'
import { certifications } from '../data/certifications'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { TechIcon } from '../components/TechIcon'

/** Compact coding-profile links. No invented stats — just real destinations. */
export function Profiles() {
  const profiles = [
    { key: 'github', label: 'GitHub', sub: 'Code & projects', url: site.socials.github, lucide: Github },
    { key: 'linkedin', label: 'LinkedIn', sub: 'Professional profile', url: site.socials.linkedin, lucide: Linkedin },
    { key: 'leetcode', label: 'LeetCode', sub: 'Problem solving', url: site.socials.leetcode, tech: 'leetcode' },
    { key: 'hackerrank', label: 'HackerRank', sub: 'Coding practice', url: site.socials.hackerrank, tech: 'hackerrank' },
  ]

  const index = certifications.length > 0 ? '06' : '05'

  return (
    <section id="profiles" className="section-pad">
      <div className="container-x">
        <SectionHeading
          index={index}
          eyebrow="Elsewhere"
          title="Coding Profiles"
          description="Where I write code, practice problem solving, and share my work."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profiles.map((profile, i) => {
            const icon = profile.lucide ? (
              <profile.lucide className="size-5" aria-hidden="true" />
            ) : (
              <TechIcon tech={profile.tech!} className="size-5" />
            )
            const inner = (
              <>
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-linear-to-br from-electric/18 to-violux/18 text-cyanic">
                  {icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-sm font-semibold text-snow">{profile.label}</span>
                  <span className="block truncate text-xs text-mist">
                    {profile.url ? profile.url.replace(/^https?:\/\/(www\.)?/, '') : 'Not linked yet'}
                  </span>
                </span>
                {profile.url && <ExternalLink className="size-4 shrink-0 text-mist/70" aria-hidden="true" />}
              </>
            )
            return (
              <Reveal key={profile.key} delay={i * 70} className="min-w-0">
                {profile.url ? (
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="panel flex items-center gap-3.5 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 hover:border-electric/35"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    className="panel flex items-center gap-3.5 rounded-2xl border-dashed p-4 opacity-75"
                    title={`Add your ${profile.label} URL in src/data/config.ts`}
                  >
                    {inner}
                  </div>
                )}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
