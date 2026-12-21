import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'
import { DURATIONS, EASINGS } from '../motion/tokens'
import { useReducedMotionSafe, useIsCoarsePointer, useIsLowPower } from '../motion/hooks'

const serviceKeys = ['web', 'ai', 'ecommerce', 'consulting', 'maintenance'] as const
type ServiceKey = (typeof serviceKeys)[number]

export default function Services() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()
  const reduced = useReducedMotionSafe()
  const coarse = useIsCoarsePointer()
  const lowPower = useIsLowPower()
  const [activeKey, setActiveKey] = useState<ServiceKey>('web')
  const [mobileOpen, setMobileOpen] = useState<ServiceKey | null>('web')
  const panelRef = useRef<HTMLDivElement>(null)
  const triggerRefs = useRef<Record<string, HTMLDivElement | null>>({})

  // Sync active service with scroll position on desktop
  useEffect(() => {
    const els = serviceKeys
      .map((k) => ({ key: k, el: triggerRefs.current[k] }))
      .filter((item): item is { key: ServiceKey; el: HTMLDivElement } => Boolean(item.el))

    if (els.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting)
        const key = visible?.target.getAttribute('data-service-key') as ServiceKey | null
        if (key) setActiveKey(key)
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 }
    )

    els.forEach(({ el }) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSpotlightMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || coarse || lowPower || !panelRef.current) return
    const rect = panelRef.current.getBoundingClientRect()
    panelRef.current.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
    panelRef.current.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
  }

  const activeFeatures = t(`services.items.${activeKey}.features`, { returnObjects: true }) as string[]

  return (
    <section id="services" className="py-16 md:py-28" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="max-w-[1280px] mx-auto px-[clamp(16px,4vw,48px)]">
        <div className="max-w-[640px] mb-12 md:mb-16">
          <h2 className="text-[28px] sm:text-[36px] md:text-[40px] font-bold mb-4">
            {t('services.title')}
          </h2>
          <p className="text-[16px] sm:text-[17px]" style={{ color: 'var(--text-sub)' }}>
            {t('services.subtitle')}
          </p>
        </div>

        {/* Desktop: Sticky list on left + crossfading spotlight detail panel on right */}
        <div className="hidden lg:grid grid-cols-12 gap-10 items-start">
          <div className="col-span-5 space-y-2 sticky top-28">
            {serviceKeys.map((key, i) => {
              const isActive = activeKey === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveKey(key)}
                  className="w-full text-start px-5 py-4 rounded-xl border transition-colors flex items-center gap-4"
                  style={{
                    backgroundColor: isActive ? 'var(--surface)' : 'transparent',
                    borderColor: isActive ? 'var(--border-h)' : 'transparent',
                  }}
                >
                  <span
                    className="text-[13px] font-mono tabular-nums"
                    style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className="text-[18px] font-semibold"
                    style={{ color: isActive ? 'var(--text)' : 'var(--text-sub)' }}
                  >
                    {t(`services.items.${key}.title`)}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="col-span-7 relative">
            <div
              ref={panelRef}
              onPointerMove={handleSpotlightMove}
              className="sticky top-28 card-surface spotlight-card p-8 md:p-10 min-h-[340px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeKey}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: DURATIONS.fast, ease: EASINGS.easeOut }}
                >
                  <h3 className="text-[24px] font-bold mb-3">
                    {t(`services.items.${activeKey}.title`)}
                  </h3>
                  <p className="text-[16px] leading-[1.75] max-w-[56ch] mb-6" style={{ color: 'var(--text-sub)' }}>
                    {t(`services.items.${activeKey}.desc`)}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {activeFeatures.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[15px]" style={{ color: 'var(--text-sub)' }}>
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0"
                          style={{ backgroundColor: 'var(--accent)' }}
                          aria-hidden="true"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-[15px] font-semibold hover:underline"
                    style={{ color: 'var(--accent2)' }}
                  >
                    <span>{t('services.cta')}</span>
                    <ArrowUpRight size={16} className={isRTL ? '-scale-x-100' : ''} aria-hidden="true" />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Invisible scroll triggers so scrolling naturally steps through services */}
            <div className="pointer-events-none" aria-hidden="true">
              {serviceKeys.map((key) => (
                <div
                  key={key}
                  data-service-key={key}
                  ref={(el) => {
                    triggerRefs.current[key] = el
                  }}
                  className="h-[180px]"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: clean accordion */}
        <div className="lg:hidden divide-y border-y" style={{ borderColor: 'var(--border)' }}>
          {serviceKeys.map((key, i) => {
            const isOpen = mobileOpen === key
            const features = t(`services.items.${key}.features`, { returnObjects: true }) as string[]
            return (
              <div key={key} style={{ borderColor: 'var(--border)' }}>
                <button
                  type="button"
                  onClick={() => setMobileOpen(isOpen ? null : key)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 py-4 text-start min-h-[56px]"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[13px] font-mono" style={{ color: 'var(--text-muted)' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[17px] font-semibold" style={{ color: 'var(--text)' }}>
                      {t(`services.items.${key}.title`)}
                    </span>
                  </div>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
                    style={{ color: 'var(--text-muted)' }}
                  />
                </button>
                {isOpen && (
                  <div className="pb-5 space-y-4">
                    <p className="text-[15px]" style={{ color: 'var(--text-sub)' }}>
                      {t(`services.items.${key}.desc`)}
                    </p>
                    <ul className="space-y-2">
                      {features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-[14px]" style={{ color: 'var(--text-sub)' }}>
                          <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: 'var(--accent)' }} />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-[15px] font-semibold"
                      style={{ color: 'var(--accent2)' }}
                    >
                      <span>{t('services.cta')}</span>
                      <ArrowUpRight size={15} className={isRTL ? '-scale-x-100' : ''} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
