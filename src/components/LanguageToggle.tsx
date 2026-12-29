import { useThemeContext } from '../context/ThemeContext'

export default function LanguageToggle() {
  const { lang, toggleLang } = useThemeContext()

  return (
    <button
      type="button"
      onClick={toggleLang}
      className="flex items-center rounded-lg border overflow-hidden min-h-[44px] text-[14px] font-semibold"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      aria-label={lang === 'ar' ? 'Switch language to English' : 'تبديل اللغة إلى العربية'}
    >
      {(['ar', 'en'] as const).map((l) => (
        <span
          key={l}
          className="px-3 h-[44px] flex items-center justify-center transition-colors"
          style={{
            backgroundColor: lang === l ? 'var(--accent)' : 'transparent',
            color: lang === l ? 'var(--accent-fg)' : 'var(--text-sub)',
          }}
        >
          {l === 'ar' ? 'ع' : 'EN'}
        </span>
      ))}
    </button>
  )
}
