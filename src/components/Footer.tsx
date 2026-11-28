import { ArrowUp, Instagram } from 'lucide-react'
import { NAV_LINKS, RESTAURANT_INFO } from '../data/restaurant'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative overflow-hidden bg-charcoal pt-16 pb-10 text-parchment">
      <div className="film-grain absolute inset-0" />
      <div className="brass-hairline w-full opacity-55" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src={RESTAURANT_INFO.logoSrc}
                alt="Ali Baba Kebap & Restaurant Logo"
                className="h-14 w-14 rounded-full border border-brass/70 object-cover"
              />
              <div>
                <p className="font-display text-2xl tracking-[0.18em] text-parchment">
                  {RESTAURANT_INFO.brandName}
                </p>
                <p className="mt-0.5 text-[10px] font-semibold tracking-[0.28em] uppercase text-brass">
                  KEBAP &amp; RESTAURANT • ISPARTA
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-parchment/68">
              {RESTAURANT_INFO.tagline} — Gerçek Adana zırh kıyması, özel kesim
              etler ve 8 çeşit meze ikramıyla Çünür’de.
            </p>
            <a
              href={RESTAURANT_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brass hover:text-parchment"
            >
              <Instagram className="h-4 w-4" />
              <span>{RESTAURANT_INFO.instagramHandle}</span>
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-brass">
              Keşfet
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-parchment/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-brass"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-brass">
              İletişim &amp; Adres
            </p>
            <p className="mt-4 text-sm leading-relaxed text-parchment/75">
              {RESTAURANT_INFO.addressFull}
            </p>
            <p className="mt-3 text-sm">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="font-semibold text-brass transition-colors hover:text-parchment"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </p>
            <p className="mt-2 text-xs text-parchment/55">
              {RESTAURANT_INFO.hoursDisplay}
            </p>
          </div>
        </div>

        {/* Monumental Display Watermark */}
        <div
          className="pointer-events-none my-8 select-none overflow-hidden text-center"
          aria-hidden="true"
        >
          <span className="text-outline-brass block font-display text-[15vw] leading-none font-normal tracking-[0.08em] opacity-35 sm:text-[124px]">
            ALİ BABA
          </span>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-parchment/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_INFO.brandFull}. Tüm
            hakları saklıdır.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-brass/35 px-4 py-2 text-[11px] tracking-[0.2em] uppercase text-brass transition-colors hover:bg-brass hover:text-charcoal"
          >
            <span>Yukarı Çık</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
