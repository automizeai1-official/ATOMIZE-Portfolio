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
      className="min-h-[44px] inline-flex items-center gap-2 px-3.5 rounded-lg border text-[14px] font-medium transition-colors hover:border-[var(--border-h)]"
      style={{
        borderColor: 'var(--border)',
        color: 'var(--text)',
        backgroundColor: 'var(--surface)',
      }}
      title={isDark ? t('theme.switchToLight') : t('theme.switchToDark')}
      aria-label={isDark ? t('theme.switchToLight') : t('theme.switchToDark')}
    >
      {isDark ? (
        <Sun size={16} style={{ color: 'var(--accent)' }} aria-hidden="true" />
      ) : (
        <Moon size={16} style={{ color: 'var(--primary-teal)' }} aria-hidden="true" />
      )}
      <span className="hidden sm:inline">
        {isDark ? t('theme.light') : t('theme.dark')}
      </span>
    </button>
  )
}
