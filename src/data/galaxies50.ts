import type { GalaxyEntry } from './galaxies_types'
import { GALAXIES_PEDRO_MARCOS } from './galaxies_sig_0_1'
import { GALAXIES_SANTOS_BELENTANI } from './galaxies_sig_2_3'
import { GALAXIES_HUMAN } from './galaxies_sig_4'

export type { GalaxyEntry } from './galaxies_types'

export const GALAXIES_50: GalaxyEntry[] = [
  ...GALAXIES_PEDRO_MARCOS,
  ...GALAXIES_SANTOS_BELENTANI,
  ...GALAXIES_HUMAN,
]

export function getGalaxyEntry(sigIndex: number, stationIndex: number): GalaxyEntry {
  return (
    GALAXIES_50.find((g) => g.sigIndex === sigIndex && g.stationIndex === stationIndex) ||
    GALAXIES_50[0]
  )
}

export function getGalaxiesForSignature(sigIndex: number): GalaxyEntry[] {
  return GALAXIES_50.filter((g) => g.sigIndex === sigIndex)
}
