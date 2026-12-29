import { Zap, Award, HeartHandshake, DollarSign } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const cardKeys = ['speed', 'quality', 'support', 'price'] as const
const cardIcons = { speed: Zap, quality: Award, support: HeartHandshake, price: DollarSign }

export default function WhyUs() {
  const { t } = useTranslation()

  return (
    <section
      id="why-us"
      className="py-16 border-t"
      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
    >
      <div className="section-container">
        <div className="mb-12 max-w-[640px]">
          <h2 className="type-h2 mb-4">{t('whyUs.title')}</h2>
          <p className="type-body" style={{ color: 'var(--text-sub)' }}>
            {t('whyUs.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cardKeys.map((key) => {
            const Icon = cardIcons[key]
            return (
              <article
                key={key}
                className="p-6 rounded-xl border"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="text-[18px] font-bold leading-[1.4] mb-2" style={{ color: 'var(--text)' }}>
                  {t(`whyUs.cards.${key}.title`)}
                </h3>
                <p className="type-small" style={{ color: 'var(--text-sub)' }}>
                  {t(`whyUs.cards.${key}.desc`)}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
