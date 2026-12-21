import { useTranslation } from 'react-i18next'
import AtomizeLogo from '../components/AtomizeLogo'
import { socialLinks } from '../data/socials'

export default function Footer() {
  const { t } = useTranslation()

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
              {navLinks.map(link => (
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

        <div
          className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-[14px]"
          style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          <p>© {new Date().getFullYear()} ATOMIZE. {t('footer.copyright')}</p>
          <p>{t('footer.legalNote')}</p>
        </div>
      </div>
    </footer>
  )
}
