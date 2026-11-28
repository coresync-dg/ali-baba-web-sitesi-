import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { useIsDesktop } from '../hooks/useIsDesktop'

const TOP_TRACK = [
  'ALİ BABA KEBAP',
  'BİR ADANA MARKASI',
  '4.6★ GOOGLE',
  '435+ YORUM',
  '10:00 – 03:00',
]

const BOTTOM_TRACK = [
  'ZIRH KIYMA ADANA',
  'YAĞLI KARA',
  'MADALYON & LOKUM',
  'BİFTEK TANTUNİ',
  '8 ÇEŞİT MEZE İKRAMI',
  'KABURGA & CİĞER ŞİŞ',
  'ÇÜNÜR • ISPARTA',
]

function KineticTrack({
  items,
  baseVelocity,
  outline = false,
}: {
  items: string[]
  baseVelocity: number
  outline?: boolean
}) {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  })
  const velocityFactor = useTransform(smoothVelocity, [0, 1400], [0, 4.2], {
    clamp: false,
  })
  const skew = useTransform(smoothVelocity, [-1200, 1200], [-3.8, 3.8])
  const directionFactor = useRef(1)

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 40) / 1000
    let moveBy = directionFactor.current * baseVelocity * dt

    if (velocityFactor.get() < 0) {
      directionFactor.current = -1
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1
    }

    moveBy += directionFactor.current * moveBy * Math.abs(velocityFactor.get())
    let next = baseX.get() + moveBy
    if (next <= -50) next = 0
    if (next > 0) next = -50
    baseX.set(next)
  })

  const xPercent = useTransform(baseX, (v) => `${v}%`)

  return (
    <div className="overflow-hidden whitespace-nowrap select-none">
      <motion.div
        style={{ x: xPercent, skewX: skew }}
        className="flex w-max items-center will-change-transform"
      >
        {[...items, ...items, ...items, ...items].map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center">
            <span
              className={
                outline
                  ? 'text-outline-brass font-display px-8 text-3xl tracking-[0.14em] uppercase sm:text-5xl'
                  : 'px-7 text-xs font-semibold tracking-[0.34em] uppercase text-brass/90'
              }
            >
              {label}
            </span>
            <span
              className={
                outline
                  ? 'h-2 w-2 rotate-45 border border-brass/65'
                  : 'h-1.5 w-1.5 rounded-full bg-ember'
              }
            />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

function MobileCssMarquee({
  items,
  direction,
  outline = false,
}: {
  items: string[]
  direction: 'left' | 'right'
  outline?: boolean
}) {
  return (
    <div className="overflow-hidden whitespace-nowrap select-none">
      <div
        className={`flex w-max items-center ${
          direction === 'left' ? 'animate-ticker-left' : 'animate-ticker-right'
        }`}
      >
        {[...items, ...items].map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center">
            <span
              className={
                outline
                  ? 'text-outline-brass font-display px-6 text-2xl tracking-[0.12em] uppercase'
                  : 'px-5 text-[11px] font-semibold tracking-[0.28em] uppercase text-brass/90'
              }
            >
              {label}
            </span>
            <span
              className={
                outline
                  ? 'h-1.5 w-1.5 rotate-45 border border-brass/65'
                  : 'h-1.5 w-1.5 rounded-full bg-ember'
              }
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export function VelocityTicker() {
  const isDesktop = useIsDesktop()

  return (
    <div
      className="relative border-y border-brass/25 bg-gradient-to-b from-maroon-deep/55 via-charcoal-soft to-charcoal-soft py-5 space-y-3 md:py-6 md:space-y-4"
      aria-hidden="true"
    >
      {isDesktop ? (
        <>
          <KineticTrack items={TOP_TRACK} baseVelocity={-2.1} outline />
          <div className="brass-hairline w-full opacity-45" />
          <KineticTrack items={BOTTOM_TRACK} baseVelocity={1.7} />
        </>
      ) : (
        <>
          <MobileCssMarquee items={TOP_TRACK} direction="left" outline />
          <div className="brass-hairline w-full opacity-45" />
          <MobileCssMarquee items={BOTTOM_TRACK} direction="right" />
        </>
      )}
    </div>
  )
}
