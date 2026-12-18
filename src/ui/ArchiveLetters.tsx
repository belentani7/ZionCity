import { useState } from 'react'
import { ARCHIVE_LETTERS } from '../data/letters_archive'
import { LETTER_MARGINALIA_MAP } from '../data/letters_marginalia'
import { GALAXIES_50 } from '../data/galaxies50'
import { pickText } from '../data/belentani'
import { useUniverse } from '../state/universe'
import { t } from '../i18n'
import { audio } from '../audio/engine'

export function ArchiveLetters() {
  const lang = useUniverse((s) => s.lang)
  const warpToGalaxy = useUniverse((s) => s.warpToGalaxy)
  const [selectedId, setSelectedId] = useState(ARCHIVE_LETTERS[0].id)

  const letter = ARCHIVE_LETTERS.find((l) => l.id === selectedId) || ARCHIVE_LETTERS[0]
  const letterMargin = LETTER_MARGINALIA_MAP[letter.id]
  const targetGalaxy = GALAXIES_50.find((g) => g.code === letter.galaxiesRef)

  const handleWarpFromLetter = () => {
    if (!targetGalaxy) return
    warpToGalaxy(targetGalaxy.sigIndex, targetGalaxy.stationIndex, targetGalaxy.preset)
    audio.stinger(targetGalaxy.stationIndex % 4)
    useUniverse.getState().toast(`${targetGalaxy.code} · ${pickText(targetGalaxy.title, lang)}`, 'ok')
  }

  const handlePlayLetterTheme = async () => {
    await audio.playMotif(letter.motif)
    useUniverse.getState().setAudio(true, true)
    useUniverse.getState().toast(`${letter.number} · 432 Hz`, 'info')
  }

  return (
    <section
      id="epistles"
      className="chapter-section"
      style={{
        minHeight: '95vh',
        display: 'grid',
        placeItems: 'center',
        padding: '64px 6vw',
        scrollMarginTop: 'var(--nav-h)',
        pointerEvents: 'auto',
      }}
    >
      <div className="narrative-stage" data-tone="redemption">
        <div className="act-telemetry-bar">
          <span style={{ color: 'var(--gold-bright)' }}>
            ARCHIVO EPISTOLAR · 2011–2026
          </span>
          <span>
            SÃO PAULO ↔ BARCELONA · <strong>{letter.dateCode}</strong>
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 8,
            marginBottom: 24,
          }}
        >
          {ARCHIVE_LETTERS.map((item) => {
            const active = item.id === letter.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id)
                  audio.pluck()
                }}
                className="codex-cell"
                data-active={active}
              >
                <div
                  className="mono"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 10,
                    color: active ? 'var(--gold-bright)' : 'var(--ember)',
                  }}
                >
                  <span>{item.number}</span>
                  <span>{item.galaxiesRef}</span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--bone)', lineHeight: 1.35 }}>
                  {pickText(item.title, lang)}
                </div>
              </button>
            )
          })}
        </div>

        <div className="editorial-split">
          <article className="editorial-prose-col">
            <div className="editorial-scene-head">
              <h3 className="serif-display" style={{ fontSize: 'clamp(26px, 3vw, 38px)', fontWeight: 600, color: 'var(--gold-bright)' }}>
                {pickText(letter.title, lang)}
              </h3>
              <span className="editorial-scene-meta">
                {letter.origin} → {letter.destination}
              </span>
            </div>

            <blockquote className="act-epigraph">
              {pickText(letter.epigraph, lang)}
            </blockquote>

            {letter.body.map((para, idx) => (
              <p
                key={idx}
                className={idx === 0 ? 'editorial-paragraph editorial-dropcap' : 'editorial-paragraph'}
              >
                {pickText(para, lang)}
              </p>
            ))}

            <p className="serif-display" style={{ fontSize: 20, fontStyle: 'italic', color: 'var(--gold-pale)', paddingTop: 6 }}>
              — {pickText(letter.postscript, lang)}
            </p>
          </article>

          <aside className="editorial-margin-col">
            <div className="margin-ledger">
              <span className="margin-label">{t(lang, 'codex_coords')}</span>
              <p className="mono" style={{ fontSize: 12, color: 'var(--signal)' }}>
                {letter.galaxiesRef} · {letter.dateCode}
              </p>
              {targetGalaxy && (
                <p style={{ fontSize: 13, color: 'var(--ash)', lineHeight: 1.55 }}>
                  {pickText(targetGalaxy.title, lang)}
                </p>
              )}
            </div>

            {letterMargin && (
              <div className="margin-ledger">
                <span className="margin-label">
                  {letterMargin.sealAlloy} · {letterMargin.frequencyStampHz}
                </span>
                <p className="margin-value">{pickText(letterMargin.envelopeMaterial, lang)}</p>
                <p
                  className="serif-display"
                  style={{ fontSize: 17, fontStyle: 'italic', color: 'var(--gold-pale)', lineHeight: 1.45, marginTop: 6 }}
                >
                  «{pickText(letterMargin.postscriptReply, lang)}»
                </p>
              </div>
            )}

            <div style={{ display: 'grid', gap: 10 }}>
              <button
                type="button"
                onClick={handleWarpFromLetter}
                className="mono whitespace-nowrap"
                style={{
                  padding: '10px 14px',
                  borderRadius: 8,
                  fontSize: 11,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  border: '1px solid var(--gold)',
                  color: 'var(--gold-bright)',
                  background: 'rgba(212, 175, 55, 0.14)',
                }}
              >
                {t(lang, 'codex_warp')} ({letter.galaxiesRef})
              </button>

              <button
                type="button"
                onClick={handlePlayLetterTheme}
                className="mono whitespace-nowrap"
                style={{
                  padding: '10px 14px',
                  borderRadius: 8,
                  fontSize: 11,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  border: '1px solid var(--line)',
                  color: 'var(--signal)',
                  background: 'rgba(55, 224, 255, 0.08)',
                }}
              >
                {t(lang, 'play_synth')} · 432 Hz
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
