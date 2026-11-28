import { ArrowUpRight, Copy, Github, Linkedin, Mail, type LucideIcon } from 'lucide-react'
import { site } from '../data/config'
import { certifications } from '../data/certifications'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ContactForm, contactFormEnabled } from '../components/ContactForm'
import { useToast } from '../components/Toast'

interface Channel {
  key: string
  label: string
  value: string
  href: string
  Icon: LucideIcon
  external: boolean
}

export function Contact() {
  const toast = useToast()
  const index = certifications.length > 0 ? '07' : '06'

  const channels: Channel[] = [
    { key: 'email', label: 'Email', value: site.email, href: `mailto:${site.email}`, Icon: Mail, external: false },
    ...(site.socials.linkedin
      ? [{
          key: 'linkedin',
          label: 'LinkedIn',
          value: site.socials.linkedin.replace(/^https?:\/\/(www\.)?/, ''),
          href: site.socials.linkedin,
          Icon: Linkedin,
          external: true,
        }]
      : []),
    ...(site.socials.github
      ? [{
          key: 'github',
          label: 'GitHub',
          value: site.socials.github.replace(/^https?:\/\/(www\.)?/, ''),
          href: site.socials.github,
          Icon: Github,
          external: true,
        }]
      : []),
  ]

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      toast('Email address copied to clipboard.', 'success')
    } catch {
      toast(`Could not copy automatically — the address is ${site.email}`, 'info')
    }
  }

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -left-56 bottom-0 size-[26rem] rounded-full bg-electric/6 blur-[120px]"
      />
      <div className="container-x relative">
        <SectionHeading
          index={index}
          eyebrow="Contact"
          title="Let's Connect"
          description="I'm open to internship opportunities, campus placements, collaborative projects, and conversations about software development."
          align="center"
        />

        <div
          className={`mx-auto mt-12 grid gap-6 ${
            contactFormEnabled ? 'max-w-5xl lg:grid-cols-2' : 'max-w-2xl'
          }`}
        >
          <Reveal delay={100} className="h-full">
            <div className="panel h-full rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-snow">Reach me directly</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Email is the fastest way to reach me.
              </p>

              <ul className="mt-6 space-y-3">
                {channels.map((channel) => (
                  <li key={channel.key} className="flex items-center gap-2">
                    <a
                      href={channel.href}
                      target={channel.external ? '_blank' : undefined}
                      rel={channel.external ? 'noopener noreferrer' : undefined}
                      className="group flex min-w-0 flex-1 items-center gap-3.5 rounded-xl border border-white/8 bg-white/3 p-4 transition-colors duration-300 hover:border-electric/40 hover:bg-electric/8"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-linear-to-br from-electric/18 to-violux/18 text-cyanic">
                        <channel.Icon className="size-4.5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs uppercase tracking-wider text-mist/80">
                          {channel.label}
                        </span>
                        <span className="block truncate text-sm font-medium text-snow">
                          {channel.value}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-4 shrink-0 text-mist/60 transition-colors group-hover:text-cyanic"
                        aria-hidden="true"
                      />
                    </a>
                    {channel.key === 'email' && (
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="btn btn-ghost btn-sm shrink-0 px-2.5"
                        aria-label="Copy email address"
                        title="Copy email address"
                      >
                        <Copy className="size-4" aria-hidden="true" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>

              {!site.socials.linkedin && !site.socials.github && (
                <p className="mt-4 text-xs text-mist/70">
                  LinkedIn and GitHub links will appear here once added.
                </p>
              )}
            </div>
          </Reveal>

          {contactFormEnabled && (
            <Reveal delay={200} className="h-full">
              <ContactForm />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
