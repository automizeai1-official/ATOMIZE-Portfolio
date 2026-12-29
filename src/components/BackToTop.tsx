import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { useThemeContext } from '../context/ThemeContext'

export default function BackToTop() {
  const { isRTL } = useThemeContext()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-24 end-6 z-40 w-12 h-12 rounded-full border flex items-center justify-center transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
        color: 'var(--text)',
      }}
      aria-label={isRTL ? 'العودة إلى الأعلى' : 'Back to top'}
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  )
}
