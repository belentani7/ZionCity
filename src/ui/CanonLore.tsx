import { useState } from 'react'
import { ARCHETYPES, GALAXY_STATIONS, MUSIC_BIBLE, SACRED_SYMBOLS, pickText } from '../data/belentani'
import { SYMBOL_RELIQUARY_LORE } from '../data/symbols_reliquary'
import { ARCHETYPE_CHRONICLES } from '../data/archetypes_chronicle'
import { MUSIC_BIBLE_COMMENTARIES, KEPLER_ORBITAL_LAWS } from '../data/music_bible_commentary'
import { getGalaxyEntry } from '../data/galaxies50'
import { useUniverse } from '../state/universe'
import { t } from '../i18n'
import { audio } from '../audio/engine'
import { GalaxyCodex } from './GalaxyCodex'
import { UniverseLexicon } from './UniverseLexicon'

export function CanonLore() {
  const lang = useUniverse((s) => s.lang)
  const activeSignature = useUniverse((s) => s.activeSignature)
  const activeStation = useUniverse((s) => s.activeStation)
  const warpToGalaxy = useUniverse((s) => s.warpToGalaxy)
  const [selectedSymbol, setSelectedSymbol] = useState(0)

  const currentSig = ARCHETYPES[activeSignature] ?? ARCHETYPES[3]
  const currentStation = GALAXY_STATIONS[activeStation] ?? GALAXY_STATIONS[3]
  const currentSymbol = SACRED_SYMBOLS[selectedSymbol] ?? SACRED_SYMBOLS[0]
  const symbolLore = SYMBOL_RELIQUARY_LORE[currentSymbol.id]
  const activeArchetypeChronicle = ARCHETYPE_CHRONICLES[currentSig.id] ?? ARCHETYPE_CHRONICLES.belentani

  const selectSig = (idx: number) => {
    const entry = getGalaxyEntry(idx, activeStation)
    warpToGalaxy(idx, activeStation, entry.preset)
    audio.pluck()
    const sig = ARCHETYPES[idx]
    useUniverse.getState().toast(`${sig.sig} · ${sig.frequency}`, 'info')
  }

  const selectStation = (idx: number) => {
    const entry = getGalaxyEntry(activeSignature, idx)
    warpToGalaxy(activeSignature, idx, entry.preset)
    audio.stinger(idx % 4)
    useUniverse
      .getState()
      .toast(`${entry.code} · ${pickText(entry.title, lang)} (${entry.beatSec.toFixed(1)}s)`, 'info')
  }

  const triggerSignatureMotif = async () => {
    await audio.playMotif('judas')
    useUniverse.getState().setAudio(true, true)
    useUniverse.getState().toast('MOTIVO FIRMA · F#m · 432 Hz · 5-♭6-5-4-♭3-2-1', 'ok')
  }

  return (
    <section
      id="lore"
      className="chapter-section"
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '72px 6vw',
        scrollMarginTop: 'var(--nav-h)',
        pointerEvents: 'auto',
      }}
    >
      <div style={{ width: '100%', maxWidth: 1060, display: 'grid', gap: 30 }}>
        {/* Header */}
        <div>
          <p
            className="mono"
            style={{
              fontSize: 12,
              letterSpacing: '0.3em',
              color: 'var(--blood)',
              marginBottom: 8,
              textTransform: 'uppercase',
            }}
          >
            {t(lang, 'lore_k')}
          </p>
          <h2
            className="serif-display"
            style={{
              fontSize: 'clamp(36px, 5.4vw, 64px)',
              fontWeight: 600,
              lineHeight: 0.98,
              background: 'var(--grad-signal)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              marginBottom: 14,
            }}
          >
            {t(lang, 'lore_t')}
          </h2>
          <p style={{ fontSize: 15.5, lineHeight: 1.7, color: 'var(--ash)', maxWidth: '68ch' }}>
            {t(lang, 'lore_sub')}
          </p>
        </div>

        {/* 1. 5 Sacred Symbols of the Judas Myth */}
        <div className="chrome-panel" style={{ padding: 24, borderRadius: 14, display: 'grid', gap: 18 }}>
          <div
            className="mono"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: 11,
              letterSpacing: '0.2em',
              color: 'var(--ember)',
              textTransform: 'uppercase',
            }}
          >
            <span>{t(lang, 'lore_symbols_t')}</span>
            <span style={{ color: 'var(--ash)' }}>05 RELÍQUIAS · 0xJUDAS</span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: 10,
            }}
          >
            {SACRED_SYMBOLS.map((sym, idx) => {
              const active = idx === selectedSymbol
              return (
                <button
                  key={sym.id}
                  type="button"
                  onClick={() => {
                    setSelectedSymbol(idx)
                    audio.pluck()
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '13px 14px',
                    borderRadius: 10,
                    border: `1px solid ${active ? 'var(--gold)' : 'var(--line)'}`,
                    background: active
                      ? 'linear-gradient(155deg, rgba(212,175,55,0.18), rgba(14,8,16,0.94))'
                      : 'var(--abyss)',
                    display: 'grid',
                    gap: 6,
                    transition: 'border-color 0.2s ease, transform 0.2s ease',
                  }}
                >
                  <span style={{ fontSize: 22, color: active ? 'var(--gold-bright)' : 'var(--ember)' }}>
                    {sym.glyph}
                  </span>
                  <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--bone)', lineHeight: 1.3 }}>
                    {pickText(sym.title, lang)}
                  </span>
                </button>
              )
            })}
          </div>

          <div
            style={{
              padding: '16px 18px',
              borderRadius: 10,
              background: 'rgba(10, 6, 13, 0.82)',
              border: '1px solid rgba(212, 175, 55, 0.22)',
              display: 'grid',
              gap: 10,
            }}
          >
            {symbolLore && (
              <div className="reliquary-meta-bar">
                <span className="reliquary-provenance">{symbolLore.provenance}</span>
                <span className="reliquary-formula">{symbolLore.materialFormula}</span>
              </div>
            )}
            <div className="serif-display" style={{ fontSize: 22, fontStyle: 'italic', color: 'var(--gold-bright)' }}>
              {pickText(currentSymbol.axiom, lang)}
            </div>
            <p style={{ fontSize: 14.5, lineHeight: 1.7, color: 'var(--bone)' }}>
              {pickText(currentSymbol.detail, lang)}
            </p>
            {symbolLore && (
              <>
                <p style={{ fontSize: 13.5, lineHeight: 1.65, color: 'var(--ash)' }}>
                  {pickText(symbolLore.ritualUsage, lang)}
                </p>
                <p className="serif-display" style={{ fontSize: 18, fontStyle: 'italic', color: 'var(--gold-pale)' }}>
                  {pickText(symbolLore.archiveExcerpt, lang)}
                </p>
              </>
            )}
          </div>
        </div>

        {/* 2. Quick Matrix Switcher (5 Signatures × 10 Stations) */}
        <div
          className="chrome-panel"
          style={{
            padding: 24,
            borderRadius: 14,
            borderColor: currentSig.color,
            display: 'grid',
            gap: 18,
          }}
        >
          <div
            className="mono"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 10,
              fontSize: 11,
              letterSpacing: '0.18em',
            }}
          >
            <span style={{ color: currentSig.color }}>
              {t(lang, 'lore_galaxies_t')} · {currentSig.sig} × {currentStation.code}
            </span>
            <span style={{ color: 'var(--ash)' }}>
              {t(lang, 'lore_pulse_rate')}: {currentStation.beatSec.toFixed(1)}s
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(155px, 1fr))',
              gap: 8,
            }}
          >
            {ARCHETYPES.map((sig, idx) => {
              const active = idx === activeSignature
              return (
                <button
                  key={sig.id}
                  type="button"
                  onClick={() => selectSig(idx)}
                  className="mono"
                  style={{
                    textAlign: 'left',
                    padding: '11px 13px',
                    borderRadius: 8,
                    border: `1px solid ${active ? sig.color : 'var(--line)'}`,
                    background: active ? 'rgba(24, 12, 24, 0.94)' : 'var(--abyss)',
                    display: 'grid',
                    gap: 4,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: sig.color }}>
                    <span>
                      {sig.glyph} {sig.sig}
                    </span>
                    <span>{sig.frequency}</span>
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--bone)' }}>{sig.name}</div>
                </button>
              )
            })}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(155px, 1fr))',
              gap: 8,
            }}
          >
            {GALAXY_STATIONS.map((st, idx) => {
              const active = idx === activeStation
              return (
                <button
                  key={st.code}
                  type="button"
                  onClick={() => selectStation(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '11px 13px',
                    borderRadius: 8,
                    border: `1px solid ${active ? currentSig.color : 'rgba(255,255,255,0.08)'}`,
                    background: active ? 'rgba(224, 30, 55, 0.14)' : 'rgba(10, 6, 13, 0.72)',
                    display: 'grid',
                    gap: 3,
                  }}
                >
                  <div
                    className="mono"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 10.5,
                      color: active ? currentSig.color : 'var(--ash)',
                    }}
                  >
                    <span>EST · {st.code}</span>
                    <span>{st.beatSec.toFixed(1)}s</span>
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--bone)' }}>
                    {pickText(st.title, lang)}
                  </div>
                </button>
              )
            })}
          </div>

          <div className="lexicon-inspector" style={{ borderColor: currentSig.color }}>
            <span className="mono" style={{ fontSize: 10.5, letterSpacing: '0.16em', color: currentSig.color }}>
              {activeArchetypeChronicle.sigCode}
            </span>
            <blockquote className="serif-display" style={{ fontSize: 20, fontStyle: 'italic', color: 'var(--gold-pale)', lineHeight: 1.5, margin: 0 }}>
              {pickText(activeArchetypeChronicle.monologue, lang)}
            </blockquote>
            <div className="dossier-grid" style={{ paddingTop: 10 }}>
              <div className="dossier-telemetry-card">
                <span className="dossier-telemetry-label">ORBITAL MECHANICS</span>
                <p className="dossier-telemetry-text">{pickText(activeArchetypeChronicle.orbitMechanics, lang)}</p>
              </div>
              <div className="dossier-telemetry-card">
                <span className="dossier-telemetry-label">SHADOW TENSION</span>
                <p className="dossier-telemetry-text">{pickText(activeArchetypeChronicle.shadowLesson, lang)}</p>
              </div>
              <div className="dossier-telemetry-card">
                <span className="dossier-telemetry-label">24K GOLD SYNTHESIS</span>
                <p className="dossier-telemetry-text">{pickText(activeArchetypeChronicle.goldLesson, lang)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Full 50-Galaxy Literary Codex Explorer */}
        <GalaxyCodex />

        {/* 4. La Biblia de la Música (432 Hz & Motivo Firma) */}
        <div className="chrome-panel" style={{ padding: 24, borderRadius: 14, display: 'grid', gap: 18 }}>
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
              <p
                className="mono"
                style={{ fontSize: 11, letterSpacing: '0.2em', color: '#d4af37', textTransform: 'uppercase' }}
              >
                {t(lang, 'lore_bible_k')}
              </p>
              <h3 className="serif-display" style={{ fontSize: 28, fontWeight: 600, color: 'var(--bone)', marginTop: 2 }}>
                {t(lang, 'lore_bible_t')}
              </h3>
            </div>

            <button
              type="button"
              onClick={triggerSignatureMotif}
              className="mono whitespace-nowrap"
              style={{
                padding: '10px 16px',
                fontSize: 11,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                borderRadius: 8,
                border: '1px solid #d4af37',
                color: '#ffd700',
                background: 'rgba(212, 175, 55, 0.14)',
              }}
            >
              {t(lang, 'lore_play_motif')}
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 12,
            }}
          >
            {MUSIC_BIBLE.map((rule) => {
              const extra = MUSIC_BIBLE_COMMENTARIES[rule.id]
              return (
                <button
                  key={rule.id}
                  type="button"
                  onClick={() => {
                    if (extra) void audio.triggerMotifKey(extra.keyNoteIndex)
                  }}
                  style={{
                    textAlign: 'left',
                    padding: 16,
                    borderRadius: 10,
                    background: 'rgba(10, 6, 13, 0.82)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'grid',
                    gap: 8,
                    cursor: extra ? 'pointer' : 'default',
                  }}
                >
                  <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: 'var(--signal)', letterSpacing: '0.1em' }}>
                    <span>{rule.badge}</span>
                    {extra && <span style={{ color: 'var(--gold)' }}>{extra.ratioTag}</span>}
                  </div>
                  <div style={{ fontSize: 15.5, fontWeight: 700, color: 'var(--bone)' }}>
                    {pickText(rule.title, lang)}
                  </div>
                  <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--ash)' }}>
                    {pickText(rule.detail, lang)}
                  </p>
                  {extra && (
                    <>
                      <p style={{ fontSize: 12.5, lineHeight: 1.55, color: 'var(--gold-pale)', paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                        {pickText(extra.philosophicalCommentary, lang)}
                      </p>
                      <p className="mono" style={{ fontSize: 11, lineHeight: 1.5, color: 'var(--signal)' }}>
                        {pickText(extra.studioPractice, lang)}
                      </p>
                    </>
                  )}
                </button>
              )
            })}
          </div>

          <div className="dossier-grid" style={{ paddingTop: 6 }}>
            {KEPLER_ORBITAL_LAWS.map((law) => (
              <div key={law.code} className="dossier-telemetry-card">
                <span className="dossier-telemetry-label">
                  {law.code} · {law.inclinationRange}
                </span>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--gold-bright)' }}>
                  {pickText(law.title, lang)}
                </div>
                <p className="dossier-telemetry-text">{pickText(law.lawNote, lang)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Sovereign Universe Lexicon (24 Canonical Terms) */}
        <UniverseLexicon />
      </div>
    </section>
  )
}
