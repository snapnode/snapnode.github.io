import { motion } from 'framer-motion'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { caseStudies, capabilities, type CaseStudy } from '../../data/content'
import { fadeUp, stagger } from '../../lib/motion'

/** Abstract, animated product mockup — no screenshots, pure vector. */
function Mockup({ study, index }: { study: CaseStudy; index: number }) {
  const rows = [72, 54, 88, 40, 66]
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)]">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
      <div
        className="absolute -inset-8 opacity-40 blur-3xl"
        style={{ background: `radial-gradient(40% 40% at 70% 20%, ${study.accent}55, transparent 70%)` }}
      />
      {/* window chrome */}
      <div className="relative flex items-center gap-1.5 border-b border-[var(--color-line)] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/70" />
        <span className="ml-3 font-mono text-[0.62rem] text-[var(--color-faint)]">
          {study.id}.snapnode.app
        </span>
      </div>

      <div className="relative grid grid-cols-[1fr_1.6fr] gap-3 p-4">
        {/* sidebar */}
        <div className="space-y-2">
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="flex items-center gap-2"
            >
              <span
                className="h-4 w-4 rounded"
                style={{ background: i === 0 ? study.accent : 'var(--color-elevated)' }}
              />
              <span className="h-2 flex-1 rounded-full bg-[var(--color-elevated)]" />
            </motion.div>
          ))}
        </div>

        {/* main panel: animated bars */}
        <div className="rounded-lg border border-[var(--color-line)] bg-white/[0.015] p-3">
          <div className="mb-3 flex items-end gap-1.5">
            {rows.map((hgt, i) => (
              <motion.span
                key={i}
                initial={{ height: 4 }}
                whileInView={{ height: hgt }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.09, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="w-full rounded-t"
                style={{ background: i === index % 5 ? study.accent : 'var(--color-elevated)' }}
              />
            ))}
          </div>
          <div className="space-y-1.5">
            <span className="block h-1.5 w-3/4 rounded-full bg-[var(--color-elevated)]" />
            <span className="block h-1.5 w-1/2 rounded-full bg-[var(--color-elevated)]" />
          </div>
        </div>
      </div>
    </div>
  )
}

function CaseCard({ study, index }: { study: CaseStudy; index: number }) {
  const flip = index % 2 === 1
  return (
    <Reveal className="card group overflow-hidden p-6 sm:p-8">
      <div className={`grid items-center gap-8 lg:grid-cols-2 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <Mockup study={study} index={index} />

        <div>
          <div className="flex items-center gap-3 font-mono text-[0.7rem] text-[var(--color-faint)]">
            <span className="rounded-full border border-[var(--color-line)] px-2.5 py-1">{study.sector}</span>
            <span>{study.year}</span>
          </div>

          <h3 className="mt-5 text-2xl font-semibold text-[var(--color-ink)]">{study.client}</h3>
          <p className="mt-1 text-[var(--color-accent-soft)]">{study.title}</p>
          <p className="mt-4 leading-relaxed text-[var(--color-muted)]">{study.summary}</p>

          <dl className="mt-6 space-y-4">
            {[
              { k: 'Challenge', v: study.challenge },
              { k: 'Solution', v: study.solution },
            ].map((row) => (
              <div key={row.k} className="border-l border-[var(--color-line)] pl-4">
                <dt className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-[var(--color-faint)]">
                  {row.k}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">{row.v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-line)]">
            {study.impact.map((m) => (
              <div key={m.label} className="bg-[var(--color-panel)] p-3.5">
                <div className="text-xl font-semibold text-[var(--color-ink)]">{m.value}</div>
                <div className="mt-0.5 text-[0.68rem] leading-tight text-[var(--color-faint)]">{m.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {study.stack.map((t) => (
              <span
                key={t}
                className="rounded-full border border-[var(--color-line)] px-2.5 py-1 font-mono text-[0.68rem] text-[var(--color-faint)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function FeaturedWork() {
  return (
    <Section id="work">
      <SectionHeading
        eyebrow="Featured Work"
        title="Software that moved the number."
        intro="Not screenshots — case studies. Real systems we designed, built, and shipped to production."
      />

      <div className="mt-14 space-y-6">
        {caseStudies.map((study, i) => (
          <CaseCard key={study.id} study={study} index={i} />
        ))}
      </div>

      {/* Outsourcing / capabilities */}
      <div className="mt-24">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Capabilities</span>
              <h3 className="display mt-4 text-3xl text-gradient sm:text-4xl">
                AI · ML · Web · Security outsourcing
              </h3>
            </div>
          </div>
          <p className="mt-4 max-w-xl text-[var(--color-muted)]">
            Extend your team with senior engineers. Here’s what we’ve delivered — not just a list of
            technologies.
          </p>
        </Reveal>

        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          {capabilities.map((c) => (
            <motion.article key={c.title} variants={fadeUp} className="card group flex flex-col p-6">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-medium text-[var(--color-ink)]">{c.title}</h4>
                <Icon
                  name="arrowUpRight"
                  className="h-4 w-4 text-[var(--color-faint)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-accent)]"
                />
              </div>
              <p className="mt-2 text-sm text-[var(--color-muted)]">{c.blurb}</p>
              <p className="mt-4 rounded-xl border border-[var(--color-line)] bg-white/[0.015] p-3.5 text-sm leading-relaxed text-[var(--color-muted)]">
                <span className="mr-1.5 font-mono text-[0.65rem] uppercase tracking-wider text-[var(--color-accent-soft)]">
                  Delivered
                </span>
                {c.delivered}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {c.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-[var(--color-line)] px-2.5 py-1 font-mono text-[0.68rem] text-[var(--color-faint)]"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </Section>
  )
}
