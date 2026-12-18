import { useUniverse } from '../state/universe'
import { t } from '../i18n'
import { pickText } from '../data/belentani'
import { ARTIST_PORTAL_ESSAYS } from '../data/portals_lore'

const DOORS = [
  {
    key: 'door_base44',
    sub: 'door_base44_sub',
    href: 'https://belentani.base44.app/',
    glyph: '𓂀',
  },
  {
    key: 'door_judas',
    sub: 'door_judas_sub',
    href: 'https://judas-experience-13898.buildaispace.app/',
    glyph: '𓋹',
  },
  {
    key: 'door_portal',
    sub: 'door_portal_sub',
    href: 'https://belentani.es',
    glyph: '𓆃',
  },
  {
    key: 'door_omega',
    sub: 'door_omega_sub',
    href: 'https://belentani-omega-immersive-portal.vercel.app',
    glyph: 'Ω',
  },
  {
    key: 'door_kepler',
    sub: 'door_kepler_sub',
    href: 'https://belentani7.github.io/kepler',
    glyph: '𓇳',
  },
  {
    key: 'door_music',
    sub: 'door_music_sub',
    href: 'https://open.spotify.com/artist/2bU5Ir70YHHuUnq2f3WCYl',
    glyph: '◈',
  },
  {
    key: 'door_noiacore',
    sub: 'door_noiacore_sub',
    href: 'https://noiacore.com',
    glyph: '⬡',
  },
  {
    key: 'door_system_one',
    sub: 'door_system_one_sub',
    href: 'https://github.com/belentani7/system-one-unified',
    glyph: '⌘',
  },
  {
    key: 'door_meta_skill',
    sub: 'door_meta_skill_sub',
    href: 'https://github.com/belentani7/meta-skill',
    glyph: '◇',
  },
  {
    key: 'door_deezer',
    sub: 'door_deezer_sub',
    href: 'https://www.deezer.com/search/belentani',
    glyph: '♫',
  },
]

export function Doors() {
  const lang = useUniverse((s) => s.lang)

  return (
    <section
      id="doors"
      className="chapter-section"
      style={{
        minHeight: '85vh',
        display: 'grid',
        placeItems: 'center',
        padding: '60px 6vw 130px 6vw',
        pointerEvents: 'auto',
      }}
    >
      <div style={{ width: '100%', maxWidth: 820 }}>
        <h2
          className="mono"
          style={{
            fontSize: 12,
            letterSpacing: '0.32em',
            color: 'var(--blood)',
            marginBottom: 8,
            textTransform: 'uppercase',
          }}
        >
          {t(lang, 'doors')}
        </h2>
        <p className="mono" style={{ fontSize: 11, color: 'var(--ash)', marginBottom: 24 }}>
          {t(lang, 'door_note')}
        </p>

        <div style={{ display: 'grid', gap: 14 }}>
          {DOORS.map((d) => {
            const essay = ARTIST_PORTAL_ESSAYS[d.key]
            return (
              <a
                key={d.key}
                href={d.href}
                target="_blank"
                rel="noreferrer"
                className="chrome-panel"
                style={{
                  display: 'grid',
                  gap: 12,
                  padding: '20px 22px',
                  borderRadius: 12,
                  transition: 'border-color 0.2s ease, transform 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--ember)'
                  e.currentTarget.style.transform = 'translateX(6px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--line)'
                  e.currentTarget.style.transform = 'none'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                  <span style={{ fontSize: 24, color: 'var(--ember)', width: 32, textAlign: 'center' }}>
                    {d.glyph}
                  </span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    {essay && (
                      <div className="mono" style={{ fontSize: 10, letterSpacing: '0.14em', color: 'var(--gold)', marginBottom: 3 }}>
                        {essay.protocolTag}
                      </div>
                    )}
                    <div style={{ fontWeight: 700, fontSize: 16, letterSpacing: '0.03em', color: 'var(--bone)' }}>
                      {t(lang, d.key)}
                    </div>
                    <div
                      className="mono"
                      style={{
                        fontSize: 11,
                        color: 'var(--ash)',
                        marginTop: 3,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {t(lang, d.sub)}
                    </div>
                  </div>
                  <span className="mono" style={{ marginLeft: 'auto', color: 'var(--signal)', fontSize: 14 }}>
                    ↗
                  </span>
                </div>

                {essay && (
                  <div style={{ display: 'grid', gap: 6, paddingTop: 10, borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
                    <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--bone)', margin: 0 }}>
                      {pickText(essay.loreEssence, lang)}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, fontSize: 11.5 }}>
                      <span style={{ color: 'var(--ash)' }}>{pickText(essay.curatorNote, lang)}</span>
                      <span className="mono" style={{ fontSize: 10, color: 'var(--signal)' }}>{essay.aestheticSignature}</span>
                    </div>
                  </div>
                )}
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
