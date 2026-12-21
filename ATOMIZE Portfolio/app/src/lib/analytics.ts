// Privacy-friendly analytics dispatcher (Plausible / Umami compatible)
type AnalyticsWindow = Window & {
  plausible?: (event: string, options?: { props?: Record<string, string> }) => void
  umami?: { track: (event: string, data?: Record<string, string>) => void }
}

export function trackEvent(event: string, props?: Record<string, string>) {
  if (typeof window === 'undefined') return
  const w = window as AnalyticsWindow
  try {
    w.plausible?.(event, props ? { props } : undefined)
    w.umami?.track(event, props)
  } catch {
    // ignore analytics errors
  }
}
