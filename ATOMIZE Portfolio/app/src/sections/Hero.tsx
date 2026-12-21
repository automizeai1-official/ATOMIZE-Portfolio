import { ArrowRight, ExternalLink } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'
import { projects } from '../data/portfolio'

export default function Hero() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()
  const featured = projects[0]

  return (
    <section
      id="hero"
      className="relative pt-[112px] pb-16 md:pt-[140px] md:pb-24 border-b"
      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
    >
      {/* Subtle grid on hero only */}
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-[clamp(16px,4vw,48px)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Text column */}
          <div className="lg:col-span-7 min-w-0">
            <p
              className="inline-block text-[14px] font-medium px-3.5 py-1.5 rounded-lg border mb-6"
              style={{
                borderColor: 'var(--border)',
                backgroundColor: 'var(--surface)',
                color: 'var(--text-sub)',
              }}
            >
              {t('hero.badge')}
            </p>

            <h1 className="text-[30px] sm:text-[44px] lg:text-[56px] font-bold leading-[1.25] mb-6">
              {t('hero.headline1')}{' '}
              <span style={{ color: 'var(--accent)' }}>{t('hero.headline2')}</span>
            </h1>

            <p
              className="text-[16px] sm:text-[18px] leading-[1.75] max-w-[60ch] mb-8"
              style={{ color: 'var(--text-sub)' }}
            >
              {t('hero.subtitle')}
            </p>

            {/* Primary CTA + quiet secondary link */}
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 text-[16px] px-7 py-3 rounded-full btn-primary-lime"
              >
                <span>{t('hero.cta1')}</span>
                <ArrowRight size={18} className={isRTL ? 'rotate-180' : ''} aria-hidden="true" />
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 text-[16px] px-6 py-3 rounded-full btn-secondary-blue"
              >
                {t('hero.cta2')}
              </a>
            </div>

            {/* Verifiable static facts (shown once) */}
            <div
              className="grid grid-cols-3 gap-4 sm:gap-8 pt-8 border-t max-w-[520px]"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <div className="text-[28px] sm:text-[32px] font-bold leading-tight" style={{ color: 'var(--text)' }}>
                  {projects.length}
                </div>
                <div className="text-[14px]" style={{ color: 'var(--text-muted)' }}>
                  {t('hero.stat1Label')}
                </div>
              </div>
              <div>
                <div className="text-[28px] sm:text-[32px] font-bold leading-tight" style={{ color: 'var(--text)' }}>
                  3+
                </div>
                <div className="text-[14px]" style={{ color: 'var(--text-muted)' }}>
                  {t('hero.stat2Label')}
                </div>
              </div>
              <div>
                <div className="text-[28px] sm:text-[32px] font-bold leading-tight" style={{ color: 'var(--accent)' }}>
                  24h
                </div>
                <div className="text-[14px]" style={{ color: 'var(--text-muted)' }}>
                  {t('hero.stat3Label')}
                </div>
              </div>
            </div>
          </div>

          {/* Right column: real shipped work preview */}
          <div className="lg:col-span-5 min-w-0">
            <div className="card-surface overflow-hidden">
              <div
                className="h-9 px-3.5 flex items-center justify-between border-b"
                style={{ backgroundColor: 'var(--surface2)', borderColor: 'var(--border)' }}
              >
                <span className="text-[13px] font-mono truncate" style={{ color: 'var(--text-sub)' }}>
                  dr-iman-aqabawi.vercel.app
                </span>
                {featured.liveUrl && (
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-medium hover:underline"
                    style={{ color: 'var(--accent2)' }}
                  >
                    <span>{t('portfolio.viewLive')}</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                )}
              </div>

              <a
                href={featured.liveUrl || '#portfolio'}
                target={featured.liveUrl ? '_blank' : undefined}
                rel={featured.liveUrl ? 'noopener noreferrer' : undefined}
                className="block aspect-[16/10] bg-black/20 overflow-hidden"
              >
                <img
                  src={featured.screenshotUrl}
                  alt={featured.screenshotAlt}
                  width={1440}
                  height={900}
                  className="w-full h-full object-cover object-top"
                />
              </a>

              <div className="p-5 flex items-center justify-between gap-4 border-t" style={{ borderColor: 'var(--border)' }}>
                <div className="min-w-0">
                  <p className="text-[15px] font-semibold truncate" style={{ color: 'var(--text)' }}>
                    {isRTL ? featured.titleAr : featured.titleEn}
                  </p>
                  <p className="text-[14px] truncate" style={{ color: 'var(--text-muted)' }}>
                    {isRTL ? featured.typeAr : featured.typeEn}
                  </p>
                </div>
                <a
                  href="#portfolio"
                  className="shrink-0 text-[14px] font-medium hover:underline"
                  style={{ color: 'var(--accent2)' }}
                >
                  {t('hero.cta2')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
