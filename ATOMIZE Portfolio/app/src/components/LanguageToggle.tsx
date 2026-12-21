import { useThemeContext } from '../context/ThemeContext'

export default function LanguageToggle() {
  const { lang, toggleLang } = useThemeContext()

  return (
    <button
      type="button"
      onClick={toggleLang}
      className="min-h-[44px] inline-flex items-center rounded-lg border overflow-hidden text-[14px] font-semibold"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
      aria-label={lang === 'ar' ? 'Switch language to English' : 'التبديل إلى اللغة العربية'}
    >
      {(['ar', 'en'] as const).map((l) => {
        const active = lang === l
        return (
          <span
            key={l}
            className="px-3.5 py-2 transition-colors"
            style={{
              backgroundColor: active ? 'var(--primary-teal)' : 'transparent',
              color: active ? '#FFFFFF' : 'var(--text-sub)',
            }}
          >
            {l === 'ar' ? 'عربي' : 'EN'}
          </span>
        )
      })}
    </button>
  )
}
