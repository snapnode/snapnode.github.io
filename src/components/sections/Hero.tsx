import { motion } from 'framer-motion'
import { heroStats } from '../../data/content'
import { easeExpo } from '../../lib/motion'
import NodeField from '../backgrounds/NodeField'
import AnimatedCounter from '../ui/AnimatedCounter'
import Icon from '../ui/Icon'
import MagneticButton from '../ui/MagneticButton'

const line = {
  hidden: { opacity: 0, y: '110%' },
  show: (i: number) => ({
    opacity: 1,
    y: '0%',
    transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease: easeExpo },
  }),
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      {/* Backdrops */}
      <div className="pointer-events-none absolute inset-0 grid-lines" />
      <div className="absolute inset-0">
        <NodeField />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[var(--color-void)]" />

      <div className="shell relative">
        {/* Availability pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeExpo }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[var(--color-line)] bg-white/[0.02] px-3.5 py-1.5 text-sm text-[var(--color-muted)] backdrop-blur"
        >
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
          Available for new engagements — Q3 2026
        </motion.div>

        {/* Headline */}
        <h1 className="display max-w-4xl text-[clamp(2.6rem,7vw,5.4rem)]">
          {['Engineering intelligent', 'software for modern', 'businesses.'].map((l, i) => (
            <span key={l} className="block overflow-hidden">
              <motion.span
                custom={i}
                variants={line}
                initial="hidden"
                animate="show"
                className={`block ${i === 2 ? 'accent-gradient' : 'text-gradient'}`}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: easeExpo }}
          className="mt-7 max-w-xl text-lg leading-relaxed text-[var(--color-muted)] sm:text-xl"
        >
          SnapNode designs and builds modern software, AI systems, cloud platforms, and
          automation for ambitious businesses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.72, ease: easeExpo }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <MagneticButton href="#contact" variant="primary" className="px-7 py-3.5">
            Let’s Build Together
            <Icon name="arrow" className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton href="#work" variant="secondary" className="px-7 py-3.5">
            View Our Work
          </MagneticButton>
        </motion.div>

        {/* Stats */}
        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: easeExpo }}
          className="mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-4"
        >
          {heroStats.map((s) => (
            <div key={s.label} className="bg-[var(--color-panel)] p-5">
              <dt className="text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
                <AnimatedCounter value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
              </dt>
              <dd className="mt-1 text-xs text-[var(--color-faint)]">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
