import { useEffect, useRef } from 'react'
import { useUniverse, PALETTES, effectiveGalaxyCount } from '../state/universe'
import { audio } from '../audio/engine'

export function Starfield2D() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let raf = 0
    let rot = 0
    let dragging = false
    let lx = 0

    const stars = Array.from({ length: 4200 }, () => ({
      r: Math.random(),
      a: Math.random() * Math.PI * 2,
      s: 0.4 + Math.random() * 1.4,
      seed: Math.random(),
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = canvas.width = Math.floor(window.innerWidth * dpr)
      h = canvas.height = Math.floor(window.innerHeight * dpr)
    }
    resize()
    window.addEventListener('resize', resize)

    const down = (e: PointerEvent) => {
      dragging = true
      lx = e.clientX
      useUniverse.getState().setDragging(true)
    }
    const move = (e: PointerEvent) => {
      if (dragging) {
        rot += (e.clientX - lx) * 0.004
        lx = e.clientX
      }
    }
    const up = () => {
      dragging = false
      useUniverse.getState().setDragging(false)
    }

    canvas.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)

    let lastT = performance.now()
    let localElapsed = useUniverse.getState().voyage.elapsedSec
    let lastStoreSync = 0
    const draw = (t: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (t - lastT) / 1000))
      lastT = t
      audio.sample()
      const s = useUniverse.getState()
      const p = PALETTES[s.palette]

      const duration = Math.max(10, s.voyage.durationSec)
      if (s.voyage.audioSourceMode === 'file' && audio.hasFile()) {
        localElapsed = audio.getFileTime()
      } else {
        if (Math.abs(localElapsed - s.voyage.elapsedSec) > 0.35) {
          localElapsed = s.voyage.elapsedSec
        }
        if (s.voyage.playing && !s.reducedMotion) {
          localElapsed = (localElapsed + dt) % duration
        }
      }
      if (t - lastStoreSync >= 100) {
        lastStoreSync = t
        if (Math.abs(localElapsed - s.voyage.elapsedSec) > 0.01) {
          s.setVoyage({ elapsedSec: localElapsed })
          if (s.edition !== 'chronicle_scroll') {
            const progress = Math.min(1, Math.max(0, localElapsed / duration))
            s.setProgress(progress)
            s.setChapter(Math.min(3, Math.floor(progress * 4)))
          }
        }
      }

      ctx.fillStyle = '#020102'
      ctx.fillRect(0, 0, w, h)

      const cx = w / 2
      const cy = h / 2
      const R = Math.min(w, h) * 0.44

      // Central obsidian neon rose-crimson glow
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, R * (0.48 + audio.level * 0.28))
      const glowRgba =
        s.palette === 'rose_obsidian'
          ? 'rgba(255, 66, 144, 0.44)'
          : s.omega && s.palette !== 'crimson_obsidian'
            ? 'rgba(55, 224, 255, 0.44)'
            : 'rgba(255, 0, 43, 0.42)'
      grad.addColorStop(0, glowRgba)
      grad.addColorStop(1, 'rgba(2, 1, 2, 0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, w, h)

      const n = Math.min(stars.length, Math.round(effectiveGalaxyCount(s) / 28))
      if (!s.reducedMotion) rot += 0.0006 * s.galaxy.spin

      ctx.strokeStyle = p.inside
      ctx.lineWidth = 0.8
      for (let i = 0; i < n; i++) {
        const st = stars[i]
        const branch = ((i % s.galaxy.branches) / s.galaxy.branches) * Math.PI * 2
        const a = branch + st.r * s.galaxy.spin * 3 + rot + st.a * s.galaxy.randomness
        const rr = st.r * R
        const x = cx + Math.cos(a) * rr
        const y = cy + Math.sin(a) * rr * 0.55
        const tw = s.reducedMotion ? 1 : 0.6 + 0.4 * Math.sin(t * 0.002 + st.seed * 40)
        ctx.globalAlpha = tw * (1 - st.r * 0.48) * (s.ghosted ? 0.4 : 1)
        if (i % 5 === 0) {
          const a2 = a + 0.14
          ctx.beginPath()
          ctx.moveTo(x, y)
          ctx.lineTo(cx + Math.cos(a2) * rr, cy + Math.sin(a2) * rr * 0.55)
          ctx.stroke()
        }
        ctx.fillStyle = st.r < 0.4 ? p.inside : p.outside
        ctx.beginPath()
        ctx.arc(x, y, Math.max(0.8, st.s * s.galaxy.size * 0.06), 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    const bootEl = document.getElementById('boot')
    if (bootEl) {
      bootEl.classList.add('done')
      bootEl.setAttribute('aria-hidden', 'true')
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      if (dragging) up()
    }
  }, [])

  return (
    <canvas
      ref={ref}
      style={{ position: 'fixed', inset: 0, zIndex: 1, width: '100vw', height: '100vh' }}
      aria-label="starfield 2d"
    />
  )
}
