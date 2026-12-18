import { create } from 'zustand'

export type Lang = 'pt' | 'es' | 'en' | 'ca'
export type Quality = 'auto' | 'ultra' | 'high' | 'balanced' | 'low'
export type Tier = 'ultra' | 'high' | 'balanced' | 'low'
export type PaletteId = 'crimson_obsidian' | 'rose_obsidian' | 'judas' | 'signal' | 'divida' | 'redemption' | 'omega'
export type EditionId =
  | 'omega_blood'
  | 'zion_original'
  | 'chronicle_scroll'
  | 'omega_rose'
  | 'starfield_2d'
  | 'noiacore_labs'
export type ArchiveTabId =
  | 'hub'
  | 'script'
  | 'versions'
  | 'drive'
  | 'architects'
  | 'chronicle'
  | 'lore'
  | 'sonic'
  | 'letters'
  | 'doors'
export interface InjectedDriveLoreItem {
  title: string
  content: string
  mimeType: string
  loadedAt: number
}
export type StemKey = 'sub' | 'pad' | 'rhythm' | 'lead'
export type AudioSourceMode = 'autonomous' | 'file' | 'mic'

export const TIERS: Record<
  Tier,
  { dpr: number; galaxy: number; lines: number; sim: number; godRays: boolean; dof: boolean; samples: number }
> = {
  ultra: { dpr: 1.75, galaxy: 200000, lines: 200000, sim: 256, godRays: true, dof: true, samples: 60 },
  high: { dpr: 1.5, galaxy: 140000, lines: 140000, sim: 192, godRays: true, dof: true, samples: 30 },
  balanced: { dpr: 1.25, galaxy: 100000, lines: 90000, sim: 128, godRays: false, dof: false, samples: 20 },
  low: { dpr: 1.0, galaxy: 36000, lines: 32000, sim: 96, godRays: false, dof: false, samples: 12 },
}

export const TIER_ORDER: Tier[] = ['low', 'balanced', 'high', 'ultra']

export const PALETTES: Record<
  PaletteId,
  { inside: string; outside: string; dust: string; ray: string; metalTint: string; hue: number; label: string }
> = {
  crimson_obsidian: {
    inside: '#ff0024',
    outside: '#4a0009',
    dust: '#ff001c',
    ray: '#ff1f38',
    metalTint: '#c90018',
    hue: 0.0,
    label: 'SANGRE & ABISMO · OMEGA',
  },
  rose_obsidian: {
    inside: '#ff529e',
    outside: '#8a003e',
    dust: '#ff1f75',
    ray: '#ff7db8',
    metalTint: '#ff3b8e',
    hue: 0.94,
    label: 'ROSA OBSIDIANA · ZION',
  },
  judas: {
    inside: '#ffd700',
    outside: '#ff073a',
    dust: '#ff6a3d',
    ray: '#ff073a',
    metalTint: '#ff2e4d',
    hue: 0.0,
    label: 'JUDAS · 0xJUDAS',
  },
  signal: {
    inside: '#f4ece6',
    outside: '#4de8e0',
    dust: '#ff073a',
    ray: '#7aa2ff',
    metalTint: '#4de8e0',
    hue: 0.52,
    label: 'LA SEÑAL · 138.98',
  },
  divida: {
    inside: '#ff6a3d',
    outside: '#8b1e37',
    dust: '#e01e37',
    ray: '#d4af37',
    metalTint: '#ff6a3d',
    hue: 0.06,
    label: 'LA DEUDA',
  },
  redemption: {
    inside: '#3ddc84',
    outside: '#4de8e0',
    dust: '#f4ece6',
    ray: '#3ddc84',
    metalTint: '#3ddc84',
    hue: 0.42,
    label: 'REDENCIÓN',
  },
  omega: {
    inside: '#ffd700',
    outside: '#4de8e0',
    dust: '#ff073a',
    ray: '#d4af37',
    metalTint: '#4de8e0',
    hue: 0.5,
    label: 'OMEGA_CLEAN',
  },
}

export interface GalaxyParams {
  count: number
  lineCount: number
  branches: number
  spin: number
  radius: number
  randomness: number
  power: number
  size: number
  twinkle: number
}

export interface SimParams {
  curl: number
  scale: number
  speed: number
  damping: number
  pull: number
  flatten: number
  size: number
}

export interface FXParams {
  bloom: number
  godRays: number
  dof: number
  aberration: number
  grain: number
  vignette: number
  saturation: number
  contrast: number
}

export interface CamParams {
  drift: number
  fov: number
  distance: number
  autoOrbit: boolean
}

export type DurationMode = 'infinite' | '6m' | '9m' | '12m' | 'custom'

export interface VoyageParams {
  playing: boolean
  elapsedSec: number
  durationSec: number
  durationMode: DurationMode
  choreographyEnabled: boolean
  audioSourceMode: AudioSourceMode
  audioFileName: string | null
  movementIndex: number
  drawerOpen: boolean
  dockCollapsed: boolean
}

export interface WarpPreset {
  palette: PaletteId
  branches: number
  spin: number
  curl: number
  bloom: number
}

export const DEFAULT_GALAXY: GalaxyParams = {
  count: 140000,
  lineCount: 140000,
  branches: 5,
  spin: 1.05,
  radius: 22.0,
  randomness: 0.44,
  power: 3.0,
  size: 26,
  twinkle: 0.68,
}

export const DEFAULT_SIM: SimParams = {
  curl: 1.15,
  scale: 0.16,
  speed: 1.0,
  damping: 0.965,
  pull: 0.55,
  flatten: 0.9,
  size: 14,
}

export const DEFAULT_FX: FXParams = {
  bloom: 1.48,
  godRays: 0.95,
  dof: 2.4,
  aberration: 0.0014,
  grain: 0.12,
  vignette: 0.64,
  saturation: 0.18,
  contrast: 0.14,
}

export const DEFAULT_CAM: CamParams = {
  drift: 0.34,
  fov: 54,
  distance: 18.5,
  autoOrbit: true,
}

export const DEFAULT_VOYAGE: VoyageParams = {
  playing: true,
  elapsedSec: 0,
  durationSec: 540,
  durationMode: 'infinite',
  choreographyEnabled: true,
  audioSourceMode: 'autonomous',
  audioFileName: null,
  movementIndex: 0,
  drawerOpen: false,
  dockCollapsed: false,
}

const LS_KEY = 'belentani.universe.v5'
const VALID_PALETTES = new Set<string>([
  'crimson_obsidian',
  'rose_obsidian',
  'judas',
  'signal',
  'divida',
  'redemption',
  'omega',
])
const VALID_EDITIONS = new Set<string>([
  'omega_blood',
  'zion_original',
  'chronicle_scroll',
  'omega_rose',
  'starfield_2d',
  'noiacore_labs',
])

interface PersistedSlice {
  lang: Lang
  edition: EditionId
  palette: PaletteId
  quality: Quality
  pentada: boolean[]
  ghostFound: boolean[]
  omega: boolean
  activeSignature: number
  activeStation: number
  grid: boolean
  ghosted: boolean
  autoOrbit: boolean
  choices: Record<string, string>
  tuningHz: 432 | 440
}

function loadPersist(): Partial<PersistedSlice> {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(LS_KEY) || '{}')
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
    const raw = value as Record<string, unknown>
    const safe: Partial<PersistedSlice> = {}
    if (typeof raw.palette === 'string' && VALID_PALETTES.has(raw.palette)) safe.palette = raw.palette as PaletteId
    if (typeof raw.edition === 'string' && VALID_EDITIONS.has(raw.edition)) safe.edition = raw.edition as EditionId
    if (typeof raw.lang === 'string' && ['es', 'pt', 'en', 'ca'].includes(raw.lang)) safe.lang = raw.lang as Lang
    if (typeof raw.quality === 'string' && ['auto', ...TIER_ORDER].includes(raw.quality)) safe.quality = raw.quality as Quality
    for (const key of ['omega', 'grid', 'ghosted', 'autoOrbit'] as const) {
      if (typeof raw[key] === 'boolean') safe[key] = raw[key]
    }
    for (const [key, count] of [['pentada', 5], ['ghostFound', 3]] as const) {
      const flags = raw[key]
      if (Array.isArray(flags) && flags.length === count && flags.every(x => typeof x === 'boolean')) safe[key] = flags
    }
    if (typeof raw.activeSignature === 'number' && Number.isInteger(raw.activeSignature) && raw.activeSignature >= 0 && raw.activeSignature < 5) safe.activeSignature = raw.activeSignature
    if (typeof raw.activeStation === 'number' && Number.isInteger(raw.activeStation) && raw.activeStation >= 0 && raw.activeStation < 10) safe.activeStation = raw.activeStation
    if (raw.choices && typeof raw.choices === 'object' && !Array.isArray(raw.choices)) {
      safe.choices = Object.fromEntries(Object.entries(raw.choices).filter(([key, val]) => !['__proto__', 'constructor', 'prototype'].includes(key) && typeof val === 'string'))
    }
    if (raw.tuningHz === 432 || raw.tuningHz === 440) safe.tuningHz = raw.tuningHz
    return safe
  } catch {
    return {}
  }
}

const persisted = loadPersist()
export const CHAPTER_PALETTES: PaletteId[] = ['crimson_obsidian', 'judas', 'divida', 'redemption']

export interface UniverseState {
  lang: Lang
  edition: EditionId
  palette: PaletteId
  quality: Quality
  tier: Tier
  chapter: number
  progress: number
  isDragging: boolean
  deckOpen: boolean
  galaxy: GalaxyParams
  sim: SimParams
  fx: FXParams
  cam: CamParams
  voyage: VoyageParams
  grid: boolean
  ghosted: boolean
  pentada: boolean[]
  omega: boolean
  ghostFound: boolean[]
  ghostOpen: boolean
  activeSignature: number
  activeStation: number
  choices: Record<string, string>
  tuningHz: 432 | 440
  stems: Record<StemKey, boolean>
  audioEnabled: boolean
  audioStarted: boolean
  reducedMotion: boolean
  webgl: boolean
  archiveTab: ArchiveTabId
  injectedDriveLore: InjectedDriveLoreItem[]
  toasts: { id: number; text: string; tone: 'ok' | 'info' | 'warn' }[]
  setLang: (l: Lang) => void
  setEdition: (e: EditionId) => void
  setArchiveTab: (t: ArchiveTabId) => void
  addInjectedDriveLore: (item: InjectedDriveLoreItem) => void
  clearInjectedDriveLore: () => void
  setPalette: (p: PaletteId) => void
  setQuality: (q: Quality) => void
  setTier: (t: Tier) => void
  setChapter: (c: number) => void
  setProgress: (p: number) => void
  setDragging: (d: boolean) => void
  setDeckOpen: (o: boolean) => void
  setGalaxy: (p: Partial<GalaxyParams>) => void
  setSim: (p: Partial<SimParams>) => void
  setFx: (p: Partial<FXParams>) => void
  setCam: (p: Partial<CamParams>) => void
  setVoyage: (p: Partial<VoyageParams>) => void
  toggleGrid: () => void
  toggleGhosted: () => void
  integrate: (i: number) => void
  foundGhost: (i: number) => void
  setGhostOpen: (o: boolean) => void
  setSignature: (idx: number) => void
  setStation: (idx: number) => void
  setChoice: (actId: string, optionId: string) => void
  setTuningHz: (hz: 432 | 440) => void
  toggleStem: (stem: StemKey) => void
  warpToGalaxy: (sigIdx: number, stationIdx: number, preset: WarpPreset) => void
  setAudio: (enabled: boolean, started?: boolean) => void
  setReducedMotion: (r: boolean) => void
  setWebgl: (w: boolean) => void
  toast: (text: string, tone?: 'ok' | 'info' | 'warn') => void
  dismissToast: (id: number) => void
  reset: () => void
  randomize: () => void
}

let toastId = 0
const persist = (s: UniverseState) => {
  try {
    const payload: PersistedSlice = {
      lang: s.lang,
      edition: s.edition,
      palette: s.palette,
      quality: s.quality,
      pentada: s.pentada,
      ghostFound: s.ghostFound,
      omega: s.omega,
      activeSignature: s.activeSignature,
      activeStation: s.activeStation,
      grid: s.grid,
      ghosted: s.ghosted,
      autoOrbit: s.cam.autoOrbit,
      choices: s.choices,
      tuningHz: s.tuningHz,
    }
    localStorage.setItem(LS_KEY, JSON.stringify(payload))
  } catch {
    // ignore storage quota errors
  }
}

export const useUniverse = create<UniverseState>((set, get) => ({
  lang: persisted.lang || 'es',
  edition: persisted.edition || 'omega_blood',
  palette: persisted.palette || 'crimson_obsidian',
  quality: persisted.quality || 'auto',
  tier: persisted.quality && persisted.quality !== 'auto' ? persisted.quality : 'balanced',
  chapter: 0,
  progress: 0,
  isDragging: false,
  deckOpen: false,
  galaxy: { ...DEFAULT_GALAXY },
  sim: { ...DEFAULT_SIM },
  fx: { ...DEFAULT_FX },
  cam: { ...DEFAULT_CAM, autoOrbit: persisted.autoOrbit ?? DEFAULT_CAM.autoOrbit },
  voyage: { ...DEFAULT_VOYAGE },
  grid: persisted.grid ?? false,
  ghosted: persisted.ghosted ?? false,
  pentada:
    Array.isArray(persisted.pentada) && persisted.pentada.length === 5
      ? persisted.pentada
      : [false, false, false, false, false],
  omega: persisted.omega ?? false,
  ghostFound:
    Array.isArray(persisted.ghostFound) && persisted.ghostFound.length === 3
      ? persisted.ghostFound
      : [false, false, false],
  ghostOpen: false,
  activeSignature: typeof persisted.activeSignature === 'number' ? persisted.activeSignature : 3,
  activeStation: typeof persisted.activeStation === 'number' ? persisted.activeStation : 3,
  choices: persisted.choices && typeof persisted.choices === 'object' ? persisted.choices : {},
  tuningHz: persisted.tuningHz === 440 ? 440 : 432,
  stems: { sub: true, pad: true, rhythm: true, lead: true },
  audioEnabled: true,
  audioStarted: false,
  reducedMotion: false,
  webgl: true,
  archiveTab: 'script',
  injectedDriveLore: [],
  toasts: [],
  setArchiveTab: (archiveTab) => set({ archiveTab }),
  addInjectedDriveLore: (item) =>
    set({ injectedDriveLore: [item, ...get().injectedDriveLore].slice(0, 12) }),
  clearInjectedDriveLore: () => set({ injectedDriveLore: [] }),
  setLang: (lang) => {
    set({ lang })
    persist(get())
    document.documentElement.lang = lang
  },
  setEdition: (edition) => {
    const s = get()
    if (edition === 'omega_blood') {
      set({ edition, palette: 'crimson_obsidian', webgl: true })
    } else if (edition === 'omega_rose') {
      set({ edition, palette: 'rose_obsidian', webgl: true })
    } else if (edition === 'chronicle_scroll') {
      set({
        edition,
        deckOpen: false,
        voyage: { ...s.voyage, drawerOpen: false },
      })
    } else if (edition === 'zion_original' || edition === 'noiacore_labs') {
      set({
        edition,
        deckOpen: false,
        voyage: { ...s.voyage, drawerOpen: false },
      })
    } else {
      set({ edition })
    }
    persist(get())
  },
  setPalette: (palette) => {
    set({ palette })
    persist(get())
  },
  setQuality: (quality) => {
    set({ quality })
    persist(get())
    if (quality !== 'auto') set({ tier: quality })
  },
  setTier: (tier) => set({ tier }),
  setChapter: (chapter) => {
    const s = get()
    if (chapter !== s.chapter) {
      set({ chapter })
      persist(get())
    }
  },
  setProgress: (progress) => set({ progress }),
  setDragging: (isDragging) => set({ isDragging }),
  setDeckOpen: (deckOpen) => set({ deckOpen }),
  setGalaxy: (p) => set({ galaxy: { ...get().galaxy, ...p } }),
  setSim: (p) => set({ sim: { ...get().sim, ...p } }),
  setFx: (p) => set({ fx: { ...get().fx, ...p } }),
  setCam: (p) => {
    set({ cam: { ...get().cam, ...p } })
    persist(get())
  },
  setVoyage: (p) => set({ voyage: { ...get().voyage, ...p } }),
  toggleGrid: () => {
    set({ grid: !get().grid })
    persist(get())
  },
  toggleGhosted: () => {
    set({ ghosted: !get().ghosted })
    persist(get())
  },
  integrate: (i) => {
    const s = get()
    if (s.pentada[i]) return
    const pentada = [...s.pentada]
    pentada[i] = true
    const omega = pentada.every(Boolean) || s.ghostFound.every(Boolean)
    set({ pentada, omega })
    persist(get())
    if (omega && !s.omega) get().toast('OMEGA CORE · integración completa', 'ok')
  },
  foundGhost: (i) => {
    const s = get()
    if (s.ghostFound[i]) return
    const ghostFound = [...s.ghostFound]
    ghostFound[i] = true
    const all = ghostFound.every(Boolean)
    const omega = all || s.omega
    set({ ghostFound, omega })
    persist(get())
    get().toast(
      all ? 'GHOST SIGNAL · transmisión decodificada · OMEGA' : `GHOST SIGNAL · fragmento ${i + 1}/3`,
      all ? 'ok' : 'info'
    )
  },
  setGhostOpen: (ghostOpen) => set({ ghostOpen }),
  setSignature: (activeSignature) => {
    set({ activeSignature })
    persist(get())
  },
  setStation: (activeStation) => {
    set({ activeStation })
    persist(get())
  },
  setChoice: (actId, optionId) => {
    const choices = { ...get().choices, [actId]: optionId }
    set({ choices })
    persist(get())
  },
  setTuningHz: (tuningHz) => {
    set({ tuningHz })
    persist(get())
  },
  toggleStem: (stem) => {
    const stems = { ...get().stems, [stem]: !get().stems[stem] }
    set({ stems })
  },
  warpToGalaxy: (sigIdx, stationIdx, preset) => {
    const s = get()
    set({
      activeSignature: sigIdx,
      activeStation: stationIdx,
      palette:
        s.palette === 'rose_obsidian' || s.palette === 'crimson_obsidian' ? s.palette : preset.palette,
      galaxy: {
        ...s.galaxy,
        branches: preset.branches,
        spin: preset.spin,
      },
      sim: {
        ...s.sim,
        curl: preset.curl,
      },
      fx: {
        ...s.fx,
        bloom: preset.bloom,
      },
    })
    persist(get())
  },
  setAudio: (audioEnabled, started) => set({ audioEnabled, audioStarted: started ?? get().audioStarted }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setWebgl: (webgl) => set({ webgl }),
  toast: (text, tone = 'info') => {
    const id = ++toastId
    set({ toasts: [...get().toasts, { id, text, tone }] })
    setTimeout(() => get().dismissToast(id), 4200)
  },
  dismissToast: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
  reset: () =>
    set({
      edition: 'omega_blood',
      galaxy: { ...DEFAULT_GALAXY },
      sim: { ...DEFAULT_SIM },
      fx: { ...DEFAULT_FX },
      cam: { ...DEFAULT_CAM },
      palette: 'crimson_obsidian',
      grid: false,
      ghosted: false,
    }),
  randomize: () => {
    const r = (a: number, b: number) => a + Math.random() * (b - a)
    set({
      galaxy: {
        count: get().galaxy.count,
        lineCount: get().galaxy.lineCount,
        branches: Math.round(r(2, 9)),
        spin: Number(r(-2.4, 2.4).toFixed(2)),
        radius: Number(r(5, 13).toFixed(1)),
        randomness: Number(r(0.1, 0.9).toFixed(2)),
        power: Number(r(2, 4.5).toFixed(2)),
        size: Math.round(r(14, 40)),
        twinkle: Number(r(0.2, 1).toFixed(2)),
      },
      sim: {
        ...get().sim,
        curl: Number(r(0.4, 2.6).toFixed(2)),
        scale: Number(r(0.06, 0.4).toFixed(2)),
        speed: Number(r(0.4, 2).toFixed(2)),
      },
      fx: {
        ...get().fx,
        bloom: Number(r(0.8, 2.2).toFixed(2)),
        aberration: Number(r(0, 0.004).toFixed(4)),
        grain: Number(r(0.05, 0.3).toFixed(2)),
        saturation: Number(r(-0.1, 0.4).toFixed(2)),
      },
    })
    get().toast('UNIVERSO · parámetros randomizados', 'warn')
  },
}))

export const effectiveGalaxyCount = (s: UniverseState) => Math.min(s.galaxy.count, TIERS[s.tier].galaxy)
export const effectiveLineCount = (s: UniverseState) => Math.min(s.galaxy.lineCount, TIERS[s.tier].lines)
