import { useEffect, useState } from 'react'

function useMediaQuery(query: string, fallback = false): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return fallback
    }
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    const mq = window.matchMedia(query)
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])

  return matches
}

export function useReducedMotionSafe(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)', false)
}

export function useIsCoarsePointer(): boolean {
  return useMediaQuery('(pointer: coarse)', false)
}

export function useIsLowPower(): boolean {
  const [lowPower] = useState(() => {
    if (typeof navigator === 'undefined') return false
    const cores = navigator.hardwareConcurrency
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    return Boolean(conn?.saveData) || (typeof cores === 'number' && cores > 0 && cores <= 4)
  })
  return lowPower
}
