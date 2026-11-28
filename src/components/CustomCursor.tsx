import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [cursorLabel, setCursorLabel] = useState('')
  const [isPressed, setIsPressed] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const smoothX = useSpring(mouseX, { stiffness: 420, damping: 34, mass: 0.4 })
  const smoothY = useSpring(mouseY, { stiffness: 420, damping: 34, mass: 0.4 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const isDesktopWidth = window.innerWidth >= 1024
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (!finePointer || !isDesktopWidth || reducedMotion) return

    setEnabled(true)
    document.documentElement.classList.add('has-custom-cursor')

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target as HTMLElement | null
      const host = target?.closest('[data-cursor]') as HTMLElement | null
      if (host) {
        setCursorLabel(host.getAttribute('data-cursor') || '')
      } else {
        const clickable = target?.closest('a, button, input, select, textarea')
        setCursorLabel(clickable ? '•' : '')
      }
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)
    const onDown = () => {
      setIsPressed(true)
      setCursorLabel('')
    }
    const onUp = () => setIsPressed(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [mouseX, mouseY, visible])

  if (!enabled || !visible) return null

  const hasTextBadge = cursorLabel.length > 1
  const isInteractive = cursorLabel.length > 0

  return (
    <motion.div
      style={{ x: smoothX, y: smoothY }}
      className="fixed top-0 left-0 z-[99] pointer-events-none -translate-x-1/2 -translate-y-1/2"
      aria-hidden="true"
    >
      <motion.div
        animate={{
          width: hasTextBadge ? 100 : isInteractive ? 38 : 22,
          height: hasTextBadge ? 34 : isInteractive ? 38 : 22,
          scale: isPressed ? 0.85 : 1,
          backgroundColor: hasTextBadge
            ? 'rgba(223, 207, 160, 0.96)'
            : isInteractive
              ? 'rgba(74, 29, 25, 0.35)'
              : 'rgba(223, 207, 160, 0)',
          borderColor: hasTextBadge
            ? 'rgba(223, 207, 160, 1)'
            : 'rgba(223, 207, 160, 0.78)',
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center rounded-full border backdrop-blur-[2px] shadow-[0_0_24px_rgba(223,207,160,0.28)]"
      >
        {hasTextBadge ? (
          <span className="text-[9.5px] font-bold tracking-[0.2em] text-charcoal uppercase">
            {cursorLabel}
          </span>
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-brass" />
        )}
      </motion.div>
    </motion.div>
  )
}
