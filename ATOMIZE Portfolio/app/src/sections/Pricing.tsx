import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useReducedMotionSafe, useIsCoarsePointer, useIsLowPower } from '../motion/hooks'

const tierKeys = ['quickLaunch', 'fullBuild', 'enterprise'] as const

export default function Pricing() {
  const { t } = useTranslation()
  const reduced = useReducedMotionSafe()
  const coarse = useIsCoarsePointer()
  const lowPower = useIsLowPower()

  const handleSpotlight = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || coarse || lowPower) return
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
  }

  return (
    <section id="pricing" className="py-16 md:py-28" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="max-w-[1280px] mx-auto px-[clamp(16px,4vw,48px)]">
        <div className="max-w-[640px] mb-12">
          <h2 className="text-[28px] sm:text-[36px] md:text-[40px] font-bold mb-4">
            {t('pricing.title')}
          </h2>
          <p className="text-[16px] sm:text-[17px]" style={{ color: 'var(--text-sub)' }}>
            {t('pricing.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tierKeys.map((key, i) => {
            const isMiddle = i === 1
            const features = t(`pricing.tiers.${key}.features`, { returnObjects: true }) as string[]

            return (
              <div
                key={key}
                onPointerMove={handleSpotlight}
                className="card-surface spotlight-card p-7 flex flex-col"
                style={{
                  borderColor: isMiddle ? 'var(--primary-teal)' : 'var(--border)',
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[13px] font-medium" style={{ color: 'var(--text-muted)' }}>
                    {t(`pricing.tiers.${key}.scope`)}
                  </span>
                  {isMiddle && (
                    <span
                      className="text-[12px] font-semibold px-2.5 py-0.5 rounded-md"
                      style={{ backgroundColor: 'var(--surface2)', color: 'var(--accent)' }}
                    >
                      {t('pricing.mostPopular')}
                    </span>
                  )}
                </div>

                <h3 className="text-[22px] font-bold mb-2">
                  {t(`pricing.tiers.${key}.name`)}
                </h3>

                <p className="text-[15px] mb-6" style={{ color: 'var(--text-sub)' }}>
                  {t(`pricing.tiers.${key}.desc`)}
                </p>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[15px]" style={{ color: 'var(--text-sub)' }}>
                      <Check size={16} className="mt-1 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`inline-flex items-center justify-center rounded-full text-[15px] ${
                    isMiddle ? 'btn-primary-lime' : 'btn-secondary-blue'
                  }`}
                >
                  {t('pricing.contactUs')}
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
