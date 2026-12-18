import { useEffect, useState, type UIEvent } from 'react'
import { useUniverse } from './state/universe'
import { SceneCanvas } from './webgl/SceneCanvas'
import { Starfield2D } from './fallback/Starfield2D'
import { VoyageDock } from './ui/VoyageDock'
import { ControlDeck } from './ui/ControlDeck'
import { ArchiveDrawer } from './ui/ArchiveDrawer'
import { GhostPanel } from './ui/GhostPanel'
import { Toasts } from './ui/Toasts'
import { HUD } from './ui/HUD'
import { Chapters } from './ui/Chapters'
import { NOIACORE_LABS_HTML_URL, ZION_ORIGINAL_HTML_URL } from './data/editions'
import { audio } from './audio/engine'
import { t } from './i18n'

let cachedWebGL2: boolean | null = null
function detectWebGL2(): boolean {
  if (cachedWebGL2 !== null) return cachedWebGL2
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2')
    cachedWebGL2 = Boolean(gl)
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return cachedWebGL2
  } catch {
    cachedWebGL2 = false
    return false
  }
}

export default function App() {
  const [webgl] = useState(detectWebGL2)
  const setWebgl = useUniverse((s) => s.setWebgl)
  const setReducedMotion = useUniverse((s) => s.setReducedMotion)
  const setEdition = useUniverse((s) => s.setEdition)
  const setProgress = useUniverse((s) => s.setProgress)
  const setChapter = useUniverse((s) => s.setChapter)
  const edition = useUniverse((s) => s.edition)
  const palette = useUniverse((s) => s.palette)
  const lang = useUniverse((s) => s.lang)
  const fallback = useUniverse((s) => !s.webgl)

  useEffect(() => {
    setWebgl(webgl)
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setReducedMotion(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    if (!webgl) {
      const currentLang = useUniverse.getState().lang
      useUniverse.getState().toast(t(currentLang, 'fallback'), 'warn')
    }
    return () => mq.removeEventListener('change', apply)
  }, [webgl, setWebgl, setReducedMotion])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = `BELENTANI · ${t(lang, 'brand_sub')}`
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) metaDesc.setAttribute('content', t(lang, 'meta_desc'))
  }, [lang])

  // Pause background AudioEngine when a standalone HTML edition owns the viewport
  useEffect(() => {
    if (edition === 'zion_original' || edition === 'noiacore_labs') {
      if (audio.hasFile()) audio.pauseFile()
      audio.stopMotif()
      audio.setEnabled(false)
    }
  }, [edition])

  const handleChronicleScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight)
    const p = Math.min(1, Math.max(0, el.scrollTop / maxScroll))
    setProgress(p)
    setChapter(Math.min(3, Math.floor(p * 4)))
  }

  const isRoseTheme = edition === 'omega_rose' || palette === 'rose_obsidian'
  const use2D = !webgl || fallback || edition === 'starfield_2d'

  if (edition === 'zion_original' || edition === 'noiacore_labs') {
    const isNoiacore = edition === 'noiacore_labs'
    return (
      <div className="grain">
        <div className="zion-iframe-shell">
          <iframe
            src={isNoiacore ? NOIACORE_LABS_HTML_URL : ZION_ORIGINAL_HTML_URL}
            title={isNoiacore ? 'NOIACORE LABS — System-1 & Lore Console' : 'BELENTANI — ZION / OUTTA SPACE'}
            style={{ width: '100%', height: '100%', border: 0, display: 'block', background: '#000' }}
          />
          <div className="zion-return-bar mono">
            <button
              type="button"
              className="voyage-btn"
              data-active="true"
              onClick={() => setEdition('omega_blood')}
            >
              ← Galaxia Omega
            </button>
            {isNoiacore ? (
              <button
                type="button"
                className="voyage-btn"
                onClick={() => setEdition('zion_original')}
              >
                ZION HTML
              </button>
            ) : (
              <button
                type="button"
                className="voyage-btn"
                onClick={() => setEdition('noiacore_labs')}
              >
                NOIACORE LABS
              </button>
            )}
            <button
              type="button"
              className="voyage-btn"
              onClick={() => setEdition('chronicle_scroll')}
            >
              Crónica I–IV
            </button>
            <button
              type="button"
              className="voyage-btn"
              onClick={() => setEdition('omega_rose')}
            >
              Rosa Zion
            </button>
          </div>
        </div>
        <Toasts />
      </div>
    )
  }

  return (
    <div className={isRoseTheme ? 'grain edition-rose' : 'grain'}>
      <div className="aurora" />
      {use2D ? <Starfield2D /> : <SceneCanvas />}

      {edition === 'chronicle_scroll' ? (
        <div className="chronicle-scroll-shell" onScroll={handleChronicleScroll}>
          <HUD />
          <Chapters />
        </div>
      ) : (
        <>
          <VoyageDock />
          <ArchiveDrawer />
        </>
      )}

      <ControlDeck />
      <GhostPanel />
      <Toasts />
    </div>
  )
}
