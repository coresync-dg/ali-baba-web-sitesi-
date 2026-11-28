import { type ReactNode, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useIsFinePointerDesktop } from '../hooks/useIsDesktop'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  strength?: number
}

function DesktopMagneticButton({
  children,
  className = '',
  strength = 0.28,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.35 })
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.35 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
}: MagneticButtonProps) {
  const isFineDesktop = useIsFinePointerDesktop()

  if (!isFineDesktop) {
    return <div className={`inline-block ${className}`}>{children}</div>
  }

  return (
    <DesktopMagneticButton className={className} strength={strength}>
      {children}
    </DesktopMagneticButton>
  )
}
