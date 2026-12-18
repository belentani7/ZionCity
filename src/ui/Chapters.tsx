import { useEffect, useRef } from 'react'
import { CHRONICLE_ACTS } from '../data/chronicles'
import { NarrativeStage } from './NarrativeStage'
import { SonicArchive } from './SonicArchive'
import { CanonLore } from './CanonLore'
import { ArchiveLetters } from './ArchiveLetters'
import { Doors } from './Doors'

export function Chapters() {
  const refs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('revealed')
        })
      },
      { threshold: 0.14 }
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const actsBeforeSonic = CHRONICLE_ACTS.slice(0, 3)
  const actRedemption = CHRONICLE_ACTS[3]

  return (
    <main style={{ position: 'relative', zIndex: 10, pointerEvents: 'none' }}>
      {actsBeforeSonic.map((act, i) => (
        <section
          key={act.id}
          id={`ch-${i}`}
          ref={(el) => {
            refs.current[i] = el
          }}
          className="chapter-section"
          style={{
            minHeight: '104vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'calc(var(--nav-h) + 40px) 6vw 64px 6vw',
            scrollMarginTop: 'var(--nav-h)',
          }}
        >
          <NarrativeStage act={act} />
        </section>
      ))}

      {/* Interlude: 4-Stem 432 Hz Belentani Discography & Harmonic Studio */}
      <SonicArchive />

      {/* Act IV: Redemption, Pentada Synchronization & Epilogue Verdict */}
      <section
        id="ch-3"
        ref={(el) => {
          refs.current[3] = el
        }}
        className="chapter-section"
        style={{
          minHeight: '108vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'calc(var(--nav-h) + 40px) 6vw 64px 6vw',
          scrollMarginTop: 'var(--nav-h)',
        }}
      >
        <NarrativeStage act={actRedemption} />
      </section>

      {/* Canon Lore: 5 Sacred Symbols, 50-Galaxy Codex Explorer & 432 Hz Music Bible */}
      <CanonLore />

      {/* Epistolary Archive: 8 Letters across São Paulo & Barcelona */}
      <ArchiveLetters />

      {/* Artist Portals */}
      <Doors />
    </main>
  )
}
