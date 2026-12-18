import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { useUniverse } from '../state/universe'
import { audio } from '../audio/engine'
import { ANTES_DE_TUDO_MP3_URL, RECOVERED_EDITIONS } from '../data/editions'

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

const LABELS = {
  es: {
    play: 'Play',
    pause: 'Pausa',
    loadAudio: '+ Audio',
    antesTrack: 'Antes de Tudo · 03:03',
    mic: 'Mic',
    drone: '432 Hz',
    archive: 'Guión & Canon · T',
    editions: 'Versiones',
    studio: 'Estudio · H',
    hide: 'Ocultar',
    show: '▴ HUD',
    audioLoaded: 'Audio sincronizado con la galaxia',
    audioErr: 'No se pudo decodificar este archivo de audio',
    micOn: 'Micrófono reactivo activo',
    micErr: 'Permiso de micrófono no concedido',
    editionsHeading: 'VERSIONES RECUPERADAS · BELENTANI',
  },
  pt: {
    play: 'Play',
    pause: 'Pausa',
    loadAudio: '+ Áudio',
    antesTrack: 'Antes de Tudo · 03:03',
    mic: 'Mic',
    drone: '432 Hz',
    archive: 'Guião & Cânone · T',
    editions: 'Versões',
    studio: 'Estúdio · H',
    hide: 'Ocultar',
    show: '▴ HUD',
    audioLoaded: 'Áudio sincronizado com a galáxia',
    audioErr: 'Não foi possível descodificar este ficheiro de áudio',
    micOn: 'Microfone reativo ativo',
    micErr: 'Permissão de microfone negada',
    editionsHeading: 'VERSÕES RECUPERADAS · BELENTANI',
  },
  en: {
    play: 'Play',
    pause: 'Pause',
    loadAudio: '+ Audio',
    antesTrack: 'Antes de Tudo · 03:03',
    mic: 'Mic',
    drone: '432 Hz',
    archive: 'Script & Canon · T',
    editions: 'Versions',
    studio: 'Studio · H',
    hide: 'Hide',
    show: '▴ HUD',
    audioLoaded: 'Audio synced to galaxy voyage',
    audioErr: 'Could not decode audio file',
    micOn: 'Live mic reactivity active',
    micErr: 'Microphone permission denied',
    editionsHeading: 'RECOVERED EDITIONS · BELENTANI',
  },
  ca: {
    play: 'Play',
    pause: 'Pausa',
    loadAudio: '+ Àudio',
    antesTrack: 'Antes de Tudo · 03:03',
    mic: 'Mic',
    drone: '432 Hz',
    archive: 'Guió & Cànon · T',
    editions: 'Versions',
    studio: 'Estudi · H',
    hide: 'Amagar',
    show: '▴ HUD',
    audioLoaded: 'Àudio sincronitzat amb la galàxia',
    audioErr: 'No s’ha pogut descodificar el fitxer d’àudio',
    micOn: 'Micròfon reactiu actiu',
    micErr: 'Permís de micròfon denegat',
    editionsHeading: 'VERSIONS RECUPERADES · BELENTANI',
  },
} as const

export function VoyageDock() {
  const lang = useUniverse((s) => s.lang)
  const edition = useUniverse((s) => s.edition)
  const voyage = useUniverse((s) => s.voyage)
  const deckOpen = useUniverse((s) => s.deckOpen)
  const audioEnabled = useUniverse((s) => s.audioEnabled)
  const audioStarted = useUniverse((s) => s.audioStarted)
  const setEdition = useUniverse((s) => s.setEdition)
  const setVoyage = useUniverse((s) => s.setVoyage)
  const setDeckOpen = useUniverse((s) => s.setDeckOpen)
  const setArchiveTab = useUniverse((s) => s.setArchiveTab)
  const setAudio = useUniverse((s) => s.setAudio)
  const toast = useUniverse((s) => s.toast)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const spectrumRef = useRef<HTMLCanvasElement>(null)
  const [editionsOpen, setEditionsOpen] = useState(false)
  const ui = LABELS[lang] || LABELS.es
  const isRose = edition === 'omega_rose'
  const accentHex = isRose ? '#ff529e' : '#ff0024'

  // Live miniature crimson spectrum bars synced to AudioEngine
  useEffect(() => {
    const fn = (bins: Uint8Array) => {
      const cv = spectrumRef.current
      if (!cv) return
      const ctx = cv.getContext('2d')
      if (!ctx) return
      const w = cv.width
      const h = cv.height
      ctx.clearRect(0, 0, w, h)
      const bars = 16
      const bw = w / bars
      for (let i = 0; i < bars; i++) {
        const val = (bins[i * 2] ?? 0) / 255
        const bh = Math.max(2, val * (h - 2))
        ctx.fillStyle = val > 0.62 ? (isRose ? '#ff85bc' : '#ff334b') : accentHex
        ctx.fillRect(i * bw + 1, h - bh, Math.max(1.5, bw - 2), bh)
      }
    }
    audio.addSpectrumListener(fn)
    return () => audio.removeSpectrumListener(fn)
  }, [accentHex, isRose])

  // Boot WebAudio cleanly on first user gesture
  useEffect(() => {
    const boot = () => {
      if (useUniverse.getState().audioEnabled && !audio.started) {
        audio.start().then(() => useUniverse.getState().setAudio(true, true))
      }
    }
    window.addEventListener('pointerdown', boot, { once: true })
    window.addEventListener('keydown', boot, { once: true })
    return () => {
      window.removeEventListener('pointerdown', boot)
      window.removeEventListener('keydown', boot)
    }
  }, [])

  // Keyboard shortcuts: Space (Play/Pause), H (Studio), T (Text Archive Drawer), Escape (Editions Popover)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return
      }
      if (e.key === 'Escape') {
        setEditionsOpen(false)
      } else if (e.key === 'h' || e.key === 'H') {
        const st = useUniverse.getState()
        st.setDeckOpen(!st.deckOpen)
      } else if (e.key === 't' || e.key === 'T') {
        const st = useUniverse.getState()
        st.setVoyage({ drawerOpen: !st.voyage.drawerOpen })
      } else if (e.code === 'Space') {
        e.preventDefault()
        const st = useUniverse.getState()
        const nextPlay = !st.voyage.playing
        if (st.voyage.audioSourceMode === 'file' && audio.hasFile()) {
          if (nextPlay) void audio.playFile()
          else audio.pauseFile()
        }
        st.setVoyage({ playing: nextPlay })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const togglePlay = async () => {
    const nextPlay = !voyage.playing
    if (voyage.audioSourceMode === 'file' && audio.hasFile()) {
      if (nextPlay) await audio.playFile()
      else audio.pauseFile()
    } else if (!audioStarted && audioEnabled) {
      await audio.start()
      setAudio(true, true)
    }
    setVoyage({ playing: nextPlay })
  }

  const playAntesDeTudo = async () => {
    if (voyage.audioSourceMode === 'file' && audio.getFileUrl() === ANTES_DE_TUDO_MP3_URL && audio.hasFile()) {
      await togglePlay()
      return
    }
    try {
      const duration = await audio.loadUrl(ANTES_DE_TUDO_MP3_URL, () => {
        useUniverse.getState().setVoyage({ playing: false })
      })
      await audio.playFile()
      setAudio(true, true)
      setVoyage({
        audioSourceMode: 'file',
        audioFileName: 'Antes de tudo.mp3',
        durationMode: 'custom',
        durationSec: duration,
        elapsedSec: 0,
        playing: true,
      })
      toast(`Antes de Tudo · ${formatClock(duration)}`, 'ok')
    } catch {
      toast(ui.audioErr, 'warn')
    }
  }

  const handleScrub = (sec: number) => {
    setVoyage({ elapsedSec: sec })
    if (voyage.audioSourceMode === 'file' && audio.hasFile()) {
      audio.seekFile(sec)
    }
  }

  const selectDurationMode = (mode: 'infinite' | '6m' | '9m' | '12m') => {
    const durMap = { infinite: 540, '6m': 360, '9m': 540, '12m': 720 } as const
    const nextDur = durMap[mode]
    setVoyage({
      durationMode: mode,
      durationSec: nextDur,
      elapsedSec: voyage.elapsedSec % nextDur,
    })
  }

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const duration = await audio.loadFile(file, () => {
        useUniverse.getState().setVoyage({ playing: false })
      })
      await audio.playFile()
      setAudio(true, true)
      setVoyage({
        audioSourceMode: 'file',
        audioFileName: file.name,
        durationMode: 'custom',
        durationSec: duration,
        elapsedSec: 0,
        playing: true,
      })
      toast(`${ui.audioLoaded} · ${formatClock(duration)}`, 'ok')
    } catch {
      toast(ui.audioErr, 'warn')
    } finally {
      e.target.value = ''
    }
  }

  const ejectFile = () => {
    audio.unloadFile()
    setVoyage({
      audioSourceMode: 'autonomous',
      audioFileName: null,
      durationMode: 'infinite',
      durationSec: 540,
      elapsedSec: 0,
      playing: true,
    })
  }

  const toggleMic = async () => {
    if (voyage.audioSourceMode === 'mic' && audio.micActive) {
      audio.stopMic()
      setVoyage({ audioSourceMode: audio.hasFile() ? 'file' : 'autonomous' })
      return
    }
    const ok = await audio.startMic()
    if (ok) {
      setAudio(true, true)
      setVoyage({ audioSourceMode: 'mic', playing: true })
      toast(ui.micOn, 'ok')
    } else {
      toast(ui.micErr, 'warn')
    }
  }

  const toggleDrone = async () => {
    if (!audioStarted) {
      await audio.start()
      setAudio(true, true)
      audio.setEnabled(true)
      return
    }
    const next = !audioEnabled
    audio.setEnabled(next)
    setAudio(next)
  }

  if (deckOpen) {
    return null
  }

  const antesActive =
    voyage.audioSourceMode === 'file' && voyage.audioFileName === 'Antes de tudo.mp3'

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
        aria-label="Upload custom audio track"
      />

      {voyage.dockCollapsed && (
        <button
          type="button"
          className="mono obsidian-glass voyage-restore-tab"
          onClick={() => setVoyage({ dockCollapsed: false })}
          aria-label="Show transport dock"
        >
          {ui.show}
        </button>
      )}

      <div
        className="mono voyage-dock-shell"
        data-collapsed={voyage.dockCollapsed ? 'true' : 'false'}
      >
        <div className="obsidian-glass voyage-dock-pill">
          {/* Popover selector of recovered Belentani editions */}
          {editionsOpen && (
            <div className="obsidian-glass editions-popover" role="dialog" aria-label={ui.editionsHeading}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: 6,
                  borderBottom: '1px solid rgba(255, 0, 36, 0.24)',
                }}
              >
                <span style={{ fontSize: 10, letterSpacing: '0.18em', color: accentHex }}>
                  {ui.editionsHeading}
                </span>
                <button
                  type="button"
                  onClick={() => setEditionsOpen(false)}
                  style={{ fontSize: 11, color: '#d8bfc4', padding: '2px 6px' }}
                  aria-label="Cerrar selector de versiones"
                >
                  ✕
                </button>
              </div>
              {RECOVERED_EDITIONS.map((ed) => {
                const active = edition === ed.id
                return (
                  <button
                    key={ed.id}
                    type="button"
                    className="edition-item"
                    data-active={active ? 'true' : 'false'}
                    onClick={() => {
                      setEdition(ed.id)
                      setEditionsOpen(false)
                      toast(ed.names[lang] || ed.names.es, 'ok')
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#ffffff', letterSpacing: '0.09em' }}>
                        {ed.code} · {ed.names[lang] || ed.names.es}
                      </span>
                      <span style={{ fontSize: 9, color: ed.accent, letterSpacing: '0.14em' }}>
                        {ed.year}
                      </span>
                    </div>
                    <span style={{ fontSize: 10.5, color: '#bfa5aa', lineHeight: 1.4, fontFamily: 'var(--font-sans)' }}>
                      {ed.subtitles[lang] || ed.subtitles.es}
                    </span>
                  </button>
                )
              })}
            </div>
          )}

          {/* Scrubber Track + Live Spectrum Meter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              onClick={togglePlay}
              className="voyage-btn"
              data-active={voyage.playing ? 'true' : 'false'}
              style={{ minWidth: 68 }}
            >
              {voyage.playing ? `❚❚ ${ui.pause}` : `▶ ${ui.play}`}
            </button>

            <input
              type="range"
              min={0}
              max={Math.max(10, voyage.durationSec)}
              step={0.5}
              value={Math.min(voyage.durationSec, voyage.elapsedSec)}
              onChange={(e) => handleScrub(parseFloat(e.target.value))}
              aria-label="Voyage timeline"
              style={{ flex: 1, cursor: 'pointer', height: 5 }}
            />

            <canvas
              ref={spectrumRef}
              width={64}
              height={18}
              aria-hidden="true"
              style={{ flexShrink: 0, opacity: 0.92 }}
            />

            <span
              style={{
                fontSize: 11,
                color: isRose ? '#ff66aa' : '#ff2b45',
                minWidth: 84,
                textAlign: 'right',
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              {voyage.durationMode === 'infinite'
                ? `${formatClock(voyage.elapsedSec)} / ∞`
                : `${formatClock(voyage.elapsedSec)} / ${formatClock(voyage.durationSec)}`}
            </span>
          </div>

          {/* Minimal Glossy Actions Row */}
          <div className="voyage-dock-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="voyage-btn"
                data-active={antesActive ? 'true' : 'false'}
                onClick={playAntesDeTudo}
              >
                ▶ {ui.antesTrack}
              </button>

              <button
                type="button"
                className="voyage-btn"
                data-active={voyage.audioSourceMode === 'file' && !antesActive ? 'true' : 'false'}
                onClick={() => fileInputRef.current?.click()}
              >
                {ui.loadAudio}
              </button>

              {voyage.audioFileName && (
                <button
                  type="button"
                  className="voyage-btn"
                  data-active="true"
                  onClick={ejectFile}
                  title={voyage.audioFileName}
                  style={{ maxWidth: 132, overflow: 'hidden', textOverflow: 'ellipsis' }}
                >
                  {voyage.audioFileName.slice(0, 13)} ×
                </button>
              )}

              <button
                type="button"
                className="voyage-btn"
                data-active={voyage.audioSourceMode === 'mic' ? 'true' : 'false'}
                onClick={toggleMic}
              >
                {ui.mic}
              </button>

              {voyage.audioSourceMode === 'autonomous' && (
                <>
                  <button
                    type="button"
                    className="voyage-btn"
                    data-active={audioEnabled && audioStarted ? 'true' : 'false'}
                    onClick={toggleDrone}
                  >
                    {ui.drone}
                  </button>

                  {(['infinite', '6m', '9m', '12m'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      className="voyage-btn"
                      data-active={voyage.durationMode === m ? 'true' : 'false'}
                      onClick={() => selectDurationMode(m)}
                      style={{ padding: '4px 7px', fontSize: 10 }}
                    >
                      {m === 'infinite' ? '∞' : m}
                    </button>
                  ))}
                </>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="voyage-btn"
                data-active={editionsOpen ? 'true' : 'false'}
                onClick={() => setEditionsOpen((v) => !v)}
              >
                ◈ {ui.editions}
              </button>

              <button
                type="button"
                className="voyage-btn"
                onClick={() => {
                  setArchiveTab('hub')
                  setVoyage({ drawerOpen: true })
                }}
              >
                Hub
              </button>

              <button
                type="button"
                className="voyage-btn"
                onClick={() => {
                  setArchiveTab('drive')
                  setVoyage({ drawerOpen: true })
                }}
              >
                Drive
              </button>

              <button
                type="button"
                className="voyage-btn"
                data-active={voyage.drawerOpen ? 'true' : 'false'}
                onClick={() => setVoyage({ drawerOpen: !voyage.drawerOpen })}
              >
                {ui.archive}
              </button>

              <button
                type="button"
                className="voyage-btn"
                onClick={() => setDeckOpen(true)}
              >
                {ui.studio}
              </button>

              <button
                type="button"
                className="voyage-btn"
                onClick={() => {
                  setEditionsOpen(false)
                  setVoyage({ dockCollapsed: true })
                }}
                aria-label={ui.hide}
              >
                ▾
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
