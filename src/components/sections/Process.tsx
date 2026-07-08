import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Section from '../ui/Section'
import SectionHeading from '../ui/SectionHeading'
import { processSteps } from '../../data/content'
import { easeExpo } from '../../lib/motion'

export default function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 65%', 'end 60%'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <Section id="process">
      <SectionHeading
        eyebrow="Our Process"
        title="Five steps. No surprises."
        intro="A clear path from first conversation to a system that scales with you."
      />

      <div ref={ref} className="relative mt-16 pl-8 sm:pl-0">
        {/* rail (mobile: left / desktop: center) */}
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[var(--color-line)] sm:left-1/2 sm:-translate-x-1/2" />
        <motion.div
          style={{ scaleY: lineScale }}
          className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-[var(--color-accent-soft)] via-[var(--color-accent)] to-[var(--color-accent-deep)] sm:left-1/2 sm:-translate-x-1/2"
        />

        <ol className="space-y-12 sm:space-y-20">
          {processSteps.map((step, i) => {
            const left = i % 2 === 0
            return (
              <li key={step.n} className="relative sm:grid sm:grid-cols-2 sm:gap-16">
                {/* node */}
                <span className="absolute left-[-1px] top-1.5 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center sm:left-1/2">
                  <span className="absolute h-4 w-4 rounded-full bg-[var(--color-accent)]/25" />
                  <span className="h-2 w-2 rounded-full bg-[var(--color-accent)] ring-4 ring-[var(--color-void)]" />
                </span>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, ease: easeExpo }}
                  className={`pl-8 sm:pl-0 ${
                    left ? 'sm:col-start-1 sm:text-right' : 'sm:col-start-2'
                  }`}
                >
                  <span className="font-mono text-sm text-[var(--color-accent-soft)]">{step.n}</span>
                  <h3 className="mt-2 text-2xl font-semibold text-[var(--color-ink)]">{step.title}</h3>
                  <p
                    className={`mt-3 leading-relaxed text-[var(--color-muted)] ${
                      left ? 'sm:ml-auto' : ''
                    } max-w-sm`}
                  >
                    {step.body}
                  </p>
                </motion.div>
              </li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
