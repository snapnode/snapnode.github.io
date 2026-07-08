import { useRef, type ReactNode, type MouseEvent } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

type Props = {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  strength?: number
  type?: 'button' | 'submit'
}

/** Button/link that gently follows the cursor within its bounds. */
export default function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  strength = 0.35,
  type = 'button',
}: Props) {
  const ref = useRef<HTMLElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  function handleMove(e: MouseEvent) {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  function reset() {
    x.set(0)
    y.set(0)
  }

  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 select-none'
  const variants: Record<string, string> = {
    primary:
      'bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-soft)] shadow-[0_8px_30px_-8px_var(--accent-glow)]',
    secondary:
      'border border-[var(--color-line)] bg-white/[0.02] text-[var(--color-ink)] hover:border-[var(--color-accent)]/50 hover:bg-white/[0.04]',
    ghost: 'text-[var(--color-muted)] hover:text-[var(--color-ink)]',
  }

  const content = <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
  const cls = `${base} ${variants[variant]} ${className}`
  const style = { x: sx, y: sy }

  if (href) {
    return (
      <motion.a
        ref={ref as never}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={style}
        className={cls}
      >
        {content}
      </motion.a>
    )
  }
  return (
    <motion.button
      ref={ref as never}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={style}
      className={cls}
    >
      {content}
    </motion.button>
  )
}
