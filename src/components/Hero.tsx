import { useRef } from 'react'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDownRight, Crown, Flame, MapPin, Star } from 'lucide-react'
import { useIsDesktop, useIsLargeDesktop } from '../hooks/useIsDesktop'
import { RESTAURANT_INFO, buildWhatsAppUrl } from '../data/restaurant'
import { MagneticButton } from './MagneticButton'

function HeroLeftCopy({
  waOrderUrl,
  fastMobile,
}: {
  waOrderUrl: string
  fastMobile: boolean
}) {
  const d = (desktopDelay: number, mobileDelay: number) =>
    fastMobile ? mobileDelay : desktopDelay

  return (
    <div className="lg:col-span-7">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: fastMobile ? 0.4 : 0.7, delay: d(1.02, 0.08) }}
        className="maroon-glass inline-flex flex-wrap items-center gap-3 rounded-full px-4 py-2"
      >
        <span className="flex items-center gap-1.5 text-brass">
          <Crown className="h-3.5 w-3.5" />
          <strong className="text-xs font-semibold tracking-wider">
            {RESTAURANT_INFO.googleRating}
          </strong>
          <Star className="h-3 w-3 fill-brass text-brass" />
        </span>
        <span className="h-3 w-[1px] bg-brass/30" />
        <span className="text-[11px] font-medium tracking-wider text-parchment/90">
          {RESTAURANT_INFO.googleReviewCount}+ Google Yorumu
        </span>
        <span className="hidden sm:inline-block h-3 w-[1px] bg-brass/30" />
        <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-brass">
          <MapPin className="h-3 w-3" />
          Çünür • Yeni Otogar Karşısı
        </span>
      </motion.div>

      <h1 className="mt-7 font-display text-4xl leading-[1.03] font-normal tracking-[0.04em] text-parchment sm:text-6xl xl:text-[72px]">
        <span className="block overflow-hidden pb-1">
          <motion.span
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{
              duration: fastMobile ? 0.5 : 0.85,
              delay: d(1.12, 0.14),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="block"
          >
            BENZERİ DEĞİL,
          </motion.span>
        </span>

        <span className="block overflow-hidden pb-1">
          <motion.span
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{
              duration: fastMobile ? 0.5 : 0.85,
              delay: d(1.24, 0.2),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-brass-foil block font-semibold"
          >
            TA KENDİSİ.
          </motion.span>
        </span>

        <span className="block overflow-hidden pb-2">
          <motion.span
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{
              duration: fastMobile ? 0.5 : 0.85,
              delay: d(1.36, 0.26),
              ease: [0.22, 1, 0.36, 1],
            }}
            className="block font-serif text-4xl italic font-light tracking-normal text-parchment/95 sm:text-6xl"
          >
            Adana Zırh Kebap &amp; Tantuni
          </motion.span>
        </span>
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: fastMobile ? 0.45 : 0.75, delay: d(1.46, 0.32) }}
        className="mt-6 max-w-xl text-base leading-relaxed font-light text-parchment/82 sm:text-lg"
      >
        Süleyman Demirel Bulvarı’nda gerçek satır kıymasından Adana kebap, Ali
        Baba Special etler, sac tantuniler ve yanında{' '}
        <strong className="font-semibold text-brass">8 çeşit meze ikramı</strong>{' '}
        ile gece 03:00’e kadar ocakbaşı lezzetini yaşayın.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: fastMobile ? 0.45 : 0.75, delay: d(1.56, 0.38) }}
        className="mt-9 flex flex-wrap items-center gap-4"
      >
        <MagneticButton>
          <a
            href="#menu"
            data-cursor="MENÜ"
            className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-brass-rich via-brass to-[#F4E6BC] px-8 py-4 text-xs font-bold tracking-[0.2em] uppercase text-charcoal shadow-[0_18px_50px_rgba(223,207,160,0.35)] transition-shadow hover:shadow-[0_22px_65px_rgba(223,207,160,0.55)]"
          >
            <Flame className="h-4 w-4 text-maroon transition-transform duration-300 md:group-hover:scale-110" />
            <span>Menü &amp; Sipariş</span>
          </a>
        </MagneticButton>

        <MagneticButton>
          <a
            href={waOrderUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="WHATSAPP"
            className="maroon-glass inline-flex items-center gap-2.5 rounded-full px-6 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-brass transition-colors hover:border-brass hover:text-parchment"
          >
            <span>WhatsApp Hızlı Sipariş</span>
            <ArrowDownRight className="h-4 w-4 text-brass" />
          </a>
        </MagneticButton>
      </motion.div>

      {/* Quick Facts Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: fastMobile ? 0.45 : 0.8, delay: d(1.68, 0.44) }}
        className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-brass/20 pt-5 text-xs text-parchment/75"
      >
        <div>
          <span className="block text-[10px] font-semibold tracking-[0.24em] uppercase text-brass">
            Servis Saatleri
          </span>
          <span className="mt-1 block text-parchment">
            {RESTAURANT_INFO.hoursDisplay}
          </span>
        </div>
        <div className="hidden sm:block h-7 w-[1px] bg-brass/25" />
        <div>
          <span className="block text-[10px] font-semibold tracking-[0.24em] uppercase text-brass">
            Sipariş &amp; Rezervasyon
          </span>
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="mt-1 block font-medium text-parchment hover:text-brass"
          >
            {RESTAURANT_INFO.phoneDisplay}
          </a>
        </div>
        <div className="hidden sm:block h-7 w-[1px] bg-brass/25" />
        <div>
          <span className="block text-[10px] font-semibold tracking-[0.24em] uppercase text-brass">
            Konfor Ayrıcalıkları
          </span>
          <span className="mt-1 block text-parchment">
            Özel Otopark • Açık Alan • Oyun Alanı
          </span>
        </div>
      </motion.div>
    </div>
  )
}

function MobileHero({ waOrderUrl }: { waOrderUrl: string }) {
  return (
    <section id="hero" className="relative bg-charcoal">
      <div className="relative flex min-h-[100svh] items-center overflow-hidden bg-charcoal pt-24 pb-16">
        <div className="absolute inset-0 z-0">
          <img
            src="./images/maps/interior-evening.jpg"
            alt="Ali Baba Kebap Isparta akşam salon atmosferi"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover object-center brightness-[0.52] contrast-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E0A09] via-[#0E0A09]/85 to-[#4A1D19]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0A09] via-transparent to-[#0E0A09]/70" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(110,41,34,0.32),transparent_60%)]"
          />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8">
          <HeroLeftCopy waOrderUrl={waOrderUrl} fastMobile />
        </div>
      </div>
    </section>
  )
}

function DesktopHero({
  waOrderUrl,
  showShowcase,
}: {
  waOrderUrl: string
  showShowcase: boolean
}) {
  const containerRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  // Scroll-scrubbed cinema portal transitions (desktop only)
  const portalScale = useTransform(scrollYProgress, [0, 1], [1, 0.91])
  const portalRadius = useTransform(scrollYProgress, [0, 1], ['0px', '36px'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.16])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])

  // 3D pointer parallax for real salon & chef cards
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 })

  const card1X = useTransform(smoothX, [-1, 1], [-14, 14])
  const card1Y = useTransform(smoothY, [-1, 1], [-10, 10])
  const card2X = useTransform(smoothX, [-1, 1], [18, -18])
  const card2Y = useTransform(smoothY, [-1, 1], [12, -12])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
    mouseX.set(((e.clientX - left) / width - 0.5) * 2)
    mouseY.set(((e.clientY - top) / height - 0.5) * 2)
  }

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={showShowcase ? handleMouseMove : undefined}
      className="relative h-[130vh] bg-charcoal"
    >
      <motion.div
        style={{ scale: portalScale, borderRadius: portalRadius }}
        className="sticky top-0 flex h-screen items-center overflow-hidden bg-charcoal pt-28 pb-16"
      >
        {/* Real Evening Dining Hall Backdrop */}
        <motion.div
          style={{ scale: bgScale }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <img
            src="./images/maps/interior-evening.jpg"
            alt="Ali Baba Kebap Isparta akşam salon atmosferi"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover object-center brightness-[0.52] contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E0A09] via-[#0E0A09]/88 to-[#4A1D19]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0A09] via-transparent to-[#0E0A09]/70" />
          <div className="absolute -left-24 top-1/4 h-[440px] w-[440px] rounded-full bg-maroon-glow/28 blur-[150px]" />
        </motion.div>

        <motion.div
          style={{ opacity: contentOpacity, y: contentY }}
          className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12"
        >
          <HeroLeftCopy waOrderUrl={waOrderUrl} fastMobile={false} />

          {/* Right Layered 3D Real Food & Grillmaster Showcase */}
          {showShowcase && (
            <div className="relative lg:col-span-5 h-[535px]">
              <motion.div
                style={{ x: card1X, y: card1Y }}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 1.28, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-0 top-2 w-[79%] overflow-hidden rounded-[26px] border border-brass/45 bg-charcoal-soft shadow-[0_32px_90px_rgba(0,0,0,0.72)]"
              >
                <div className="aspect-[4/4.85] overflow-hidden">
                  <img
                    src="./images/maps/food-adana-board.jpg"
                    alt="Ali Baba Kebap ahşap tahtada gerçek satır Adana kebap sunumu"
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#0E0A09]/92 via-[#0E0A09]/55 to-transparent p-5">
                  <span className="text-[10px] font-semibold tracking-[0.26em] uppercase text-brass">
                    GERÇEK SATIR KIYMASI
                  </span>
                  <p className="mt-1 font-serif text-xl text-parchment">
                    İmza Adana Kebap Sunumu
                  </p>
                </div>
              </motion.div>

              <motion.div
                style={{ x: card2X, y: card2Y }}
                initial={{ opacity: 0, scale: 0.88, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.95, delay: 1.46, ease: [0.22, 1, 0.36, 1] }}
                className="maroon-glass absolute bottom-2 -left-4 w-[48%] overflow-hidden rounded-[22px] p-2 shadow-[0_28px_70px_rgba(0,0,0,0.8)]"
              >
                <div className="aspect-[4/4.5] overflow-hidden rounded-[16px]">
                  <img
                    src="./images/instagram/post-08-grillmaster.jpg"
                    alt="Ali Baba Kebap ustası meşe közü başında"
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="px-2 pt-3 pb-1.5 text-parchment">
                  <p className="text-[9.5px] font-semibold tracking-[0.22em] uppercase text-brass">
                    @ALİBABAKEBAP01 • OCAKBAŞI
                  </p>
                  <p className="mt-0.5 font-serif text-base text-parchment">
                    Köz Başında Ustalık
                  </p>
                </div>
              </motion.div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </section>
  )
}

export function Hero() {
  const isDesktop = useIsDesktop()
  const isLargeDesktop = useIsLargeDesktop()

  const waOrderUrl = buildWhatsAppUrl(
    'Merhaba Ali Baba Kebap, menüden hızlıca paket/masa siparişi vermek istiyorum.',
  )

  return isDesktop ? (
    <DesktopHero waOrderUrl={waOrderUrl} showShowcase={isLargeDesktop} />
  ) : (
    <MobileHero waOrderUrl={waOrderUrl} />
  )
}
