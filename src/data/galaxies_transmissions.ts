import { GALAXY_TRANSMISSIONS_A, type GalaxyTransmission } from './galaxies_transmissions_a'
import { GALAXY_TRANSMISSIONS_B } from './galaxies_transmissions_b'

export type { GalaxyTransmission }

export const ALL_GALAXY_TRANSMISSIONS: GalaxyTransmission[] = [
  ...GALAXY_TRANSMISSIONS_A,
  ...GALAXY_TRANSMISSIONS_B,
]

export const GALAXY_TRANSMISSIONS_MAP: Record<string, GalaxyTransmission> = Object.fromEntries(
  ALL_GALAXY_TRANSMISSIONS.map((item) => [item.id, item])
)

export function getGalaxyTransmission(id: string): GalaxyTransmission {
  return GALAXY_TRANSMISSIONS_MAP[id] ?? GALAXY_TRANSMISSIONS_A[0]
}
