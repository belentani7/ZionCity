import type { GalaxyTelemetryDossier } from './galaxies_types'
import { GALAXY_TELEMETRY_A } from './galaxies_telemetry_a'
import { GALAXY_TELEMETRY_B } from './galaxies_telemetry_b'
import { GALAXY_TELEMETRY_C } from './galaxies_telemetry_c'

export const ALL_GALAXY_TELEMETRY: GalaxyTelemetryDossier[] = [
  ...GALAXY_TELEMETRY_A,
  ...GALAXY_TELEMETRY_B,
  ...GALAXY_TELEMETRY_C,
]

export const GALAXY_TELEMETRY_MAP: Record<string, GalaxyTelemetryDossier> = Object.fromEntries(
  ALL_GALAXY_TELEMETRY.map((item) => [item.id, item])
)

export function getGalaxyTelemetry(id: string): GalaxyTelemetryDossier {
  return GALAXY_TELEMETRY_MAP[id] ?? GALAXY_TELEMETRY_A[0]
}
