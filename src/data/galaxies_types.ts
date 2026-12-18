import type { LocalizedText } from './belentani'
import type { WarpPreset } from '../state/universe'

export interface GalaxyEntry {
  id: string
  code: string
  sigIndex: number
  stationIndex: number
  raDec: string
  harmonicMode: string
  rootHz: string
  beatSec: number
  title: LocalizedText
  chronicle: LocalizedText
  artifact: LocalizedText
  preset: WarpPreset
}

export interface GalaxyTelemetryDossier {
  id: string
  liquidGoldViscosity: number
  aberrationShift: number
  keplerInclinationDeg: number
  fieldObservation: LocalizedText
  acousticSpec: LocalizedText
  stellarComposition: LocalizedText
}

