import { motion } from 'framer-motion'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { testimonials } from '../../data/content'
import { fadeUp, stagger } from '../../lib/motion'

export default function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeading
        eyebrow="Testimonials"
        title="What partners say."
        intro="Tied to the work in Featured Work — the outcomes clients felt, in their words."
      />

      <motion.div
        variants={stagger(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mt-14 grid gap-4 lg:grid-cols-3"
      >
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.company}
            variants={fadeUp}
            className={`card flex flex-col p-7 ${i === 0 ? 'lg:row-span-1' : ''}`}
          >
            <span
              aria-hidden
              className="font-serif text-5xl leading-none text-[var(--color-accent)]/40"
            >
              &ldquo;
            </span>
            <blockquote className="mt-2 flex-1 text-[0.98rem] leading-relaxed text-[var(--color-ink)]/90">
              {t.quote}
            </blockquote>
            <figcaption className="mt-6 border-t border-[var(--color-line)] pt-5">
              <div className="text-sm font-medium text-[var(--color-ink)]">{t.name}</div>
              <div className="mt-0.5 text-sm text-[var(--color-muted)]">{t.company}</div>
              <div className="mt-2 inline-block rounded-full border border-[var(--color-line)] px-2.5 py-1 font-mono text-[0.65rem] text-[var(--color-faint)]">
                {t.project}
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>

      <p className="mt-6 text-center font-mono text-[0.68rem] text-[var(--color-faint)]">
        Representative feedback based on delivered engagements.
      </p>
    </Section>
  )
}
