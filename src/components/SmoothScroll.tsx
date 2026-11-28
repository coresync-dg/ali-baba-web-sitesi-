import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import { motion, useScroll, useSpring } from 'framer-motion'
import { useIsFinePointerDesktop } from '../hooks/useIsDesktop'

function DesktopScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[75] h-[2.5px] origin-left bg-gradient-to-r from-maroon via-brass-rich to-brass pointer-events-none"
    />
  )
}

function MobileScrollProgress() {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 left-0 right-0 z-[75] h-[2.5px] origin-left bg-gradient-to-r from-maroon via-brass-rich to-brass pointer-events-none"
    />
  )
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const isFineDesktop = useIsFinePointerDesktop()

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    // Only use Lenis smooth-scroll loop on desktop fine-pointer devices
    if (!isFineDesktop || prefersReducedMotion) {
      const handleMobileAnchorClick = (event: MouseEvent) => {
        const target = event.target as HTMLElement | null
        const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null
        if (!anchor) return
        const hash = anchor.getAttribute('href')
        if (!hash || hash === '#') return
        const element = document.querySelector(hash)
        if (element) {
          event.preventDefault()
          element.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
          })
        }
      }

      document.addEventListener('click', handleMobileAnchorClick)
      return () => {
        document.removeEventListener('click', handleMobileAnchorClick)
      }
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    })

    let rafId = 0
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    const handleDesktopAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return
      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return
      const element = document.querySelector(hash)
      if (element) {
        event.preventDefault()
        lenis.scrollTo(element as HTMLElement, { offset: -64, duration: 1.15 })
      }
    }

    document.addEventListener('click', handleDesktopAnchorClick)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('click', handleDesktopAnchorClick)
      lenis.destroy()
    }
  }, [isFineDesktop])

  return (
    <>
      {isFineDesktop ? <DesktopScrollProgress /> : <MobileScrollProgress />}
      {children}
    </>
  )
}
