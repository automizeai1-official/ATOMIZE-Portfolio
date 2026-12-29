import { Search, Layers, Code2, CheckCircle2, Rocket } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const stepKeys = ['discovery', 'design', 'development', 'testing', 'launch'] as const
const stepIcons = [Search, Layers, Code2, CheckCircle2, Rocket]

export default function HowItWorks() {
  const { t } = useTranslation()

  return (
    <section
      id="process"
      className="py-16 border-t"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="section-container">
        <div className="mb-12 max-w-[640px]">
          <h2 className="type-h2 mb-4">{t('process.title')}</h2>
          <p className="type-body" style={{ color: 'var(--text-sub)' }}>
            {t('process.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {stepKeys.map((key, i) => {
            const Icon = stepIcons[i]
            return (
              <div
                key={key}
                className="flex flex-col p-6 rounded-xl border"
                style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <span className="type-small font-bold bidi-ltr" style={{ color: 'var(--text-muted)' }}>
                    0{i + 1}
                  </span>
                </div>

                <h3 className="text-[16px] font-bold leading-[1.5] mb-2" style={{ color: 'var(--text)' }}>
                  {t(`process.steps.${key}.title`)}
                </h3>
                <p className="type-small" style={{ color: 'var(--text-sub)' }}>
                  {t(`process.steps.${key}.desc`)}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
