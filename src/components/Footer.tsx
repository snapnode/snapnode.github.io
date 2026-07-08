import Logo from './ui/Logo'
import Icon from './ui/Icon'
import { site, nav } from '../data/content'

export default function Footer() {
  const socials = [
    { icon: 'github', href: site.github, label: 'GitHub' },
    { icon: 'linkedin', href: site.linkedin, label: 'LinkedIn' },
    { icon: 'mail', href: `mailto:${site.email}`, label: 'Email' },
  ]

  return (
    <footer className="relative border-t border-[var(--color-line)] pt-16 pb-10">
      <div className="shell">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted)]">
              A modern software engineering studio. We build intelligent software, AI systems, and
              cloud platforms for ambitious businesses.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-line)] text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)]/40 hover:text-[var(--color-ink)]"
                >
                  <Icon name={s.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <h3 className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-[var(--color-faint)]">
                Navigate
              </h3>
              <ul className="mt-4 space-y-3">
                {nav.map((n) => (
                  <li key={n.href}>
                    <a
                      href={n.href}
                      className="text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-ink)]"
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-[var(--color-faint)]">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[var(--color-muted)]">
                <li>
                  <a href={`mailto:${site.email}`} className="transition-colors hover:text-[var(--color-ink)]">
                    {site.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}
                    className="transition-colors hover:text-[var(--color-ink)]"
                  >
                    {site.phone}
                  </a>
                </li>
                <li>{site.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--color-line)] pt-8 sm:flex-row">
          <p className="font-mono text-xs text-[var(--color-faint)]">
            © {new Date().getFullYear()} {site.name} LLC · Chicago, IL
          </p>
          <p className="flex items-center gap-2 font-mono text-xs text-[var(--color-faint)]">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
            Systems operational
          </p>
        </div>
      </div>
    </footer>
  )
}
