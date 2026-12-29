import { ArrowUpRight, Globe, Bot, ShoppingCart, Lightbulb, Wrench } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const serviceKeys = ['web', 'ai', 'ecommerce', 'consulting', 'maintenance'] as const
const serviceIcons = {
  web: Globe,
  ai: Bot,
  ecommerce: ShoppingCart,
  consulting: Lightbulb,
  maintenance: Wrench,
}

export default function Services() {
  const { t } = useTranslation()

  return (
    <section
      id="services"
      className="py-16 border-t"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="section-container">
        <div className="mb-12 max-w-[640px]">
          <h2 className="type-h2 mb-4">{t('services.title')}</h2>
          <p className="type-body" style={{ color: 'var(--text-sub)' }}>
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceKeys.map((key) => {
            const Icon = serviceIcons[key]
            const features = t(`services.items.${key}.features`, { returnObjects: true }) as string[]

            return (
              <article
                key={key}
                className="flex flex-col p-6 rounded-xl border transition-colors hover:border-[var(--accent)]"
                style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
              >
                <div
                  className="inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <Icon size={22} aria-hidden="true" />
                </div>

                <h3 className="type-h3 mb-3">{t(`services.items.${key}.title`)}</h3>
                <p className="type-small mb-6" style={{ color: 'var(--text-sub)' }}>
                  {t(`services.items.${key}.desc`)}
                </p>

                <ul className="space-y-2 mb-6">
                  {features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 type-small"
                      style={{ color: 'var(--text-sub)' }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                        style={{ backgroundColor: 'var(--accent)' }}
                        aria-hidden="true"
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 min-h-[44px] type-small font-semibold mt-auto transition-colors hover:text-[var(--accent)]"
                  style={{ color: 'var(--accent)' }}
                >
                  <span>{t('services.cta')}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
