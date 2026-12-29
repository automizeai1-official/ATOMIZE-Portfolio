import { useTranslation } from 'react-i18next'
import { useThemeContext } from '../context/ThemeContext'
import AtomizeLogo from '../components/AtomizeLogo'
import { socialLinks } from '../data/socials'

export default function Footer() {
  const { t } = useTranslation()
  const { isRTL } = useThemeContext()

  const navLinks = [
    { key: 'services', href: '#services' },
    { key: 'portfolio', href: '#portfolio' },
    { key: 'process', href: '#process' },
    { key: 'contact', href: '#contact' },
    { key: 'faq', href: '#faq' },
  ]

  return (
    <footer
      className="border-t py-12"
      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--border)' }}
    >
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <a href="#hero" className="mb-4 inline-flex items-center min-h-[44px]" aria-label="Atomize-AI">
              <AtomizeLogo size={32} />
            </a>
            <p className="type-small mb-6 max-w-[360px]" style={{ color: 'var(--text-sub)' }}>
              {t('footer.tagline')}
            </p>

            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{ borderColor: 'var(--border)', color: 'var(--text-sub)', backgroundColor: 'var(--surface)' }}
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[16px] font-bold mb-4" style={{ color: 'var(--text)' }}>
              {isRTL ? 'التنقل' : 'Navigation'}
            </h3>
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="inline-flex items-center min-h-[44px] type-small transition-colors hover:text-[var(--accent)]"
                    style={{ color: 'var(--text-sub)' }}
                  >
                    {t(`footer.links.${link.key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[16px] font-bold mb-4" style={{ color: 'var(--text)' }}>
              {isRTL ? 'تواصل' : 'Contact'}
            </h3>
            <ul className="space-y-1">
              <li>
                <a
                  href="mailto:automizeai1@gmail.com"
                  className="inline-flex items-center min-h-[44px] type-small bidi-ltr transition-colors hover:text-[var(--accent)]"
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
                  className="inline-flex items-center min-h-[44px] type-small bidi-ltr transition-colors hover:text-[var(--accent)]"
                  style={{ color: 'var(--text-sub)' }}
                >
                  WhatsApp: +20 111 255 0714
                </a>
              </li>
              <li>
                <a
                  href="tel:+201112550714"
                  className="inline-flex items-center min-h-[44px] type-small bidi-ltr transition-colors hover:text-[var(--accent)]"
                  style={{ color: 'var(--text-sub)' }}
                >
                  +20 111 255 0714
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-4 type-small"
          style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          <p className="bidi-ltr">
            © {new Date().getFullYear()} Atomize-AI. {t('footer.copyright')}
          </p>
          <p>{t('footer.legalNote')}</p>
        </div>
      </div>
    </footer>
  )
}
