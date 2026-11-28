import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useIsDesktop } from '../hooks/useIsDesktop'
import { EXHIBITION_FRAMES } from '../data/restaurant'

function DesktopExhibition({
  onSelect,
}: {
  onSelect: (index: number) => void
}) {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-76%'])
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 240,
    damping: 34,
  })
  const skewX = useTransform(smoothVelocity, [-1600, 1600], [-3, 3])

  return (
    <div ref={containerRef} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden pt-20 pb-8">
        <div className="mx-auto flex w-full max-w-7xl items-end justify-between px-8">
          <div>
            <span className="inline-block text-[11px] font-semibold tracking-[0.34em] uppercase text-brass">
              GERÇEK MEKAN &amp; LEZZET KARELERİ
            </span>
            <h2 className="mt-2 font-display text-4xl font-normal tracking-wide text-parchment lg:text-5xl">
              SOFRADAN{' '}
              <em className="font-serif italic text-brass">Gerçek Kareler</em>
            </h2>
          </div>

          <div className="flex items-center gap-4 text-xs text-parchment/65">
            <span className="tracking-[0.22em] uppercase">
              Aşağı Kaydırarak Gezinin
            </span>
            <div className="h-[2px] w-36 overflow-hidden rounded-full bg-white/10">
              <motion.div
                style={{ scaleX: scrollYProgress }}
                className="h-full w-full origin-left bg-gradient-to-r from-maroon via-brass-rich to-brass"
              />
            </div>
          </div>
        </div>

        <div className="my-auto py-2">
          <motion.div
            style={{ x, skewX }}
            className="flex w-max items-center gap-7 pl-[max(2rem,calc((100vw-80rem)/2+2rem))] pr-24 will-change-transform"
          >
            {EXHIBITION_FRAMES.map((frame, idx) => (
              <button
                key={frame.id}
                type="button"
                onClick={() => onSelect(idx)}
                data-cursor="BÜYÜT"
                className={`group relative shrink-0 overflow-hidden rounded-[26px] border border-brass/30 bg-charcoal-soft text-left shadow-[0_24px_70px_rgba(0,0,0,0.6)] transition-colors hover:border-brass ${
                  frame.orientation === 'wide'
                    ? 'h-[375px] w-[490px] lg:h-[405px] lg:w-[540px]'
                    : 'h-[375px] w-[310px] lg:h-[405px] lg:w-[340px]'
                }`}
              >
                <img
                  src={frame.src}
                  alt={frame.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0A09]/95 via-[#0E0A09]/25 to-transparent" />

                <span className="absolute top-5 left-5 font-display text-3xl tracking-widest text-brass drop-shadow">
                  {frame.number}
                </span>

                <span className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-brass/45 bg-charcoal/75 text-brass opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>

                <div className="absolute right-5 bottom-5 left-5">
                  <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-brass">
                    {frame.category}
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-normal text-parchment">
                    {frame.title}
                  </h3>
                  <p className="mt-1 text-xs text-parchment/70 line-clamp-2">
                    {frame.caption}
                  </p>
                </div>
              </button>
            ))}
          </motion.div>
        </div>

        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-8 text-[11px] tracking-[0.24em] uppercase text-parchment/55">
          <span>Ali Baba Kebap &amp; Restaurant • Isparta</span>
          <span>Fotoğrafa Tıklayarak Tam Ekran İnceleyin</span>
        </div>
      </div>
    </div>
  )
}

function MobileExhibition({
  onSelect,
}: {
  onSelect: (index: number) => void
}) {
  const mobileTrackRef = useRef<HTMLDivElement>(null)

  const scrollMobileBy = (dir: number) => {
    if (!mobileTrackRef.current) return
    const el = mobileTrackRef.current
    const step = 301
    const maxScroll = el.scrollWidth - el.clientWidth
    const nextLeft = Math.max(0, Math.min(el.scrollLeft + dir * step, maxScroll))
    el.scrollTo({ left: nextLeft, behavior: 'smooth' })
  }

  return (
    <div className="py-16">
      <div className="px-5">
        <span className="inline-block text-[10px] font-semibold tracking-[0.3em] uppercase text-brass">
          GERÇEK MEKAN &amp; LEZZET KARELERİ
        </span>
        <div className="mt-2 flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-normal text-parchment">
            SOFRADAN{' '}
            <em className="font-serif italic text-brass">Kareler</em>
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollMobileBy(-1)}
              aria-label="Sola kaydır"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-brass/35 bg-charcoal-soft text-brass"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollMobileBy(1)}
              aria-label="Sağa kaydır"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-brass/35 bg-charcoal-soft text-brass"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={mobileTrackRef}
        className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none]"
      >
        {EXHIBITION_FRAMES.map((frame, idx) => (
          <button
            key={frame.id}
            type="button"
            onClick={() => onSelect(idx)}
            className="relative h-[360px] w-[285px] shrink-0 snap-center overflow-hidden rounded-[22px] border border-brass/30 bg-charcoal-soft text-left"
          >
            <img
              src={frame.src}
              alt={frame.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0A09]/95 via-[#0E0A09]/25 to-transparent" />
            <span className="absolute top-4 left-4 font-display text-xl text-brass">
              {frame.number}
            </span>
            <div className="absolute right-4 bottom-4 left-4">
              <span className="text-[9.5px] font-semibold tracking-[0.22em] uppercase text-brass">
                {frame.category}
              </span>
              <h3 className="mt-1 font-serif text-xl text-parchment">
                {frame.title}
              </h3>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export function HorizontalGallery() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const isDesktop = useIsDesktop()

  useEffect(() => {
    if (lightboxIdx === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null)
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % EXHIBITION_FRAMES.length,
        )
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + EXHIBITION_FRAMES.length) % EXHIBITION_FRAMES.length,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIdx])

  return (
    <section id="galeri" className="relative bg-charcoal text-parchment">
      {isDesktop ? (
        <DesktopExhibition onSelect={setLightboxIdx} />
      ) : (
        <MobileExhibition onSelect={setLightboxIdx} />
      )}

      {/* Portaled Cinema Lightbox */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxIdx !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxIdx(null)}
                className="fixed inset-0 z-[95] flex items-center justify-center bg-charcoal/96 p-4 backdrop-blur-2xl sm:p-8"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Galeriyi kapat"
                  className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-brass/45 bg-charcoal/90 text-parchment hover:bg-brass hover:text-charcoal"
                >
                  <X className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightboxIdx(
                      (lightboxIdx - 1 + EXHIBITION_FRAMES.length) %
                        EXHIBITION_FRAMES.length,
                    )
                  }}
                  aria-label="Önceki kare"
                  className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-brass/45 bg-charcoal/90 text-parchment hover:bg-brass hover:text-charcoal sm:left-8"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightboxIdx(
                      (lightboxIdx + 1) % EXHIBITION_FRAMES.length,
                    )
                  }}
                  aria-label="Sonraki kare"
                  className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-brass/45 bg-charcoal/90 text-parchment hover:bg-brass hover:text-charcoal sm:right-8"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                <motion.div
                  key={EXHIBITION_FRAMES[lightboxIdx].id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-4xl overflow-hidden rounded-[24px] border border-brass/40 bg-charcoal-soft"
                >
                  <img
                    src={EXHIBITION_FRAMES[lightboxIdx].src}
                    alt={EXHIBITION_FRAMES[lightboxIdx].title}
                    className="max-h-[72vh] w-full bg-charcoal object-contain"
                  />
                  <div className="flex flex-col justify-between gap-2 border-t border-brass/25 px-6 py-4 sm:flex-row sm:items-center">
                    <div>
                      <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-brass">
                        {EXHIBITION_FRAMES[lightboxIdx].category}
                      </span>
                      <h4 className="font-serif text-2xl text-parchment">
                        {EXHIBITION_FRAMES[lightboxIdx].title}
                      </h4>
                      <p className="mt-0.5 text-xs text-parchment/70">
                        {EXHIBITION_FRAMES[lightboxIdx].caption}
                      </p>
                    </div>
                    <span className="shrink-0 font-display text-xs tracking-[0.26em] text-brass tabular-nums">
                      {EXHIBITION_FRAMES[lightboxIdx].number} /{' '}
                      {String(EXHIBITION_FRAMES.length).padStart(2, '0')}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  )
}
