import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'

const tierKeys = ['quickLaunch', 'fullBuild', 'enterprise'] as const

export default function Pricing() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()

  return (
    <section
      id="pricing"
      className="py-16 border-t"
      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
    >
      <div className="section-container">
        <div className="mb-12 max-w-[640px]">
          <h2 className="type-h2 mb-4">{t('pricing.title')}</h2>
          <p className="type-body mb-3" style={{ color: 'var(--text-sub)' }}>
            {t('pricing.subtitle')}
          </p>
          <p className="type-small" style={{ color: 'var(--text-muted)' }}>
            {isRTL
              ? 'يُحدَّد السعر النهائي بعد مراجعة نطاق المشروع — أرسل تفاصيلك في نموذج التواصل للحصول على عرض سعر مكتوب خلال 24 ساعة.'
              : 'Final pricing is scoped to your requirements — submit your brief below for a written quote within 24 hours.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {tierKeys.map((key, i) => {
            const isMiddle = i === 1
            const features = t(`pricing.tiers.${key}.features`, { returnObjects: true }) as string[]

            return (
              <article
                key={key}
                className="flex flex-col rounded-xl border p-6"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: isMiddle ? 'var(--accent)' : 'var(--border)',
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="type-h3">
                    {isRTL ? t(`pricing.tiers.${key}.nameAr`) : t(`pricing.tiers.${key}.name`)}
                  </h3>
                  {isMiddle && (
                    <span
                      className="text-[12px] font-bold px-2 py-1 rounded-md"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      {t('pricing.mostPopular')}
                    </span>
                  )}
                </div>

                <p className="type-small mb-4" style={{ color: 'var(--text-sub)' }}>
                  {t(`pricing.tiers.${key}.desc`)}
                </p>

                <p className="type-small font-bold mb-6" style={{ color: 'var(--accent)' }}>
                  {isRTL ? 'عرض سعر مخصص حسب النطاق' : 'Custom quote by scope'}
                </p>

                <ul className="space-y-3 mb-8 flex-1">
                  {features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 type-small"
                      style={{ color: 'var(--text-sub)' }}
                    >
                      <Check size={16} className="mt-1 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`flex items-center justify-center rounded-lg type-small font-bold ${isMiddle ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {isRTL ? 'اطلب عرض سعر' : 'Request a Quote'}
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
