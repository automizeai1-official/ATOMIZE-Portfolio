import { useTranslation } from 'react-i18next'

const stepKeys = ['discovery', 'design', 'development', 'testing', 'launch'] as const

export default function HowItWorks() {
  const { t } = useTranslation()
  const commitments = t('process.commitments', { returnObjects: true }) as { title: string; desc: string }[]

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

        {/* 5-step vertical timeline */}
        <ol className="space-y-6 mb-16">
          {stepKeys.map((key, i) => (
            <li
              key={key}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 pb-6 border-b last:border-b-0"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="md:col-span-4 flex items-center gap-3">
                <span
                  className="w-8 h-8 rounded-full border flex items-center justify-center text-[14px] font-bold shrink-0"
                  style={{
                    borderColor: 'var(--primary-teal)',
                    color: 'var(--accent)',
                    backgroundColor: 'var(--bg)',
                  }}
                >
                  {i + 1}
                </span>
                <h3 className="text-[19px] font-bold">
                  {t(`process.steps.${key}.title`)}
                </h3>
              </div>
              <p className="md:col-span-8 text-[16px] max-w-[64ch]" style={{ color: 'var(--text-sub)' }}>
                {t(`process.steps.${key}.desc`)}
              </p>
            </li>
          ))}
        </ol>

        {/* Concrete engineering commitments (merged from WhyUs) */}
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
