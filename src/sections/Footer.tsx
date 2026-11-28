import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { site } from '../data/config'
import { navItems } from '../data/navigation'
import { Logo } from '../components/Logo'

export function Footer() {
  const year = new Date().getFullYear()

  const backToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <footer className="border-t border-white/8 bg-ink-900/40">
      <div className="container-x py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mist">{site.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-sm font-semibold text-snow">Navigate</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-sm text-mist transition-colors hover:text-cyanic">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-semibold text-snow">Connect</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-cyanic"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Email
                </a>
              </li>
              {site.socials.github && (
                <li>
                  <a
                    href={site.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-cyanic"
                  >
                    <Github className="size-4" aria-hidden="true" />
                    GitHub
                  </a>
                </li>
              )}
              {site.socials.linkedin && (
                <li>
                  <a
                    href={site.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-cyanic"
                  >
                    <Linkedin className="size-4" aria-hidden="true" />
                    LinkedIn
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-6">
          <p className="text-xs text-mist/80">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="text-xs text-mist/80">Designed &amp; built with React + TypeScript</p>
          <button type="button" onClick={backToTop} className="btn btn-outline btn-sm" aria-label="Back to top">
            <ArrowUp className="size-4" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
