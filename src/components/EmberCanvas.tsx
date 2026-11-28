import { useEffect, useRef } from 'react'
import { useIsFinePointerDesktop } from '../hooks/useIsDesktop'

interface Spark {
  x: number
  y: number
  radius: number
  vx: number
  vy: number
  alpha: number
  phase: number
  warm: boolean
}

export function EmberCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isFineDesktop = useIsFinePointerDesktop()

  useEffect(() => {
    if (!isFineDesktop) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReduced) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const count = 32
    const sparks: Spark[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.9 + 0.7,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.38 + 0.12),
      alpha: Math.random() * 0.45 + 0.14,
      phase: Math.random() * Math.PI * 2,
      warm: i % 3 === 0,
    }))

    let mouseX = 0
    let mouseY = 0
    let rafId = 0

    const onResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / width - 0.5) * 16
      mouseY = (e.clientY / height - 0.5) * 16
    }

    const render = (time: number) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(render)
        return
      }
      ctx.clearRect(0, 0, width, height)

      for (const s of sparks) {
        s.x += s.vx + Math.sin(time * 0.001 + s.phase) * 0.08
        s.y += s.vy

        if (s.y < -12) s.y = height + 12
        if (s.x < -12) s.x = width + 12
        if (s.x > width + 12) s.x = -12

        const pulse = 0.65 + 0.35 * Math.sin(time * 0.002 + s.phase)
        const drawX = s.x + mouseX * (s.radius * 0.45)
        const drawY = s.y + mouseY * (s.radius * 0.45)

        const gradient = ctx.createRadialGradient(
          drawX,
          drawY,
          0,
          drawX,
          drawY,
          s.radius * 4.5,
        )
        if (s.warm) {
          gradient.addColorStop(0, `rgba(217, 107, 39, ${s.alpha * pulse})`)
          gradient.addColorStop(0.5, `rgba(223, 207, 160, ${s.alpha * 0.3 * pulse})`)
        } else {
          gradient.addColorStop(0, `rgba(223, 207, 160, ${s.alpha * pulse})`)
          gradient.addColorStop(0.5, `rgba(197, 166, 98, ${s.alpha * 0.3 * pulse})`)
        }
        gradient.addColorStop(1, 'rgba(197, 166, 98, 0)')

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(drawX, drawY, s.radius * 4.5, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = requestAnimationFrame(render)
    }

    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [isFineDesktop])

  if (!isFineDesktop) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] opacity-80"
    />
  )
}
