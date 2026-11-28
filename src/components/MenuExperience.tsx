import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Plus, Search, ShoppingBag, Sparkles } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useIsDesktop } from '../hooks/useIsDesktop'
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
  type MenuItem,
} from '../data/restaurant'

function MenuCard({ item }: { item: MenuItem }) {
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(
    item.defaultVariantIndex,
  )
  const [justAdded, setJustAdded] = useState(false)
  const { addItem } = useCart()

  const activeVariant =
    item.variants[selectedVariantIdx] ?? item.variants[0]

  const handleAdd = () => {
    addItem({
      itemId: item.id,
      name: item.name,
      portionLabel: activeVariant.label,
      unitPrice: activeVariant.price,
      image: item.image,
    })
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1100)
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-[22px] border border-ink/10 bg-white shadow-[0_12px_38px_rgba(24,17,15,0.06)] transition-all duration-300 md:hover:-translate-y-1 hover:border-maroon/40 hover:shadow-[0_22px_55px_rgba(74,29,25,0.14)]">
      {/* Real Menum.co Product Photo */}
      <div className="relative aspect-[16/11] overflow-hidden bg-charcoal-soft">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out md:group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0A09]/75 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded-full border border-brass/50 bg-charcoal/85 px-2.5 py-1 text-[9.5px] font-semibold tracking-[0.2em] uppercase text-brass backdrop-blur-md">
            {item.category}
          </span>
          {item.badge && (
            <span className="rounded-full bg-maroon px-2.5 py-1 text-[9.5px] font-semibold tracking-wider uppercase text-brass shadow">
              {item.badge}
            </span>
          )}
        </div>

        <div className="absolute right-3 bottom-3 rounded-full border border-brass/50 bg-charcoal/90 px-3.5 py-1 text-sm font-bold text-brass shadow backdrop-blur-md tabular-nums">
          {activeVariant.price === 0 ? 'İKRAM' : `₺${activeVariant.price}`}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-display text-lg font-semibold tracking-wide text-ink">
            {item.name}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-taupe">
            {item.description}
          </p>
        </div>

        <div className="mt-5 space-y-3 border-t border-ink/8 pt-4">
          {/* Interactive Portion Switcher */}
          {item.variants.length > 1 ? (
            <div className="flex flex-wrap gap-1.5">
              {item.variants.map((variant, idx) => {
                const active = selectedVariantIdx === idx
                return (
                  <button
                    key={variant.label}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      active
                        ? 'border-maroon bg-maroon text-brass font-semibold'
                        : 'border-ink/12 bg-parchment text-taupe hover:border-maroon/40 hover:text-ink'
                    }`}
                  >
                    {variant.label}
                  </button>
                )
              })}
            </div>
          ) : (
            <p className="text-[11px] font-medium tracking-wider uppercase text-taupe">
              Porsiyon: {activeVariant.label}
            </p>
          )}

          {/* Add to WhatsApp Cart CTA */}
          <button
            type="button"
            onClick={handleAdd}
            data-cursor="EKLE"
            className={`flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[11px] font-bold tracking-[0.16em] uppercase transition-all ${
              justAdded
                ? 'bg-emerald-800 text-parchment'
                : 'bg-charcoal text-brass hover:bg-maroon'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Sepete Eklendi</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                <span>
                  Sepete Ekle •{' '}
                  {activeVariant.price === 0
                    ? 'Ücretsiz'
                    : `₺${activeVariant.price}`}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}

export function MenuExperience() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>('ALİ BABA SPECİAL')
  const [searchQuery, setSearchQuery] = useState('')
  const { totalCount, subtotal, setDrawerOpen } = useCart()
  const isDesktop = useIsDesktop()

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR')
    return MENU_ITEMS.filter((item) => {
      const matchesCat =
        activeCategory === 'Tümü' || item.category === activeCategory
      const matchesSearch =
        !q ||
        item.name.toLocaleLowerCase('tr-TR').includes(q) ||
        item.description.toLocaleLowerCase('tr-TR').includes(q) ||
        item.category.toLocaleLowerCase('tr-TR').includes(q)
      return matchesCat && matchesSearch
    })
  }, [activeCategory, searchQuery])

  return (
    <section
      id="menu"
      className="relative bg-parchment py-20 text-ink sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading + Search + Live Cart Summary Pill */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block text-[11px] font-semibold tracking-[0.34em] uppercase text-maroon">
              GERÇEK FİYATLI DİJİTAL MENÜ • KOMİSYONSUZ SİPARİŞ
            </span>
            <h2 className="mt-2 font-display text-4xl leading-[1.08] font-normal text-ink sm:text-5xl">
              OCAKBAŞI <em className="font-serif italic text-maroon">Menümüz</em>
            </h2>
            <p className="mt-3 text-sm text-taupe">
              Porsiyon seçeneğinizi belirleyip sepetinize ekleyin; komisyon
              olmadan tek tıkla WhatsApp üzerinden işletmemize iletin.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-64 sm:flex-none">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-taupe" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Menüde ara (Adana, Ciğer...)"
                aria-label="Menüde ürün ara"
                className="w-full rounded-full border border-ink/15 bg-white py-2.5 pr-4 pl-10 text-xs text-ink placeholder:text-taupe/60 focus:border-maroon focus:outline-none"
              />
            </div>

            {totalCount > 0 && (
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-brass shadow-md transition-transform hover:scale-[1.02]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>
                  Sepetim ({totalCount}) • ₺{subtotal}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Special Hospitality Banner */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-maroon/20 bg-sand/85 px-5 py-4 text-xs sm:text-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-maroon text-brass">
              <Sparkles className="h-4 w-4" />
            </span>
            <p className="text-ink">
              <strong className="font-semibold text-maroon">
                Ali Baba İkram Standardı:
              </strong>{' '}
              Tüm ızgara ve kebap çeşitlerimiz{' '}
              <strong>8 çeşit taze meze ikramı</strong> ve ardından taze
              demlenmiş <strong>Türk Çayı</strong> ikramıyla servis edilir.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-7 flex flex-wrap gap-2 rounded-2xl border border-ink/10 bg-sand/75 p-1.5">
          {MENU_CATEGORIES.map((category) => {
            const active = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-xl px-3.5 py-2 text-[11px] font-semibold tracking-wider uppercase transition-colors ${
                  active
                    ? isDesktop
                      ? 'text-brass'
                      : 'bg-maroon text-brass shadow-sm'
                    : 'text-taupe hover:text-ink'
                }`}
              >
                {isDesktop && active && (
                  <motion.span
                    layoutId="activeMenuCategory"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-xl bg-maroon shadow-sm"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            )
          })}
        </div>

        {/* Menu Grid — no FLIP layout/popLayout so cards never overlap or warp on scroll */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-ink/10 bg-white p-10 text-center">
            <p className="font-serif text-2xl text-ink">
              Aradığınız kriterde ürün bulunamadı.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setActiveCategory('Tümü')
              }}
              className="mt-4 rounded-full bg-maroon px-5 py-2 text-xs font-semibold tracking-wider uppercase text-brass"
            >
              Tüm Menüyü Göster
            </button>
          </div>
        ) : (
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
