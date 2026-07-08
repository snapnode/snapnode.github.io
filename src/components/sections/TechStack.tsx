import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { techGroups } from '../../data/content'

type Item = { name: string; group: string }

export default function TechStack() {
  const groups = techGroups.map((g) => g.label)
  const [active, setActive] = useState<string>('All')

  const all: Item[] = useMemo(
    () => techGroups.flatMap((g) => g.items.map((name) => ({ name, group: g.label }))),
    [],
  )

  const isOn = (item: Item) => active === 'All' || item.group === active

  return (
    <Section id="stack">
      <SectionHeading
        eyebrow="Technology Stack"
        title="The tools behind the work."
        intro="Chosen for the problem, proven at scale. Filter by discipline to see what we reach for."
        align="center"
      />

      {/* Filter */}
      <div className="mt-12 flex flex-wrap justify-center gap-2">
        {['All', ...groups].map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setActive(g)}
            className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
              active === g ? 'text-white' : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
            }`}
          >
            {active === g && (
              <motion.span
                layoutId="tech-pill"
                className="absolute inset-0 rounded-full bg-[var(--color-accent)]"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">{g}</span>
          </button>
        ))}
      </div>

      {/* Cloud */}
      <div className="relative mx-auto mt-12 max-w-4xl">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--accent-glow), transparent 70%)' }}
        />
        <motion.ul layout className="relative flex flex-wrap justify-center gap-3">
          {all.map((item) => {
            const on = isOn(item)
            return (
              <motion.li
                layout
                key={item.name}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                animate={{
                  opacity: on ? 1 : 0.28,
                  scale: on ? 1 : 0.94,
                }}
                className={`rounded-full border px-4 py-2.5 text-sm backdrop-blur transition-colors ${
                  on
                    ? 'border-[var(--color-accent)]/40 bg-[var(--color-accent)]/[0.08] text-[var(--color-ink)]'
                    : 'border-[var(--color-line)] bg-white/[0.01] text-[var(--color-faint)]'
                }`}
              >
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full align-middle bg-[var(--color-accent)]" />
                {item.name}
              </motion.li>
            )
          })}
        </motion.ul>
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={active}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
          className="mt-10 text-center font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-faint)]"
        >
          {active === 'All'
            ? `${all.length} technologies · production-grade`
            : `${techGroups.find((g) => g.label === active)?.items.length} tools · ${active}`}
        </motion.p>
      </AnimatePresence>
    </Section>
  )
}
