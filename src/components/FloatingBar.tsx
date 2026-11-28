import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, Phone, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { RESTAURANT_INFO, buildWhatsAppUrl } from '../data/restaurant'

export function FloatingBar() {
  const [visible, setVisible] = useState(false)
  const { totalCount, setDrawerOpen } = useCart()

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const galeriEl = document.getElementById('galeri')
      const rezEl = document.getElementById('rezervasyon')
      const footerEl = document.querySelector('footer')

      const inGallery = galeriEl
        ? galeriEl.getBoundingClientRect().top < window.innerHeight * 0.55 &&
          galeriEl.getBoundingClientRect().bottom > window.innerHeight * 0.35
        : false
      const nearRez = rezEl
        ? rezEl.getBoundingClientRect().top < window.innerHeight * 0.72
        : false
      const inFooter = footerEl
        ? footerEl.getBoundingClientRect().top < window.innerHeight - 40
        : false

      setVisible((y > 420 || totalCount > 0) && !inGallery && !nearRez && !inFooter)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [totalCount])

  const quickWa = buildWhatsAppUrl(
    'Merhaba Ali Baba Kebap, paket sipariş veya masa rezervasyonu hakkında bilgi almak istiyorum.',
  )

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.92 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="maroon-glass fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full p-1.5 sm:right-7 sm:bottom-7"
        >
          <a
            href={RESTAURANT_INFO.phoneHref}
            aria-label="Restoranı ara"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brass/35 bg-charcoal/80 text-parchment transition-colors hover:bg-brass hover:text-charcoal"
          >
            <Phone className="h-4 w-4" />
          </a>

          {totalCount > 0 ? (
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              data-cursor="SEPET"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brass-rich via-brass to-[#F4E6BC] px-4 py-2.5 text-[11px] font-bold tracking-[0.14em] uppercase text-charcoal"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Sepeti Tamamla ({totalCount})</span>
            </button>
          ) : (
            <a
              href={quickWa}
              target="_blank"
              rel="noreferrer"
              data-cursor="SİPARİŞ"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brass-rich via-brass to-[#F4E6BC] px-4 py-2.5 text-[11px] font-bold tracking-[0.14em] uppercase text-charcoal"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Sipariş</span>
            </a>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
