import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useInView } from 'framer-motion'
import { DURATIONS, EASINGS, DISTANCES, STAGGER } from './tokens'
import { useReducedMotionSafe, useIsCoarsePointer, useIsLowPower } from './hooks'

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = DISTANCES.sm,
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  const reduced = useReducedMotionSafe()

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: DURATIONS.base, delay, ease: EASINGS.easeOut }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * RTL-safe SplitText: splits by words only (never by letter, which breaks Arabic ligatures).
 * Screen readers receive the full phrase via aria-label; inner spans are aria-hidden.
 */
export function SplitText({
  text,
  className = '',
  delay = 0,
}: {
  text: string
  className?: string
  delay?: number
}) {
  const reduced = useReducedMotionSafe()
  const words = text.trim().split(/\s+/)

  if (reduced) {
    return <span className={className}>{text}</span>
  }

  return (
    <span className={`inline ${className}`} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom" aria-hidden="true">
          <motion.span
            className="inline-block"
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: DURATIONS.base + 0.12,
              delay: delay + i * (STAGGER * 0.55),
              ease: EASINGS.easeOut,
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </span>
  )
}

export function Magnetic({
  children,
  className = '',
  strength = 7,
}: {
  children: ReactNode
  className?: string
  strength?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const reduced = useReducedMotionSafe()
  const coarse = useIsCoarsePointer()
  const lowPower = useIsLowPower()
  const disabled = reduced || coarse || lowPower

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * strength
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * strength
    setPos({
      x: Math.max(-strength, Math.min(strength, dx)),
      y: Math.max(-strength, Math.min(strength, dy)),
    })
  }

  const handleLeave = () => setPos({ x: 0, y: 0 })

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`inline-block transition-transform duration-200 ease-out active:scale-[0.98] ${className}`}
      style={disabled ? undefined : { transform: `translate3d(${pos.x}px, ${pos.y}px, 0)` }}
    >
      {children}
    </div>
  )
}

export function Tilt({
  children,
  className = '',
  maxDeg = 5,
}: {
  children: ReactNode
  className?: string
  maxDeg?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [rot, setRot] = useState({ rx: 0, ry: 0 })
  const reduced = useReducedMotionSafe()
  const coarse = useIsCoarsePointer()
  const lowPower = useIsLowPower()
  const disabled = reduced || coarse || lowPower

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setRot({
      rx: -py * maxDeg * 2,
      ry: px * maxDeg * 2,
    })
  }

  const handleLeave = () => setRot({ rx: 0, ry: 0 })

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`transition-transform duration-200 ease-out ${className}`}
      style={
        disabled
          ? undefined
          : {
              transform: `perspective(900px) rotateX(${rot.rx}deg) rotateY(${rot.ry}deg)`,
            }
      }
    >
      {children}
    </div>
  )
}

export function CountOnce({
  value,
  suffix = '',
  className = '',
}: {
  value: number
  suffix?: string
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduced = useReducedMotionSafe()
  const [display, setDisplay] = useState(reduced ? value : 0)

  useEffect(() => {
    if (reduced || !inView) return
    let raf = 0
    const start = performance.now()
    const duration = DURATIONS.slow * 1000
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(eased * value))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, reduced])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {reduced ? value : display}
      {suffix}
    </span>
  )
}
