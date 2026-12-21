import { useEffect, type ReactNode } from 'react'
import { useReducedMotionSafe, useIsLowPower } from './hooks'

export default function LenisProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotionSafe()
  const lowPower = useIsLowPower()

  useEffect(() => {
    if (reduced || lowPower) return

    let lenisInstance: { raf: (t: number) => void; destroy: () => void } | null = null
    let rafId = 0
    let cancelled = false

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return
      const lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        anchors: { offset: -84 },
      })
      lenisInstance = lenis

      const raf = (time: number) => {
        lenis.raf(time)
        rafId = requestAnimationFrame(raf)
      }
      rafId = requestAnimationFrame(raf)
    })

    return () => {
      cancelled = true
      if (rafId) cancelAnimationFrame(rafId)
      lenisInstance?.destroy()
    }
  }, [reduced, lowPower])

  return <>{children}</>
}
