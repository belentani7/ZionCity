import { useEffect, useRef, useState } from 'react'
import { audio } from '../audio/engine'
import { useUniverse } from '../state/universe'
import './ImmersiveIntro.css'

const KEY = 'zion.intro.v1.choice'
const SOURCE = import.meta.env.VITE_ZION_INTRO_URL?.trim() || (import.meta.env.BASE_URL + 'assets/zion-intro.mp4')
const THRESHOLD = 0.8
const copy = {
  es: { question: '¿Primera vez aquí?', enter: 'Demos un paseo', later: 'Ahora no', pause: 'Pausar', resume: 'Continuar', skip: 'Saltar', title: 'Paseo por Zion' },
  ca: { question: 'Primera vegada aquí?', enter: 'Fem un passeig', later: 'Ara no', pause: 'Pausa', resume: 'Continua', skip: 'Salta', title: 'Passeig per Zion' },
  pt: { question: 'Primeira vez aqui?', enter: 'Vamos dar um passeio', later: 'Agora não', pause: 'Pausar', resume: 'Continuar', skip: 'Pular', title: 'Passeio por Zion' },
  en: { question: 'First time here?', enter: 'Let’s take a walk', later: 'Not now', pause: 'Pause', resume: 'Resume', skip: 'Skip', title: 'A walk through Zion' },
} as const

function eligible(): boolean {
  const hints = navigator as Navigator & { userAgentData?: { mobile?: boolean }; connection?: { saveData?: boolean } }
  if (hints.connection?.saveData) return false
  if (!(hints.userAgentData?.mobile || window.matchMedia('(max-width: 1024px) and (any-pointer: coarse)').matches)) return false
  try { return !localStorage.getItem(KEY) } catch { return true }
}

/** Measure contiguous playable time from zero, not downloaded bytes or metadata. */
export function bufferedFraction(video: Pick<HTMLVideoElement, 'duration' | 'buffered'>): number {
  if (!Number.isFinite(video.duration) || video.duration <= 0) return 0
  let end = 0
  for (let i = 0; i < video.buffered.length; i++) {
    if (video.buffered.start(i) > end + 0.05) break
    end = Math.max(end, video.buffered.end(i))
  }
  return Math.min(1, end / video.duration)
}

export function ImmersiveIntro() {
  const lang = useUniverse(s => s.lang)
  const words = copy[lang] || copy.es
  const [enabled, setEnabled] = useState(eligible)
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState(false)
  const [paused, setPaused] = useState(false)
  const video = useRef<HTMLVideoElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const running = useRef(false)
  const stallTimer = useRef<number | undefined>(undefined)

  function clearStall() {
    window.clearTimeout(stallTimer.current)
    stallTimer.current = undefined
  }

  function remember(choice: string) {
    try { localStorage.setItem(KEY, choice) } catch { /* storage is optional */ }
  }

  function finish() {
    running.current = false
    clearStall()
    video.current?.pause()
    const d = dialog.current
    if (d?.open) d.close()
    if (d && document.fullscreenElement === d) void document.exitFullscreen().catch(() => {})
    setActive(false)
    setEnabled(false)
  }

  function inspect() {
    const v = video.current
    if (!v || running.current) return
    setReady(!v.error && v.readyState >= 2 && bufferedFraction(v) >= THRESHOLD)
  }

  useEffect(() => {
    if (!enabled || active) return
    const id = window.setInterval(inspect, 750)
    return () => window.clearInterval(id)
  }, [enabled, active])

  useEffect(() => () => {
    window.clearTimeout(stallTimer.current)
  }, [])

  function start() {
    const v = video.current
    const d = dialog.current
    if (!v || !d || v.error || v.readyState < 2 || bufferedFraction(v) < THRESHOLD) {
      setReady(false)
      return
    }
    try { d.showModal() } catch { finish(); return }
    running.current = true
    remember('entered')
    setActive(true)
    setPaused(false)

    // Avoid mixing the film with the existing universe sound or microphone.
    if (audio.hasFile()) audio.pauseFile()
    audio.stopMotif()
    audio.stopMic()
    audio.setEnabled(false)
    const state = useUniverse.getState()
    state.setVoyage({ playing: false, ...(state.voyage.audioSourceMode === 'mic' ? { audioSourceMode: 'autonomous' as const } : {}) })
    state.setAudio(false)

    v.currentTime = 0
    void v.play().catch(finish)
    // The full-viewport dialog remains the fallback on mobile Safari.
    if (d.requestFullscreen && !document.fullscreenElement) {
      void d.requestFullscreen().catch(() => {})
    }
  }

  function toggle() {
    const v = video.current
    if (!v || !running.current) return
    if (v.paused) void v.play().catch(finish)
    else { clearStall(); v.pause() }
  }

  function onWaiting() {
    if (!running.current || video.current?.paused || stallTimer.current !== undefined) return
    // Do not trap visitors in a loading screen if the connection deteriorates.
    stallTimer.current = window.setTimeout(() => {
      if (running.current && video.current && video.current.readyState < 3) finish()
      else clearStall()
    }, 1000)
  }

  if (!enabled) return null
  return (
    <>
      {ready && !active && (
        <aside className="zion-intro-invite" aria-label={words.title}>
          <span>{words.question}</span>
          <div className="zion-intro-actions">
            <button type="button" className="zion-intro-enter" onClick={start}>{words.enter} <span aria-hidden="true">↗</span></button>
            <button type="button" onClick={() => { remember('dismissed'); finish() }}>{words.later}</button>
          </div>
        </aside>
      )}
      <dialog ref={dialog} className="zion-intro-film" aria-label={words.title}
        onCancel={e => { e.preventDefault(); finish() }}>
        <video ref={video} src={SOURCE} preload="auto" playsInline
          aria-label={words.title}
          onProgress={inspect} onLoadedMetadata={inspect} onLoadedData={inspect}
          onDurationChange={inspect} onCanPlay={inspect} onCanPlayThrough={inspect}
          onWaiting={onWaiting} onPlaying={() => { clearStall(); setPaused(false) }}
          onPause={() => { clearStall(); setPaused(true) }}
          onEnded={finish} onError={finish} />
        {active && <nav className="zion-intro-controls" aria-label={words.title}>
          <button type="button" autoFocus onClick={toggle}>
            <span aria-hidden="true">{paused ? '▷' : 'Ⅱ'}</span> {paused ? words.resume : words.pause}
          </button>
          <button type="button" onClick={finish}>{words.skip} <span aria-hidden="true">→</span></button>
        </nav>}
      </dialog>
    </>
  )
}
