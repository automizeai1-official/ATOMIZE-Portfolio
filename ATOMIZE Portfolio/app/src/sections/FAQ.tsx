import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'

export default function FAQ() {
  const { t } = useTranslation()
  const items = t('faq.items', { returnObjects: true }) as { q: string; a: string }[]
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="py-16 md:py-28 border-t"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="max-w-[820px] mx-auto px-[clamp(16px,4vw,48px)]">
        <h2 className="text-[28px] sm:text-[36px] md:text-[40px] font-bold mb-10">
          {t('faq.title')}
        </h2>

        <div className="divide-y border-y" style={{ borderColor: 'var(--border)' }}>
          {items.map((item, i) => {
            const isOpen = open === i
            const panelId = `faq-panel-${i}`
            return (
              <div key={item.q} style={{ borderColor: 'var(--border)' }}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full flex items-center justify-between gap-4 py-5 text-start min-h-[56px]"
                  style={{ color: 'var(--text)' }}
                >
                  <span className="text-[17px] font-semibold">{item.q}</span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
                    style={{ color: 'var(--text-muted)' }}
                  />
                </button>
                {isOpen && (
                  <div id={panelId} className="pb-5">
                    <p className="text-[16px] max-w-[65ch]" style={{ color: 'var(--text-sub)' }}>
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-[15px]" style={{ color: 'var(--text-sub)' }}>
          <span>{t('faq.stillHaveQuestions')}</span>
          <a
            href="https://wa.me/201112550714"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold hover:underline"
            style={{ color: 'var(--accent2)' }}
          >
            {t('faq.askOnWhatsapp')}
          </a>
        </div>
      </div>
    </section>
  )
}
