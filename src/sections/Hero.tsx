import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'
import { AtomizeMark } from '../components/AtomizeLogo'

export default function Hero() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()

  return (
    <section
      id="hero"
      className="pt-16 pb-16 md:pt-16 md:pb-16"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="section-container pt-12 pb-12">
        {/* The single purposeful entrance motion across the site */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-8">
            <h1 className="type-h1 mb-6">
              {t('hero.headline1')}{' '}
              <span style={{ color: 'var(--accent)' }}>
                {t('hero.headline2')}
              </span>
            </h1>

            <p
              className="type-body max-w-[640px] mb-8"
              style={{ color: 'var(--text-sub)', fontSize: '18px' }}
            >
              {t('hero.subtitle')}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg type-small font-bold"
              >
                <span>{t('hero.cta1')}</span>
                <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} aria-hidden="true" />
              </a>

              <a
                href="#portfolio"
                className="btn-secondary inline-flex items-center gap-2 px-6 py-3 rounded-lg type-small font-semibold"
              >
                {t('hero.cta2')}
              </a>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-4 justify-center">
            <div className="card-surface w-full max-w-[320px] p-8 flex flex-col items-center text-center">
              <AtomizeMark size={112} />
              <div className="mt-6 text-[20px] font-extrabold bidi-ltr" style={{ color: 'var(--text)' }}>
                Atomize-AI
              </div>
              <p className="mt-2 type-small" style={{ color: 'var(--text-sub)' }}>
                {isRTL ? 'وكالة تطوير برمجيات وأتمتة بالذكاء الاصطناعي' : 'Software House & AI Automation Agency'}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
