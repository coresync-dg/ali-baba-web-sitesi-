import { useEffect, useState } from 'react'

const SECTIONS = [
  { id: 'hero', label: 'Vitrin' },
  { id: 'hikaye', label: 'Hikayemiz' },
  { id: 'menu', label: 'Menü' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'yorumlar', label: 'Yorumlar' },
  { id: 'rezervasyon', label: 'Rezervasyon' },
]

export function SectionRail() {
  const [activeId, setActiveId] = useState('hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: 0.05 },
    )

    for (const sec of SECTIONS) {
      const el = document.getElementById(sec.id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <aside
      aria-label="Sayfa bölümleri"
      className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {SECTIONS.map((sec, idx) => {
        const active = activeId === sec.id
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            aria-label={sec.label}
            className="group relative flex items-center gap-2.5"
          >
            <span className="pointer-events-none rounded-full border border-brass/45 bg-charcoal/95 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.18em] uppercase text-brass opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 translate-x-2 group-hover:translate-x-0 group-hover:opacity-100">
              0{idx + 1} • {sec.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? 'h-3 w-3 bg-brass shadow-[0_0_14px_rgba(223,207,160,0.95)] ring-2 ring-maroon/80'
                  : 'h-2 w-2 border border-brass/60 bg-charcoal/85 group-hover:border-brass group-hover:bg-brass/60'
              }`}
            />
          </a>
        )
      })}
    </aside>
  )
}
