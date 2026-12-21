import { useState } from 'react'
import { X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'
import AtomizeLogo from '../components/AtomizeLogo'
import { socialLinks } from '../data/socials'
import { Reveal } from '../motion/primitives'

export default function Footer() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()
  const [legalOpen, setLegalOpen] = useState<'privacy' | 'terms' | null>(null)

  const navLinks = [
    { key: 'services', href: '#services' },
    { key: 'portfolio', href: '#portfolio' },
    { key: 'process', href: '#process' },
    { key: 'pricing', href: '#pricing' },
    { key: 'faq', href: '#faq' },
    { key: 'contact', href: '#contact' },
  ]

  return (
    <footer className="border-t" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}>
      <div className="max-w-[1280px] mx-auto px-[clamp(16px,4vw,48px)] py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          <div className="md:col-span-2">
            <a href="#hero" className="mb-4 inline-block" aria-label="ATOMIZE">
              <AtomizeLogo size={34} />
            </a>
            <p className="text-[15px] mb-5 max-w-[38ch]" style={{ color: 'var(--text-sub)' }}>
              {t('footer.tagline')}
            </p>

            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-[44px] min-h-[44px] rounded-lg border flex items-center justify-center transition-colors hover:border-[var(--border-h)] hover:text-[var(--accent)]"
                  style={{ borderColor: 'var(--border)', color: 'var(--text-sub)', backgroundColor: 'var(--bg)' }}
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[14px] font-semibold mb-4" style={{ color: 'var(--text-muted)' }}>
              {t('footer.navigation')}
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-[15px] py-1 inline-block transition-colors hover:text-[var(--accent)]"
                    style={{ color: 'var(--text-sub)' }}
                  >
                    {t(`footer.links.${link.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[14px] font-semibold mb-4" style={{ color: 'var(--text-muted)' }}>
              {t('footer.contactTitle')}
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="mailto:automizeai1@gmail.com"
                  className="text-[15px] font-mono py-1 inline-block transition-colors hover:text-[var(--accent)]"
                  style={{ color: 'var(--text-sub)' }}
                >
                  automizeai1@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/201112550714"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] font-mono py-1 inline-block transition-colors hover:text-[var(--accent)]"
                  style={{ color: 'var(--text-sub)' }}
                >
                  +201112550714
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Masked wordmark reveal */}
        <Reveal className="py-6 border-t overflow-hidden" y={20}>
          <div
            aria-hidden="true"
            className="text-[44px] sm:text-[72px] md:text-[96px] font-bold leading-none select-none tracking-tight"
            style={{ color: 'var(--surface2)' }}
          >
            ATOMIZE
          </div>
        </Reveal>

        <div
          className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-[14px]"
          style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          <p>© {new Date().getFullYear()} ATOMIZE. {t('footer.copyright')}</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setLegalOpen('privacy')}
              className="hover:underline"
            >
              {isRTL ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </button>
            <button
              type="button"
              onClick={() => setLegalOpen('terms')}
              className="hover:underline"
            >
              {isRTL ? 'الشروط والأحكام' : 'Terms'}
            </button>
            <span>{t('footer.legalNote')}</span>
          </div>
        </div>
      </div>

      {legalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
          onClick={() => setLegalOpen(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-[540px] rounded-2xl border p-6"
            style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[20px] font-bold">
                {legalOpen === 'privacy'
                  ? isRTL ? 'سياسة الخصوصية' : 'Privacy Policy'
                  : isRTL ? 'الشروط والأحكام' : 'Terms of Service'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalOpen(null)}
                aria-label={t('nav.closeMenu')}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border"
                style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-[15px] leading-[1.75]" style={{ color: 'var(--text-sub)' }}>
              {legalOpen === 'privacy'
                ? isRTL
                  ? 'نستخدم بيانات التواصل التي ترسلها (الاسم، البريد، الهاتف، تفاصيل المشروع) فقط للرد على استفسارك وتقديم عرض السعر. لا نبيع بياناتك أو نشاركها مع جهات تسويقية.'
                  : 'We use the contact details you submit (name, email, phone, project brief) solely to reply to your inquiry and prepare a project quote. We never sell or share your data with third-party marketers.'
                : isRTL
                  ? 'كل مشروع يتم تنفيذه وفق نطاق عمل وجدول زمني متفق عليهما كتابياً قبل البدء، مع تسليم كامل ملكية الكود والحسابات بعد السداد.'
                  : 'Every engagement is governed by a written scope and milestone schedule agreed before kickoff, with full source code and account ownership transferred upon completion.'}
            </p>
          </div>
        </div>
      )}
    </footer>
  )
}
