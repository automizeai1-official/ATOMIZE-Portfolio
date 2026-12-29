import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'
import { techStack, type Tech } from '../data/techStack'

type Category = Tech['category']
const categoryKeys: Category[] = ['frontend', 'backend', 'mobile', 'ai', 'ecommerce', 'devops']

export default function TechStack() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all')

  const filtered =
    activeCategory === 'all' ? techStack : techStack.filter((item) => item.category === activeCategory)

  return (
    <section
      id="tech-stack"
      className="py-16 border-t"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="section-container">
        <div className="mb-8 max-w-[640px]">
          <h2 className="type-h2 mb-4">{t('techStack.title')}</h2>
          <p className="type-body" style={{ color: 'var(--text-sub)' }}>
            {t('techStack.subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            aria-pressed={activeCategory === 'all'}
            className="px-4 min-h-[44px] rounded-lg type-small font-semibold border transition-colors"
            style={{
              backgroundColor: activeCategory === 'all' ? 'var(--accent)' : 'var(--bg)',
              color: activeCategory === 'all' ? 'var(--accent-fg)' : 'var(--text-sub)',
              borderColor: activeCategory === 'all' ? 'var(--accent)' : 'var(--border)',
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
                onClick={() => setActiveCategory(cat)}
                aria-pressed={active}
                className="px-4 min-h-[44px] rounded-lg type-small font-semibold border transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent)' : 'var(--bg)',
                  color: active ? 'var(--accent-fg)' : 'var(--text-sub)',
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                }}
              >
                {t(`techStack.categories.${cat}`)}
              </button>
            )
          })}
        </div>

        <ul className="flex flex-wrap gap-3">
          {filtered.map((tech) => (
            <li
              key={tech.name}
              className="px-4 py-2 rounded-lg border type-small font-semibold bidi-ltr"
              style={{
                backgroundColor: 'var(--bg)',
                borderColor: 'var(--border)',
                color: 'var(--text)',
              }}
            >
              {tech.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
