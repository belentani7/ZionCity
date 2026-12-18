import { useState } from 'react'
import {
  CHRONICLE_ACTS,
  resolveEpilogueVerdict,
  type ChronicleAct,
} from '../data/chronicles'
import { EPILOGUE_EXTENDED_CODAS } from '../data/chronicles_codas'
import { DIRECTOR_SCENE_MARGINALIA } from '../data/chronicles_director_notes'
import { SCENE_SENSORY_FOLIOS } from '../data/chronicles_sensory_folios'
import { ARCHETYPES, MANIFESTO_AXIOM, pickText } from '../data/belentani'
import { useUniverse } from '../state/universe'
import { GLYPHS, GLYPH_ORDER, PENTADA_NAMES, t } from '../i18n'
import { audio } from '../audio/engine'

interface NarrativeStageProps {
  act: ChronicleAct
}

export function NarrativeStage({ act }: NarrativeStageProps) {
  const lang = useUniverse((s) => s.lang)
  const chapter = useUniverse((s) => s.chapter)
  const choices = useUniverse((s) => s.choices)
  const setChoice = useUniverse((s) => s.setChoice)
  const setPalette = useUniverse((s) => s.setPalette)
  const pentada = useUniverse((s) => s.pentada)
  const omega = useUniverse((s) => s.omega)

  const [sceneIdx, setSceneIdx] = useState(0)
  const activeScene = act.scenes[sceneIdx] || act.scenes[0]
  const directorNote = DIRECTOR_SCENE_MARGINALIA[activeScene.id]
  const sensoryFolio = SCENE_SENSORY_FOLIOS[activeScene.id]
  const chosenId = choices[act.id]
  const chosenOption = act.choices.find((c) => c.id === chosenId)

  const handleChoose = (optionId: string, warpPalette: ChronicleAct['choices'][number]['warpPalette']) => {
    setChoice(act.id, optionId)
    if (!omega) setPalette(warpPalette)
    audio.pluck()
    useUniverse.getState().toast(`${act.code} · ${t(lang, 'choice_confirmed')}`, 'ok')
  }

  const handleIntegrate = (idx: number) => {
    const st = useUniverse.getState()
    if (st.pentada[idx]) return
    st.integrate(idx)
    audio.pluck()
    st.toast(`${PENTADA_NAMES[idx]} · ${t(lang, 'integrated')}`, 'ok')
  }

  const completedCount = CHRONICLE_ACTS.filter((a) => Boolean(choices[a.id])).length
  const verdict = resolveEpilogueVerdict(choices)
  const extendedCoda = EPILOGUE_EXTENDED_CODAS[verdict.id] ?? EPILOGUE_EXTENDED_CODAS.alchemist

  return (
    <div
      className="chapter-copy narrative-stage"
      data-tone={act.tone}
      style={{
        opacity: act.actIndex === 0 ? 1 : 0,
        transform: act.actIndex === 0 ? 'none' : 'translateY(32px)',
        transition: 'opacity 0.85s ease, transform 0.85s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Top Archival Telemetry Bar */}
      <div className="act-telemetry-bar">
        <span style={{ color: chapter === act.actIndex ? 'var(--gold-bright)' : 'var(--ember)' }}>
          {pickText(act.kicker, lang)}
        </span>
        <span>
          {act.coordinates} · <strong>{act.code}</strong>
        </span>
      </div>

      {/* Hero Title + Epigraph Split */}
      <div className="act-hero-grid">
        <div>
          {act.actIndex === 0 ? (
            <h1 className="act-display-title" data-tone={act.tone}>
              {pickText(act.title, lang)}
            </h1>
          ) : (
            <h2 className="act-display-title" data-tone={act.tone}>
              {pickText(act.title, lang)}
            </h2>
          )}
          <p className="act-subtitle">{pickText(act.subtitle, lang)}</p>
        </div>

        <blockquote className="act-epigraph">
          {pickText(act.epigraph, lang)}
          <cite className="act-epigraph-cite">{act.epigraphCite}</cite>
        </blockquote>
      </div>

      {/* Multi-Scene Selector Tabs */}
      <div className="scene-rail" role="tablist" aria-label={pickText(act.title, lang)}>
        {act.scenes.map((sc, idx) => (
          <button
            key={sc.id}
            type="button"
            role="tab"
            aria-selected={idx === sceneIdx}
            onClick={() => {
              setSceneIdx(idx)
              audio.pluck()
            }}
            className="scene-tab"
          >
            <span style={{ color: idx === sceneIdx ? 'var(--gold-bright)' : 'var(--ash)' }}>
              0{idx + 1}
            </span>
            <span>{pickText(sc.title, lang)}</span>
          </button>
        ))}
      </div>

      {/* 70 / 30 Editorial Split Reading Column */}
      <div className="editorial-split">
        <div className="editorial-prose-col">
          <div className="editorial-scene-head">
            <h3 className="editorial-scene-title">{pickText(activeScene.title, lang)}</h3>
            <span className="editorial-scene-meta">
              {activeScene.timestamp} · {activeScene.location}
            </span>
          </div>

          {activeScene.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className={idx === 0 ? 'editorial-paragraph editorial-dropcap' : 'editorial-paragraph'}
            >
              {pickText(p, lang)}
            </p>
          ))}

          {activeScene.verseCoda && (
            <div className="scene-verse-plate">
              <span className="scene-verse-label">VERSO DE CÂMARA · {activeScene.indexLabel}</span>
              <pre className="scene-verse-text">{pickText(activeScene.verseCoda, lang)}</pre>
            </div>
          )}

          {/* Dramatic Polyphonic Dialogue Ledger */}
          <div className="dialogue-ledger">
            <span className="margin-label">{t(lang, 'dialogue_title')}</span>
            {activeScene.dialogue.map((turn, idx) => (
              <div key={idx} className="dialogue-line">
                <span className="dialogue-speaker" style={{ color: turn.color }}>
                  {turn.speaker}
                </span>
                <p className="dialogue-utterance">“{pickText(turn.line, lang)}”</p>
              </div>
            ))}
          </div>
        </div>

        {/* Archival Margin Column */}
        <aside className="editorial-margin-col">
          <div className="margin-ledger">
            <span className="margin-label">{t(lang, 'margin_telemetry')}</span>
            <p className="margin-value">{pickText(activeScene.marginNote, lang)}</p>
          </div>

          <div className="margin-ledger">
            <span className="margin-label">{t(lang, 'margin_cue')}</span>
            <p className="mono" style={{ fontSize: 12, color: 'var(--signal)', lineHeight: 1.55 }}>
              {activeScene.sonicCue}
            </p>
          </div>

          {directorNote && (
            <div className="margin-ledger">
              <span className="margin-label">ATMÓSFERA · {directorNote.crossRefCode}</span>
              <p className="margin-value">{pickText(directorNote.sensoryDetail, lang)}</p>
              <p
                className="serif-display"
                style={{ fontSize: 17, fontStyle: 'italic', color: 'var(--gold-pale)', lineHeight: 1.45, marginTop: 4 }}
              >
                «{pickText(directorNote.directorReflection, lang)}»
              </p>
            </div>
          )}

          {sensoryFolio && (
            <div className="margin-ledger">
              <span className="margin-label">
                RELIQUIA DE SALA · {sensoryFolio.ambientKelvin}
              </span>
              <p className="mono" style={{ fontSize: 11, color: 'var(--gold-bright)', lineHeight: 1.5 }}>
                {sensoryFolio.acousticFloorDb}
              </p>
              <p className="margin-value" style={{ fontWeight: 600, color: 'var(--bone)' }}>
                {pickText(sensoryFolio.memoryArtifact, lang)}
              </p>
              <p className="margin-value" style={{ marginTop: 4 }}>
                {pickText(sensoryFolio.chamberEssay, lang)}
              </p>
            </div>
          )}

          {act.actIndex === 0 && (
            <div className="margin-ledger">
              <span className="margin-label">AXIOM · MANIFESTO</span>
              <p className="mono" style={{ fontSize: 12, color: 'var(--gold-pale)', lineHeight: 1.6 }}>
                {pickText(MANIFESTO_AXIOM, lang)}
              </p>
              <p className="mono" style={{ fontSize: 11, color: 'var(--ash)' }}>
                {t(lang, 'quote_universe')}
              </p>
            </div>
          )}

          {act.actIndex === 1 && (
            <div className="margin-ledger">
              <span className="margin-label">0xJUDAS · KEY SEQUENCE</span>
              <p className="mono" style={{ fontSize: 16, letterSpacing: '0.26em', color: 'var(--signal)' }}>
                {GLYPHS[GLYPH_ORDER[0]]} {GLYPHS[GLYPH_ORDER[1]]} {GLYPHS[GLYPH_ORDER[2]]}{' '}
                {GLYPHS[GLYPH_ORDER[3]]} {GLYPHS[GLYPH_ORDER[4]]}
              </p>
            </div>
          )}
        </aside>
      </div>

      {/* Interactive Sovereign Choice Matrix */}
      <div className="choice-section">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span className="margin-label">{pickText(act.choicePrompt, lang)}</span>
          {chosenOption && (
            <span className="mono" style={{ fontSize: 11, color: 'var(--ok)' }}>
              {pickText(chosenOption.resonance, lang)}
            </span>
          )}
        </div>

        <div className="choice-grid">
          {act.choices.map((opt) => {
            const active = chosenId === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                className="choice-btn"
                data-active={active}
                onClick={() => handleChoose(opt.id, opt.warpPalette)}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span style={{ fontWeight: 700, fontSize: 14.5, color: active ? 'var(--gold-bright)' : 'var(--bone)' }}>
                    {pickText(opt.title, lang)}
                  </span>
                  <span className="mono" style={{ fontSize: 12, color: active ? 'var(--ok)' : 'var(--ash)' }}>
                    {active ? '◆' : '◇'}
                  </span>
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.55, color: 'var(--ash)' }}>
                  {pickText(opt.stance, lang)}
                </p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Act IV Special Interactive Console: Pentada Archetypes + Epilogue Verdict */}
      {act.actIndex === 3 && (
        <>
          <div
            style={{
              marginTop: 28,
              padding: '20px 22px',
              borderRadius: 12,
              background: 'rgba(8, 4, 10, 0.78)',
              border: `1px solid ${omega ? 'var(--signal)' : 'var(--line-gold)'}`,
            }}
          >
            <div
              className="mono"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 6,
                fontSize: 11,
                letterSpacing: '0.2em',
              }}
            >
              <span style={{ color: omega ? 'var(--signal)' : 'var(--gold-bright)' }}>
                {t(lang, 'pentada')} · {pentada.filter(Boolean).length}/5
              </span>
              {omega && <span style={{ color: 'var(--ok)' }}>{t(lang, 'omega')} · ONLINE</span>}
            </div>
            <p className="mono" style={{ fontSize: 11.5, color: 'var(--ash)', marginBottom: 16 }}>
              {t(lang, 'pentada_hint')}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
                gap: 10,
              }}
            >
              {ARCHETYPES.map((arc, idx) => {
                const lit = pentada[idx]
                return (
                  <button
                    key={arc.id}
                    type="button"
                    onClick={() => handleIntegrate(idx)}
                    disabled={lit}
                    style={{
                      textAlign: 'left',
                      padding: '13px 14px',
                      borderRadius: 8,
                      border: `1px solid ${lit ? 'var(--ok)' : 'rgba(255,255,255,0.1)'}`,
                      background: lit ? 'rgba(61, 220, 132, 0.09)' : 'var(--abyss)',
                      display: 'grid',
                      gap: 5,
                    }}
                  >
                    <div
                      className="mono"
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 11,
                        color: lit ? 'var(--ok)' : arc.color,
                        letterSpacing: '0.08em',
                      }}
                    >
                      <span>
                        {arc.glyph} {pickText(arc.role, lang)}
                      </span>
                      <span>{arc.frequency}</span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--bone)' }}>
                      {arc.name} {lit ? '◆' : '◇'}
                    </div>
                    <p style={{ fontSize: 12.5, lineHeight: 1.5, color: 'var(--ash)' }}>
                      {pickText(arc.thesis, lang)}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="epilogue-seal">
            <div
              className="mono"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: 8,
                fontSize: 11,
                letterSpacing: '0.16em',
                color: 'var(--ok)',
              }}
            >
              <span>{t(lang, 'epilogue_k')}</span>
              <span>{completedCount}/4 ACTOS SELLADOS</span>
            </div>
            <h4 className="serif-display" style={{ fontSize: 28, fontWeight: 600, color: 'var(--gold-bright)' }}>
              {pickText(verdict.title, lang)}
            </h4>
            <p style={{ fontSize: 14.5, lineHeight: 1.72, color: 'var(--bone)' }}>
              {completedCount === 4 ? pickText(verdict.manifesto, lang) : t(lang, 'epilogue_pending')}
            </p>
            {completedCount === 4 && extendedCoda && (
              <>
                {extendedCoda.extendedParagraphs.map((para, i) => (
                  <p key={i} style={{ fontSize: 14, lineHeight: 1.72, color: 'rgba(244, 236, 230, 0.88)' }}>
                    {pickText(para, lang)}
                  </p>
                ))}
                <p className="mono" style={{ fontSize: 11.5, letterSpacing: '0.12em', color: 'var(--signal)' }}>
                  {extendedCoda.archivalSeal} · {pickText(extendedCoda.oathPrompt, lang)}
                </p>
              </>
            )}
            <p className="serif-display" style={{ fontSize: 18, fontStyle: 'italic', color: 'var(--gold-pale)' }}>
              {pickText(verdict.closingAxiom, lang)}
            </p>
          </div>
        </>
      )}
    </div>
  )
}
