import { useState } from 'react'
import { MUSIC_LIBRETTO } from '../data/libretto'
import { DISCOGRAPHY_LINER_NOTES } from '../data/discography_liner_notes'
import { LIBRETTO_PERFORMANCE_DOSSIERS } from '../data/libretto_performances'
import { pickText } from '../data/belentani'
import { useUniverse } from '../state/universe'
import { t } from '../i18n'
import { audio } from '../audio/engine'

export function LibrettoViewer() {
  const lang = useUniverse((s) => s.lang)
  const [selectedId, setSelectedId] = useState(MUSIC_LIBRETTO[0].trackId)

  const entry = MUSIC_LIBRETTO.find((e) => e.trackId === selectedId) || MUSIC_LIBRETTO[0]
  const dossier = DISCOGRAPHY_LINER_NOTES[entry.trackId]
  const liveStage = LIBRETTO_PERFORMANCE_DOSSIERS[entry.trackId]

  const triggerPreview = async () => {
    await audio.playMotif(entry.motif)
    useUniverse.getState().setAudio(true, true)
    useUniverse.getState().toast(`${entry.title} · ${entry.keyCenter}`, 'info')
  }

  return (
    <div className="chrome-panel" style={{ padding: 24, borderRadius: 14, marginTop: 22, display: 'grid', gap: 18 }}>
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
            LIBRETO ANOTADO · POÉTICA & INTERVALOS
          </p>
          <h3 className="serif-display" style={{ fontSize: 28, fontWeight: 600, color: 'var(--bone)', marginTop: 2 }}>
            {entry.title}
          </h3>
        </div>

        <button
          type="button"
          onClick={triggerPreview}
          className="mono whitespace-nowrap"
          style={{
            padding: '9px 15px',
            borderRadius: 8,
            fontSize: 11,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            border: '1px solid var(--signal)',
            color: 'var(--signal)',
            background: 'rgba(55, 224, 255, 0.1)',
          }}
        >
          {t(lang, 'play_synth')} · {entry.keyCenter}
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {MUSIC_LIBRETTO.map((item) => {
          const active = item.trackId === entry.trackId
          return (
            <button
              key={item.trackId}
              type="button"
              onClick={() => {
                setSelectedId(item.trackId)
                audio.pluck()
              }}
              className="stem-toggle"
              data-on={active}
            >
              <span>{item.title}</span>
            </button>
          )
        })}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 16,
        }}
      >
        {entry.stanzas.map((st, idx) => (
          <div
            key={idx}
            style={{
              padding: 18,
              borderRadius: 10,
              background: 'rgba(10, 5, 13, 0.85)',
              border: '1px solid var(--line-hairline)',
              display: 'grid',
              gap: 10,
            }}
          >
            <div
              className="mono"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: 6,
                fontSize: 10.5,
                color: 'var(--gold-bright)',
                letterSpacing: '0.12em',
              }}
            >
              <span>{st.label}</span>
              <span style={{ color: 'var(--signal)' }}>{st.intervalFormula}</span>
            </div>

            <pre
              className="serif-display"
              style={{
                fontSize: 20,
                lineHeight: 1.5,
                color: 'var(--bone)',
                whiteSpace: 'pre-wrap',
                fontStyle: 'italic',
                margin: 0,
              }}
            >
              {pickText(st.stanza, lang)}
            </pre>

            <p style={{ fontSize: 13, lineHeight: 1.62, color: 'var(--ash)' }}>
              {pickText(st.harmonicAnalysis, lang)}
            </p>
          </div>
        ))}
      </div>

      <div className="libretto-mix-note">
        <span className="mono" style={{ fontSize: 10.5, letterSpacing: '0.16em', color: 'var(--signal)', textTransform: 'uppercase' }}>
          DUCK STUDIOS · MIXING & SYNTHESIS ARCHITECTURE
        </span>
        <p style={{ fontSize: 13.5, lineHeight: 1.65, color: 'var(--bone)' }}>
          {pickText(entry.mixingArchitecture, lang)}
        </p>
      </div>

      {dossier && (
        <div className="dossier-grid">
          <div className="dossier-telemetry-card">
            <span className="dossier-telemetry-label">{dossier.studioLocation}</span>
            <p className="dossier-telemetry-text">{pickText(dossier.originContext, lang)}</p>
          </div>
          <div className="dossier-telemetry-card">
            <span className="dossier-telemetry-label">THESIS & ACOUSTIC LEGEND</span>
            <p className="dossier-telemetry-text">{pickText(dossier.emotionalThesis, lang)}</p>
            <p className="dossier-telemetry-text" style={{ color: 'var(--ash)', marginTop: 4 }}>
              {pickText(dossier.acousticLegend, lang)}
            </p>
          </div>
          <div className="dossier-telemetry-card">
            <span className="dossier-telemetry-label">SCORE TIMELINE CUES</span>
            <div style={{ display: 'grid', gap: 6, marginTop: 2 }}>
              {dossier.cues.map((cue) => (
                <button
                  key={cue.section}
                  type="button"
                  onClick={triggerPreview}
                  style={{
                    textAlign: 'left',
                    padding: '8px 10px',
                    borderRadius: 6,
                    background: 'rgba(14, 7, 19, 0.9)',
                    border: '1px solid rgba(212, 175, 55, 0.22)',
                    display: 'grid',
                    gap: 3,
                  }}
                >
                  <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--gold-bright)' }}>
                    <span>{cue.section}</span>
                    <span style={{ color: 'var(--signal)' }}>{cue.timecode}</span>
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--ash)', lineHeight: 1.45 }}>
                    {pickText(cue.harmonicDetail, lang)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {liveStage && (
        <div className="dossier-grid">
          <div className="dossier-telemetry-card">
            <span className="dossier-telemetry-label">{liveStage.stageVenue}</span>
            <p className="mono" style={{ fontSize: 10.5, color: 'var(--signal)', lineHeight: 1.5 }}>
              {liveStage.lightingCueSpec}
            </p>
            <p className="dossier-telemetry-text">{pickText(liveStage.stageArchitecture, lang)}</p>
          </div>
          <div className="dossier-telemetry-card">
            <span className="dossier-telemetry-label">RIG · {liveStage.vocalMicrophoneRig}</span>
            <p className="dossier-telemetry-text">{pickText(liveStage.crowdResonance, lang)}</p>
            <p className="dossier-telemetry-text" style={{ color: 'var(--ash)', marginTop: 4 }}>
              {pickText(liveStage.liveArrangementVariation, lang)}
            </p>
          </div>
          <div className="dossier-telemetry-card">
            <span className="dossier-telemetry-label">LIVE CLOSING VOW</span>
            <p className="serif-display" style={{ fontSize: 19, fontStyle: 'italic', color: 'var(--gold-pale)', lineHeight: 1.5 }}>
              {pickText(liveStage.closingStageLine, lang)}
            </p>
          </div>
        </div>
      )}

      <p className="mono" style={{ fontSize: 11, color: 'var(--ash)' }}>
        {entry.tuningNote}
      </p>
    </div>
  )
}
