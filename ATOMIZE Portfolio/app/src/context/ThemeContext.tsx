import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

export type Theme = 'dark' | 'light'
export type Lang = 'ar' | 'en'

interface ThemeContextType {
  theme: Theme
  setTheme: (t: Theme) => void
  toggleTheme: () => void
  lang: Lang
  toggleLang: () => void
  isRTL: boolean
}

const ThemeContext = createContext<ThemeContextType | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation()
  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('atomize-theme')
      return saved === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('atomize-lang') as Lang | null
      if (saved === 'ar' || saved === 'en') return saved
    } catch {
      // ignore storage errors
    }
    return typeof navigator !== 'undefined' && navigator.language?.startsWith('ar') ? 'ar' : 'en'
  })

  const isRTL = lang === 'ar'

  const setTheme = (t: Theme) => {
    setThemeState(t)
    try {
      localStorage.setItem('atomize-theme', t)
    } catch {
      // ignore
    }
  }

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  const toggleLang = () => {
    const next: Lang = lang === 'ar' ? 'en' : 'ar'
    setLang(next)
    try {
      localStorage.setItem('atomize-lang', next)
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    const html = document.documentElement
    html.setAttribute('data-theme', theme)
    html.setAttribute('dir', isRTL ? 'rtl' : 'ltr')
    html.setAttribute('lang', lang)
    document.title = isRTL
      ? 'ATOMIZE — شركة برمجيات في القاهرة | مواقع، تطبيقات، وأتمتة'
      : 'ATOMIZE — Software House in Cairo | Web, Mobile & Automation'
    i18n.changeLanguage(lang)
  }, [theme, lang, isRTL, i18n])

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, lang, toggleLang, isRTL }}>
      {children}
    </ThemeContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useThemeContext() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useThemeContext must be used inside ThemeProvider')
  return ctx
}
