import { useMemo, useState } from 'react'
import { LEXICON_CATEGORIES, UNIVERSE_LEXICON, type LexiconCategory } from '../data/lexicon'
import { getGalaxyEntry } from '../data/galaxies50'
import { pickText } from '../data/belentani'
import { useUniverse } from '../state/universe'
import { t } from '../i18n'
import { audio } from '../audio/engine'

export function UniverseLexicon() {
  const lang = useUniverse((s) => s.lang)
  const warpToGalaxy = useUniverse((s) => s.warpToGalaxy)
  const [category, setCategory] = useState<LexiconCategory | 'all'>('all')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(UNIVERSE_LEXICON[0].id)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return UNIVERSE_LEXICON.filter((entry) => {
      if (category !== 'all' && entry.category !== category) return false
      if (!q) return true
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.shaderOrAudioSpec.toLowerCase().includes(q) ||
        pickText(entry.definition, lang).toLowerCase().includes(q)
      )
    })
  }, [category, query, lang])

  const activeEntry =
    filtered.find((e) => e.id === selectedId) ??
    filtered[0] ??
    UNIVERSE_LEXICON.find((e) => e.id === selectedId) ??
    UNIVERSE_LEXICON[0]

  const catLabel = (cat: LexiconCategory | 'all') => t(lang, `lexicon_cat_${cat}`)

  const handleTriggerMotif = async () => {
    await audio.playMotif(activeEntry.motifCue)
    useUniverse.getState().setAudio(true, true)
    useUniverse.getState().toast(`${activeEntry.term} · ${activeEntry.shaderOrAudioSpec}`, 'info')
  }

  const handleWarp = () => {
    const galaxy = getGalaxyEntry(activeEntry.relatedSigIndex, activeEntry.relatedStationIndex)
    warpToGalaxy(galaxy.sigIndex, galaxy.stationIndex, galaxy.preset)
    audio.stinger(galaxy.stationIndex % 4)
    useUniverse.getState().toast(`${galaxy.code} · ${pickText(galaxy.title, lang)}`, 'ok')
  }

  return (
    <div className="lexicon-shell">
      <div className="lexicon-toolbar">
        <div>
          <p className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: 'var(--gold)', textTransform: 'uppercase' }}>
            CÁNON ENCICLOPÉDICO · 24 AXIOMAS
          </p>
          <h3 className="serif-display" style={{ fontSize: 28, fontWeight: 600, color: 'var(--bone)', marginTop: 2 }}>
            {t(lang, 'lexicon_title')}
          </h3>
          <p style={{ fontSize: 13.5, color: 'var(--ash)', marginTop: 4, maxWidth: '64ch' }}>
            {t(lang, 'lexicon_sub')}
          </p>
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(lang, 'lexicon_search')}
          aria-label={t(lang, 'lexicon_search')}
          className="lexicon-search"
        />
      </div>

      <div className="lexicon-tabs">
        <button
          type="button"
          className="stem-toggle"
          data-on={category === 'all'}
          onClick={() => setCategory('all')}
        >
          {catLabel('all')}
        </button>
        {LEXICON_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className="stem-toggle"
            data-on={category === cat}
            onClick={() => setCategory(cat)}
          >
            {catLabel(cat)}
          </button>
        ))}
      </div>

      <div className="lexicon-grid">
        {filtered.map((item) => {
          const isSelected = item.id === activeEntry.id
          return (
            <button
              key={item.id}
              type="button"
              className="lexicon-card"
              data-selected={isSelected}
              onClick={() => {
                setSelectedId(item.id)
                audio.pluck()
              }}
            >
              <div className="lexicon-card-head">
                <span>
                  {item.glyph} · {catLabel(item.category)}
                </span>
                <span style={{ color: 'var(--gold)' }}>{item.relatedGalaxyCode}</span>
              </div>
              <div className="lexicon-card-term">{item.term}</div>
            </button>
          )
        })}
      </div>

      <div className="lexicon-inspector">
        <div className="lexicon-inspector-head">
          <div>
            <span className="mono" style={{ fontSize: 10.5, letterSpacing: '0.16em', color: 'var(--signal)' }}>
              {activeEntry.glyph} · {catLabel(activeEntry.category)} · {pickText(activeEntry.etymology, lang)}
            </span>
            <h4 className="serif-display" style={{ fontSize: 30, fontWeight: 600, color: 'var(--gold-bright)', marginTop: 4 }}>
              {activeEntry.term}
            </h4>
          </div>

          <span className="mono" style={{ fontSize: 11, color: 'var(--ash)' }}>
            {activeEntry.shaderOrAudioSpec}
          </span>
        </div>

        <p style={{ fontSize: 15, lineHeight: 1.72, color: 'var(--bone)' }}>
          {pickText(activeEntry.definition, lang)}
        </p>

        <blockquote className="lexicon-artist-quote" style={{ margin: 0 }}>
          {pickText(activeEntry.artistNote, lang)}
        </blockquote>

        <div className="lexicon-actions">
          <button
            type="button"
            className="lexicon-action-btn"
            data-variant="signal"
            onClick={handleTriggerMotif}
          >
            {t(lang, 'lexicon_play')} · {activeEntry.motifCue}
          </button>

          <button
            type="button"
            className="lexicon-action-btn"
            onClick={handleWarp}
          >
            {t(lang, 'lexicon_warp')} · {activeEntry.relatedGalaxyCode}
          </button>
        </div>
      </div>
    </div>
  )
}
