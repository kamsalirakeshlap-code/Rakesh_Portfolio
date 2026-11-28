import { Reveal } from './Reveal'

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  index: string
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}) {
  return (
    <Reveal className={align === 'center' ? 'text-center' : ''}>
      <p className="eyebrow">
        {index} · {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-snow sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed text-mist ${align === 'center' ? 'mx-auto' : ''}`}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
