import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RESTAURANT_INFO } from '../data/restaurant'

export function Preloader() {
  const [phase, setPhase] = useState<'loading' | 'splitting' | 'done'>('loading')
  const [percent, setPercent] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReduced) {
      setPhase('done')
      return
    }

    const isMobile = window.innerWidth < 768
    const start = performance.now()
    const countDuration = isMobile ? 420 : 850
    let rafId = 0

    const tick = (now: number) => {
      const progress = Math.max(0, Math.min((now - start) / countDuration, 1))
      const eased = 1 - Math.pow(1 - progress, 2.4)
      setPercent(Math.round(eased * 100))
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setPhase('splitting')
      }
    }

    rafId = requestAnimationFrame(tick)
    const doneTimer = window.setTimeout(
      () => setPhase('done'),
      isMobile ? 900 : 1620,
    )

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(doneTimer)
    }
  }, [])

  if (phase === 'done') return null

  const isSplitting = phase === 'splitting'

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        {/* Left Royal Maroon & Charcoal Shutter */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: isSplitting ? '-100%' : '0%' }}
          transition={{ duration: 0.78, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-y-0 left-0 w-1/2 border-r border-brass/35 bg-gradient-to-br from-maroon-deep via-charcoal to-charcoal"
        >
          <div className="film-grain absolute inset-0" />
        </motion.div>

        {/* Right Royal Maroon & Charcoal Shutter */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: isSplitting ? '100%' : '0%' }}
          transition={{ duration: 0.78, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-y-0 right-0 w-1/2 border-l border-brass/35 bg-gradient-to-bl from-maroon-deep via-charcoal to-charcoal"
        >
          <div className="film-grain absolute inset-0" />
        </motion.div>

        {/* Center Seal Logo + Dotted Ring + Percentage */}
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={{
            opacity: isSplitting ? 0 : 1,
            scale: isSplitting ? 1.07 : 1,
          }}
          transition={{ duration: 0.38 }}
          className="fixed inset-0 flex flex-col items-center justify-center px-6 text-center"
        >
          <div className="relative flex h-28 w-28 items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 h-full w-full animate-spin-slow text-brass"
            >
              <circle
                cx="60"
                cy="60"
                r="55"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="3 6"
              />
            </svg>
            <img
              src={RESTAURANT_INFO.logoSrc}
              alt="Ali Baba Kebap Logo"
              className="h-22 w-22 rounded-full border-2 border-brass/70 object-cover shadow-[0_0_40px_rgba(223,207,160,0.3)]"
            />
          </div>

          <p className="mt-5 text-[10px] font-semibold tracking-[0.42em] uppercase text-brass">
            BİR ADANA MARKASI • ISPARTA
          </p>
          <h2 className="mt-2 font-display text-3xl tracking-[0.22em] text-parchment sm:text-5xl">
            ALİ BABA
          </h2>
          <p className="mt-1 font-serif italic text-xl text-brass">
            Kebap &amp; Restaurant
          </p>

          <div className="mt-5 flex items-center gap-3 text-xs tracking-[0.3em] text-brass/90 tabular-nums">
            <span className="h-[1px] w-10 bg-brass/45" />
            <span>{String(percent).padStart(2, '0')}%</span>
            <span className="h-[1px] w-10 bg-brass/45" />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
