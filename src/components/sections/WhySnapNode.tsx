import { motion } from 'framer-motion'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import { whyPoints } from '../../data/content'
import { fadeUp, stagger } from '../../lib/motion'

export default function WhySnapNode() {
  return (
    <Section id="why">
      <SectionHeading
        eyebrow="Why SnapNode"
        title="Evidence, not adjectives."
        intro="We won’t tell you we’re passionate. Here’s how we actually work."
      />

      <motion.div
        variants={stagger(0.06)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {whyPoints.map((p, i) => (
          <motion.div
            key={p.title}
            variants={fadeUp}
            className={`card group p-6 ${i === 0 ? 'lg:col-span-2' : ''}`}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-medium text-[var(--color-ink)]">{p.title}</h3>
              <span className="font-mono text-xs text-[var(--color-faint)]">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--color-muted)]">{p.body}</p>
            <div className="mt-5 flex items-center gap-1.5 text-[var(--color-accent-soft)] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <Icon name="check" className="h-4 w-4" />
              <span className="font-mono text-[0.68rem] uppercase tracking-wider">Standard practice</span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
