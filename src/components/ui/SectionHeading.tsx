import type { ReactNode } from 'react'
import Reveal from './Reveal'

type Props = {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
}

export default function SectionHeading({ eyebrow, title, intro, align = 'left' }: Props) {
  const centered = align === 'center'
  return (
    <div className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <Reveal>
        <span className={`eyebrow ${centered ? 'justify-center' : ''}`}>{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="display mt-5 text-4xl text-gradient sm:text-5xl">{title}</h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.12}>
          <p className="mt-5 text-lg leading-relaxed text-[var(--color-muted)]">{intro}</p>
        </Reveal>
      )}
    </div>
  )
}
