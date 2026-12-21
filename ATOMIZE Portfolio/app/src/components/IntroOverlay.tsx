import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DURATIONS, EASINGS } from '../motion/tokens'
import { useReducedMotionSafe } from '../motion/hooks'

const SEEN_KEY = 'atomize_intro_seen'

export default function IntroOverlay() {
  const reduced = useReducedMotionSafe()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      return !sessionStorage.getItem(SEEN_KEY)
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (reduced || !visible) return

    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      // ignore
    }

    const timer = window.setTimeout(() => setVisible(false), 1250)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVisible(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [reduced, visible])

  if (reduced) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          onClick={() => setVisible(false)}
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: DURATIONS.base + 0.12, ease: EASINGS.easeInOut }}
          className="fixed inset-0 z-[90] flex items-center justify-center cursor-pointer"
          style={{ backgroundColor: 'var(--bg)' }}
        >
          <div className="flex flex-col items-center gap-4">
            <svg width="64" height="64" viewBox="0 0 40 40" fill="none">
              <motion.ellipse
                cx="20"
                cy="20"
                rx="16"
                ry="6.5"
                stroke="#008084"
                strokeWidth="1.8"
                transform="rotate(-30 20 20)"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.65, ease: EASINGS.easeOut }}
              />
              <motion.ellipse
                cx="20"
                cy="20"
                rx="16"
                ry="6.5"
                stroke="#3580E6"
                strokeWidth="1.8"
                transform="rotate(30 20 20)"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.08, ease: EASINGS.easeOut }}
              />
              <motion.ellipse
                cx="20"
                cy="20"
                rx="16"
                ry="6.5"
                stroke="#88E03F"
                strokeWidth="1.8"
                transform="rotate(90 20 20)"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.16, ease: EASINGS.easeOut }}
              />
              <motion.circle
                cx="20"
                cy="20"
                r="3.2"
                fill="#88E03F"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 0.25, ease: EASINGS.easeOut }}
              />
            </svg>
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.25 }}
              className="text-[18px] font-bold tracking-wider"
              style={{ color: 'var(--text)' }}
            >
              ATOMIZE
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
