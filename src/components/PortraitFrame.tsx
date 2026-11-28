import { useState } from 'react'
import { Code2, GraduationCap } from 'lucide-react'
import { site } from '../data/config'
import { PortraitPlaceholder } from './PortraitPlaceholder'

/**
 * THE defining hero element: a large floating portrait with layered
 * blue→violet ambient light, a slow orbital ring, restrained particles,
 * and a gentle 7s vertical float. The photo itself is never distorted:
 * object-fit: cover + configurable object-position, fixed 4:5 aspect.
 */
export function PortraitFrame() {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')

  return (
    <div className="relative mx-auto w-full max-w-105" data-testid="portrait-frame">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-10 animate-glow rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, rgb(14 165 255 / 0.30), rgb(139 92 246 / 0.18) 55%, transparent 78%)',
        }}
      />

      {/* Orbital ring — square wrapper keeps the circle perfectly round */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 aspect-square w-[118%] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="relative h-full w-full animate-orbit rounded-full border border-dashed border-white/10">
          <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyanic shadow-glow-blue" />
        </div>
      </div>

      {/* Restrained light particles */}
      <span aria-hidden="true" className="absolute -left-8 top-1/4 size-1.5 animate-float rounded-full bg-electric/60" />
      <span aria-hidden="true" className="absolute -right-6 top-10 size-1 animate-float-slow rounded-full bg-violux/60" />
      <span aria-hidden="true" className="absolute -right-10 bottom-1/4 size-2 animate-float rounded-full bg-cyanic/40" />

      {/* Floating frame */}
      <div className="relative animate-float">
        <div className="rounded-[2rem] bg-linear-to-br from-electric/60 via-white/10 to-violux/60 p-px shadow-card">
          <div className="relative aspect-4/5 overflow-hidden rounded-[calc(2rem-1px)] bg-ink-900">
            {state !== 'ready' && <PortraitPlaceholder />}
            <img
              src={site.photo.src}
              alt={site.photo.alt}
              width={880}
              height={1100}
              fetchPriority="high"
              decoding="async"
              onLoad={() => setState('ready')}
              onError={() => setState('error')}
              data-testid="portrait-image"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                state === 'ready' ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ objectPosition: site.photo.objectPosition }}
            />
            {/* Soft bottom blend into the dark background (face area untouched) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-ink-950/45 to-transparent"
            />
          </div>
        </div>

        {/* Decorative code chip */}
        <div
          aria-hidden="true"
          className="panel absolute -left-5 top-10 hidden animate-float-slow items-center gap-2 rounded-xl bg-ink-900/90 px-3.5 py-2 backdrop-blur-md sm:flex"
        >
          <Code2 className="size-4 text-electric" />
          <span className="font-mono text-xs text-cyanic">dev</span>
        </div>

        {/* Real, honest info chip */}
        <div className="panel absolute -right-3 bottom-12 flex animate-float-slow items-center gap-2 rounded-xl bg-ink-900/90 px-3 py-2 backdrop-blur-md sm:-right-6">
          <GraduationCap className="size-4 text-violux" aria-hidden="true" />
          <span className="text-xs font-semibold text-snow">{site.degree} Student</span>
        </div>

        {/* Small gradient orb */}
        <span
          aria-hidden="true"
          className="absolute -right-4 -top-4 size-5 rounded-full bg-linear-to-br from-cyanic to-violux opacity-80 blur-[1px]"
        />
      </div>
    </div>
  )
}
