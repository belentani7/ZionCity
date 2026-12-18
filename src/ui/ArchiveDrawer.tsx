import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useUniverse, type ArchiveTabId, type Lang } from '../state/universe'
import { LANGS } from '../i18n'
import { CHRONICLE_ACTS } from '../data/chronicles'
import { NARRATION_BEATS, NARRATION_OPENING_NOTE, compileFullNarrationText } from '../data/narrationScript'
import { NarrativeStage } from './NarrativeStage'
import { CanonLore } from './CanonLore'
import { SonicArchive } from './SonicArchive'
import { ArchiveLetters } from './ArchiveLetters'
import { Doors } from './Doors'
import { ArchitectsCodex } from './ArchitectsCodex'
import { EcosystemHub } from './EcosystemHub'
import { audio } from '../audio/engine'
import {
  ANTES_DE_TUDO_MP3_URL,
  NOIACORE_LABS_HTML_URL,
  RECOVERED_EDITIONS,
  ZION_ORIGINAL_HTML_URL,
} from '../data/editions'

const DriveVault = lazy(() => import('./DriveVault').then((module) => ({ default: module.DriveVault })))

type DrawerTab = ArchiveTabId

const TAB_LABELS: Record<Lang, Record<DrawerTab, string>> = {
  es: {
    hub: 'Hub & Places',
    script: 'Guión Voz · 6–12m',
    versions: 'Versiones',
    drive: 'Drive',
    architects: 'Plugins & Lab',
    chronicle: 'Crónica',
    lore: 'Cánone & 50 Galaxias',
    sonic: 'Estudio 432 Hz',
    letters: 'Epístolas',
    doors: 'Portales',
  },
  pt: {
    hub: 'Hub & Places',
    script: 'Guião Voz · 6–12m',
    versions: 'Versões',
    drive: 'Drive',
    architects: 'Plugins & Lab',
    chronicle: 'Crónica',
    lore: 'Cânone & 50 Galáxias',
    sonic: 'Estúdio 432 Hz',
    letters: 'Epístolas',
    doors: 'Portais',
  },
  en: {
    hub: 'Hub & Places',
    script: 'Voice Script · 6–12m',
    versions: 'Editions',
    drive: 'Drive',
    architects: 'Plugins & Lab',
    chronicle: 'Chronicle',
    lore: 'Canon & 50 Galaxies',
    sonic: '432 Hz Studio',
    letters: 'Epistles',
    doors: 'Portals',
  },
  ca: {
    hub: 'Hub & Places',
    script: 'Guió Veu · 6–12m',
    versions: 'Versions',
    drive: 'Drive',
    architects: 'Plugins & Lab',
    chronicle: 'Crònica',
    lore: 'Cànon & 50 Galàxies',
    sonic: 'Estudi 432 Hz',
    letters: 'Epístoles',
    doors: 'Portals',
  },
}

const TELEPROMPTER_TIMEFRAMES = [0, 0.144, 0.294, 0.45, 0.605, 0.755, 0.889]

function ScriptTeleprompter() {
  const movementIndex = useUniverse((s) => s.voyage.movementIndex)
  const durationSec = useUniverse((s) => s.voyage.durationSec)
  const durationMode = useUniverse((s) => s.voyage.durationMode)
  const setVoyage = useUniverse((s) => s.setVoyage)
  const toast = useUniverse((s) => s.toast)
  const [copied, setCopied] = useState(false)

  const copyAll = async () => {
    try {
      await navigator.clipboard.writeText(compileFullNarrationText())
      setCopied(true)
      toast('Guión completo copiado al portapapeles', 'ok')
      setTimeout(() => setCopied(false), 2600)
    } catch {
      toast('Selecciona el texto abajo para copiarlo', 'warn')
    }
  }

  const jumpToBeat = (idx: number) => {
    const tNorm = TELEPROMPTER_TIMEFRAMES[idx] ?? 0
    const nextSec = tNorm * Math.max(10, durationSec)
    setVoyage({ elapsedSec: nextSec, movementIndex: idx })
    if (audio.hasFile()) audio.seekFile(nextSec)
  }

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <div
        className="obsidian-glass"
        style={{
          padding: '16px 20px',
          borderRadius: 12,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'grid', gap: 4, maxWidth: '64ch' }}>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: '#ff2b4d' }}>
            ZION · THE BELENTANI UNIVERSE · TEXTO PARA LOCUCIÓN
          </span>
          <p style={{ fontSize: 13.5, lineHeight: 1.55, color: '#e6d7da', margin: 0 }}>
            {NARRATION_OPENING_NOTE}
          </p>
        </div>

        <button
          type="button"
          className="voyage-btn"
          data-active={copied ? 'true' : 'false'}
          onClick={copyAll}
        >
          {copied ? '✓ Copiado' : 'Copiar guión completo'}
        </button>
      </div>

      <div style={{ display: 'grid', gap: 16 }}>
        {NARRATION_BEATS.map((beat) => {
          const active = beat.movementIndex === movementIndex
          const timeLabel =
            durationMode === '6m'
              ? beat.timeWindow6m
              : durationMode === '12m'
                ? beat.timeWindow12m
                : beat.timeWindow9m
          return (
            <article
              key={beat.id}
              className="obsidian-glass"
              style={{
                padding: '20px 22px',
                borderRadius: 12,
                borderColor: active ? '#ff002b' : 'rgba(255, 0, 43, 0.22)',
                boxShadow: active
                  ? '0 0 28px rgba(255, 0, 43, 0.22), inset 0 1px 0 rgba(255, 130, 150, 0.32)'
                  : undefined,
                display: 'grid',
                gap: 12,
              }}
            >
              <div
                className="mono"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 11,
                }}
              >
                <span style={{ color: active ? '#ff4d6a' : '#b89ea3', letterSpacing: '0.14em' }}>
                  {timeLabel} · {beat.cueTitle}
                </span>
                <button
                  type="button"
                  className="voyage-btn"
                  data-active={active ? 'true' : 'false'}
                  onClick={() => jumpToBeat(beat.movementIndex)}
                  style={{ minHeight: 26, fontSize: 10, padding: '3px 9px' }}
                >
                  {active ? 'En escena' : 'Ir a escena'}
                </button>
              </div>

              <p className="mono" style={{ fontSize: 11, color: '#9e8288', margin: 0 }}>
                {beat.visualCue}
              </p>

              <div style={{ display: 'grid', gap: 12 }}>
                {beat.spokenLines.map((line, idx) => (
                  <p
                    key={idx}
                    style={{
                      fontSize: 16.5,
                      lineHeight: 1.72,
                      color: active ? '#ffffff' : '#dfd2d5',
                      margin: 0,
                    }}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

function RecoveredVersionsPanel({ onLaunch }: { onLaunch: () => void }) {
  const lang = useUniverse((s) => s.lang)
  const edition = useUniverse((s) => s.edition)
  const audioFileName = useUniverse((s) => s.voyage.audioFileName)
  const setEdition = useUniverse((s) => s.setEdition)
  const setVoyage = useUniverse((s) => s.setVoyage)
  const setAudio = useUniverse((s) => s.setAudio)
  const toast = useUniverse((s) => s.toast)

  const launchAntes = async () => {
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
      toast('Antes de tudo.mp3 · 432 Hz sincronizado', 'ok')
    } catch {
      toast('Error cargando Antes de tudo.mp3', 'warn')
    }
  }

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div
        className="obsidian-glass"
        style={{
          padding: '16px 20px',
          borderRadius: 12,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'grid', gap: 4, maxWidth: '64ch' }}>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: '#ff0024' }}>
            ARCHIVO MAESTRO · VERSIONES & AUDIO RECUPERADOS
          </span>
          <p style={{ fontSize: 13.5, lineHeight: 1.55, color: '#e6d7da', margin: 0 }}>
            Todas las versiones y capas de BELENTANI están activas y conmutables al instante, incluida la pieza original
            ZION / OUTTA SPACE y el audio «Antes de tudo» sincronizado con la galaxia.
          </p>
        </div>

        <button
          type="button"
          className="voyage-btn"
          data-active={audioFileName === 'Antes de tudo.mp3' ? 'true' : 'false'}
          onClick={launchAntes}
        >
          ▶ Reproducir Antes de Tudo
        </button>
      </div>

      <div style={{ display: 'grid', gap: 12 }}>
        {RECOVERED_EDITIONS.map((ed) => {
          const active = edition === ed.id
          return (
            <div
              key={ed.id}
              className="obsidian-glass"
              style={{
                padding: '16px 18px',
                borderRadius: 12,
                borderColor: active ? ed.accent : 'rgba(255, 0, 36, 0.24)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div style={{ display: 'grid', gap: 4, maxWidth: '58ch' }}>
                <span className="mono" style={{ fontSize: 10.5, letterSpacing: '0.16em', color: ed.accent }}>
                  {ed.code} · {ed.year}
                </span>
                <strong style={{ fontSize: 16, color: '#ffffff' }}>{ed.names[lang] || ed.names.es}</strong>
                <p style={{ fontSize: 13.5, color: '#cfbec1', lineHeight: 1.5, margin: 0 }}>
                  {ed.subtitles[lang] || ed.subtitles.es}
                </p>
              </div>

              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                {(ed.id === 'zion_original' || ed.id === 'noiacore_labs') && (
                  <a
                    href={ed.id === 'noiacore_labs' ? NOIACORE_LABS_HTML_URL : ZION_ORIGINAL_HTML_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="voyage-btn mono"
                  >
                    HTML ↗
                  </a>
                )}
                <button
                  type="button"
                  className="voyage-btn mono"
                  data-active={active ? 'true' : 'false'}
                  onClick={() => {
                    setEdition(ed.id)
                    onLaunch()
                    toast(ed.names[lang] || ed.names.es, 'ok')
                  }}
                >
                  {active ? 'Activa' : 'Abrir versión'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function ArchiveDrawer() {
  const lang = useUniverse((s) => s.lang)
  const open = useUniverse((s) => s.voyage.drawerOpen)
  const setLang = useUniverse((s) => s.setLang)
  const setVoyage = useUniverse((s) => s.setVoyage)
  const setGhostOpen = useUniverse((s) => s.setGhostOpen)
  const tab = useUniverse((s) => s.archiveTab)
  const setTab = useUniverse((s) => s.setArchiveTab)
  const drawerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) {
      const active = document.activeElement
      if (active instanceof HTMLElement && drawerRef.current?.contains(active)) {
        active.blur()
      }
      return
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVoyage({ drawerOpen: false })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, setVoyage])

  const close = () => {
    const active = document.activeElement
    if (active instanceof HTMLElement && drawerRef.current?.contains(active)) {
      active.blur()
    }
    setVoyage({ drawerOpen: false })
  }
  const labels = TAB_LABELS[lang] || TAB_LABELS.es

  return (
    <>
      <div
        className="archive-scrim"
        data-open={open ? 'true' : 'false'}
        onClick={close}
        aria-hidden={!open}
      />

      <aside
        ref={drawerRef}
        className="archive-drawer"
        data-open={open ? 'true' : 'false'}
        aria-hidden={!open}
        inert={!open}
        aria-label="Belentani Literary & Sonic Archive"
      >
        <div className="archive-drawer-head mono">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span
              style={{
                fontWeight: 800,
                letterSpacing: '0.2em',
                fontSize: 13,
                color: '#ff2b4d',
              }}
            >
              ZION · BELENTANI
            </span>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {(['hub', 'script', 'versions', 'drive', 'architects', 'chronicle', 'lore', 'sonic', 'letters', 'doors'] as DrawerTab[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  className="voyage-btn"
                  data-active={tab === id ? 'true' : 'false'}
                  onClick={() => setTab(id)}
                >
                  {labels[id]}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="voyage-btn"
              onClick={() => {
                setGhostOpen(true)
              }}
            >
              Ghost Signal
            </button>

            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              aria-label="language"
              style={{
                background: '#090104',
                border: '1px solid rgba(255, 0, 43, 0.34)',
                borderRadius: 6,
                padding: '5px 8px',
                fontSize: 11,
                color: '#f4e6e9',
              }}
            >
              {LANGS.map((l) => (
                <option key={l} value={l}>
                  {l.toUpperCase()}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="voyage-btn"
              onClick={close}
              aria-label="Close Archive Drawer"
            >
              ✕ · T
            </button>
          </div>
        </div>

        {open && (
          <div className="archive-drawer-scroll">
            {tab === 'hub' && <EcosystemHub onCloseDrawer={close} />}
            {tab === 'script' && <ScriptTeleprompter />}
            {tab === 'versions' && <RecoveredVersionsPanel onLaunch={close} />}
            {tab === 'drive' && (
              <Suspense fallback={<div className="drive-skeleton" role="status">Cargando Vault…</div>}>
                <DriveVault />
              </Suspense>
            )}
            {tab === 'architects' && <ArchitectsCodex />}

            {tab === 'chronicle' && (
              <div style={{ display: 'grid', gap: 28 }}>
                {CHRONICLE_ACTS.map((act) => (
                  <div key={act.id} className="revealed">
                    <NarrativeStage act={act} />
                  </div>
                ))}
              </div>
            )}

            {tab === 'lore' && <CanonLore />}
            {tab === 'sonic' && <SonicArchive />}
            {tab === 'letters' && <ArchiveLetters />}
            {tab === 'doors' && <Doors />}
          </div>
        )}
      </aside>
    </>
  )
}
