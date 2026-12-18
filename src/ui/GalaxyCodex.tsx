import { useState } from 'react'
import { ARCHETYPES, pickText } from '../data/belentani'
import { GALAXIES_50, getGalaxyEntry, type GalaxyEntry } from '../data/galaxies50'
import { getGalaxyTelemetry } from '../data/galaxies_telemetry'
import { getGalaxyTransmission } from '../data/galaxies_transmissions'
import { GALAXY_OPTICAL_MAP } from '../data/galaxies_optical_profiles'
import { useUniverse } from '../state/universe'
import { t } from '../i18n'
import { audio } from '../audio/engine'

export function GalaxyCodex() {
  const lang = useUniverse((s) => s.lang)
  const activeSignature = useUniverse((s) => s.activeSignature)
  const activeStation = useUniverse((s) => s.activeStation)
  const warpToGalaxy = useUniverse((s) => s.warpToGalaxy)
  const setFx = useUniverse((s) => s.setFx)
  const [filterSig, setFilterSig] = useState<number | 'all'>('all')

  const currentSig = ARCHETYPES[activeSignature] ?? ARCHETYPES[3]
  const activeGalaxy = getGalaxyEntry(activeSignature, activeStation)
  const activeTelemetry = getGalaxyTelemetry(activeGalaxy.id)
  const activeTransmission = getGalaxyTransmission(activeGalaxy.id)
  const activeOptical = GALAXY_OPTICAL_MAP[activeGalaxy.id]
  const visibleGalaxies =
    filterSig === 'all' ? GALAXIES_50 : GALAXIES_50.filter((g) => g.sigIndex === filterSig)

  const handleWarp = (entry: GalaxyEntry) => {
    const telemetry = getGalaxyTelemetry(entry.id)
    warpToGalaxy(entry.sigIndex, entry.stationIndex, entry.preset)
    setFx({ aberration: telemetry.aberrationShift })
    audio.stinger(entry.stationIndex % 4)
    useUniverse.getState().toast(`${entry.code} · ${pickText(entry.title, lang)}`, 'ok')
  }

  return (
    <div className="chrome-panel" style={{ padding: 24, borderRadius: 14, display: 'grid', gap: 20 }}>
      {/* Header + Signature Filter Strip */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div>
          <p className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: 'var(--gold)' }}>
            50 GALAXIAS · 5 SIGNATURES × 10 STATIONS
          </p>
          <h3 className="serif-display" style={{ fontSize: 28, fontWeight: 600, color: 'var(--bone)', marginTop: 2 }}>
            {t(lang, 'codex_title')}
          </h3>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          <button
            type="button"
            onClick={() => setFilterSig('all')}
            className="stem-toggle"
            data-on={filterSig === 'all'}
          >
            {t(lang, 'codex_all')}
          </button>
          {ARCHETYPES.map((arc, idx) => (
            <button
              key={arc.id}
              type="button"
              onClick={() => setFilterSig(idx)}
              className="stem-toggle"
              data-on={filterSig === idx}
            >
              <span style={{ color: arc.color }}>{arc.glyph}</span>
              <span>{arc.sig.replace('.SIG', '')}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Active Galaxy Deep Literary Inspector */}
      <div className="codex-inspector" style={{ borderColor: currentSig.color }}>
        <div
          className="mono"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
            fontSize: 11,
            letterSpacing: '0.16em',
          }}
        >
          <span style={{ color: currentSig.color }}>
            {activeGalaxy.code} · {currentSig.glyph} {currentSig.name}
          </span>
          <span style={{ color: 'var(--ash)' }}>
            {activeGalaxy.raDec} · {activeGalaxy.beatSec.toFixed(1)}s
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: 12,
          }}
        >
          <h4 className="serif-display" style={{ fontSize: 30, fontWeight: 600, color: 'var(--gold-bright)' }}>
            {pickText(activeGalaxy.title, lang)}
          </h4>
          <button
            type="button"
            onClick={() => handleWarp(activeGalaxy)}
            className="mono whitespace-nowrap"
            style={{
              padding: '9px 15px',
              borderRadius: 7,
              fontSize: 11,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              border: '1px solid var(--gold)',
              color: 'var(--gold-bright)',
              background: 'rgba(212, 175, 55, 0.14)',
            }}
          >
            {t(lang, 'codex_warp')}
          </button>
        </div>

        <p style={{ fontSize: 15, lineHeight: 1.72, color: 'var(--bone)' }}>
          {pickText(activeGalaxy.chronicle, lang)}
        </p>

        <div
          className="mono"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 12,
            paddingTop: 12,
            borderTop: '1px solid var(--line-hairline)',
            fontSize: 11.5,
          }}
        >
          <div>
            <span style={{ color: 'var(--ash)', display: 'block', marginBottom: 3 }}>
              {t(lang, 'codex_artifact')}
            </span>
            <span style={{ color: 'var(--gold-pale)' }}>{pickText(activeGalaxy.artifact, lang)}</span>
          </div>
          <div>
            <span style={{ color: 'var(--ash)', display: 'block', marginBottom: 3 }}>
              {t(lang, 'codex_coords')}
            </span>
            <span style={{ color: 'var(--signal)' }}>
              {activeGalaxy.harmonicMode} · {activeGalaxy.preset.branches} ramos · spin {activeGalaxy.preset.spin}
            </span>
          </div>
        </div>

        <div className="dossier-metric-strip">
          <span className="dossier-metric-item">
            GOLD VISCOSITY <strong>{activeTelemetry.liquidGoldViscosity.toFixed(2)}</strong>
          </span>
          <span className="dossier-metric-item">
            CHROMATIC SHIFT <strong>{activeTelemetry.aberrationShift.toFixed(4)}</strong>
          </span>
          <span className="dossier-metric-item">
            KEPLER INCLINATION <strong>{activeTelemetry.keplerInclinationDeg.toFixed(1)}°</strong>
          </span>
          {activeOptical && (
            <>
              <span className="dossier-metric-item">
                IOR <strong>{activeOptical.indexOfRefraction.toFixed(2)}</strong>
              </span>
              <span className="dossier-metric-item">
                GOLD SHEEN <strong>{Math.round(activeOptical.goldSheenIntensity * 100)}%</strong>
              </span>
            </>
          )}
        </div>

        {activeOptical && (
          <div className="optic-bar-meter" aria-hidden="true">
            <div
              className="optic-bar-fill"
              style={{ width: `${Math.round(activeOptical.goldSheenIntensity * 100)}%` }}
            />
          </div>
        )}

        <div className="dossier-grid">
          <div className="dossier-telemetry-card">
            <span className="dossier-telemetry-label">{t(lang, 'dossier_field')}</span>
            <p className="dossier-telemetry-text">{pickText(activeTelemetry.fieldObservation, lang)}</p>
          </div>
          <div className="dossier-telemetry-card">
            <span className="dossier-telemetry-label">{t(lang, 'dossier_acoustic')}</span>
            <p className="dossier-telemetry-text">{pickText(activeTelemetry.acousticSpec, lang)}</p>
          </div>
          <div className="dossier-telemetry-card">
            <span className="dossier-telemetry-label">{t(lang, 'dossier_composition')}</span>
            <p className="dossier-telemetry-text">{pickText(activeTelemetry.stellarComposition, lang)}</p>
          </div>
          {activeOptical && (
            <div className="dossier-telemetry-card">
              <span className="dossier-telemetry-label">OPTICS · CAUSTICS & 24K LUSTER</span>
              <p className="dossier-telemetry-text">{pickText(activeOptical.causticsNotes, lang)}</p>
            </div>
          )}
          <div className="dossier-telemetry-card">
            <span className="dossier-telemetry-label">{activeTransmission.epoch}</span>
            <p className="serif-display" style={{ fontSize: 18, fontStyle: 'italic', color: 'var(--gold-pale)', lineHeight: 1.45 }}>
              «{pickText(activeTransmission.radioLog, lang)}»
            </p>
          </div>
        </div>
      </div>

      {/* All 50 Worlds Scrollable Interactive Grid */}
      <div
        className="codex-matrix"
        style={{
          maxHeight: 360,
          overflowY: 'auto',
          paddingRight: 4,
        }}
      >
        {visibleGalaxies.map((entry) => {
          const sig = ARCHETYPES[entry.sigIndex]
          const isActive =
            entry.sigIndex === activeSignature && entry.stationIndex === activeStation
          return (
            <button
              key={entry.id}
              type="button"
              className="codex-cell"
              data-active={isActive}
              onClick={() => handleWarp(entry)}
            >
              <div
                className="mono"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 10,
                  color: isActive ? 'var(--gold-bright)' : sig.color,
                }}
              >
                <span>{entry.code}</span>
                <span>{entry.beatSec.toFixed(1)}s</span>
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--bone)', lineHeight: 1.3 }}>
                {pickText(entry.title, lang)}
              </div>
              <div className="mono" style={{ fontSize: 10.5, color: 'var(--ash)' }}>
                {entry.rootHz} · {sig.glyph}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
