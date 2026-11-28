import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react'
import { RESTAURANT_INFO, buildWhatsAppUrl } from '../data/restaurant'
import { MagneticButton } from './MagneticButton'

const GUEST_COUNTS = ['2 Kişi', '4 Kişi', '6 Kişi', '8+ Grup']
const DAY_OPTIONS = ['Bugün', 'Yarın', 'Hafta İçi', 'Hafta Sonu']
const TIME_OPTIONS = ['12:30', '16:00', '19:30', '21:00', '23:00', '01:00']
const ZONE_OPTIONS = [
  'Kapalı Aile Salonu (Loca)',
  'Açık Hava Bahçe Veranda',
  'Çocuk Oyun Alanına Yakın Masa',
]

export function ReservationConcierge() {
  const [guestCount, setGuestCount] = useState(GUEST_COUNTS[1])
  const [day, setDay] = useState(DAY_OPTIONS[0])
  const [timeSlot, setTimeSlot] = useState(TIME_OPTIONS[2])
  const [zone, setZone] = useState(ZONE_OPTIONS[0])
  const [guestName, setGuestName] = useState('')
  const [guestNote, setGuestNote] = useState('')

  const whatsappMessage = useMemo(() => {
    const lines = [
      'Merhaba Ali Baba Kebap & Restaurant,',
      '',
      'Masa Rezervasyon Talebi:',
      `• Kişi Sayısı: ${guestCount}`,
      `• Gün / Saat: ${day} — ${timeSlot}`,
      `• Masa Tercihi: ${zone}`,
    ]
    if (guestName.trim()) {
      lines.push(`• Ad Soyad: ${guestName.trim()}`)
    }
    if (guestNote.trim()) {
      lines.push(`• Not: ${guestNote.trim()}`)
    }
    lines.push('', 'Uygunluk teyidiniz için teşekkür ederiz.')
    return lines.join('\n')
  }, [guestCount, day, timeSlot, zone, guestName, guestNote])

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(whatsappMessage),
    [whatsappMessage],
  )

  return (
    <section
      id="rezervasyon"
      className="relative bg-parchment py-24 text-ink sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive VIP Masa Rezervasyon Konsiyerji */}
          <div className="rounded-[28px] border border-ink/10 bg-white p-6 shadow-[0_24px_80px_rgba(24,17,15,0.08)] sm:p-10 lg:col-span-7">
            <span className="inline-block text-[11px] font-semibold tracking-[0.34em] uppercase text-maroon">
              WHATSAPP MASA REZERVASYONU
            </span>
            <h2 className="mt-2 font-display text-3xl font-normal text-ink sm:text-5xl">
              MASANIZI{' '}
              <em className="font-serif italic text-maroon">Hemen Ayırtın</em>
            </h2>
            <p className="mt-2 text-sm text-taupe">
              Aile yemeği, öğrenci buluşması veya gece geç saat ocakbaşı keyfi
              için dilediğiniz alanı seçip tek tıkla rezervasyon iletin.
            </p>

            {/* Guest Count & Day */}
            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] uppercase text-ink/75">
                  <Users className="h-3.5 w-3.5 text-maroon" />
                  Kişi Sayısı
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {GUEST_COUNTS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGuestCount(g)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${
                        guestCount === g
                          ? 'border-maroon bg-maroon font-semibold text-brass'
                          : 'border-ink/12 bg-parchment text-taupe hover:border-maroon/40'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] uppercase text-ink/75">
                  <Calendar className="h-3.5 w-3.5 text-maroon" />
                  Gün Seçimi
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {DAY_OPTIONS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDay(d)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${
                        day === d
                          ? 'border-maroon bg-maroon font-semibold text-brass'
                          : 'border-ink/12 bg-parchment text-taupe hover:border-maroon/40'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Time Slots */}
            <div className="mt-6">
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.18em] uppercase text-ink/75">
                <Clock className="h-3.5 w-3.5 text-maroon" />
                Saat Seçimi (10:00 – 03:00 Açık)
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {TIME_OPTIONS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTimeSlot(t)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors tabular-nums ${
                      timeSlot === t
                        ? 'border-maroon bg-maroon text-brass'
                        : 'border-ink/12 bg-parchment text-taupe hover:border-maroon/40'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Zone Preference */}
            <div className="mt-6">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-ink/75">
                Alan Tercihi
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ZONE_OPTIONS.map((z) => (
                  <button
                    key={z}
                    type="button"
                    onClick={() => setZone(z)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                      zone === z
                        ? 'border-maroon bg-maroon font-semibold text-brass'
                        : 'border-ink/12 bg-parchment text-taupe hover:border-maroon/40'
                    }`}
                  >
                    {z}
                  </button>
                ))}
              </div>
            </div>

            {/* Name & Note */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Adınız Soyadınız (İsteğe bağlı)"
                aria-label="Rezervasyon için adınız soyadınız"
                className="w-full rounded-xl border border-ink/15 bg-parchment px-4 py-2.5 text-sm text-ink placeholder:text-taupe/55 focus:border-maroon focus:outline-none"
              />
              <input
                type="text"
                value={guestNote}
                onChange={(e) => setGuestNote(e.target.value)}
                placeholder="Özel not (Bebek sandalyesi vb.)"
                aria-label="Özel not"
                className="w-full rounded-xl border border-ink/15 bg-parchment px-4 py-2.5 text-sm text-ink placeholder:text-taupe/55 focus:border-maroon focus:outline-none"
              />
            </div>

            <div className="mt-6 rounded-2xl border border-maroon/20 bg-sand/75 p-4">
              <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-maroon">
                WHATSAPP REZERVASYON ÖNİZLEMESİ
              </p>
              <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-ink/90">
                {whatsappMessage}
              </p>
            </div>

            <MagneticButton className="mt-6 w-full">
              <motion.a
                whileTap={{ scale: 0.98 }}
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="ONAYLA"
                className="flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-maroon-deep via-maroon to-maroon-glow px-7 py-4 text-xs font-bold tracking-[0.2em] uppercase text-brass shadow-[0_14px_40px_rgba(74,29,25,0.28)]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp ile Masa Rezervasyonu Gönder</span>
              </motion.a>
            </MagneticButton>
          </div>

          {/* Right: Real Exterior Evening Photo + Interactive Architectural Isparta Map */}
          <div className="flex flex-col overflow-hidden rounded-[28px] border border-brass/30 bg-charcoal text-parchment shadow-[0_24px_80px_rgba(14,10,9,0.32)] lg:col-span-5">
            <div className="relative h-48 w-full overflow-hidden">
              <img
                src="./images/maps/exterior-evening.jpg"
                alt="Ali Baba Kebap Tantuni Çünür akşam dış görünüm"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
              <span className="absolute bottom-3 left-6 text-[10px] font-semibold tracking-[0.28em] uppercase text-brass">
                ÇÜNÜR • YENİ OTOGAR KARŞISI
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="font-serif text-3xl font-normal text-parchment">
                Konum &amp; Doğrudan Hat
              </h3>

              <div className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                  <p className="leading-relaxed text-parchment/80">
                    {RESTAURANT_INFO.addressFull}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-brass" />
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="font-semibold text-brass hover:text-parchment"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-brass" />
                  <span className="text-parchment/80">
                    {RESTAURANT_INFO.hoursDisplay}
                  </span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <a
                  href={RESTAURANT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-brass/45 bg-maroon/65 px-4 py-3 text-[11px] font-semibold tracking-[0.14em] uppercase text-brass transition-colors hover:bg-brass hover:text-charcoal"
                >
                  <span>Yol Tarifi Al</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-3 text-[11px] font-semibold tracking-[0.14em] uppercase text-parchment transition-colors hover:border-brass/60"
                >
                  <Phone className="h-3.5 w-3.5 text-brass" />
                  <span>Hemen Ara</span>
                </a>
              </div>
            </div>

            {/* Architectural Interactive Location Card */}
            <a
              href={RESTAURANT_INFO.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="HARİTA"
              className="group relative flex flex-1 min-h-[210px] w-full flex-col justify-between overflow-hidden border-t border-brass/20 bg-charcoal-soft p-6"
            >
              <svg
                viewBox="0 0 400 220"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-40 transition-transform duration-700 md:group-hover:scale-105"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="alibaba-map-grid"
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 32 0 L 0 0 0 32"
                      fill="none"
                      stroke="#DFCFA0"
                      strokeOpacity="0.2"
                      strokeWidth="0.7"
                    />
                  </pattern>
                </defs>
                <rect width="400" height="220" fill="url(#alibaba-map-grid)" />
                <path
                  d="M -20 150 Q 140 118 230 92 T 420 50"
                  fill="none"
                  stroke="#DFCFA0"
                  strokeOpacity="0.48"
                  strokeWidth="2.4"
                />
                <path
                  d="M 110 -10 L 185 230"
                  fill="none"
                  stroke="#C5A662"
                  strokeOpacity="0.3"
                  strokeWidth="1.5"
                />
                <circle
                  cx="215"
                  cy="96"
                  r="44"
                  fill="#4A1D19"
                  fillOpacity="0.32"
                  stroke="#DFCFA0"
                  strokeOpacity="0.38"
                  strokeDasharray="3 4"
                />
              </svg>

              <div className="relative z-10 flex items-center justify-between">
                <span className="rounded-full border border-brass/35 bg-charcoal/85 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-brass backdrop-blur-sm">
                  37.80° N • 30.53° E • ÇÜNÜR
                </span>
                <ExternalLink className="h-4 w-4 text-brass" />
              </div>

              <div className="relative z-10 my-auto flex flex-col items-center text-center">
                <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-brass/70 bg-maroon text-brass">
                  <span className="absolute inset-0 animate-ping rounded-full bg-brass/30" />
                  <MapPin className="relative h-5 w-5" />
                </span>
                <p className="mt-2.5 font-serif text-2xl text-parchment">
                  Süleyman Demirel Blv. No:213
                </p>
                <p className="text-xs text-parchment/70">
                  Yeni Otogar Karşısı Yan Yol • Özel Otopark
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] font-medium text-brass">
                <span>Google Haritalar’da Canlı Konumu Aç</span>
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
