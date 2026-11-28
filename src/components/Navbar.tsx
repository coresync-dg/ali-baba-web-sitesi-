import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { NAV_LINKS, RESTAURANT_INFO, buildWhatsAppUrl } from '../data/restaurant'
import { MagneticButton } from './MagneticButton'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { totalCount, setDrawerOpen } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const quickWaUrl = buildWhatsAppUrl(
    'Merhaba Ali Baba Kebap, masa rezervasyonu veya paket sipariş hakkında bilgi almak istiyorum.',
  )

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0E0A09]/95 backdrop-blur-2xl py-3 shadow-[0_14px_50px_rgba(0,0,0,0.65)]'
            : 'bg-gradient-to-b from-[#0E0A09]/90 via-[#0E0A09]/45 to-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8">
          {/* Official Brand Emblem + Title */}
          <a
            href="#hero"
            className="group flex items-center gap-3 focus:outline-none"
            data-cursor="VİTRİN"
          >
            <img
              src={RESTAURANT_INFO.logoSrc}
              alt="Ali Baba Kebap & Restaurant Logo"
              className="h-11 w-11 rounded-full border border-brass/70 object-cover shadow-[0_0_20px_rgba(223,207,160,0.22)] transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg tracking-[0.2em] text-parchment transition-colors group-hover:text-brass sm:text-xl">
                ALİ BABA
              </span>
              <span className="mt-1 text-[9px] font-semibold tracking-[0.3em] uppercase text-brass">
                KEBAP &amp; RESTAURANT
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-[11.5px] font-semibold tracking-[0.18em] uppercase text-parchment/82 transition-colors hover:text-brass"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brass opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="hidden xl:flex items-center gap-2 text-xs font-medium tracking-wider text-parchment/85 transition-colors hover:text-brass"
            >
              <Phone className="h-3.5 w-3.5 text-brass" />
              <span>{RESTAURANT_INFO.phoneDisplay}</span>
            </a>

            {/* Live Order Cart Trigger */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Sipariş sepetini aç"
              className="relative inline-flex items-center gap-2 rounded-full border border-brass/45 bg-maroon/75 px-3.5 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-brass transition-colors hover:bg-brass hover:text-charcoal sm:px-4"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sepet</span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brass px-1.5 text-[10px] font-bold text-charcoal tabular-nums">
                {totalCount}
              </span>
            </button>

            <div className="hidden md:block">
              <MagneticButton>
                <a
                  href="#rezervasyon"
                  data-cursor="MASA AYIRT"
                  className="inline-flex items-center rounded-full bg-gradient-to-r from-brass-rich via-brass to-[#F4E6BC] px-4 py-2.5 text-[11px] font-bold tracking-[0.16em] uppercase text-charcoal shadow-[0_0_24px_rgba(223,207,160,0.28)]"
                >
                  Rezervasyon
                </a>
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Menüyü aç"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brass/35 bg-charcoal-soft text-parchment lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {scrolled && <div className="brass-hairline mt-3 w-full opacity-55" />}
      </header>

      {/* Circular-Reveal Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] flex flex-col justify-between bg-charcoal px-6 py-8 lg:hidden"
          >
            <div className="film-grain absolute inset-0" />
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={RESTAURANT_INFO.logoSrc}
                  alt="Ali Baba Kebap"
                  className="h-11 w-11 rounded-full border border-brass/70 object-cover"
                />
                <div className="flex flex-col leading-none">
                  <span className="font-display text-xl tracking-[0.18em] text-parchment">
                    ALİ BABA
                  </span>
                  <span className="mt-1 text-[9px] tracking-[0.3em] uppercase text-brass">
                    BİR ADANA MARKASI
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Menüyü kapat"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-brass/35 bg-white/5 text-parchment"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="relative z-10 my-auto flex flex-col gap-4">
              {NAV_LINKS.map((link, idx) => (
                <div key={link.href} className="overflow-hidden">
                  <motion.a
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.1 + idx * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-baseline gap-4 font-serif text-4xl font-normal text-parchment transition-colors hover:text-brass"
                  >
                    <span className="font-sans text-xs tracking-widest text-brass">
                      0{idx + 1}
                    </span>
                    <span>{link.label}</span>
                  </motion.a>
                </div>
              ))}
            </nav>

            <div className="relative z-10 space-y-3 border-t border-brass/25 pt-5">
              <p className="text-xs text-parchment/70">
                {RESTAURANT_INFO.addressShort}
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={quickWaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center rounded-full bg-gradient-to-r from-brass-rich to-brass px-4 py-3 text-xs font-bold tracking-widest uppercase text-charcoal"
                >
                  WhatsApp
                </a>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="flex items-center justify-center rounded-full border border-brass/45 px-4 py-3 text-xs font-semibold tracking-widest uppercase text-brass"
                >
                  Hemen Ara
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
