import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'

const serviceKeys = ['web', 'ai', 'ecommerce', 'consulting', 'maintenance'] as const

export default function Services() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()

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

        <div className="border-t" style={{ borderColor: 'var(--border)' }}>
          {serviceKeys.map((key, i) => {
            const features = t(`services.items.${key}.features`, { returnObjects: true }) as string[]
            const num = String(i + 1).padStart(2, '0')

            return (
              <div
                key={key}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-8 md:py-10 border-b items-start"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="lg:col-span-1 text-[14px] font-mono pt-1" style={{ color: 'var(--text-muted)' }}>
                  {num}
                </div>

                <div className="lg:col-span-5">
                  <h3 className="text-[20px] sm:text-[22px] font-bold mb-2.5">
                    {t(`services.items.${key}.title`)}
                  </h3>
                  <p className="text-[16px] max-w-[54ch]" style={{ color: 'var(--text-sub)' }}>
                    {t(`services.items.${key}.desc`)}
                  </p>
                </div>

                <div className="lg:col-span-4">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                    {features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-[15px]"
                        style={{ color: 'var(--text-sub)' }}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0"
                          style={{ backgroundColor: 'var(--primary-teal)' }}
                          aria-hidden="true"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-2 lg:text-end">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-[15px] font-medium py-2 transition-colors hover:underline"
                    style={{ color: 'var(--accent2)' }}
                  >
                    <span>{t('services.cta')}</span>
                    <ArrowUpRight size={16} className={isRTL ? '-scale-x-100' : ''} aria-hidden="true" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
