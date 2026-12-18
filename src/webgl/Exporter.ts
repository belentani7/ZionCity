import { useUniverse } from '../state/universe'

export const exporter = {
  capture: () => {
    useUniverse.getState().toast('Canvas pronto · aguarde um instante', 'info')
  },
}

export function exportJSON() {
  const s = useUniverse.getState()
  const data = {
    universe: 'BELENTANI · GALAXIA OMEGA',
    timestamp: new Date().toISOString(),
    galaxy: s.galaxy,
    sim: s.sim,
    fx: s.fx,
    cam: s.cam,
    palette: s.palette,
    tier: s.tier,
    chapter: s.chapter,
    pentada: s.pentada,
    ghostFound: s.ghostFound,
    omega: s.omega,
    lang: s.lang,
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `belentani-universe-${Date.now()}.json`
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 4000)
  s.toast('JSON · universo exportado', 'ok')
}
