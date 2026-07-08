import { motion } from 'framer-motion'
import type { MouseEvent } from 'react'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { services } from '../../data/content'
import { fadeUp, stagger } from '../../lib/motion'

function spotlight(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function Services() {
  return (
    <Section id="services">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Services"
          title="Everything you need to ship."
          intro="Nine disciplines, one senior team. We take a problem end to end — from architecture to production."
        />
      </div>

      <motion.div
        variants={stagger(0.06)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {services.map((s) => (
          <motion.article
            key={s.title}
            variants={fadeUp}
            onMouseMove={spotlight}
            className="card spotlight group p-6"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-line)] bg-[var(--color-elevated)] text-[var(--color-accent-soft)] transition-colors duration-500 group-hover:border-[var(--color-accent)]/40 group-hover:text-[var(--color-accent)]">
                <Icon name={s.icon} />
              </span>
              <h3 className="text-base font-medium text-[var(--color-ink)]">{s.title}</h3>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">{s.blurb}</p>

            <ul className="mt-5 flex flex-wrap gap-1.5">
              {s.points.map((p) => (
                <li
                  key={p}
                  className="rounded-full border border-[var(--color-line)] bg-white/[0.015] px-2.5 py-1 font-mono text-[0.68rem] text-[var(--color-faint)]"
                >
                  {p}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  )
}
