import { useEffect, useRef } from 'react'
import { useReducedMotionSafe, useIsLowPower } from '../motion/hooks'
import { DURATIONS } from '../motion/tokens'

const ORBITS = [
  { angle: -Math.PI / 6, color: '#008084', speed: 0.75, phase: 0 },
  { angle: Math.PI / 6, color: '#3580E6', speed: 0.9, phase: 2.1 },
  { angle: Math.PI / 2, color: '#88E03F', speed: 0.65, phase: 4.2 },
]

export default function InteractiveAtom() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotionSafe()
  const lowPower = useIsLowPower()

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const size = 340
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = size * dpr
    canvas.height = size * dpr
    ctx.scale(dpr, dpr)

    const cx = size / 2
    const cy = size / 2
    const rx = 128
    const ry = 48

    let pointerX = 0
    let pointerY = 0
    let targetX = 0
    let targetY = 0
    let inView = true
    let rafId = 0
    const startTime = performance.now()

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      targetX = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 0.25
      targetY = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 0.25
    }
    const onPointerLeave = () => {
      targetX = 0
      targetY = 0
    }

    container.addEventListener('pointermove', onPointerMove)
    container.addEventListener('pointerleave', onPointerLeave)

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true
      },
      { threshold: 0.05 }
    )
    observer.observe(container)

    const drawFrame = (now: number) => {
      const elapsed = (now - startTime) / 1000
      const assemble = reduced || lowPower ? 1 : Math.min(1, elapsed / DURATIONS.hero)
      const easeAssemble = 1 - Math.pow(1 - assemble, 3)

      pointerX += (targetX - pointerX) * 0.08
      pointerY += (targetY - pointerY) * 0.08

      ctx.clearRect(0, 0, size, size)

      // Outer subtle reference circle
      ctx.save()
      ctx.beginPath()
      ctx.arc(cx, cy, 146 * easeAssemble, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(0, 128, 132, 0.14)'
      ctx.lineWidth = 1
      ctx.stroke()
      ctx.restore()

      // Draw 3 orbits + electrons
      ORBITS.forEach((orbit) => {
        const tilt = orbit.angle + pointerX * 0.65
        const curRx = rx * easeAssemble
        const curRy = (ry + pointerY * 22) * easeAssemble

        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(tilt)

        // Thin orbit ring
        ctx.beginPath()
        ctx.ellipse(0, 0, curRx, Math.abs(curRy), 0, 0, Math.PI * 2)
        ctx.strokeStyle = orbit.color
        ctx.globalAlpha = 0.55
        ctx.lineWidth = 1.4
        ctx.stroke()

        // Electron position
        const boost = 1 + (Math.abs(pointerX) + Math.abs(pointerY)) * 1.4
        const t = orbit.phase + (reduced || lowPower ? 0 : elapsed * orbit.speed * boost)
        const ex = Math.cos(t) * curRx
        const ey = Math.sin(t) * Math.abs(curRy)

        ctx.globalAlpha = 1
        ctx.beginPath()
        ctx.arc(ex, ey, 4.2 * easeAssemble, 0, Math.PI * 2)
        ctx.fillStyle = orbit.color
        ctx.fill()

        ctx.restore()
      })

      // Nucleus
      ctx.save()
      ctx.beginPath()
      ctx.arc(cx, cy, 9 * easeAssemble, 0, Math.PI * 2)
      ctx.fillStyle = '#88E03F'
      ctx.fill()

      ctx.beginPath()
      ctx.arc(cx, cy, 16 * easeAssemble, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(136, 224, 63, 0.35)'
      ctx.lineWidth = 1.2
      ctx.stroke()
      ctx.restore()
    }

    const loop = (now: number) => {
      if (inView && !document.hidden) {
        drawFrame(now)
      }
      if (!reduced && !lowPower) {
        rafId = requestAnimationFrame(loop)
      }
    }

    drawFrame(performance.now())
    if (!reduced && !lowPower) {
      rafId = requestAnimationFrame(loop)
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      observer.disconnect()
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [reduced, lowPower])

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] mx-auto select-none"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="w-[280px] h-[280px] sm:w-[340px] sm:h-[340px]" />
    </div>
  )
}
