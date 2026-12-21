import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import ThemeSwitcher from './ThemeSwitcher'
import LanguageToggle from './LanguageToggle'
import AtomizeLogo from './AtomizeLogo'
import { DURATIONS, EASINGS } from '../motion/tokens'

const navLinks = [
  { key: 'services', href: '#services', id: 'services' },
  { key: 'portfolio', href: '#portfolio', id: 'portfolio' },
  { key: 'process', href: '#process', id: 'process' },
  { key: 'pricing', href: '#pricing', id: 'pricing' },
  { key: 'faq', href: '#faq', id: 'faq' },
  { key: 'contact', href: '#contact', id: 'contact' },
]

export default function Header() {
  const { t } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>('')
  const lastYRef = useRef(0)
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const openBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      if (!menuOpen && y > 140) {
        if (y - lastYRef.current > 8) setHidden(true)
        else if (lastYRef.current - y > 8) setHidden(false)
      } else {
        setHidden(false)
      }
      lastYRef.current = y
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [menuOpen])

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting)
        if (visible?.target?.id) {
          setActiveId(visible.target.id)
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        openBtnRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    openBtnRef.current?.focus()
  }

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 border-b ${
          scrolled ? 'backdrop-blur-md' : ''
        } ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
        style={{
          backgroundColor: scrolled
            ? 'color-mix(in srgb, var(--bg) 92%, transparent)'
            : 'var(--bg)',
          borderBottomColor: scrolled ? 'var(--border)' : 'transparent',
        }}
      >
        <div
          className={`max-w-[1280px] mx-auto px-[clamp(16px,4vw,48px)] flex items-center justify-between gap-4 transition-[height] duration-200 ${
            scrolled ? 'h-[62px]' : 'h-[72px]'
          }`}
        >
          <a href="#hero" className="shrink-0 min-h-[44px] flex items-center" aria-label="ATOMIZE">
            <AtomizeLogo size={scrolled ? 30 : 34} />
          </a>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = activeId === link.id
              return (
                <a
                  key={link.key}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className="relative text-[15px] font-medium py-2 transition-colors duration-150 hover:text-[var(--accent)]"
                  style={{ color: isActive ? 'var(--text)' : 'var(--text-sub)' }}
                >
                  {t(`nav.${link.key}`)}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-line"
                      transition={{ duration: DURATIONS.fast, ease: EASINGS.easeOut }}
                      className="absolute bottom-0 inset-x-0 h-[2px] rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                  )}
                </a>
              )
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <LanguageToggle />
            <ThemeSwitcher />

            <a
              href="#contact"
              className="inline-flex items-center justify-center text-[14px] px-5 rounded-full btn-primary-lime shrink-0"
            >
              {t('nav.getStarted')}
            </a>
          </div>

          <button
            ref={openBtnRef}
            type="button"
            className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border transition-colors hover:border-[var(--border-h)]"
            style={{ color: 'var(--text)', borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            onClick={() => setMenuOpen(true)}
            aria-label={t('nav.openMenu')}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.openMenu')}
          className="fixed inset-0 z-[60] flex flex-col justify-between p-6"
          style={{ backgroundColor: 'var(--bg)' }}
        >
          <div className="flex items-center justify-between">
            <AtomizeLogo size={34} />
            <button
              ref={closeBtnRef}
              type="button"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border"
              style={{ color: 'var(--text)', borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
              onClick={closeMenu}
              aria-label={t('nav.closeMenu')}
            >
              <X size={22} />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-col gap-2 my-auto">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={closeMenu}
                className="text-[20px] font-semibold py-3 px-4 rounded-xl transition-colors hover:bg-[var(--surface)]"
                style={{ color: activeId === link.id ? 'var(--accent)' : 'var(--text)' }}
              >
                {t(`nav.${link.key}`)}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-4 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
            <div className="flex items-center justify-between gap-3">
              <LanguageToggle />
              <ThemeSwitcher />
            </div>
            <a
              href="#contact"
              onClick={closeMenu}
              className="w-full inline-flex items-center justify-center text-[15px] rounded-full btn-primary-lime"
            >
              {t('nav.getStarted')}
            </a>
          </div>
        </div>
      )}
    </>
  )
}
