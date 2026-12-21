import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { techStack, type Tech } from '../data/techStack'

type Category = Tech['category']

const categoryKeys: Category[] = ['frontend', 'backend', 'mobile', 'ai', 'ecommerce', 'devops']

export default function TechStack() {
  const { t } = useTranslation()
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all')

  const filtered = activeCategory === 'all' ? techStack : techStack.filter(item => item.category === activeCategory)

  return (
    <section id="tech-stack" className="py-16 md:py-24" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="max-w-[1280px] mx-auto px-[clamp(16px,4vw,48px)]">
        <div className="max-w-[640px] mb-8">
          <h2 className="text-[28px] sm:text-[36px] md:text-[40px] font-bold mb-3">
            {t('techStack.title')}
          </h2>
          <p className="text-[16px] sm:text-[17px]" style={{ color: 'var(--text-sub)' }}>
            {t('techStack.subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label={t('techStack.title')}>
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            aria-pressed={activeCategory === 'all'}
            className="min-h-[40px] px-4 py-1.5 rounded-lg text-[14px] font-medium border transition-colors"
            style={{
              backgroundColor: activeCategory === 'all' ? 'var(--primary-teal)' : 'var(--surface)',
              color: activeCategory === 'all' ? '#FFFFFF' : 'var(--text-sub)',
              borderColor: activeCategory === 'all' ? 'var(--primary-teal)' : 'var(--border)',
            }}
          >
            {t('techStack.categories.all')}
          </button>
          {categoryKeys.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className="min-h-[40px] px-4 py-1.5 rounded-lg text-[14px] font-medium border transition-colors"
              style={{
                backgroundColor: activeCategory === cat ? 'var(--primary-teal)' : 'var(--surface)',
                color: activeCategory === cat ? '#FFFFFF' : 'var(--text-sub)',
                borderColor: activeCategory === cat ? 'var(--primary-teal)' : 'var(--border)',
              }}
            >
              {t(`techStack.categories.${cat}`)}
            </button>
          ))}
        </div>

        <ul className="flex flex-wrap gap-2.5">
          {filtered.map((tech) => (
            <li
              key={tech.name}
              className="px-4 py-2 rounded-lg border text-[15px] font-medium"
              style={{
                backgroundColor: 'var(--surface)',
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
