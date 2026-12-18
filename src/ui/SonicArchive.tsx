import { useEffect, useRef, useState } from 'react'
import { DISCOGRAPHY, pickText, type TrackData } from '../data/belentani'
import { useUniverse, type StemKey } from '../state/universe'
import { t } from '../i18n'
import { audio, MOTIF_KEYS } from '../audio/engine'
import { STEM_GUIDE_SPECS, HARMONIC_RATIO_TABLE } from '../data/acoustic_stems_guide'
import { LibrettoViewer } from './LibrettoViewer'

const STEM_LABELS: { key: StemKey; i18nKey: string }[] = [
  { key: 'sub', i18nKey: 'stem_sub' },
  { key: 'pad', i18nKey: 'stem_pad' },
  { key: 'rhythm', i18nKey: 'stem_rhythm' },
  { key: 'lead', i18nKey: 'stem_lead' },
]

export function SonicArchive() {
  const lang = useUniverse((s) => s.lang)
  const audioEnabled = useUniverse((s) => s.audioEnabled)
  const tuningHz = useUniverse((s) => s.tuningHz)
  const setTuningHz = useUniverse((s) => s.setTuningHz)
  const stems = useUniverse((s) => s.stems)
  const toggleStem = useUniverse((s) => s.toggleStem)

  const [activeTrack, setActiveTrack] = useState<string | null>(null)
  const [activeKeyIdx, setActiveKeyIdx] = useState<number | null>(null)
  const specRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!audioEnabled) setActiveTrack(null)
  }, [audioEnabled])

  useEffect(() => {
    const canvas = specRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const drawBins = (bins: Uint8Array) => {
      const w = canvas.width
      const h = canvas.height
      const count = Math.min(48, bins.length)
      ctx.clearRect(0, 0, w, h)
      const barW = w / count
      for (let i = 0; i < count; i++) {
        const val = bins[i] / 255
        const bh = Math.max(2, val * (h - 6))
        ctx.fillStyle = i % 4 === 0 ? '#ffd700' : i % 3 === 0 ? '#37e0ff' : '#e01e37'
        ctx.globalAlpha = 0.28 + val * 0.72
        ctx.fillRect(i * barW + 1, h - bh, Math.max(2, barW - 2), bh)
      }
      ctx.globalAlpha = 1
    }

    audio.setSpectrumListener(drawBins)
    return () => audio.setSpectrumListener(null)
  }, [])

  const togglePlay = async (track: TrackData) => {
    if (activeTrack === track.id) {
      audio.stopMotif()
      setActiveTrack(null)
      return
    }
    audio.setTuningHz(tuningHz)
    await audio.playMotif(track.motif)
    useUniverse.getState().setAudio(true, true)
    setActiveTrack(track.id)
    useUniverse.getState().toast(`${track.title} · ${track.keyNote}`, 'info')
  }

  const handleTuning = async (hz: 432 | 440) => {
    if (!audio.started) await audio.start()
    setTuningHz(hz)
    audio.setTuningHz(hz)
    useUniverse.getState().setAudio(true, true)
    useUniverse.getState().toast(`A4 = ${hz} Hz`, 'ok')
  }

  const handleStem = (key: StemKey) => {
    const nextVal = !stems[key]
    toggleStem(key)
    audio.setStemEnabled(key, nextVal)
  }

  const handlePlayKey = async (idx: number) => {
    setActiveKeyIdx(idx)
    audio.setTuningHz(tuningHz)
    await audio.triggerMotifKey(idx)
    useUniverse.getState().setAudio(true, true)
    setTimeout(() => setActiveKeyIdx((curr) => (curr === idx ? null : curr)), 260)
  }

  return (
    <section
      id="sonic"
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
      <div style={{ width: '100%', maxWidth: 1060 }}>
        {/* Header Row + Live Audio Spectrum */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 16,
            marginBottom: 18,
          }}
        >
          <div>
            <p
              className="mono"
              style={{
                fontSize: 12,
                letterSpacing: '0.28em',
                color: 'var(--blood)',
                marginBottom: 8,
                textTransform: 'uppercase',
              }}
            >
              {t(lang, 'sonic_k')}
            </p>
            <h2
              className="serif-display"
              style={{
                fontSize: 'clamp(34px, 5vw, 60px)',
                fontWeight: 600,
                lineHeight: 1.0,
                background: 'var(--grad-blood)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              {t(lang, 'sonic_t')}
            </h2>
          </div>

          <canvas
            ref={specRef}
            width={280}
            height={48}
            aria-label="Live audio spectrum"
            className="chrome-panel"
            style={{ borderRadius: 8, padding: 4, width: 280, height: 48 }}
          />
        </div>

        <p style={{ fontSize: 15.5, lineHeight: 1.7, color: 'var(--ash)', marginBottom: 24, maxWidth: '68ch' }}>
          {t(lang, 'sonic_sub')}
        </p>

        {/* 4-Stem Multi-Track Console + 432Hz/440Hz A/B Reference + Playable Motivo Keyboard */}
        <div className="chrome-panel" style={{ padding: 20, borderRadius: 14, marginBottom: 22, display: 'grid', gap: 14 }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <span className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: 'var(--gold-bright)', textTransform: 'uppercase' }}>
              {t(lang, 'stems_title')}
            </span>

            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                onClick={() => handleTuning(432)}
                className="stem-toggle"
                data-on={tuningHz === 432}
              >
                {t(lang, 'tuning_432')}
              </button>
              <button
                type="button"
                onClick={() => handleTuning(440)}
                className="stem-toggle"
                data-on={tuningHz === 440}
              >
                {t(lang, 'tuning_440')}
              </button>
            </div>
          </div>

          <div className="stems-row">
            {STEM_LABELS.map((item) => {
              const on = stems[item.key]
              return (
                <button
                  key={item.key}
                  type="button"
                  className="stem-toggle"
                  data-on={on}
                  onClick={() => handleStem(item.key)}
                >
                  <span>{on ? '●' : '○'}</span>
                  <span>{t(lang, item.i18nKey)}</span>
                </button>
              )
            })}
          </div>

          <div style={{ paddingTop: 10, borderTop: '1px solid var(--line-hairline)' }}>
            <span className="mono" style={{ fontSize: 11, letterSpacing: '0.16em', color: 'var(--ash)', textTransform: 'uppercase' }}>
              {t(lang, 'piano_title')} · A4 = {tuningHz} Hz
            </span>
            <div className="piano-strip">
              {MOTIF_KEYS.map((k, idx) => {
                const pressed = activeKeyIdx === idx
                const hz = (k.baseHz * (tuningHz === 432 ? 432 / 440 : 1)).toFixed(1)
                return (
                  <button
                    key={`${k.degree}-${idx}`}
                    type="button"
                    className="piano-key"
                    onClick={() => handlePlayKey(idx)}
                    style={{
                      borderColor: pressed ? 'var(--gold-bright)' : undefined,
                      background: pressed ? 'rgba(212, 175, 55, 0.22)' : undefined,
                    }}
                  >
                    <span className="mono" style={{ fontSize: 13, fontWeight: 700, color: 'var(--gold-bright)' }}>
                      {k.degree}
                    </span>
                    <span className="mono" style={{ fontSize: 11, color: 'var(--bone)' }}>
                      {k.note}
                    </span>
                    <span className="mono" style={{ fontSize: 10, color: 'var(--ash)' }}>
                      {hz} Hz
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="studio-guide-grid">
            {STEM_GUIDE_SPECS.map((spec) => {
              const isOn = stems[spec.key]
              return (
                <button
                  key={spec.key}
                  type="button"
                  onClick={() => handleStem(spec.key)}
                  className="stem-spec-card"
                  data-on={isOn}
                >
                  <div className="stem-spec-head">
                    <span style={{ color: isOn ? 'var(--signal)' : 'var(--ash)' }}>
                      {isOn ? '●' : '○'} {spec.code}
                    </span>
                    <span style={{ color: 'var(--gold)' }}>{spec.bandHz}</span>
                  </div>
                  <strong style={{ fontSize: 13.5, color: 'var(--bone)' }}>
                    {pickText(spec.title, lang)}
                  </strong>
                  <p style={{ fontSize: 12.2, lineHeight: 1.5, color: 'var(--ash)', margin: 0 }}>
                    {pickText(spec.architectureNote, lang)}
                  </p>
                  <span className="stem-spec-chain">{spec.signalChain}</span>
                </button>
              )
            })}
          </div>

          <div className="harmonic-table-wrap">
            <table className="harmonic-ratio-table">
              <thead>
                <tr>
                  <th>Degree</th>
                  <th>Note</th>
                  <th>432 Hz</th>
                  <th>440 Hz</th>
                  <th>Δ Cents</th>
                  <th>Acoustic Role</th>
                </tr>
              </thead>
              <tbody>
                {HARMONIC_RATIO_TABLE.map((row) => {
                  const rowActive = activeKeyIdx === row.motifKeyIndex
                  return (
                    <tr
                      key={row.id}
                      data-active={rowActive}
                      onClick={() => handlePlayKey(row.motifKeyIndex)}
                    >
                      <td className="mono" style={{ color: 'var(--gold-bright)', fontWeight: 700 }}>
                        {row.degree}
                      </td>
                      <td className="mono">{row.noteName}</td>
                      <td
                        className="mono"
                        style={{ color: tuningHz === 432 ? 'var(--signal)' : 'var(--bone)' }}
                      >
                        {row.hz432.toFixed(2)} Hz
                      </td>
                      <td
                        className="mono"
                        style={{ color: tuningHz === 440 ? 'var(--signal)' : 'var(--ash)' }}
                      >
                        {row.hz440.toFixed(2)} Hz
                      </td>
                      <td className="mono" style={{ color: 'var(--crimson-bright)' }}>
                        {row.centsDelta}
                      </td>
                      <td style={{ fontSize: 12.2, color: 'var(--ash)' }}>
                        {pickText(row.physicalNote, lang)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Discography Grid with Chord Progressions, Liner Notes & Verse Theses */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 16,
          }}
        >
          {DISCOGRAPHY.map((track) => {
            const playing = activeTrack === track.id
            return (
              <article
                key={track.id}
                className="chrome-panel"
                style={{
                  padding: 20,
                  borderRadius: 12,
                  borderColor: playing ? 'var(--signal)' : 'var(--line)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <div
                  className="mono"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: 10.5,
                    color: playing ? 'var(--signal)' : 'var(--ash)',
                    letterSpacing: '0.1em',
                  }}
                >
                  <span>{track.era}</span>
                  <span>
                    {track.year} · {track.bpm} BPM
                  </span>
                </div>

                <h3 className="serif-display" style={{ fontSize: 24, fontWeight: 600, color: 'var(--bone)' }}>
                  {track.title}
                </h3>

                <p className="serif-display" style={{ fontSize: 17, fontStyle: 'italic', color: 'var(--gold-pale)', lineHeight: 1.45 }}>
                  {pickText(track.verse, lang)}
                </p>

                <p style={{ fontSize: 13.5, lineHeight: 1.62, color: 'var(--ash)' }}>
                  {pickText(track.description, lang)}
                </p>

                <p style={{ fontSize: 12.5, lineHeight: 1.55, color: 'rgba(244, 236, 230, 0.78)', flex: 1 }}>
                  {pickText(track.linerNotes, lang)}
                </p>

                <div className="mono" style={{ fontSize: 10.5, color: 'var(--signal)', lineHeight: 1.5 }}>
                  {track.chordProgression}
                  <div style={{ color: 'var(--ash)', marginTop: 2 }}>{track.stemProfile}</div>
                </div>

                <div
                  className="mono"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    paddingTop: 10,
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => togglePlay(track)}
                    className="whitespace-nowrap"
                    style={{
                      padding: '8px 14px',
                      fontSize: 10.5,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      borderRadius: 6,
                      border: `1px solid ${playing ? 'var(--signal)' : 'var(--gold)'}`,
                      color: playing ? 'var(--signal)' : 'var(--gold-bright)',
                      background: playing ? 'rgba(55, 224, 255, 0.1)' : 'var(--abyss)',
                    }}
                  >
                    {playing ? t(lang, 'stop_synth') : t(lang, 'play_synth')}
                  </button>

                  <div style={{ display: 'flex', gap: 10, fontSize: 11 }}>
                    {track.platforms.map((p) => (
                      <a
                        key={p.label}
                        href={p.href}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: 'var(--bone)', opacity: 0.85 }}
                      >
                        {p.label} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <LibrettoViewer />
      </div>
    </section>
  )
}
