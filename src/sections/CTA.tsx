import { ArrowRight, Mail, MessageCircle } from 'lucide-react'
import { useThemeContext } from '../context/ThemeContext'

export default function CTA() {
  const { isRTL } = useThemeContext()

  return (
    <section
      id="cta"
      className="py-16 border-t"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="section-container text-center">
        <h2 className="type-h2 mb-4 max-w-[680px] mx-auto">
          {isRTL ? 'لنبدأ في بناء مستقبلك الرقمي اليوم.' : 'Turn your project into a high-value digital asset.'}
        </h2>

        <p className="type-body max-w-[560px] mx-auto mb-8" style={{ color: 'var(--text-sub)' }}>
          {isRTL
            ? 'احجز جلسة استشارية متخصصة لمناقشة أهدافك وخيارات التطوير الأنسب لمشروعك.'
            : 'Book a free strategy consultation to discuss your vision and development roadmap.'}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          <a
            href="#contact"
            className="btn-primary inline-flex items-center gap-2 px-6 rounded-lg type-small font-bold"
          >
            <span>{isRTL ? 'تواصل معنا الآن' : 'Get in Touch'}</span>
            <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} aria-hidden="true" />
          </a>
          <a
            href="mailto:automizeai1@gmail.com"
            className="btn-secondary inline-flex items-center gap-2 px-6 rounded-lg type-small font-semibold"
          >
            <Mail size={16} aria-hidden="true" />
            <span>{isRTL ? 'راسلنا عبر البريد' : 'Email us instead'}</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 type-small">
          <a
            href="https://wa.me/201112550714"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] transition-colors hover:text-[var(--accent)]"
            style={{ color: 'var(--text-sub)' }}
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <a
            href="mailto:automizeai1@gmail.com"
            className="inline-flex items-center min-h-[44px] bidi-ltr transition-colors hover:text-[var(--accent)]"
            style={{ color: 'var(--text-sub)' }}
          >
            automizeai1@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}
