import { useState, useEffect, useRef } from 'react'
import { ExternalLink, Github, X, ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Maximize2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'
import { projects, type Project } from '../data/portfolio'

function ProjectScreenshot({
  project,
  onOpenDrawer,
}: {
  project: Project
  onOpenDrawer: () => void
}) {
  const { t } = useTranslation()
  const [imageError, setImageError] = useState(false)

  const hostname = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : 'dahab-sender.internal'

  const media = (
    <div className="aspect-[16/10] w-full overflow-hidden bg-black/20">
      {!imageError && project.screenshotUrl ? (
        <img
          src={project.screenshotUrl}
          alt={project.screenshotAlt}
          loading="lazy"
          width={1440}
          height={900}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center text-[15px] font-medium"
          style={{ backgroundColor: 'var(--surface2)', color: 'var(--text-sub)' }}
        >
          {project.screenshotAlt}
        </div>
      )}
    </div>
  )

  return (
    <div className="border-b" style={{ borderColor: 'var(--border)' }}>
      <div
        className="h-8 px-3.5 flex items-center justify-between border-b"
        style={{ backgroundColor: 'var(--surface2)', borderColor: 'var(--border)' }}
      >
        <span className="text-[12px] font-mono truncate" style={{ color: 'var(--text-sub)' }}>
          {hostname}
        </span>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t('portfolio.viewLive')} — ${project.screenshotAlt}`}
            className="p-1.5 rounded hover:bg-black/10 transition-colors"
            style={{ color: 'var(--accent2)' }}
          >
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        ) : (
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label={`${t('portfolio.viewCaseStudy')} — ${project.screenshotAlt}`}
            className="p-1.5 rounded hover:bg-black/10 transition-colors"
            style={{ color: 'var(--accent2)' }}
          >
            <Maximize2 size={14} aria-hidden="true" />
          </button>
        )}
      </div>

      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={t('portfolio.openLiveTitle')}
          className="block"
        >
          {media}
        </a>
      ) : (
        <button
          type="button"
          onClick={onOpenDrawer}
          title={t('portfolio.previewTitle')}
          className="block w-full text-start"
        >
          {media}
        </button>
      )}
    </div>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()

  return (
    <article className="card-surface overflow-hidden flex flex-col">
      <ProjectScreenshot project={project} onOpenDrawer={onOpen} />

      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className="text-[12px] font-medium px-2.5 py-0.5 rounded-md border"
            style={{
              backgroundColor: 'var(--surface2)',
              borderColor: 'var(--border)',
              color: 'var(--text-sub)',
            }}
          >
            {isRTL ? project.typeAr : project.typeEn}
          </span>
          {project.wip && (
            <span
              className="text-[12px] font-medium px-2.5 py-0.5 rounded-md border"
              style={{
                borderColor: 'var(--border-lime)',
                color: 'var(--accent)',
              }}
            >
              {t('portfolio.wip')}
            </span>
          )}
        </div>

        <h3 className="text-[20px] font-bold mb-2">
          {isRTL ? project.titleAr : project.titleEn}
        </h3>

        <p className="text-[15px] mb-5 flex-1" style={{ color: 'var(--text-sub)' }}>
          {isRTL ? project.descAr : project.descEn}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="text-[13px] px-2.5 py-0.5 rounded-md border"
              style={{
                borderColor: 'var(--border)',
                color: 'var(--text-muted)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold py-1.5 hover:underline"
              style={{ color: 'var(--accent2)' }}
            >
              <span>{t('portfolio.viewLive')}</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[15px] font-medium py-1.5 hover:underline"
              style={{ color: 'var(--text-sub)' }}
            >
              <Github size={15} aria-hidden="true" />
              <span>{t('portfolio.viewGithub')}</span>
            </a>
          )}

          <button
            type="button"
            onClick={onOpen}
            className="ms-auto inline-flex items-center gap-1 text-[15px] font-medium py-1.5 hover:underline"
            style={{ color: 'var(--text)' }}
          >
            <span>{t('portfolio.viewCaseStudy')}</span>
            <ArrowRight size={15} className={isRTL ? 'rotate-180' : ''} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}

function ProjectDrawer({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()
  const allShots = project.screenshots && project.screenshots.length > 0 ? project.screenshots : [project.screenshotUrl]
  const [activeShot, setActiveShot] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isRTL ? project.titleAr : project.titleEn}
    >
      <div
        className="w-full max-w-[600px] h-full overflow-y-auto p-6 sm:p-8 border-s flex flex-col"
        style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-[14px] mb-1" style={{ color: 'var(--text-muted)' }}>
              {isRTL ? project.typeAr : project.typeEn}
            </p>
            <h3 className="text-[24px] font-bold">
              {isRTL ? project.titleAr : project.titleEn}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t('nav.closeMenu')}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border shrink-0 hover:border-[var(--border-h)]"
            style={{ borderColor: 'var(--border)', color: 'var(--text)', backgroundColor: 'var(--surface)' }}
          >
            <X size={20} />
          </button>
        </div>

        <div className="rounded-xl overflow-hidden border mb-6" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
          <div className="aspect-[16/10] w-full overflow-hidden bg-black/20">
            <img
              src={allShots[activeShot]}
              alt={`${project.screenshotAlt} ${activeShot + 1}`}
              width={1440}
              height={900}
              className="w-full h-full object-contain"
            />
          </div>
          {allShots.length > 1 && (
            <div className="flex items-center justify-between px-4 py-2 border-t" style={{ borderColor: 'var(--border)' }}>
              <button
                type="button"
                onClick={() => setActiveShot(s => (s - 1 + allShots.length) % allShots.length)}
                aria-label="Previous screenshot"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg"
                style={{ color: 'var(--text)' }}
              >
                <ChevronLeft size={18} className={isRTL ? 'rotate-180' : ''} />
              </button>
              <span className="text-[13px] font-mono" style={{ color: 'var(--text-muted)' }}>
                {activeShot + 1} / {allShots.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveShot(s => (s + 1) % allShots.length)}
                aria-label="Next screenshot"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg"
                style={{ color: 'var(--text)' }}
              >
                <ChevronRight size={18} className={isRTL ? 'rotate-180' : ''} />
              </button>
            </div>
          )}
        </div>

        <p className="text-[16px] leading-[1.75] mb-6" style={{ color: 'var(--text-sub)' }}>
          {isRTL ? project.descAr : project.descEn}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="text-[13px] px-3 py-1 rounded-md border"
              style={{ borderColor: 'var(--border)', color: 'var(--text-sub)', backgroundColor: 'var(--surface)' }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-col sm:flex-row gap-3 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full btn-primary-lime text-[15px]"
            >
              <span>{t('portfolio.viewLive')}</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          )}
          <a
            href="#contact"
            onClick={onClose}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full btn-secondary-blue text-[15px]"
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>{t('portfolio.startSimilar')}</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const { t } = useTranslation()
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section
      id="portfolio"
      className="py-16 md:py-28 border-y"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="max-w-[1280px] mx-auto px-[clamp(16px,4vw,48px)]">
        <div className="max-w-[640px] mb-12">
          <h2 className="text-[28px] sm:text-[36px] md:text-[40px] font-bold mb-4">
            {t('portfolio.title')}
          </h2>
          <p className="text-[16px] sm:text-[17px]" style={{ color: 'var(--text-sub)' }}>
            {t('portfolio.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectDrawer
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}
