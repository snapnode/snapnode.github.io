import { motion } from 'framer-motion'
import type { MouseEvent } from 'react'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { founders, type Founder } from '../../data/content'
import { fadeUp, stagger } from '../../lib/motion'

function spotlight(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}

function Avatar({ f }: { f: Founder }) {
  return (
    <div
      className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--color-line)]"
      style={{
        background: `linear-gradient(145deg, hsl(${f.hue} 70% 60% / 0.22), hsl(${f.hue} 70% 40% / 0.06))`,
      }}
    >
      {/* consistent headshot placeholder: monogram + node motif */}
      <span
        className="text-lg font-semibold tracking-tight"
        style={{ color: `hsl(${f.hue} 80% 78%)` }}
      >
        {f.initials}
      </span>
      <span
        className="absolute -bottom-3 -right-3 h-10 w-10 rounded-full opacity-40 blur-xl"
        style={{ background: `hsl(${f.hue} 80% 60%)` }}
      />
    </div>
  )
}

function FounderCard({ f }: { f: Founder }) {
  return (
    <motion.article
      variants={fadeUp}
      onMouseMove={spotlight}
      className="card spotlight group flex flex-col p-6"
    >
      <div className="flex items-center gap-4">
        <Avatar f={f} />
        <div>
          <h3 className="text-lg font-semibold text-[var(--color-ink)]">{f.name}</h3>
          <p className="mt-0.5 text-sm text-[var(--color-accent-soft)]">{f.role}</p>
        </div>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-[var(--color-muted)]">{f.bio}</p>

      <div className="mt-5">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--color-faint)]">
          Expertise
        </span>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {f.expertise.map((e) => (
            <li
              key={e}
              className="rounded-full border border-[var(--color-line)] px-2.5 py-1 text-[0.72rem] text-[var(--color-muted)]"
            >
              {e}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4">
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--color-faint)]">
          Favorite tech
        </span>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {f.tech.map((t) => (
            <li key={t} className="font-mono text-[0.72rem] text-[var(--color-accent-soft)]">
              {t}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-4 border-l border-[var(--color-line)] pl-3 text-sm italic leading-relaxed text-[var(--color-muted)]">
        “{f.enjoys}”
      </p>

      <div className="mt-6 flex gap-2 pt-1">
        <a
          href={f.github}
          target="_blank"
          rel="noreferrer"
          aria-label={`${f.name} on GitHub`}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[var(--color-line)] py-2.5 text-sm text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)]/40 hover:text-[var(--color-ink)]"
        >
          <Icon name="github" className="h-4 w-4" />
          GitHub
        </a>
        <a
          href={f.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label={`${f.name} on LinkedIn`}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[var(--color-line)] py-2.5 text-sm text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)]/40 hover:text-[var(--color-ink)]"
        >
          <Icon name="linkedin" className="h-4 w-4" />
          LinkedIn
        </a>
      </div>
    </motion.article>
  )
}

export default function Founders() {
  return (
    <Section id="founders">
      <SectionHeading
        eyebrow="Meet the Founders"
        title="The team you’re actually hiring."
        intro="Five senior engineers who’ve shipped in production. No account managers between you and the people building your software."
      />

      <motion.div
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {founders.map((f) => (
          <FounderCard key={f.name} f={f} />
        ))}

        {/* Join card */}
        <motion.div
          variants={fadeUp}
          className="card flex flex-col items-start justify-center border-dashed p-6"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-dashed border-[var(--color-line)] text-[var(--color-faint)]">
            <Icon name="spark" className="h-6 w-6" />
          </span>
          <h3 className="mt-5 text-lg font-semibold text-[var(--color-ink)]">Work with us</h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
            We partner with a small number of teams at a time. If quality matters to you, let’s talk.
          </p>
          <a
            href="#contact"
            className="mt-5 inline-flex items-center gap-1.5 text-sm text-[var(--color-accent-soft)] transition-colors hover:text-[var(--color-accent)]"
          >
            Start a conversation
            <Icon name="arrow" className="h-4 w-4" />
          </a>
        </motion.div>
      </motion.div>
    </Section>
  )
}
