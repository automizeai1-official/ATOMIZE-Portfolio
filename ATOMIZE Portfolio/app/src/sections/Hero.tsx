import { lazy, Suspense, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'
import { projects } from '../data/portfolio'
import { SplitText, Magnetic, CountOnce } from '../motion/primitives'
import { DURATIONS, EASINGS } from '../motion/tokens'
import { useReducedMotionSafe, useIsCoarsePointer, useIsLowPower } from '../motion/hooks'
import { trackEvent } from '../lib/analytics'

const InteractiveAtom = lazy(() => import('../components/InteractiveAtom'))

export default function Hero() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()
  const reduced = useReducedMotionSafe()
  const coarse = useIsCoarsePointer()
  const lowPower = useIsLowPower()
  const [gridOffset, setGridOffset] = useState({ x: 0, y: 0 })

  const handleHeroPointer = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || coarse || lowPower) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10
    setGridOffset({ x, y })
  }

  return (
    <section
      id="hero"
      onPointerMove={handleHeroPointer}
      className="relative pt-[112px] pb-16 md:pt-[144px] md:pb-24 border-b overflow-hidden"
      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
    >
      {/* Subtle cursor-aware grid on hero only */}
      <div
        className="absolute inset-0 bg-grid opacity-50 pointer-events-none transition-transform duration-300 ease-out"
        style={
          reduced || coarse || lowPower
            ? undefined
            : { transform: `translate3d(${gridOffset.x}px, ${gridOffset.y}px, 0)` }
        }
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-[clamp(16px,4vw,48px)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 min-w-0">
            <motion.p
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: DURATIONS.base, ease: EASINGS.easeOut }}
              className="inline-block text-[14px] font-medium px-3.5 py-1.5 rounded-lg border mb-6"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--text-sub)',
              }}
            >
              {t('hero.badge')}
            </motion.p>

            <h1 className="text-[30px] sm:text-[44px] lg:text-[54px] font-bold leading-[1.25] mb-6">
              <SplitText text={t('hero.headline1')} />{' '}
              <span className="relative inline-block" style={{ color: 'var(--accent)' }}>
                <SplitText text={t('hero.headline2')} delay={0.18} />
                <motion.span
                  aria-hidden="true"
                  initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: DURATIONS.slow, delay: 0.45, ease: EASINGS.easeOut }}
                  className="block h-[2px] w-full mt-1"
                  style={{
                    backgroundColor: 'var(--accent)',
                    transformOrigin: isRTL ? 'right' : 'left',
                  }}
                />
              </span>
            </h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATIONS.base, delay: 0.25, ease: EASINGS.easeOut }}
              className="text-[16px] sm:text-[18px] leading-[1.75] max-w-[60ch] mb-8"
              style={{ color: 'var(--text-sub)' }}
            >
              {t('hero.subtitle')}
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATIONS.base, delay: 0.4, ease: EASINGS.easeOut }}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <Magnetic>
                <a
                  href="#contact"
                  onClick={() => trackEvent('hero_cta_click')}
                  className="group inline-flex items-center gap-2.5 text-[16px] px-7 py-3 rounded-full btn-primary-lime"
                >
                  <span>{t('hero.cta1')}</span>
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${
                      isRTL ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                    }`}
                  />
                </a>
              </Magnetic>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 text-[16px] px-6 py-3 rounded-full btn-secondary-blue"
              >
                {t('hero.cta2')}
              </a>
            </motion.div>

            {/* Verifiable static facts */}
            <div
              className="grid grid-cols-3 gap-4 sm:gap-8 pt-8 border-t max-w-[520px]"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <div className="text-[28px] sm:text-[32px] font-bold leading-tight" style={{ color: 'var(--text)' }}>
                  <CountOnce value={projects.length} />
                </div>
                <div className="text-[14px]" style={{ color: 'var(--text-muted)' }}>
                  {t('hero.stat1Label')}
                </div>
              </div>
              <div>
                <div className="text-[28px] sm:text-[32px] font-bold leading-tight" style={{ color: 'var(--text)' }}>
                  <CountOnce value={3} suffix="+" />
                </div>
                <div className="text-[14px]" style={{ color: 'var(--text-muted)' }}>
                  {t('hero.stat2Label')}
                </div>
              </div>
              <div>
                <div className="text-[28px] sm:text-[32px] font-bold leading-tight tabular-nums" style={{ color: 'var(--accent)' }}>
                  24h
                </div>
                <div className="text-[14px]" style={{ color: 'var(--text-muted)' }}>
                  {t('hero.stat3Label')}
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Atom (lazy-loaded) */}
          <div className="lg:col-span-5 min-w-0 flex items-center justify-center">
            <Suspense fallback={<div className="w-[280px] h-[280px] sm:w-[340px] sm:h-[340px]" />}>
              <InteractiveAtom />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  )
}
