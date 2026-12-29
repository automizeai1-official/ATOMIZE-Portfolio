import { useState, useEffect } from 'react'
import { ExternalLink, Github, X, ArrowRight, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'
import { projects, type Project, type ProjectCategory, type ProjectImage } from '../data/portfolio'

const filterKeys: { key: 'all' | ProjectCategory; i18nKey: string }[] = [
  { key: 'all', i18nKey: 'portfolio.filters.all' },
  { key: 'web', i18nKey: 'portfolio.filters.web' },
  { key: 'extension', i18nKey: 'portfolio.filters.extension' },
  { key: 'ecommerce', i18nKey: 'portfolio.filters.ecommerce' },
  { key: 'edtech', i18nKey: 'portfolio.filters.edtech' },
  { key: 'enterprise', i18nKey: 'portfolio.filters.enterprise' },
]

function ProjectScreenshot({
  project,
  onOpenDrawer,
}: {
  project: Project
  onOpenDrawer: () => void
}) {
  const { isRTL } = useThemeContext()
  const [loaded, setLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

  return (
    <button
      type="button"
      onClick={onOpenDrawer}
      className="relative w-full aspect-[16/10] overflow-hidden border-b block text-start"
      style={{ backgroundColor: 'var(--surface2)', borderColor: 'var(--border)' }}
      aria-label={isRTL ? `عرض تفاصيل مشروع ${project.titleAr}` : `View details for ${project.titleEn}`}
    >
      {!loaded && !imageError && (
        <div
          className="absolute inset-0 flex items-center justify-center type-small"
          style={{ color: 'var(--text-muted)' }}
          aria-hidden="true"
        >
          {isRTL ? 'جارٍ تحميل الصورة...' : 'Loading image...'}
        </div>
      )}

      {!imageError ? (
        <img
          src={project.screenshot.src}
          width={project.screenshot.width}
          height={project.screenshot.height}
          alt={project.screenshotAlt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setImageError(true)}
          className={`w-full h-full object-cover object-top transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 type-small"
          style={{ color: 'var(--text-muted)' }}
        >
          <Maximize2 size={20} aria-hidden="true" />
          <span>{isRTL ? 'تعذّر تحميل المعاينة' : 'Preview unavailable'}</span>
        </div>
      )}
    </button>
  )
}

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()

  return (
    <article
      className="rounded-xl border overflow-hidden flex flex-col transition-colors hover:border-[var(--accent)]"
      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
    >
      <ProjectScreenshot project={project} onOpenDrawer={onClick} />

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
          <p className="type-small font-semibold" style={{ color: 'var(--accent)' }}>
            {isRTL ? project.typeAr : project.typeEn}
          </p>
          {project.wip && (
            <span
              className="text-[12px] font-semibold px-2 py-1 rounded-md border"
              style={{ borderColor: 'var(--border)', color: 'var(--text-sub)', backgroundColor: 'var(--surface)' }}
            >
              {t('portfolio.wip')}
            </span>
          )}
        </div>

        <h3 className="type-h3 mb-3">
          {isRTL ? project.titleAr : project.titleEn}
        </h3>

        <p className="type-small mb-4 flex-1" style={{ color: 'var(--text-sub)' }}>
          {isRTL ? project.descAr : project.descEn}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[12px] font-medium px-2 py-1 rounded-md border bidi-ltr"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--text-sub)',
                backgroundColor: 'var(--surface)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t flex items-center justify-between gap-3" style={{ borderColor: 'var(--border)' }}>
          <button
            type="button"
            onClick={onClick}
            className="inline-flex items-center gap-2 min-h-[44px] type-small font-semibold transition-colors hover:text-[var(--accent)]"
            style={{ color: 'var(--text)' }}
          >
            <span>{t('portfolio.viewCaseStudy')}</span>
            <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} aria-hidden="true" />
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={isRTL ? `مستودع ${project.titleAr} على GitHub` : `${project.titleEn} on GitHub`}
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: 'var(--border)', color: 'var(--text-sub)', backgroundColor: 'var(--surface)' }}
              >
                <Github size={18} aria-hidden="true" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 px-4 rounded-lg type-small font-semibold"
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>{t('portfolio.viewLive')}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

function ScreenshotGallery({ screenshots, alt }: { screenshots: ProjectImage[]; alt: string }) {
  const { isRTL } = useThemeContext()
  const [idx, setIdx] = useState(0)
  if (!screenshots || screenshots.length === 0) return null

  const current = screenshots[idx]

  return (
    <div className="rounded-xl overflow-hidden border" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface2)' }}>
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <a
          href={current.src}
          target="_blank"
          rel="noopener noreferrer"
          title={isRTL ? 'فتح الصورة بالحجم الكامل' : 'Open full-size image'}
          className="block w-full h-full"
        >
          <img
            src={current.src}
            width={current.width}
            height={current.height}
            alt={`${alt} (${idx + 1}/${screenshots.length})`}
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
        </a>

        {screenshots.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => setIdx((i) => (i - 1 + screenshots.length) % screenshots.length)}
              className="absolute start-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center border"
              style={{ backgroundColor: 'var(--bg)', color: 'var(--text)', borderColor: 'var(--border)' }}
              aria-label={isRTL ? 'الصورة السابقة' : 'Previous image'}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIdx((i) => (i + 1) % screenshots.length)}
              className="absolute end-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center border"
              style={{ backgroundColor: 'var(--bg)', color: 'var(--text)', borderColor: 'var(--border)' }}
              aria-label={isRTL ? 'الصورة التالية' : 'Next image'}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {screenshots.length > 1 && (
        <div className="flex items-center justify-between px-4 py-2 border-t type-small" style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
          <span className="bidi-ltr">{`${idx + 1} / ${screenshots.length}`}</span>
          <span>{isRTL ? 'اضغط على الصورة لفتحها بالحجم الكامل' : 'Click image to view full size'}</span>
        </div>
      )}
    </div>
  )
}

function ProjectDrawer({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:justify-end p-4"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.72)' }}
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full sm:w-[560px] rounded-xl overflow-y-auto border"
        style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 border-b"
          style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
        >
          <p className="type-small font-semibold truncate" style={{ color: 'var(--accent)' }}>
            {isRTL ? project.typeAr : project.typeEn}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border shrink-0"
            style={{ backgroundColor: 'var(--surface)', color: 'var(--text)', borderColor: 'var(--border)' }}
            aria-label={isRTL ? 'إغلاق التفاصيل' : 'Close details'}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <ScreenshotGallery screenshots={project.screenshots} alt={project.screenshotAlt} />

          <div>
            <h2 id="drawer-project-title" className="type-h2 mb-3">
              {isRTL ? project.titleAr : project.titleEn}
            </h2>
            <p className="type-body" style={{ color: 'var(--text-sub)' }}>
              {isRTL ? project.descAr : project.descEn}
            </p>
          </div>

          {/* Case Study: Problem → Solution → Result */}
          <div className="space-y-4">
            <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
              <h3 className="text-[16px] font-bold mb-1" style={{ color: 'var(--text)' }}>
                {isRTL ? 'المشكلة' : 'The Problem'}
              </h3>
              <p className="type-small" style={{ color: 'var(--text-sub)' }}>
                {isRTL ? project.problemAr : project.problemEn}
              </p>
            </div>
            <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
              <h3 className="text-[16px] font-bold mb-1" style={{ color: 'var(--text)' }}>
                {isRTL ? 'اللي بنيناه' : 'What We Built'}
              </h3>
              <p className="type-small" style={{ color: 'var(--text-sub)' }}>
                {isRTL ? project.solutionAr : project.solutionEn}
              </p>
            </div>
            <div className="p-4 rounded-lg border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
              <h3 className="text-[16px] font-bold mb-1" style={{ color: 'var(--text)' }}>
                {isRTL ? 'النتيجة' : 'The Result'}
              </h3>
              <p className="type-small" style={{ color: 'var(--text-sub)' }}>
                {isRTL ? project.resultAr : project.resultEn}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[12px] px-3 py-1 rounded-md border font-medium bidi-ltr"
                style={{ borderColor: 'var(--border)', color: 'var(--text-sub)', backgroundColor: 'var(--surface)' }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 px-6 rounded-lg type-small font-bold"
              >
                <ExternalLink size={16} aria-hidden="true" />
                <span>{t('portfolio.viewLive')}</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2 px-6 rounded-lg type-small font-semibold"
              >
                <Github size={16} aria-hidden="true" />
                <span>{t('portfolio.viewGithub')}</span>
              </a>
            )}
          </div>

          <div className="pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
            <a
              href="#contact"
              onClick={onClose}
              className="btn-secondary flex items-center justify-center gap-2 w-full px-6 rounded-lg type-small font-semibold"
            >
              <span>{t('portfolio.startSimilar')}</span>
              <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all')
  const [selected, setSelected] = useState<Project | null>(null)

  const filtered =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.categories.includes(activeFilter))

  return (
    <section
      id="portfolio"
      className="py-16 border-t"
      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
    >
      <div className="section-container">
        <div className="mb-8 max-w-[640px]">
          <h2 className="type-h2 mb-4">{t('portfolio.title')}</h2>
          <p className="type-body" style={{ color: 'var(--text-sub)' }}>
            {t('portfolio.subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label={t('portfolio.label')}>
          {filterKeys.map(({ key, i18nKey }) => {
            const active = activeFilter === key
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(key)}
                className="px-4 min-h-[44px] rounded-lg type-small font-semibold border transition-colors"
                style={{
                  backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                  color: active ? 'var(--accent-fg)' : 'var(--text-sub)',
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                }}
              >
                {t(i18nKey)}
              </button>
            )
          })}
        </div>

        {filtered.length === 0 ? (
          <div
            className="p-12 rounded-xl border text-center"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <p className="type-body mb-4" style={{ color: 'var(--text-sub)' }}>
              {isRTL ? 'لا توجد مشاريع في هذا التصنيف حالياً.' : 'No projects found in this category yet.'}
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="btn-secondary px-6 rounded-lg type-small font-semibold"
            >
              {t('portfolio.filters.all')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelected(project)}
              />
            ))}
          </div>
        )}
      </div>

      {selected && (
        <ProjectDrawer project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  )
}
