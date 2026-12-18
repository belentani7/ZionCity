import { useEffect, useRef, useState } from 'react'
import { useUniverse } from '../state/universe'
import { FREQ_TARGET, GLYPHS, GLYPH_ORDER, t } from '../i18n'
import { audio } from '../audio/engine'

export function GhostPanel() {
  const lang = useUniverse((s) => s.lang)
  const ghostOpen = useUniverse((s) => s.ghostOpen)
  const ghostFound = useUniverse((s) => s.ghostFound)
  const setGhostOpen = useUniverse((s) => s.setGhostOpen)
  const foundGhost = useUniverse((s) => s.foundGhost)

  const [freq, setFreq] = useState(100)
  const [seq, setSeq] = useState<number[]>([])
  const [hold, setHold] = useState(0)
  const holding = useRef(false)
  const raf = useRef(0)

  useEffect(() => {
    if (Math.abs(freq - FREQ_TARGET) < 0.06 && !ghostFound[0]) {
      foundGhost(0)
      audio.glitch()
    }
  }, [freq, ghostFound, foundGhost])

  useEffect(() => {
    if (hold >= 1 && !ghostFound[2]) {
      foundGhost(2)
      audio.glitch()
    }
  }, [hold, ghostFound, foundGhost])

  useEffect(() => {
    if (!ghostOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setGhostOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [ghostOpen, setGhostOpen])

  useEffect(() => {
    const tick = () => {
      if (holding.current) {
        setHold((h) => (h >= 1 ? 1 : Math.min(1, h + 0.012)))
      }
      raf.current = requestAnimationFrame(tick)
    }
    if (ghostOpen) raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [ghostOpen])

  const pressGlyph = (i: number) => {
    if (ghostFound[1]) return
    const next = [...seq, i]
    const ok = GLYPH_ORDER.slice(0, next.length).every((v, k) => v === next[k])
    if (!ok) {
      setSeq([])
      audio.glitch()
      return
    }
    setSeq(next)
    audio.pluck()
    if (next.length === 5) foundGhost(1)
  }

  if (!ghostOpen) {
    return null
  }

  return (
    <div
      id="ghost-dialog"
      className="mono obsidian-glass"
      role="dialog"
      aria-modal="true"
      aria-label={t(lang, 'ghost')}
      style={{
        position: 'fixed',
        left: 16,
        bottom: 'calc(14px + env(safe-area-inset-bottom))',
        zIndex: 60,
        width: 336,
        maxWidth: 'calc(100vw - 32px)',
        padding: 18,
        borderRadius: 14,
        display: 'grid',
        gap: 14,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong style={{ fontSize: 12, letterSpacing: '0.24em', color: '#ff2b4d', textTransform: 'uppercase' }}>
          {t(lang, 'ghost')}
        </strong>
        <button
          type="button"
          onClick={() => setGhostOpen(false)}
          aria-label="Close Ghost Signal"
          style={{ color: '#b89ea3', fontSize: 15, padding: '2px 8px' }}
        >
          ✕
        </button>
      </div>

      <p style={{ fontSize: 11, color: '#b89ea3' }}>{t(lang, 'ghost_hint')}</p>

      <div>
        <label htmlFor="ghost-freq-slider" style={{ display: 'block', fontSize: 11, color: ghostFound[0] ? '#3ddc84' : '#f4e6e9', marginBottom: 4 }}>
          01 · {t(lang, 'ghost_freq')} {ghostFound[0] && '◆'}
        </label>
        <p style={{ fontSize: 11, color: '#a88c92', marginBottom: 6 }}>{t(lang, 'ghost_freq_hint')}</p>
        <input
          id="ghost-freq-slider"
          type="range"
          min={80}
          max={200}
          step={0.01}
          value={freq}
          aria-valuetext={`${freq.toFixed(2)} MHz`}
          onChange={(e) => setFreq(parseFloat(e.target.value))}
          disabled={ghostFound[0]}
          style={{ width: '100%', accentColor: '#ff002b' }}
        />
        <p style={{ fontSize: 11, color: '#ff4d6a', textAlign: 'right' }}>{freq.toFixed(2)} MHz</p>
      </div>

      <div>
        <p style={{ fontSize: 11, color: ghostFound[1] ? '#3ddc84' : '#f4e6e9', marginBottom: 4 }}>
          02 · {t(lang, 'ghost_seq')} {ghostFound[1] && '◆'}
        </p>
        <p style={{ fontSize: 11, color: '#a88c92', marginBottom: 6 }}>{t(lang, 'ghost_seq_hint')}</p>
        <div style={{ display: 'flex', gap: 6 }}>
          {GLYPHS.map((g, i) => (
            <button
              key={i}
              type="button"
              onClick={() => pressGlyph(i)}
              disabled={ghostFound[1]}
              style={{
                flex: 1,
                padding: '8px 0',
                fontSize: 18,
                borderRadius: 6,
                border: `1px solid ${seq.includes(i) ? '#ff002b' : 'rgba(255, 0, 43, 0.28)'}`,
                background: 'rgba(10, 2, 4, 0.88)',
                color: seq.includes(i) ? '#ff4d6a' : '#f4e6e9',
              }}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p style={{ fontSize: 11, color: ghostFound[2] ? '#3ddc84' : '#f4e6e9', marginBottom: 4 }}>
          03 · {t(lang, 'ghost_hold')} {ghostFound[2] && '◆'}
        </p>
        <p style={{ fontSize: 11, color: '#a88c92', marginBottom: 6 }}>{t(lang, 'ghost_hold_hint')}</p>
        <button
          type="button"
          onPointerDown={() => {
            holding.current = true
          }}
          onPointerUp={() => {
            holding.current = false
          }}
          onPointerLeave={() => {
            holding.current = false
          }}
          disabled={ghostFound[2]}
          style={{
            width: '100%',
            padding: '10px 0',
            fontSize: 11,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            borderRadius: 6,
            border: '1px solid #ff002b',
            background: `linear-gradient(90deg, rgba(255, 0, 43, 0.34) ${hold * 100}%, rgba(10, 2, 4, 0.9) ${hold * 100}%)`,
            color: '#ff4d6a',
          }}
        >
          {ghostFound[2] ? t(lang, 'ghost_done') : `${t(lang, 'hold')} · ${Math.round(hold * 100)}%`}
        </button>
      </div>
    </div>
  )
}
