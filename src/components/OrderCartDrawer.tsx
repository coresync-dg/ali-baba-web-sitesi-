import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { RESTAURANT_INFO, buildWhatsAppUrl } from '../data/restaurant'

type DeliveryMode =
  | 'Adrese Paket Servis'
  | 'Arabaya / Gel-Al Servis'
  | 'Masaya Ön Sipariş'

const DELIVERY_MODES: DeliveryMode[] = [
  'Adrese Paket Servis',
  'Arabaya / Gel-Al Servis',
  'Masaya Ön Sipariş',
]

export function OrderCartDrawer() {
  const {
    items,
    isDrawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeItem,
    clearCart,
    totalCount,
    subtotal,
  } = useCart()

  const [deliveryMode, setDeliveryMode] =
    useState<DeliveryMode>('Adrese Paket Servis')
  const [customerName, setCustomerName] = useState('')
  const [addressOrNote, setAddressOrNote] = useState('')

  useEffect(() => {
    if (!isDrawerOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isDrawerOpen, setDrawerOpen])

  const whatsappUrl = useMemo(() => {
    const lines = [
      'Merhaba Ali Baba Kebap & Restaurant,',
      '',
      `Sipariş Tipi: ${deliveryMode}`,
      'Sipariş Özeti:',
      ...items.map(
        (i) =>
          `- ${i.quantity}x ${i.name} (${i.portionLabel}) — ₺${
            i.unitPrice * i.quantity
          }`,
      ),
      '',
      `Tahmini Toplam: ₺${subtotal}`,
    ]
    if (customerName.trim()) {
      lines.push(`Ad Soyad: ${customerName.trim()}`)
    }
    if (addressOrNote.trim()) {
      lines.push(`Adres / Not: ${addressOrNote.trim()}`)
    }
    return buildWhatsAppUrl(lines.join('\n'))
  }, [items, deliveryMode, subtotal, customerName, addressOrNote])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {isDrawerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 z-[95] flex justify-end bg-charcoal/80 backdrop-blur-md"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full max-w-md flex-col border-l border-brass/30 bg-charcoal text-parchment shadow-[-24px_0_80px_rgba(0,0,0,0.75)]"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-brass/20 px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-brass/45 bg-maroon text-brass">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-brass">
                    KOMİSYONSUZ WHATSAPP SİPARİŞİ
                  </p>
                  <h3 className="font-serif text-2xl text-parchment">
                    Sipariş Sepetim ({totalCount})
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Sepeti kapat"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-brass/40 bg-charcoal-soft text-parchment transition-colors hover:bg-brass hover:text-charcoal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <img
                    src={RESTAURANT_INFO.logoSrc}
                    alt="Ali Baba Kebap"
                    className="h-16 w-16 rounded-full border border-brass/40 opacity-80"
                  />
                  <p className="mt-4 font-serif text-2xl text-parchment">
                    Sepetiniz Şu An Boş
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-parchment/65">
                    Menüden Adana kebap, special etler veya tantuni çeşitlerinden
                    seçerek hızlıca WhatsApp siparişi oluşturabilirsiniz.
                  </p>
                  <a
                    href="#menu"
                    onClick={() => setDrawerOpen(false)}
                    className="mt-6 rounded-full bg-gradient-to-r from-brass-rich to-brass px-6 py-3 text-xs font-bold tracking-[0.16em] uppercase text-charcoal"
                  >
                    Menüye Git
                  </a>
                </div>
              ) : (
                <>
                  {items.map((entry) => (
                    <div
                      key={entry.key}
                      className="flex items-center gap-3.5 rounded-2xl border border-brass/20 bg-charcoal-soft p-3"
                    >
                      <img
                        src={entry.image}
                        alt={entry.name}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="truncate font-display text-sm font-semibold text-parchment">
                          {entry.name}
                        </h4>
                        <p className="text-[11px] text-brass/85">
                          {entry.portionLabel} •{' '}
                          {entry.unitPrice === 0
                            ? 'İkram'
                            : `₺${entry.unitPrice}`}
                        </p>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2 rounded-full border border-brass/30 bg-charcoal px-2 py-0.5">
                            <button
                              type="button"
                              onClick={() => updateQuantity(entry.key, -1)}
                              aria-label="Adet azalt"
                              className="p-1 text-brass hover:text-parchment"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="text-xs font-semibold tabular-nums">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(entry.key, 1)}
                              aria-label="Adet artır"
                              className="p-1 text-brass hover:text-parchment"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <span className="text-xs font-bold text-brass tabular-nums">
                              ₺{entry.unitPrice * entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeItem(entry.key)}
                              aria-label="Ürünü kaldır"
                              className="text-parchment/45 hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Service Mode & Notes */}
                  <div className="space-y-4 border-t border-brass/20 pt-5">
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-brass">
                        Teslimat / Servis Tipi
                      </p>
                      <div className="mt-2 grid grid-cols-1 gap-1.5">
                        {DELIVERY_MODES.map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setDeliveryMode(mode)}
                            className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                              deliveryMode === mode
                                ? 'border-brass bg-maroon text-brass font-semibold'
                                : 'border-white/10 bg-charcoal-soft text-parchment/75 hover:border-brass/40'
                            }`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                    </div>

                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Adınız Soyadınız (İsteğe bağlı)"
                      className="w-full rounded-xl border border-white/15 bg-charcoal-soft px-3.5 py-2.5 text-xs text-parchment placeholder:text-parchment/40 focus:border-brass focus:outline-none"
                    />
                    <input
                      type="text"
                      value={addressOrNote}
                      onChange={(e) => setAddressOrNote(e.target.value)}
                      placeholder="Mahalle/Adres veya Acılı-Acısız Notu"
                      className="w-full rounded-xl border border-white/15 bg-charcoal-soft px-3.5 py-2.5 text-xs text-parchment placeholder:text-parchment/40 focus:border-brass focus:outline-none"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Footer Checkout */}
            {items.length > 0 && (
              <div className="border-t border-brass/25 bg-charcoal-soft px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] tracking-[0.2em] uppercase text-parchment/60">
                      Tahmini Tutar
                    </span>
                    <span className="font-display text-2xl font-bold text-brass tabular-nums">
                      ₺{subtotal}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs text-parchment/55 underline hover:text-parchment"
                  >
                    Sepeti Temizle
                  </button>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-brass-rich via-brass to-[#F4E6BC] px-6 py-4 text-xs font-bold tracking-[0.18em] uppercase text-charcoal shadow-[0_12px_36px_rgba(223,207,160,0.3)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp ile Komisyonsuz Sipariş Ver</span>
                </a>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
