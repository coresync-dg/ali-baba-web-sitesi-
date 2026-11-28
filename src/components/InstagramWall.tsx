import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ChevronLeft, ChevronRight, ExternalLink, Instagram, X } from 'lucide-react'
import { useIsFinePointerDesktop } from '../hooks/useIsDesktop'
import {
  INSTAGRAM_POSTS,
  RESTAURANT_INFO,
  type InstagramPost,
} from '../data/restaurant'

function TiltInstaCard({
  post,
  onOpen,
  index,
}: {
  post: InstagramPost
  onOpen: () => void
  index: number
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false })

  const rotateX = useSpring(useTransform(y, [0, 1], [6, -6]), {
    stiffness: 240,
    damping: 24,
  })
  const rotateY = useSpring(useTransform(x, [0, 1], [-6, 6]), {
    stiffness: 240,
    damping: 24,
  })

  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    x.set(px)
    y.set(py)
    setSpot({ x: px * 100, y: py * 100, active: true })
  }

  const onLeave = () => {
    x.set(0.5)
    y.set(0.5)
    setSpot((p) => ({ ...p, active: false }))
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onOpen}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      data-cursor="INSTAGRAM"
      className="group relative overflow-hidden rounded-[22px] border border-brass/25 bg-charcoal-soft text-left shadow-[0_20px_55px_rgba(0,0,0,0.45)] will-change-transform"
    >
      <div
        aria-hidden="true"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(320px circle at ${spot.x}% ${spot.y}%, rgba(223, 207, 160, 0.2), transparent 65%)`,
        }}
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
      />

      <div className="aspect-square overflow-hidden">
        <img
          src={post.src}
          alt={post.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#0E0A09]/95 via-[#0E0A09]/20 to-transparent" />

      <span className="absolute top-3.5 left-3.5 rounded-full border border-brass/40 bg-charcoal/80 px-2.5 py-1 text-[9px] font-semibold tracking-[0.2em] uppercase text-brass backdrop-blur-md">
        {post.tag}
      </span>

      <div className="absolute right-4 bottom-4 left-4">
        <p className="text-[10px] text-brass/80">{post.date}</p>
        <h3 className="mt-0.5 font-serif text-xl font-normal text-parchment">
          {post.title}
        </h3>
        <p className="mt-1 text-[11px] text-parchment/70 line-clamp-2">
          {post.caption}
        </p>
      </div>
    </motion.button>
  )
}

function FlatInstaCard({
  post,
  onOpen,
  index,
}: {
  post: InstagramPost
  onOpen: () => void
  index: number
}) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.16) }}
      className="group relative overflow-hidden rounded-[22px] border border-brass/25 bg-charcoal-soft text-left shadow-[0_14px_38px_rgba(0,0,0,0.4)]"
    >
      <div className="aspect-[4/3] overflow-hidden sm:aspect-square">
        <img
          src={post.src}
          alt={post.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover md:transition-transform md:duration-700 md:group-hover:scale-105"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#0E0A09]/95 via-[#0E0A09]/20 to-transparent" />

      <span className="absolute top-3.5 left-3.5 rounded-full border border-brass/40 bg-charcoal/80 px-2.5 py-1 text-[9px] font-semibold tracking-[0.2em] uppercase text-brass">
        {post.tag}
      </span>

      <div className="absolute right-4 bottom-4 left-4">
        <p className="text-[10px] text-brass/80">{post.date}</p>
        <h3 className="mt-0.5 font-serif text-xl font-normal text-parchment">
          {post.title}
        </h3>
        <p className="mt-1 text-[11px] text-parchment/70 line-clamp-2">
          {post.caption}
        </p>
      </div>
    </motion.button>
  )
}

export function InstagramWall() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null)
  const isFineDesktop = useIsFinePointerDesktop()

  useEffect(() => {
    if (selectedIdx === null) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIdx(null)
      if (e.key === 'ArrowRight') {
        setSelectedIdx((p) =>
          p === null ? null : (p + 1) % INSTAGRAM_POSTS.length,
        )
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((p) =>
          p === null
            ? null
            : (p - 1 + INSTAGRAM_POSTS.length) % INSTAGRAM_POSTS.length,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIdx])

  return (
    <section
      id="instagram"
      className="relative overflow-hidden bg-gradient-to-b from-charcoal via-maroon-deep/45 to-charcoal py-20 text-parchment sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Real Instagram Header Banner */}
        <div className="maroon-glass flex flex-col justify-between gap-6 rounded-[28px] p-6 sm:flex-row sm:items-center sm:p-9">
          <div className="flex items-center gap-5">
            <div className="relative h-16 w-16 shrink-0 rounded-full bg-gradient-to-tr from-brass-rich via-ember to-brass p-[2.5px] sm:h-20 sm:w-20">
              <img
                src={RESTAURANT_INFO.logoSrc}
                alt="Ali Baba Kebap Instagram profil fotoğrafı"
                loading="lazy"
                decoding="async"
                className="h-full w-full rounded-full border-2 border-charcoal object-cover"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-brass">
                  <Instagram className="h-4 w-4" />
                  {RESTAURANT_INFO.instagramHandle}
                </span>
                <span className="rounded-full bg-maroon px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-brass">
                  Aktif Instagram Vitrini
                </span>
              </div>
              <h2 className="mt-1 font-display text-2xl font-normal text-parchment sm:text-4xl">
                OCAKBAŞINDAN <em className="font-serif italic text-brass">Canlı Paylaşımlar</em>
              </h2>
              <p className="mt-1 text-xs text-parchment/75">
                {RESTAURANT_INFO.instagramFollowers} Takipçi •{' '}
                {RESTAURANT_INFO.instagramPosts} Gönderi • Bir Adana Markası
              </p>
            </div>
          </div>

          <a
            href={RESTAURANT_INFO.instagramUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="TAKİP ET"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brass-rich via-brass to-[#F4E6BC] px-6 py-3.5 text-xs font-bold tracking-[0.18em] uppercase text-charcoal shadow-lg transition-transform hover:scale-[1.02]"
          >
            <Instagram className="h-4 w-4" />
            <span>Instagram’da Gör</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 8 Real Instagram Post Thumbnails */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INSTAGRAM_POSTS.map((post, idx) =>
            isFineDesktop ? (
              <TiltInstaCard
                key={post.id}
                post={post}
                index={idx}
                onOpen={() => setSelectedIdx(idx)}
              />
            ) : (
              <FlatInstaCard
                key={post.id}
                post={post}
                index={idx}
                onOpen={() => setSelectedIdx(idx)}
              />
            ),
          )}
        </div>
      </div>

      {/* Portaled Instagram Post Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedIdx !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedIdx(null)}
                className="fixed inset-0 z-[95] flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-xl sm:p-8"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIdx(null)}
                  aria-label="Instagram penceresini kapat"
                  className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-brass/45 bg-charcoal/90 text-parchment hover:bg-brass hover:text-charcoal"
                >
                  <X className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedIdx(
                      (selectedIdx - 1 + INSTAGRAM_POSTS.length) %
                        INSTAGRAM_POSTS.length,
                    )
                  }}
                  aria-label="Önceki gönderi"
                  className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-brass/45 bg-charcoal/90 text-parchment hover:bg-brass hover:text-charcoal sm:left-8"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedIdx((selectedIdx + 1) % INSTAGRAM_POSTS.length)
                  }}
                  aria-label="Sonraki gönderi"
                  className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-brass/45 bg-charcoal/90 text-parchment hover:bg-brass hover:text-charcoal sm:right-8"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                <motion.div
                  key={INSTAGRAM_POSTS[selectedIdx].id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-2xl overflow-hidden rounded-[24px] border border-brass/40 bg-charcoal-soft"
                >
                  <img
                    src={INSTAGRAM_POSTS[selectedIdx].src}
                    alt={INSTAGRAM_POSTS[selectedIdx].title}
                    className="max-h-[68vh] w-full bg-charcoal object-contain"
                  />
                  <div className="flex flex-col justify-between gap-3 border-t border-brass/20 px-6 py-4 sm:flex-row sm:items-center">
                    <div>
                      <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-brass">
                        {INSTAGRAM_POSTS[selectedIdx].date} •{' '}
                        {INSTAGRAM_POSTS[selectedIdx].tag}
                      </span>
                      <h4 className="font-serif text-2xl text-parchment">
                        {INSTAGRAM_POSTS[selectedIdx].title}
                      </h4>
                      <p className="mt-0.5 text-xs text-parchment/70">
                        {INSTAGRAM_POSTS[selectedIdx].caption}
                      </p>
                    </div>
                    <a
                      href={RESTAURANT_INFO.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 rounded-full bg-brass px-4 py-2 text-[11px] font-bold tracking-wider uppercase text-charcoal"
                    >
                      Profili Aç →
                    </a>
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
