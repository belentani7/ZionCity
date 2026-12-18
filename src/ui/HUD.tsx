import { useEffect } from 'react'
import { useUniverse, type Lang } from '../state/universe'
import { LANGS, t } from '../i18n'
import { audio } from '../audio/engine'

const NAV = [
  { key: 'signal', target: 'ch-0' },
  { key: 'traicion', target: 'ch-1' },
  { key: 'divida', target: 'ch-2' },
  { key: 'sonic', target: 'sonic' },
  { key: 'redencion', target: 'ch-3' },
]

export function HUD() {
  const lang = useUniverse((s) => s.lang)
  const chapter = useUniverse((s) => s.chapter)
  const progress = useUniverse((s) => s.progress)
  const audioEnabled = useUniverse((s) => s.audioEnabled)
  const audioStarted = useUniverse((s) => s.audioStarted)
  const omega = useUniverse((s) => s.omega)
  const deckOpen = useUniverse((s) => s.deckOpen)
  const setLang = useUniverse((s) => s.setLang)
  const setEdition = useUniverse((s) => s.setEdition)
  const setAudio = useUniverse((s) => s.setAudio)
  const setDeckOpen = useUniverse((s) => s.setDeckOpen)

  useEffect(() => {
    const boot = () => {
      if (useUniverse.getState().audioEnabled) {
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

  useEffect(() => {
    if (audioStarted) audio.stinger(chapter)
  }, [chapter, audioStarted])

  useEffect(() => {
    if (omega && audioStarted) audio.omega()
  }, [omega, audioStarted])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        (e.key === 'h' || e.key === 'H') &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement)
      ) {
        useUniverse.getState().setDeckOpen(!useUniverse.getState().deckOpen)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const toggleSound = async () => {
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

  const jump = (targetId: string) => {
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
  }

  const soundLabel = !audioStarted
    ? t(lang, 'sound_start')
    : audioEnabled
      ? t(lang, 'sound_on')
      : t(lang, 'sound_off')

  return (
    <header
      className="mono px-3 sm:px-5"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 'var(--nav-h)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10,
        background:
          'linear-gradient(180deg, rgba(7, 4, 10, 0.94) 0%, rgba(18, 8, 18, 0.86) 100%)',
        borderBottom: '1px solid var(--line)',
      }}
    >
      {/* Zone 1: Single-line Brand Wordmark */}
      <button
        type="button"
        onClick={() => jump('ch-0')}
        className="whitespace-nowrap shrink-0 tracking-[0.16em] sm:tracking-[0.28em] text-[13px] sm:text-[14px]"
        style={{
          fontWeight: 800,
          background: omega ? 'var(--grad-signal)' : 'var(--grad-blood)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
        }}
      >
        BELENTANI{omega ? ' · OMEGA' : ''}
      </button>

      {/* Zone 2: 5 Clean Single-Line Navigation Links */}
      <nav className="hidden md:flex items-center gap-4" aria-label="chapters">
        {NAV.map((item) => {
          const isCh = item.target.startsWith('ch-')
          const chIndex = isCh ? Number(item.target.slice(3)) : -1
          const active = isCh && chapter === chIndex
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => jump(item.target)}
              aria-current={active ? 'page' : undefined}
              className="whitespace-nowrap shrink-0"
              style={{
                padding: '6px 8px',
                fontSize: 11,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: active ? 'var(--gold-bright)' : 'var(--ash)',
                borderBottom: active ? '2px solid var(--gold)' : '2px solid transparent',
                transition: 'color 0.2s ease, border-color 0.2s ease',
              }}
            >
              {t(lang, `nav_${item.key}`)}
            </button>
          )
        })}
      </nav>

      {/* Zone 3: Language + Master Sound Mute + Deck Toggle */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value as Lang)}
          aria-label="language"
          className="px-1.5 sm:px-2 text-[11px]"
          style={{
            background: 'var(--abyss)',
            border: '1px solid var(--line)',
            borderRadius: 6,
            paddingTop: 6,
            paddingBottom: 6,
            letterSpacing: '0.06em',
            minHeight: 34,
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
          onClick={toggleSound}
          aria-pressed={audioEnabled && audioStarted}
          className="whitespace-nowrap shrink-0 px-2 sm:px-3 text-[11px]"
          style={{
            paddingTop: 6,
            paddingBottom: 6,
            minHeight: 34,
            letterSpacing: '0.1em',
            borderRadius: 6,
            border: `1px solid ${audioEnabled && audioStarted ? 'var(--ok)' : 'var(--line)'}`,
            color: audioEnabled && audioStarted ? 'var(--ok)' : 'var(--bone)',
            background: 'var(--abyss)',
          }}
        >
          {soundLabel}
        </button>

        <button
          type="button"
          onClick={() => setEdition('omega_blood')}
          className="whitespace-nowrap shrink-0 px-2 sm:px-3 text-[11px]"
          style={{
            paddingTop: 6,
            paddingBottom: 6,
            minHeight: 34,
            letterSpacing: '0.1em',
            borderRadius: 6,
            border: '1px solid #ff0024',
            color: '#ffffff',
            background: 'rgba(68, 0, 12, 0.72)',
          }}
        >
          ◈ OMEGA
        </button>

        <button
          type="button"
          onClick={() => setEdition('zion_original')}
          className="whitespace-nowrap shrink-0 px-2 sm:px-3 text-[11px] hidden sm:inline-flex items-center"
          style={{
            paddingTop: 6,
            paddingBottom: 6,
            minHeight: 34,
            letterSpacing: '0.1em',
            borderRadius: 6,
            border: '1px solid var(--line)',
            color: '#f4e4e7',
            background: 'var(--abyss)',
          }}
        >
          ZION HTML
        </button>

        <button
          type="button"
          onClick={() => setDeckOpen(!deckOpen)}
          aria-expanded={deckOpen}
          className="whitespace-nowrap shrink-0 px-2 sm:px-3 text-[11px]"
          style={{
            paddingTop: 6,
            paddingBottom: 6,
            minHeight: 34,
            letterSpacing: '0.1em',
            borderRadius: 6,
            border: `1px solid ${deckOpen ? 'var(--gold)' : 'var(--line-chrome)'}`,
            color: deckOpen ? 'var(--gold-bright)' : 'var(--bone)',
            background: 'var(--chrome-dark)',
          }}
        >
          {t(lang, 'deck_toggle')} {deckOpen ? '▾' : '▴'}
        </button>
      </div>

      {/* Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 2,
          background: 'rgba(255, 255, 255, 0.05)',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            width: `${Math.min(100, Math.max(0, progress * 100))}%`,
            height: '100%',
            background: omega ? 'var(--grad-signal)' : 'var(--grad-blood)',
            transition: 'width 0.1s linear',
          }}
        />
      </div>
    </header>
  )
}
