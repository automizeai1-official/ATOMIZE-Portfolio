import { Sun, Moon } from 'lucide-react'
import { useThemeContext } from '../context/ThemeContext'
import { useTranslation } from 'react-i18next'

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useThemeContext()
  const { t } = useTranslation()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="flex items-center justify-center gap-2 px-3 min-h-[44px] min-w-[44px] rounded-lg border text-[14px] font-medium transition-colors hover:border-[var(--accent)]"
      style={{
        borderColor: 'var(--border)',
        color: 'var(--text)',
        backgroundColor: 'var(--surface)',
      }}
      title={isDark ? t('theme.light') : t('theme.dark')}
      aria-label={isDark ? t('theme.light') : t('theme.dark')}
    >
      {isDark ? (
        <Sun size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
      ) : (
        <Moon size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
      )}
      <span className="hidden sm:inline text-[14px] font-medium" style={{ color: 'var(--text)' }}>
        {isDark ? t('theme.light') : t('theme.dark')}
      </span>
    </button>
  )
}
