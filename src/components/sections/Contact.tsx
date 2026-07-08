import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import MagneticButton from '../ui/MagneticButton'
import Icon from '../ui/Icon'
import { site } from '../../data/content'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') || '')
    const company = String(data.get('company') || '')
    const message = String(data.get('message') || '')
    const body = encodeURIComponent(`${message}\n\n— ${name}${company ? `, ${company}` : ''}`)
    const subject = encodeURIComponent(`New project inquiry from ${name || 'a founder'}`)
    // Open the visitor's mail client pre-filled. Swap for an API endpoint in prod.
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const fields = [
    { name: 'name', label: 'Name', type: 'text', placeholder: 'Ada Lovelace', half: true },
    { name: 'company', label: 'Company', type: 'text', placeholder: 'Acme Inc.', half: true },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'you@company.com', half: false },
  ]

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-line)] to-transparent" />
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          {/* Left: pitch */}
          <div>
            <Reveal>
              <span className="eyebrow">Contact</span>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="display mt-5 text-4xl text-gradient sm:text-5xl">
                Let’s build
                <br />
                something that lasts.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--color-muted)]">
                Tell us what you’re building. We’ll reply within one business day with next steps.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-10 space-y-3">
                {[
                  { icon: 'mail', label: site.email, href: `mailto:${site.email}` },
                  { icon: 'phone', label: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, '')}` },
                  { icon: 'pin', label: site.location, href: undefined },
                ].map((row) => (
                  <a
                    key={row.label}
                    href={row.href}
                    className="group flex items-center gap-3 text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-line)] text-[var(--color-accent-soft)] transition-colors group-hover:border-[var(--color-accent)]/40">
                      <Icon name={row.icon} className="h-4 w-4" />
                    </span>
                    {row.label}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <div className="glass rounded-[var(--radius-2xl)] p-6 sm:p-8">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[22rem] flex-col items-center justify-center text-center"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-accent)]/15 text-[var(--color-accent)]">
                    <Icon name="check" className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-[var(--color-ink)]">Almost there</h3>
                  <p className="mt-2 max-w-xs text-sm text-[var(--color-muted)]">
                    Your email draft is open. Hit send and we’ll take it from there.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-6 text-sm text-[var(--color-accent-soft)] hover:text-[var(--color-accent)]"
                  >
                    ← Back to form
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {fields.map((f) => (
                      <div key={f.name} className={f.half ? '' : 'sm:col-span-2'}>
                        <label
                          htmlFor={f.name}
                          className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.18em] text-[var(--color-faint)]"
                        >
                          {f.label}
                        </label>
                        <input
                          id={f.name}
                          name={f.name}
                          type={f.type}
                          required={f.name === 'name' || f.name === 'email'}
                          placeholder={f.placeholder}
                          className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-void)]/60 px-4 py-3 text-[var(--color-ink)] placeholder:text-[var(--color-faint)] transition-colors focus:border-[var(--color-accent)]/60 focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block font-mono text-[0.65rem] uppercase tracking-[0.18em] text-[var(--color-faint)]"
                    >
                      What are you building?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="A short description of your project, timeline, and goals."
                      className="w-full resize-none rounded-xl border border-[var(--color-line)] bg-[var(--color-void)]/60 px-4 py-3 text-[var(--color-ink)] placeholder:text-[var(--color-faint)] transition-colors focus:border-[var(--color-accent)]/60 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <p className="text-xs text-[var(--color-faint)]">Replies within 1 business day.</p>
                    <MagneticButton type="submit" variant="primary" className="px-7 py-3.5">
                      Send inquiry
                      <Icon name="arrow" className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
