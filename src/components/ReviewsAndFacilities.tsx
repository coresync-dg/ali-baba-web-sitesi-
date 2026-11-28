import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Quote,
  Star,
} from 'lucide-react'
import {
  REAL_REVIEWS,
  RESTAURANT_INFO,
  VENUE_FACILITIES,
} from '../data/restaurant'

export function ReviewsAndFacilities() {
  const [reviewIdx, setReviewIdx] = useState(0)
  const [direction, setDirection] = useState(1)

  const currentReview = REAL_REVIEWS[reviewIdx]
  const nextReview = REAL_REVIEWS[(reviewIdx + 1) % REAL_REVIEWS.length]

  const go = (next: number, dir: number) => {
    setDirection(dir)
    setReviewIdx(next)
  }

  return (
    <>
      {/* Corporate Facilities & Hospitality Grid */}
      <section className="relative bg-sand py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-block text-[11px] font-semibold tracking-[0.34em] uppercase text-maroon">
                İŞLETME STANDARTLARI &amp; OLANAKLAR
              </span>
              <h2 className="mt-2 font-display text-3xl font-normal text-ink sm:text-5xl">
                HER DETAYDA{' '}
                <em className="font-serif italic text-maroon">Konfor &amp; İkram</em>
              </h2>
            </div>
            <p className="max-w-md text-sm text-taupe">
              Özel otoparkımızdan çocuk oyun alanına, arabaya servisten gece
              03:00’e kadar süren sıcak servisimize kadar her şey düşünüldü.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VENUE_FACILITIES.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="rounded-2xl border border-ink/10 bg-parchment p-6 shadow-sm transition-colors hover:border-maroon/40"
              >
                <span className="font-display text-xl font-semibold text-maroon">
                  {item.number}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-normal text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-taupe">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Stacked Verbatim Google Reviews Section */}
      <section
        id="yorumlar"
        className="relative overflow-hidden bg-charcoal py-24 text-parchment sm:py-32"
      >
        <div className="film-grain absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="inline-block text-[11px] font-semibold tracking-[0.34em] uppercase text-brass">
                GERÇEK GOOGLE HARİTALAR YORUMLARI
              </span>
              <h2 className="mt-3 font-display text-4xl leading-tight font-normal text-parchment sm:text-5xl">
                MİSAFİRLERİMİZ{' '}
                <em className="font-serif italic text-brass">Ne Diyor?</em>
              </h2>

              <div className="maroon-glass mt-8 rounded-[24px] p-6">
                <div className="flex items-end gap-4">
                  <span className="text-brass-foil font-display text-6xl font-bold leading-none">
                    {RESTAURANT_INFO.googleRating}
                  </span>
                  <div className="pb-1">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-brass text-brass"
                        />
                      ))}
                    </div>
                    <p className="mt-1.5 text-xs text-parchment/80">
                      {RESTAURANT_INFO.googleReviewCount} Gerçek Google Değerlendirmesi
                    </p>
                  </div>
                </div>

                <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-parchment/70">
                  “Gerçek satır kıyması, taptaze salata, bol lavaş ve 8 çeşit
                  meze” vurgusu misafir yorumlarımızda en çok öne çıkan ortak
                  deneyimdir.
                </p>

                <a
                  href={RESTAURANT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-brass transition-colors hover:text-parchment"
                >
                  <span>Google Haritalar’da Tümünü Gör</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative min-h-[340px] sm:min-h-[300px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-4 top-5 bottom-0 translate-y-4 rounded-[28px] border border-brass/20 bg-maroon-deep/55 opacity-60"
                >
                  <div className="p-8 text-parchment/25">
                    <p className="font-serif text-xl line-clamp-2">
                      “{nextReview.text}”
                    </p>
                  </div>
                </div>

                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={currentReview.id}
                    custom={direction}
                    initial={{
                      opacity: 0,
                      x: direction * 46,
                      rotate: direction * 2,
                      scale: 0.96,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      rotate: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      x: direction * -46,
                      rotate: direction * -2,
                      scale: 0.95,
                    }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="maroon-glass relative z-10 flex min-h-[310px] flex-col justify-between rounded-[28px] p-7 sm:p-10"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4">
                        <Quote className="h-8 w-8 text-brass/60" />
                        <span className="rounded-full border border-brass/35 bg-charcoal/60 px-3.5 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-brass">
                          {currentReview.serviceTag}
                        </span>
                      </div>

                      <blockquote className="mt-6 font-serif text-xl leading-relaxed font-normal text-parchment sm:text-2xl">
                        “{currentReview.text}”
                      </blockquote>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <div>
                        <p className="text-sm font-semibold tracking-wide text-brass">
                          {currentReview.author}
                        </p>
                        <p className="mt-0.5 text-xs text-parchment/60">
                          {currentReview.dateLabel}
                        </p>
                      </div>

                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: currentReview.rating }).map(
                          (_, i) => (
                            <Star
                              key={i}
                              className="h-3.5 w-3.5 fill-brass text-brass"
                            />
                          ),
                        )}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {REAL_REVIEWS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => go(idx, idx > reviewIdx ? 1 : -1)}
                      aria-label={`${idx + 1}. yorumu göster`}
                      className="py-2"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-300 ${
                          idx === reviewIdx
                            ? 'w-9 bg-brass'
                            : 'w-2.5 bg-white/25 hover:bg-white/45'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <motion.button
                    whileTap={{ scale: 0.92 }}
                    type="button"
                    onClick={() =>
                      go(
                        (reviewIdx - 1 + REAL_REVIEWS.length) %
                          REAL_REVIEWS.length,
                        -1,
                      )
                    }
                    aria-label="Önceki yorum"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-brass/35 bg-charcoal-soft text-parchment transition-colors hover:bg-brass hover:text-charcoal"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.92 }}
                    type="button"
                    onClick={() => go((reviewIdx + 1) % REAL_REVIEWS.length, 1)}
                    aria-label="Sonraki yorum"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-brass/35 bg-charcoal-soft text-parchment transition-colors hover:bg-brass hover:text-charcoal"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
