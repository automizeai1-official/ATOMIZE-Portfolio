import { useState, useMemo } from 'react'
import { ChevronDown, Search, MessageCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'

export default function FAQ() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()
  const items = t('faq.items', { returnObjects: true }) as { q: string; a: string; category: string }[]
  const [open, setOpen] = useState<number | null>(null)
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const categoryKeys = ['process', 'pricing', 'technical', 'support']

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const q = query.trim().toLowerCase()
      const matchesQuery = !q || item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
      const matchesCategory = !activeCategory || item.category === activeCategory
      return matchesQuery && matchesCategory
    })
  }, [items, query, activeCategory])

  return (
    <section
      id="faq"
      className="py-16 border-t"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="section-container max-w-[900px]">
        <div className="mb-8 text-center">
          <h2 className="type-h2 mb-6">{t('faq.title')}</h2>

          <div className="relative max-w-[480px] mx-auto mb-6">
            <label htmlFor="faq-search" className="sr-only">
              {t('faq.searchPlaceholder')}
            </label>
            <Search
              size={18}
              className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--text-muted)', [isRTL ? 'right' : 'left']: '16px' }}
              aria-hidden="true"
            />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setOpen(null)
              }}
              placeholder={t('faq.searchPlaceholder')}
              className="w-full min-h-[48px] rounded-lg border type-small"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
                paddingInlineStart: '48px',
                paddingInlineEnd: '16px',
              }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveCategory(null)
                setOpen(null)
              }}
              aria-pressed={!activeCategory}
              className="px-4 min-h-[44px] rounded-lg type-small font-semibold border transition-colors"
              style={{
                backgroundColor: !activeCategory ? 'var(--accent)' : 'var(--bg)',
                color: !activeCategory ? 'var(--accent-fg)' : 'var(--text-sub)',
                borderColor: !activeCategory ? 'var(--accent)' : 'var(--border)',
              }}
            >
              {isRTL ? 'الكل' : 'All'}
            </button>
            {categoryKeys.map((cat) => {
              const active = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(active ? null : cat)
                    setOpen(null)
                  }}
                  aria-pressed={active}
                  className="px-4 min-h-[44px] rounded-lg type-small font-semibold border transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'var(--bg)',
                    color: active ? 'var(--accent-fg)' : 'var(--text-sub)',
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                  }}
                >
                  {t(`faq.categories.${cat}`)}
                </button>
              )
            })}
          </div>
        </div>

        <div className="space-y-3">
          {filtered.length === 0 ? (
            <p className="text-center py-12 type-body" style={{ color: 'var(--text-muted)' }}>
              {t('faq.noResults')}
            </p>
          ) : (
            filtered.map((item, i) => {
              const isOpen = open === i
              const panelId = `faq-panel-${i}`
              return (
                <div
                  key={item.q}
                  className="rounded-xl border overflow-hidden"
                  style={{
                    borderColor: isOpen ? 'var(--accent)' : 'var(--border)',
                    backgroundColor: 'var(--bg)',
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 p-4 md:p-6 min-h-[56px] text-start"
                    style={{ color: 'var(--text)' }}
                  >
                    <span className="text-[16px] font-bold leading-[1.5]">{item.q}</span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      style={{ color: 'var(--text-sub)' }}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div id={panelId} className="px-4 md:px-6 pb-6">
                      <p className="type-body" style={{ color: 'var(--text-sub)' }}>
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <p className="type-body font-semibold" style={{ color: 'var(--text-sub)' }}>
            {t('faq.stillHaveQuestions')}
          </p>
          <a
            href="https://wa.me/201112550714"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2 px-6 rounded-lg type-small font-bold"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>{t('faq.askOnWhatsapp')}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
