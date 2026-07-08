import { useEffect, useRef } from 'react'

type Node = { x: number; y: number; vx: number; vy: number; r: number }

/**
 * Lightweight canvas constellation — drifting nodes connected by fading
 * links, with a soft glow near the cursor. On-brand for "SnapNode".
 * Respects prefers-reduced-motion and pauses when offscreen.
 */
export default function NodeField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    // Non-null aliases so TS keeps narrowing inside nested closures.
    const cv = canvas
    const ctx = context

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const mouse = { x: -999, y: -999 }
    let nodes: Node[] = []
    let raf = 0
    let running = true
    let w = 0
    let h = 0

    const accent = '124, 107, 255'

    function resize() {
      const parent = cv.parentElement
      w = parent?.clientWidth ?? window.innerWidth
      h = parent?.clientHeight ?? window.innerHeight
      cv.width = w * dpr
      cv.height = h * dpr
      cv.style.width = `${w}px`
      cv.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(72, Math.floor((w * h) / 22000))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 0.6,
      }))
    }

    function draw() {
      ctx.clearRect(0, 0, w, h)

      for (const n of nodes) {
        if (!reduce) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0 || n.x > w) n.vx *= -1
          if (n.y < 0 || n.y > h) n.vy *= -1
        }
      }

      // links
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.32
            ctx.strokeStyle = `rgba(${accent}, ${alpha})`
            ctx.lineWidth = 0.6
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      // nodes + cursor glow
      for (const n of nodes) {
        const dm = Math.hypot(n.x - mouse.x, n.y - mouse.y)
        const near = dm < 160
        const glow = near ? 1 - dm / 160 : 0
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r + glow * 1.6, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${accent}, ${0.5 + glow * 0.5})`
        ctx.fill()
      }

      if (running) raf = requestAnimationFrame(draw)
    }

    function onMove(e: MouseEvent) {
      const rect = cv.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    function onLeave() {
      mouse.x = -999
      mouse.y = -999
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        running = entry.isIntersecting
        if (running) {
          raf = requestAnimationFrame(draw)
        } else {
          cancelAnimationFrame(raf)
        }
      },
      { threshold: 0 },
    )

    resize()
    io.observe(cv)
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
}
