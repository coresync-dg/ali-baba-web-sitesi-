import { type RefObject, useEffect, useRef, useState } from 'react'
import {
  type MotionValue,
  motion,
  useInView,
  useScroll,
  useTransform,
} from 'framer-motion'
import { Flame } from 'lucide-react'
import { useIsDesktop, useIsLargeDesktop } from '../hooks/useIsDesktop'
import { RESTAURANT_STATS } from '../data/restaurant'

const MANIFESTO_TEXT =
  'Isparta Çünür’de meşe ateşini yalnızca gerçek Adana zırh kıyması, özenle dinlendirilmiş özel kesimler ve her porsiyonun yanında taptaze gelen 8 çeşit meze ikramı için yakıyoruz.'

function IlluminatedWord({
  word,
  index,
  total,
  progress,
}: {
  word: string
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const start = (index / total) * 0.72
  const end = start + 0.16
  const opacity = useTransform(progress, [start, end], [0.28, 1])

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
  )
}

function DesktopManifestoHeading({
  words,
  sectionRef,
}: {
  words: string[]
  sectionRef: RefObject<HTMLElement | null>
}) {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.88', 'center 0.45'],
  })

  return (
    <h2 className="mt-5 font-serif text-3xl leading-[1.22] font-normal text-parchment sm:text-5xl lg:text-[52px]">
      {words.map((word, idx) => (
        <IlluminatedWord
          key={`${word}-${idx}`}
          word={word}
          index={idx}
          total={words.length}
          progress={scrollYProgress}
        />
      ))}
    </h2>
  )
}

function AnimatedStat({
  value,
  decimals,
  suffix,
}: {
  value: number
  decimals: number
  suffix: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 'some' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setDisplay(value)
      return
    }
    const start = performance.now()
    const duration = 1200
    let rafId = 0
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(value * eased)
      if (p < 1) rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [inView, value])

  const formatted =
    suffix === ':00'
      ? `0${Math.round(display)}${suffix}`
      : decimals > 0
        ? `${display.toFixed(decimals)}${suffix}`
        : `${Math.round(display)}${suffix}`

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
    </span>
  )
}

function SpreadCardsContent({
  leftMotionStyle,
  rightMotionStyle,
}: {
  leftMotionStyle?: { y: MotionValue<string> }
  rightMotionStyle?: { y: MotionValue<string> }
}) {
  return (
    <div className="mt-14 grid grid-cols-1 items-center gap-8 sm:mt-18 lg:grid-cols-12 lg:gap-12">
      <motion.div
        style={leftMotionStyle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[26px] border border-brass/30 bg-charcoal-soft lg:col-span-7"
      >
        <div className="aspect-[16/11] overflow-hidden">
          <img
            src="./images/maps/interior-hall.jpg"
            alt="Ali Baba Kebap ana yemek salonu ve aile locaları"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E0A09]/95 via-[#0E0A09]/55 to-transparent p-5 sm:p-6">
          <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-brass">
            GENİŞ AİLE SALONU &amp; LOCALAR
          </span>
          <p className="mt-1 font-serif text-xl text-parchment sm:text-2xl">
            Nezih, Ferah ve Hijyenik Atmosfer
          </p>
        </div>
      </motion.div>

      <motion.div
        style={rightMotionStyle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-6 lg:col-span-5"
      >
        <div className="grid grid-cols-2 gap-4">
          <div className="overflow-hidden rounded-[22px] border border-brass/30 bg-charcoal-soft">
            <div className="aspect-[4/4.6] overflow-hidden">
              <img
                src="./images/maps/food-skewers-raw.jpg"
                alt="Günlük zırh kıyma ve şiş et hazırlığı"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="overflow-hidden rounded-[22px] border border-brass/30 bg-charcoal-soft">
            <div className="aspect-[4/4.6] overflow-hidden">
              <img
                src="./images/maps/food-meze.jpg"
                alt="Zeytinyağlı sarımsaklı meze ikramı"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="maroon-glass rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brass/45 bg-brass/15 text-brass">
              <Flame className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-serif text-2xl text-parchment">
                Gerçek Satır Kıyması &amp; 8 Çeşit Meze
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-parchment/75">
                Her Adana, beyti, kaburga ve özel et siparişi; taze salata,
                sumaklı soğan, acılı ezme ve sıcak lavaş ikramlarıyla
                sofranıza veya kapınıza eksiksiz ulaşır.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function DesktopSpread({
  sectionRef,
}: {
  sectionRef: RefObject<HTMLElement | null>
}) {
  const { scrollYProgress: spreadProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const leftY = useTransform(spreadProgress, [0, 1], ['24px', '-24px'])
  const rightY = useTransform(spreadProgress, [0, 1], ['-20px', '28px'])

  return (
    <SpreadCardsContent
      leftMotionStyle={{ y: leftY }}
      rightMotionStyle={{ y: rightY }}
    />
  )
}

export function HeritageManifesto() {
  const sectionRef = useRef<HTMLElement>(null)
  const words = MANIFESTO_TEXT.split(' ')
  const isDesktop = useIsDesktop()
  const isLargeDesktop = useIsLargeDesktop()

  return (
    <section
      id="hikaye"
      ref={sectionRef}
      className="relative overflow-hidden bg-charcoal py-20 text-parchment sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-5xl">
          <span className="inline-block text-[11px] font-semibold tracking-[0.34em] uppercase text-brass">
            ADANA MUTFAK DİSİPLİNİ • ÇÜNÜR
          </span>
          {isDesktop ? (
            <DesktopManifestoHeading words={words} sectionRef={sectionRef} />
          ) : (
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55 }}
              className="mt-5 font-serif text-3xl leading-[1.24] font-normal text-parchment opacity-100"
            >
              {MANIFESTO_TEXT}
            </motion.h2>
          )}
        </div>

        {/* Stats Band */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-y border-brass/20 py-9 sm:mt-14 sm:py-10 lg:grid-cols-4 lg:gap-10">
          {RESTAURANT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
            >
              <div className="text-brass-foil font-display text-4xl font-semibold sm:text-5xl">
                <AnimatedStat
                  value={stat.value}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                />
              </div>
              <p className="mt-2 text-xs tracking-wider uppercase text-parchment/65">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Asymmetric Desktop Spread / Static Collision-Free Mobile Stack */}
        {isLargeDesktop ? (
          <DesktopSpread sectionRef={sectionRef} />
        ) : (
          <SpreadCardsContent />
        )}
      </div>
    </section>
  )
}
