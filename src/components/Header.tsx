import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import ThemeSwitcher from './ThemeSwitcher'
import LanguageToggle from './LanguageToggle'
import AtomizeLogo from './AtomizeLogo'

const navLinks = [
  { key: 'portfolio', href: '#portfolio' },
  { key: 'services', href: '#services' },
  { key: 'process', href: '#process' },
  { key: 'whyUs', href: '#why-us' },
  { key: 'contact', href: '#contact' },
]

export default function Header() {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <>
      <header
        className="sticky top-0 left-0 right-0 z-50 border-b transition-colors"
        style={{
          backgroundColor: 'var(--bg)',
          borderBottomColor: scrolled ? 'var(--border)' : 'transparent',
        }}
      >
        <div className="section-container h-[64px] flex items-center justify-between gap-4">
          <a href="#hero" className="shrink-0 flex items-center min-h-[44px]" aria-label="Atomize-AI">
            <AtomizeLogo size={32} />
          </a>

          <nav className="hidden lg:flex items-center gap-6" aria-label={t('nav.services')}>
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="type-small font-semibold inline-flex items-center min-h-[44px] transition-colors hover:text-[var(--accent)]"
                style={{ color: 'var(--text-sub)' }}
              >
                {t(`nav.${link.key}`)}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <LanguageToggle />
            <ThemeSwitcher />
            <a
              href="#contact"
              className="btn-primary inline-flex items-center px-4 rounded-lg type-small font-bold shrink-0"
            >
              {t('nav.getStarted')}
            </a>
          </div>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border"
            style={{ color: 'var(--text)', borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[60] flex flex-col p-6"
          style={{ backgroundColor: 'var(--bg)' }}
        >
          <div className="flex items-center justify-between mb-8">
            <AtomizeLogo size={32} />
            <button
              type="button"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg border"
              style={{ color: 'var(--text)', borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center min-h-[48px] px-4 rounded-lg type-h3 transition-colors hover:bg-[var(--surface)]"
                style={{ color: 'var(--text)' }}
              >
                {t(`nav.${link.key}`)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 mt-8">
            <LanguageToggle />
            <ThemeSwitcher />
          </div>

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="btn-primary mt-6 inline-flex items-center justify-center px-6 rounded-lg type-small font-bold"
          >
            {t('nav.getStarted')}
          </a>
        </div>
      )}
    </>
  )
}
