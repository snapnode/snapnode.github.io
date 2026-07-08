type Props = { className?: string; showWord?: boolean }

/** SnapNode mark: three connected nodes snapping into a path. */
export default function Logo({ className = '', showWord = true }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none" aria-hidden="true">
        <path d="M8 22 16 8l8 14" stroke="var(--color-accent)" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="8" cy="22" r="3" fill="var(--color-void)" stroke="var(--color-accent-soft)" strokeWidth="1.6" />
        <circle cx="16" cy="8" r="3.2" fill="var(--color-accent)" />
        <circle cx="24" cy="22" r="3" fill="var(--color-void)" stroke="var(--color-accent-soft)" strokeWidth="1.6" />
      </svg>
      {showWord && (
        <span className="text-[1.05rem] font-semibold tracking-tight text-[var(--color-ink)]">
          Snap<span className="text-[var(--color-muted)]">Node</span>
        </span>
      )}
    </span>
  )
}
