import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'
import { DURATIONS, EASINGS } from '../motion/tokens'
import { useReducedMotionSafe } from '../motion/hooks'

const stepKeys = ['discovery', 'design', 'development', 'testing', 'launch'] as const

export default function HowItWorks() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()
  const reduced = useReducedMotionSafe()
  const listRef = useRef<HTMLOListElement>(null)
  const commitments = t('process.commitments', { returnObjects: true }) as { title: string; desc: string }[]

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 65%'],
  })
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section
      id="process"
      className="py-16 md:py-28 border-y"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="max-w-[1280px] mx-auto px-[clamp(16px,4vw,48px)]">
        <div className="max-w-[640px] mb-12 md:mb-16">
          <h2 className="text-[28px] sm:text-[36px] md:text-[40px] font-bold mb-4">
            {t('process.title')}
          </h2>
          <p className="text-[16px] sm:text-[17px]" style={{ color: 'var(--text-sub)' }}>
            {t('process.subtitle')}
          </p>
        </div>

        {/* Vertical timeline with scroll-drawn connecting line */}
        <ol ref={listRef} className="relative space-y-8 mb-16 ps-10">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute start-[15px] top-3 bottom-3 w-[2px]"
            style={{ backgroundColor: 'var(--border)' }}
          />
          {/* Animated scroll-drawn line */}
          <motion.div
            aria-hidden="true"
            className="absolute start-[15px] top-3 bottom-3 w-[2px] origin-top"
            style={{
              backgroundColor: 'var(--accent)',
              scaleY: reduced ? 1 : lineScaleY,
            }}
          />

          {stepKeys.map((key, i) => (
            <motion.li
              key={key}
              initial={reduced ? false : { opacity: 0, x: isRTL ? -16 : 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: DURATIONS.base, ease: EASINGS.easeOut }}
              className="relative grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 pb-6 border-b last:border-b-0"
              style={{ borderColor: 'var(--border)' }}
            >
              <span
                className="absolute -start-10 top-0.5 w-8 h-8 rounded-full border-2 flex items-center justify-center text-[13px] font-bold tabular-nums"
                style={{
                  borderColor: 'var(--primary-teal)',
                  color: 'var(--accent)',
                  backgroundColor: 'var(--bg)',
                }}
              >
                {i + 1}
              </span>

              <div className="md:col-span-4">
                <h3 className="text-[19px] font-bold">
                  {t(`process.steps.${key}.title`)}
                </h3>
              </div>
              <p className="md:col-span-8 text-[16px] max-w-[64ch]" style={{ color: 'var(--text-sub)' }}>
                {t(`process.steps.${key}.desc`)}
              </p>
            </motion.li>
          ))}
        </ol>

        {/* Concrete engineering commitments */}
        <div className="pt-8 border-t" style={{ borderColor: 'var(--border)' }}>
          <h3 className="text-[20px] font-bold mb-6">{t('process.commitmentsTitle')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {commitments.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-xl border"
                style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
              >
                <h4 className="text-[17px] font-bold mb-2">{item.title}</h4>
                <p className="text-[15px]" style={{ color: 'var(--text-sub)' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
