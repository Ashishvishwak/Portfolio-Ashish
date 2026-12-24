import { useEffect, useRef } from 'react'

export default function HeroAbstractBg({ scrollProgress = 0 }) {
  const canvasRef = useRef(null)
  const pointerRef = useRef({ x: -9999, y: -9999, active: false })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0
    let time = 0

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      }
    }

    const onLeave = () => {
      pointerRef.current.active = false
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      if (!reducedMotion) {
        time += 0.012
      }

      const px = pointerRef.current.x
      const py = pointerRef.current.y
      const hasPointer = pointerRef.current.active

      // 1. Subtle Swiss architectural registration lines (flat 1px, zero shadow/glow)
      ctx.strokeStyle = 'rgba(17, 17, 17, 0.045)'
      ctx.lineWidth = 1
      const cols = [width * 0.14, width * 0.5, width * 0.86]
      cols.forEach((cx) => {
        ctx.beginPath()
        ctx.moveTo(cx, 0)
        ctx.lineTo(cx, height)
        ctx.stroke()
      })

      // 2. Flowing flat topographic contour ribbons in the upper hero
      const waveCount = 7
      for (let w = 0; w < waveCount; w++) {
        ctx.beginPath()
        const baseY = height * 0.16 + w * 46
        ctx.strokeStyle = w === 3 ? 'rgba(17, 17, 17, 0.075)' : 'rgba(17, 17, 17, 0.04)'
        ctx.lineWidth = 1

        for (let x = 0; x <= width; x += 28) {
          const wave =
            Math.sin(x * 0.004 + time + w * 0.6) * 26 +
            Math.cos(x * 0.0022 - time * 0.7 + w) * 18

          // Subtle cursor displacement on contour lines
          let push = 0
          if (hasPointer) {
            const dx = x - px
            const dy = baseY + wave - py
            const dist = Math.sqrt(dx * dx + dy * dy)
            if (dist < 180) {
              push = ((180 - dist) / 180) * 24 * (dy >= 0 ? 1 : -1)
            }
          }

          const y = baseY + wave + push
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      }

      // 3. Kinetic vector tick-mark field that rotates toward the cursor
      const gap = width < 640 ? 48 : 54
      const marginX = (width % gap) / 2
      const maxY = height * 0.68

      for (let x = marginX + gap / 2; x < width; x += gap) {
        for (let y = gap / 2; y < maxY; y += gap) {
          let angle = Math.sin(x * 0.006 + y * 0.006 + time) * 0.45
          let influence = 0

          if (hasPointer) {
            const dx = px - x
            const dy = py - y
            const dist = Math.sqrt(dx * dx + dy * dy)
            if (dist < 190) {
              influence = 1 - dist / 190
              angle = Math.atan2(dy, dx)
            }
          }

          const len = 5 + influence * 6
          ctx.save()
          ctx.translate(x, y)
          ctx.rotate(angle)

          if (influence > 0.45) {
            ctx.strokeStyle = '#111111'
            ctx.lineWidth = 1.4
          } else {
            ctx.strokeStyle = `rgba(17, 17, 17, ${0.09 + influence * 0.2})`
            ctx.lineWidth = 1
          }

          ctx.beginPath()
          ctx.moveTo(-len, 0)
          ctx.lineTo(len, 0)
          ctx.stroke()

          // Tiny #EAFA50 accent node on high-proximity ticks
          if (influence > 0.72) {
            ctx.fillStyle = '#EAFA50'
            ctx.beginPath()
            ctx.arc(len + 3, 0, 2.2, 0, Math.PI * 2)
            ctx.fill()
          }

          ctx.restore()
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw)
      }
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{ opacity: Math.max(0, 1 - scrollProgress) }}
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  )
}
