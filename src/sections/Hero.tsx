import { ArrowDown, ArrowUpRight, ChevronDown } from 'lucide-react'
import { site } from '../data/config'
import { Reveal } from '../components/Reveal'
import { ResumeButton } from '../components/ResumeButton'
import { TechIcon, techLabel } from '../components/TechIcon'
import { PortraitFrame } from '../components/PortraitFrame'

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      {/* Layered background: grid, blue light behind text, violet behind portrait */}
      <div aria-hidden="true" className="absolute inset-0">
        <div
          className="grid-bg absolute inset-0"
          style={{
            maskImage: 'radial-gradient(ellipse 90% 80% at 50% 20%, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 20%, black 30%, transparent 75%)',
          }}
        />
        <div className="absolute -left-48 top-1/4 size-[34rem] rounded-full bg-electric/12 blur-[130px]" />
        <div className="absolute -right-40 top-1/3 size-[30rem] rounded-full bg-violux/14 blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-ink-950" />
      </div>

      <div className="container-x relative grid items-center gap-14 pb-16 pt-28 lg:min-h-svh lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-20 lg:pt-30 xl:gap-16">
        {/* ── Left: introduction ── */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-electric/25 bg-electric/8 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyanic">
              <span className="size-1.5 animate-pulse-dot rounded-full bg-cyanic" aria-hidden="true" />
              {site.role}
            </span>
          </Reveal>

          <Reveal delay={90}>
            <p className="mt-6 font-display text-lg text-mist sm:text-xl">
              Hi, I&apos;m <span className="font-semibold text-snow">{site.name}</span>
            </p>
          </Reveal>

          <Reveal delay={160}>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.06] tracking-tight text-snow sm:text-5xl xl:text-[3.6rem]">
              {site.headline.before}
              <span className="text-gradient">{site.headline.highlight}</span>
              {site.headline.after}
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">{site.intro}</p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a href="#projects" className="btn btn-primary" data-testid="hero-projects-cta">
                Explore My Projects
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
              <ResumeButton />
            </div>
            <a
              href="#contact"
              className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-cyanic transition-colors hover:text-snow"
            >
              Let&apos;s Connect
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-10 border-t border-white/8 pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-mist/80">
                Core toolkit
              </p>
              <ul className="mt-3.5 flex flex-wrap items-center gap-4">
                {site.heroTech.map((tech) => (
                  <li key={tech}>
                    <span
                      className="flex items-center text-mist transition-colors duration-300 hover:text-cyanic"
                      title={techLabel(tech)}
                    >
                      <TechIcon tech={tech} className="size-5" />
                      <span className="sr-only">{techLabel(tech)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* ── Right: floating personal photograph ── */}
        <Reveal delay={200} className="w-full lg:justify-self-end">
          <PortraitFrame />
        </Reveal>
      </div>

      <a
        href="#about"
        aria-label="Scroll to the About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-mist/70 transition-colors hover:text-cyanic lg:block"
      >
        <ChevronDown className="size-5 animate-float" aria-hidden="true" />
      </a>
    </section>
  )
}
