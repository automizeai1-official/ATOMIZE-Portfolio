// ─── Motion System Tokens ─────────────────────────────────────────────────────
export const DURATIONS = {
  fast: 0.18,
  base: 0.32,
  slow: 0.7,
  hero: 1.2,
} as const

export const EASINGS = {
  easeOut: [0.22, 1, 0.36, 1] as const,
  easeInOut: [0.65, 0, 0.35, 1] as const,
} as const

export const SPRING_GENTLE = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 28,
}

export const STAGGER = 0.06

export const DISTANCES = {
  sm: 16,
  md: 32,
} as const
