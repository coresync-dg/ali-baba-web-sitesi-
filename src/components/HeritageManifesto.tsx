import { useEffect, useRef, useState } from 'react'
import {
  type MotionValue,
  motion,
  useInView,
  useScroll,
  useTransform,
} from 'framer-motion'
import { Flame } from 'lucide-react'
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
  const opacity = useTransform(progress, [start, end], [0.16, 1])

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {word}
    </motion.span>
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
  const inView = useInView(ref, { once: true, margin: '-40px' })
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

export function HeritageManifesto() {
  const sectionRef = useRef<HTMLElement>(null)
  const words = MANIFESTO_TEXT.split(' ')

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'center 0.35'],
  })

  const { scrollYProgress: spreadProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const leftY = useTransform(spreadProgress, [0, 1], ['24px', '-24px'])
  const rightY = useTransform(spreadProgress, [0, 1], ['-20px', '28px'])

  return (
    <section
      id="hikaye"
      ref={sectionRef}
      className="relative overflow-hidden bg-charcoal py-24 text-parchment sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-5xl">
          <span className="inline-block text-[11px] font-semibold tracking-[0.34em] uppercase text-brass">
            ADANA MUTFAK DİSİPLİNİ • ÇÜNÜR
          </span>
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
        </div>

        {/* Stats Band */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-y border-brass/20 py-10 lg:grid-cols-4 lg:gap-10">
          {RESTAURANT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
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

        {/* Asymmetric Curtain-Wipe Real Culinary & Dining Hall Spread */}
        <div className="mt-18 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            style={{ y: leftY }}
            initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.3 }}
            whileInView={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
            className="relative overflow-hidden rounded-[26px] border border-brass/30 bg-charcoal-soft lg:col-span-7"
          >
            <div className="aspect-[16/11] overflow-hidden">
              <img
                src="./images/maps/interior-hall.jpg"
                alt="Ali Baba Kebap ana yemek salonu ve aile locaları"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E0A09]/95 via-[#0E0A09]/55 to-transparent p-6">
              <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-brass">
                GENİŞ AİLE SALONU &amp; LOCALAR
              </span>
              <p className="mt-1 font-serif text-2xl text-parchment">
                Nezih, Ferah ve Hijyenik Atmosfer
              </p>
            </div>
          </motion.div>

          <motion.div
            style={{ y: rightY }}
            initial={{ clipPath: 'inset(0 0 0 100%)', opacity: 0.3 }}
            whileInView={{ clipPath: 'inset(0 0 0 0%)', opacity: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, delay: 0.12, ease: [0.77, 0, 0.175, 1] }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-[22px] border border-brass/30 bg-charcoal-soft">
                <div className="aspect-[4/4.6] overflow-hidden">
                  <img
                    src="./images/maps/food-skewers-raw.jpg"
                    alt="Günlük zırh kıyma ve şiş et hazırlığı"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="overflow-hidden rounded-[22px] border border-brass/30 bg-charcoal-soft">
                <div className="aspect-[4/4.6] overflow-hidden">
                  <img
                    src="./images/maps/food-meze.jpg"
                    alt="Zeytinyağlı sarımsaklı meze ikramı"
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
      </div>
    </section>
  )
}
