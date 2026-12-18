import type { PaletteId } from '../state/universe'

export interface VoyageKeyframe {
  t: number
  movementIndex: number
  code: string
  spin: number
  compression: number
  shear: number
  funnelPull: number
  curl: number
  simSpeed: number
  radialBreath: number
  lineOpacity: number
  camDistance: number
  camPitch: number
  camDrift: number
  lookRadius: number
  lookAngleOffset: number
  lookY: number
  cityFocusIndex: number
  cityFocusWeight: number
  bloom: number
  aberration: number
  paletteHint: PaletteId
}

export interface EvaluatedChoreography {
  movementIndex: number
  code: string
  spin: number
  compression: number
  shear: number
  funnelPull: number
  curl: number
  simSpeed: number
  radialBreath: number
  lineOpacity: number
  camDistance: number
  camPitch: number
  camDrift: number
  lookRadius: number
  lookAngleOffset: number
  lookY: number
  cityA: number
  cityB: number
  cityBlend: number
  cityWeight: number
  bloom: number
  aberration: number
}

// Continuous galactic choreography bridging Belentani (The Judas Experience / Zion),
// 72 expansive Greco-Roman rose-obsidian sanctuaries, and human behavior.
export const VOYAGE_KEYFRAMES: VoyageKeyframe[] = [
  {
    t: 0.0,
    movementIndex: 0,
    code: 'I · ZION · COMPRESIÓN',
    spin: 0.44,
    compression: 0.78,
    shear: 0.04,
    funnelPull: 0.05,
    curl: 0.52,
    simSpeed: 0.66,
    radialBreath: 0.09,
    lineOpacity: 0.7,
    camDistance: 14.5,
    camPitch: 0.26,
    camDrift: 0.24,
    lookRadius: 0.0,
    lookAngleOffset: 0.0,
    lookY: 0.4,
    cityFocusIndex: 0,
    cityFocusWeight: 0.0,
    bloom: 1.44,
    aberration: 0.0009,
    paletteHint: 'rose_obsidian',
  },
  {
    // Movement II: Close Acropolis Flyby over Greco-Roman Sanctuary #7
    t: 0.144,
    movementIndex: 1,
    code: 'II · GRAVEDAD · LA PÉNTADA',
    spin: 1.05,
    compression: 1.12,
    shear: 0.08,
    funnelPull: 0.02,
    curl: 0.96,
    simSpeed: 0.98,
    radialBreath: 0.2,
    lineOpacity: 0.92,
    camDistance: 9.2,
    camPitch: 0.28,
    camDrift: 0.38,
    lookRadius: 8.5,
    lookAngleOffset: 1.25,
    lookY: 0.7,
    cityFocusIndex: 7,
    cityFocusWeight: 1.0,
    bloom: 1.56,
    aberration: 0.0014,
    paletteHint: 'rose_obsidian',
  },
  {
    // Movement III: Low-Angle Triumphal Arch & Colonnade Swoop across Sanctuary #28 (0xJUDAS)
    t: 0.294,
    movementIndex: 2,
    code: 'III · CIZALLA · 0xJUDAS',
    spin: 1.85,
    compression: 1.26,
    shear: 0.88,
    funnelPull: -0.14,
    curl: 2.2,
    simSpeed: 1.52,
    radialBreath: 0.44,
    lineOpacity: 1.0,
    camDistance: 9.6,
    camPitch: -0.06,
    camDrift: 0.66,
    lookRadius: 14.0,
    lookAngleOffset: 2.85,
    lookY: 0.25,
    cityFocusIndex: 28,
    cityFocusWeight: 1.0,
    bloom: 1.88,
    aberration: 0.0032,
    paletteHint: 'rose_obsidian',
  },
  {
    // Movement IV: Gravitational Well / Descending over Pantheon Dome #16 (404 Love Not Found)
    t: 0.45,
    movementIndex: 3,
    code: 'IV · LA DEUDA · 404',
    spin: 1.48,
    compression: 0.94,
    shear: 0.28,
    funnelPull: 0.92,
    curl: 1.46,
    simSpeed: 1.12,
    radialBreath: 0.18,
    lineOpacity: 0.94,
    camDistance: 13.5,
    camPitch: 0.66,
    camDrift: 0.32,
    lookRadius: 6.2,
    lookAngleOffset: 4.1,
    lookY: -0.65,
    cityFocusIndex: 16,
    cityFocusWeight: 0.88,
    bloom: 1.66,
    aberration: 0.002,
    paletteHint: 'rose_obsidian',
  },
  {
    // Movement V: Outer Rim Rose-Marble Acropolis #58 (El Espejo Negro)
    t: 0.605,
    movementIndex: 4,
    code: 'V · ESPEJO NEGRO',
    spin: 0.34,
    compression: 1.08,
    shear: 0.02,
    funnelPull: 0.12,
    curl: 0.4,
    simSpeed: 0.5,
    radialBreath: 0.06,
    lineOpacity: 0.6,
    camDistance: 10.4,
    camPitch: 0.18,
    camDrift: 0.22,
    lookRadius: 22.0,
    lookAngleOffset: 5.5,
    lookY: 0.55,
    cityFocusIndex: 58,
    cityFocusWeight: 1.0,
    bloom: 1.32,
    aberration: 0.0007,
    paletteHint: 'rose_obsidian',
  },
  {
    // Movement VI: Coherent Rose Resonance over Forum Sanctuary #19 (432 Hz)
    t: 0.755,
    movementIndex: 5,
    code: 'VI · TORO LÚCIDO',
    spin: 0.92,
    compression: 1.12,
    shear: 0.14,
    funnelPull: -0.24,
    curl: 0.88,
    simSpeed: 0.9,
    radialBreath: 0.32,
    lineOpacity: 0.96,
    camDistance: 10.8,
    camPitch: 0.34,
    camDrift: 0.34,
    lookRadius: 11.0,
    lookAngleOffset: 6.9,
    lookY: 0.7,
    cityFocusIndex: 19,
    cityFocusWeight: 1.0,
    bloom: 1.76,
    aberration: 0.0012,
    paletteHint: 'rose_obsidian',
  },
  {
    // Movement VII: Monumental Expanded Horizon over ALL 72 Greco-Roman Sanctuaries
    t: 0.889,
    movementIndex: 6,
    code: 'VII · HORIZONTE ZION',
    spin: 1.04,
    compression: 1.34,
    shear: 0.06,
    funnelPull: 0.04,
    curl: 0.74,
    simSpeed: 0.84,
    radialBreath: 0.22,
    lineOpacity: 0.94,
    camDistance: 54.0,
    camPitch: 0.58,
    camDrift: 0.26,
    lookRadius: 0.0,
    lookAngleOffset: 7.6,
    lookY: 0.5,
    cityFocusIndex: 0,
    cityFocusWeight: 0.0,
    bloom: 1.64,
    aberration: 0.0011,
    paletteHint: 'rose_obsidian',
  },
  {
    t: 1.0,
    movementIndex: 0,
    code: 'I · ZION · COMPRESIÓN',
    spin: 0.44,
    compression: 0.78,
    shear: 0.04,
    funnelPull: 0.05,
    curl: 0.52,
    simSpeed: 0.66,
    radialBreath: 0.09,
    lineOpacity: 0.7,
    camDistance: 14.5,
    camPitch: 0.26,
    camDrift: 0.24,
    lookRadius: 0.0,
    lookAngleOffset: 8.2,
    lookY: 0.4,
    cityFocusIndex: 0,
    cityFocusWeight: 0.0,
    bloom: 1.44,
    aberration: 0.0009,
    paletteHint: 'rose_obsidian',
  },
]

function smootherstep(x: number): number {
  const c = x < 0 ? 0 : x > 1 ? 1 : x
  return c * c * c * (c * (c * 6 - 15) + 10)
}

function lerp(a: number, b: number, f: number): number {
  return a + (b - a) * f
}

const _evalOut: EvaluatedChoreography = {
  movementIndex: 0,
  code: VOYAGE_KEYFRAMES[0].code,
  spin: VOYAGE_KEYFRAMES[0].spin,
  compression: VOYAGE_KEYFRAMES[0].compression,
  shear: VOYAGE_KEYFRAMES[0].shear,
  funnelPull: VOYAGE_KEYFRAMES[0].funnelPull,
  curl: VOYAGE_KEYFRAMES[0].curl,
  simSpeed: VOYAGE_KEYFRAMES[0].simSpeed,
  radialBreath: VOYAGE_KEYFRAMES[0].radialBreath,
  lineOpacity: VOYAGE_KEYFRAMES[0].lineOpacity,
  camDistance: VOYAGE_KEYFRAMES[0].camDistance,
  camPitch: VOYAGE_KEYFRAMES[0].camPitch,
  camDrift: VOYAGE_KEYFRAMES[0].camDrift,
  lookRadius: VOYAGE_KEYFRAMES[0].lookRadius,
  lookAngleOffset: VOYAGE_KEYFRAMES[0].lookAngleOffset,
  lookY: VOYAGE_KEYFRAMES[0].lookY,
  cityA: 0,
  cityB: 7,
  cityBlend: 0,
  cityWeight: 0,
  bloom: VOYAGE_KEYFRAMES[0].bloom,
  aberration: VOYAGE_KEYFRAMES[0].aberration,
}

export function evaluateVoyageChoreography(progressNorm: number): EvaluatedChoreography {
  const p = ((progressNorm % 1) + 1) % 1
  let k0 = VOYAGE_KEYFRAMES[0]
  let k1 = VOYAGE_KEYFRAMES[1]

  for (let i = 0; i < VOYAGE_KEYFRAMES.length - 1; i++) {
    if (p >= VOYAGE_KEYFRAMES[i].t && p <= VOYAGE_KEYFRAMES[i + 1].t) {
      k0 = VOYAGE_KEYFRAMES[i]
      k1 = VOYAGE_KEYFRAMES[i + 1]
      break
    }
  }

  const span = Math.max(0.0001, k1.t - k0.t)
  const localT = (p - k0.t) / span
  const f = smootherstep(localT)

  _evalOut.movementIndex = f < 0.5 ? k0.movementIndex : k1.movementIndex
  _evalOut.code = f < 0.5 ? k0.code : k1.code
  _evalOut.spin = lerp(k0.spin, k1.spin, f)
  _evalOut.compression = lerp(k0.compression, k1.compression, f)
  _evalOut.shear = lerp(k0.shear, k1.shear, f)
  _evalOut.funnelPull = lerp(k0.funnelPull, k1.funnelPull, f)
  _evalOut.curl = lerp(k0.curl, k1.curl, f)
  _evalOut.simSpeed = lerp(k0.simSpeed, k1.simSpeed, f)
  _evalOut.radialBreath = lerp(k0.radialBreath, k1.radialBreath, f)
  _evalOut.lineOpacity = lerp(k0.lineOpacity, k1.lineOpacity, f)
  _evalOut.camDistance = lerp(k0.camDistance, k1.camDistance, f)
  _evalOut.camPitch = lerp(k0.camPitch, k1.camPitch, f)
  _evalOut.camDrift = lerp(k0.camDrift, k1.camDrift, f)
  _evalOut.lookRadius = lerp(k0.lookRadius, k1.lookRadius, f)
  _evalOut.lookAngleOffset = lerp(k0.lookAngleOffset, k1.lookAngleOffset, f)
  _evalOut.lookY = lerp(k0.lookY, k1.lookY, f)
  _evalOut.cityA = k0.cityFocusIndex
  _evalOut.cityB = k1.cityFocusIndex
  _evalOut.cityBlend = f
  _evalOut.cityWeight = lerp(k0.cityFocusWeight, k1.cityFocusWeight, f)
  _evalOut.bloom = lerp(k0.bloom, k1.bloom, f)
  _evalOut.aberration = lerp(k0.aberration, k1.aberration, f)

  return _evalOut
}
