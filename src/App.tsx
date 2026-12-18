import { Component, lazy, Suspense, useEffect, useState, type ReactNode, type UIEvent } from 'react'
import { useUniverse } from './state/universe'
import { Starfield2D } from './fallback/Starfield2D'
import { VoyageDock } from './ui/VoyageDock'
import { ControlDeck } from './ui/ControlDeck'
import { GhostPanel } from './ui/GhostPanel'
import { Toasts } from './ui/Toasts'
import { HUD } from './ui/HUD'
import { NOIACORE_LABS_HTML_URL, ZION_ORIGINAL_HTML_URL } from './data/editions'
import { audio } from './audio/engine'
import { t } from './i18n'

const SceneCanvas = lazy(() => import('./webgl/SceneCanvas').then(m => ({ default: m.SceneCanvas })))
const ArchiveDrawer = lazy(() => import('./ui/ArchiveDrawer').then(m => ({ default: m.ArchiveDrawer })))
const Chapters = lazy(() => import('./ui/Chapters').then(m => ({ default: m.Chapters })))

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error: unknown) {
    console.error('ZION WebGL initialization failed', error)
    useUniverse.getState().setWebgl(false)
  }
  render() { return this.state.failed ? <Starfield2D /> : this.props.children }
}

let cachedWebGL2: boolean | null = null
function detectWebGL2(): boolean {
  if (cachedWebGL2 !== null) return cachedWebGL2
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2', { failIfMajorPerformanceCaveat: true })
    cachedWebGL2 = Boolean(gl)
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return cachedWebGL2
  } catch {
    cachedWebGL2 = false
    return false
  }
}

export default function App() {
  const [webgl, setCapability] = useState<boolean | null>(null)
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
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setReducedMotion(mq.matches)
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [setReducedMotion])

  useEffect(() => {
    if (edition === 'zion_original' || edition === 'noiacore_labs' || edition === 'starfield_2d') return
    const supported = detectWebGL2()
    setCapability(supported)
    setWebgl(supported)
    if (!supported) useUniverse.getState().toast(t(useUniverse.getState().lang, 'fallback'), 'warn')
  }, [edition, setWebgl])

  useEffect(() => {
    const boot = document.getElementById('boot')
    if (!boot) return
    // Every edition must be able to dismiss the static boot overlay.
    boot.classList.add('done')
    boot.setAttribute('aria-hidden', 'true')
    const timer = window.setTimeout(() => boot.remove(), 750)
    return () => window.clearTimeout(timer)
  }, [])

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
      audio.stopMic()
      audio.setEnabled(false)
      const state = useUniverse.getState()
      state.setVoyage({ playing: false, ...(state.voyage.audioSourceMode === 'mic' ? { audioSourceMode: 'autonomous' as const } : {}) })
      state.setAudio(false)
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
  const use2D = webgl !== true || fallback || edition === 'starfield_2d'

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
      {use2D ? <Starfield2D /> : <SceneBoundary><Suspense fallback={<Starfield2D />}><SceneCanvas /></Suspense></SceneBoundary>}

      {edition === 'chronicle_scroll' ? (
        <div className="chronicle-scroll-shell" onScroll={handleChronicleScroll}>
          <HUD />
          <Suspense fallback={null}><Chapters /></Suspense>
        </div>
      ) : (
        <>
          <VoyageDock />
          <Suspense fallback={null}><ArchiveDrawer /></Suspense>
        </>
      )}

      <ControlDeck />
      <GhostPanel />
      <Toasts />
    </div>
  )
}
