import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { ExternalLink, Github, X, ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Maximize2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'
import { projects, type Project } from '../data/portfolio'
import { Tilt } from '../motion/primitives'
import { DURATIONS, EASINGS } from '../motion/tokens'
import { useReducedMotionSafe, useIsLowPower } from '../motion/hooks'
import { trackEvent } from '../lib/analytics'

function ProjectCard({
  project,
  onOpen,
  className = '',
}: {
  project: Project
  onOpen: () => void
  className?: string
}) {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()
  const [imageError, setImageError] = useState(false)
  const hostname = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : 'dahab-sender.internal'

  return (
    <Tilt maxDeg={5} className={className}>
      <motion.article
        layoutId={`project-card-${project.id}`}
        className="card-surface overflow-hidden flex flex-col h-full group"
      >
        {/* Browser Device Frame */}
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
                onClick={() => trackEvent('project_live_click', { id: project.id })}
                aria-label={`${t('portfolio.viewLive')} — ${project.screenshotAlt}`}
                className="p-1.5 rounded hover:bg-black/10 transition-colors"
                style={{ color: 'var(--accent2)' }}
              >
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpen}
                aria-label={`${t('portfolio.viewCaseStudy')} — ${project.screenshotAlt}`}
                className="p-1.5 rounded hover:bg-black/10 transition-colors"
                style={{ color: 'var(--accent2)' }}
              >
                <Maximize2 size={14} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/20">
            {!imageError && project.screenshotUrl ? (
              <img
                src={project.screenshotUrl}
                alt={project.screenshotAlt}
                loading="lazy"
                width={1440}
                height={900}
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center text-[15px] font-medium"
                style={{ backgroundColor: 'var(--surface2)', color: 'var(--text-sub)' }}
              >
                {project.screenshotAlt}
              </div>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('project_live_click', { id: project.id })}
                className="absolute bottom-3 end-3 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-semibold shadow-sm"
                style={{ backgroundColor: 'var(--bg)', color: 'var(--accent)', border: '1px solid var(--border-h)' }}
              >
                <span>{t('portfolio.viewLive')}</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Body */}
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
                style={{ borderColor: 'var(--border-lime)', color: 'var(--accent)' }}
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
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[13px] px-2.5 py-0.5 rounded-md border"
                style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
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
                onClick={() => trackEvent('project_live_click', { id: project.id })}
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
              onClick={() => {
                trackEvent('project_case_study_open', { id: project.id })
                onOpen()
              }}
              className="ms-auto inline-flex items-center gap-1 text-[15px] font-medium py-1.5 hover:underline"
              style={{ color: 'var(--text)' }}
            >
              <span>{t('portfolio.viewCaseStudy')}</span>
              <ArrowRight size={15} className={isRTL ? 'rotate-180' : ''} aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.article>
    </Tilt>
  )
}

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()
  const allShots = project.screenshots && project.screenshots.length > 0 ? project.screenshots : [project.screenshotUrl]
  const [activeShot, setActiveShot] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null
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
      prevFocus?.focus?.()
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: DURATIONS.fast }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={isRTL ? project.titleAr : project.titleEn}
    >
      <motion.div
        layoutId={`project-card-${project.id}`}
        transition={{ duration: DURATIONS.base, ease: EASINGS.easeOut }}
        className="w-full max-w-[820px] max-h-[90vh] overflow-y-auto rounded-2xl border p-6 sm:p-8 flex flex-col"
        style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-[14px] mb-1" style={{ color: 'var(--text-muted)' }}>
              {isRTL ? project.typeAr : project.typeEn}
            </p>
            <h3 className="text-[24px] sm:text-[28px] font-bold">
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

        {/* Screenshot frame */}
        <div className="rounded-xl overflow-hidden border mb-6" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}>
          <div className="aspect-[16/9] w-full overflow-hidden bg-black/20">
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
                onClick={() => setActiveShot((s) => (s - 1 + allShots.length) % allShots.length)}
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
                onClick={() => setActiveShot((s) => (s + 1) % allShots.length)}
                aria-label="Next screenshot"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg"
                style={{ color: 'var(--text)' }}
              >
                <ChevronRight size={18} className={isRTL ? 'rotate-180' : ''} />
              </button>
            </div>
          )}
        </div>

        {/* Case study breakdown: Problem -> Solution -> Result */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
            <h4 className="text-[13px] font-semibold mb-1.5" style={{ color: 'var(--text-muted)' }}>
              {isRTL ? 'التحدي' : 'Problem'}
            </h4>
            <p className="text-[15px]" style={{ color: 'var(--text-sub)' }}>
              {isRTL ? project.problemAr : project.problemEn}
            </p>
          </div>
          <div className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
            <h4 className="text-[13px] font-semibold mb-1.5" style={{ color: 'var(--text-muted)' }}>
              {isRTL ? 'ما بنيناه' : 'What we built'}
            </h4>
            <p className="text-[15px]" style={{ color: 'var(--text-sub)' }}>
              {isRTL ? project.descAr : project.descEn}
            </p>
          </div>
          <div className="p-4 rounded-xl border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
            <h4 className="text-[13px] font-semibold mb-1.5" style={{ color: 'var(--text-muted)' }}>
              {isRTL ? 'النتيجة' : 'Outcome'}
            </h4>
            <p className="text-[15px]" style={{ color: 'var(--text-sub)' }}>
              {isRTL ? project.resultAr : project.resultEn}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[13px] px-3 py-1 rounded-md border"
              style={{ borderColor: 'var(--border)', color: 'var(--text-sub)', backgroundColor: 'var(--surface)' }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-col sm:flex-row gap-3 pt-5 border-t" style={{ borderColor: 'var(--border)' }}>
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
      </motion.div>
    </motion.div>
  )
}

export default function Portfolio() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()
  const reduced = useReducedMotionSafe()
  const lowPower = useIsLowPower()
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [mobileIndex, setMobileIndex] = useState(0)
  const pinRef = useRef<HTMLDivElement>(null)
  const mobileTrackRef = useRef<HTMLDivElement>(null)

  const usePinnedHorizontal = !reduced && !lowPower

  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ['start start', 'end end'],
  })

  // Horizontal shift across ~7 cards
  const xShift = useTransform(
    scrollYProgress,
    [0, 1],
    isRTL ? ['0%', '62%'] : ['0%', '-62%']
  )

  const handleMobileScroll = () => {
    const el = mobileTrackRef.current
    if (!el) return
    const itemWidth = el.clientWidth * 0.86
    if (itemWidth > 0) {
      setMobileIndex(Math.min(projects.length - 1, Math.round(el.scrollLeft / itemWidth)))
    }
  }

  return (
    <section
      id="portfolio"
      className="border-y"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      {/* Desktop: Pinned Horizontal Scroll (falls back to static grid on reduced-motion / low-power) */}
      {usePinnedHorizontal ? (
        <div ref={pinRef} className="hidden lg:block relative h-[260vh]">
          <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
            <div className="max-w-[1280px] w-full mx-auto px-[clamp(16px,4vw,48px)] mb-8 flex items-end justify-between gap-6">
              <div className="max-w-[600px]">
                <h2 className="text-[36px] md:text-[40px] font-bold mb-3">
                  {t('portfolio.title')}
                </h2>
                <p className="text-[17px]" style={{ color: 'var(--text-sub)' }}>
                  {t('portfolio.subtitle')}
                </p>
              </div>
              <div className="w-[180px] shrink-0 pb-2">
                <div className="h-1 w-full rounded-full overflow-hidden" style={{ backgroundColor: 'var(--border)' }}>
                  <motion.div
                    className="h-full origin-left"
                    style={{
                      backgroundColor: 'var(--accent)',
                      scaleX: scrollYProgress,
                      transformOrigin: isRTL ? 'right' : 'left',
                    }}
                  />
                </div>
              </div>
            </div>

            <motion.div
              style={{ x: xShift }}
              className="flex gap-6 px-[clamp(16px,4vw,48px)] will-change-transform"
            >
              {projects.map((project) => (
                <div key={project.id} className="w-[410px] shrink-0">
                  <ProjectCard
                    project={project}
                    onOpen={() => setSelectedProject(project)}
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      ) : (
        <div className="hidden lg:block py-24 max-w-[1280px] mx-auto px-[clamp(16px,4vw,48px)]">
          <div className="max-w-[640px] mb-12">
            <h2 className="text-[36px] md:text-[40px] font-bold mb-3">{t('portfolio.title')}</h2>
            <p className="text-[17px]" style={{ color: 'var(--text-sub)' }}>{t('portfolio.subtitle')}</p>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} onOpen={() => setSelectedProject(project)} />
            ))}
          </div>
        </div>
      )}

      {/* Mobile / Tablet: Swipeable Snap Carousel with Progress Dots */}
      <div className="lg:hidden py-16">
        <div className="px-[clamp(16px,4vw,48px)] mb-8">
          <h2 className="text-[28px] sm:text-[34px] font-bold mb-3">
            {t('portfolio.title')}
          </h2>
          <p className="text-[16px]" style={{ color: 'var(--text-sub)' }}>
            {t('portfolio.subtitle')}
          </p>
        </div>

        <div
          ref={mobileTrackRef}
          onScroll={handleMobileScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-[clamp(16px,4vw,48px)] pb-4 scrollbar-none"
        >
          {projects.map((project) => (
            <div key={project.id} className="w-[86vw] sm:w-[420px] shrink-0 snap-center">
              <ProjectCard
                project={project}
                onOpen={() => setSelectedProject(project)}
              />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 mt-4" aria-hidden="true">
          {projects.map((p, i) => (
            <span
              key={p.id}
              className="h-1.5 rounded-full transition-all duration-200"
              style={{
                width: mobileIndex === i ? '20px' : '6px',
                backgroundColor: mobileIndex === i ? 'var(--accent)' : 'var(--border-h)',
              }}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
