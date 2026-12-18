import * as THREE from 'three'
import { PALETTES, type GalaxyParams, type PaletteId } from '../state/universe'
import { COSMIC_LINES_FRAG, COSMIC_LINES_VERT } from './shaders/cosmicLines.glsl.ts'

const MAX_LINE_VERTICES = 200000 // 100,000 dual-vertex animated trajectory segments (200k vertices)

export class CosmicLinesEngine {
  readonly lines: THREE.LineSegments
  private readonly geometry: THREE.BufferGeometry
  private readonly material: THREE.ShaderMaterial
  private lastKey = ''

  constructor() {
    this.geometry = new THREE.BufferGeometry()
    this.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAX_LINE_VERTICES * 3), 3))
    this.geometry.setAttribute('aArcEnd', new THREE.BufferAttribute(new Float32Array(MAX_LINE_VERTICES), 1))
    this.geometry.setAttribute('aSeed', new THREE.BufferAttribute(new Float32Array(MAX_LINE_VERTICES), 1))
    this.geometry.setAttribute('aDirection', new THREE.BufferAttribute(new Float32Array(MAX_LINE_VERTICES), 1))
    this.geometry.setAttribute('aLayer', new THREE.BufferAttribute(new Float32Array(MAX_LINE_VERTICES), 1))

    this.material = new THREE.ShaderMaterial({
      vertexShader: COSMIC_LINES_VERT,
      fragmentShader: COSMIC_LINES_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uSpin: { value: 0.24 },
        uCompression: { value: 1.0 },
        uShear: { value: 0.0 },
        uFunnelPull: { value: 0.0 },
        uCurl: { value: 1.0 },
        uAudio: { value: 0 },
        uBeat: { value: 0 },
        uGhosted: { value: 0 },
        uOpacity: { value: 0.85 },
        uInside: { value: new THREE.Color('#ff0024') },
        uOutside: { value: new THREE.Color('#4a0009') },
        uTipHot: { value: new THREE.Color('#ff2438') },
      },
    })

    this.lines = new THREE.LineSegments(this.geometry, this.material)
    this.lines.frustumCulled = false
    this.lines.renderOrder = 2
  }

  private rebuildIfNeeded(galaxy: GalaxyParams) {
    const key = `${galaxy.branches}|${galaxy.radius}|${galaxy.spin}|${galaxy.randomness}`
    if (key === this.lastKey) return
    this.lastKey = key

    const pos = this.geometry.getAttribute('position') as THREE.BufferAttribute
    const arcEnd = this.geometry.getAttribute('aArcEnd') as THREE.BufferAttribute
    const seed = this.geometry.getAttribute('aSeed') as THREE.BufferAttribute
    const dir = this.geometry.getAttribute('aDirection') as THREE.BufferAttribute
    const layer = this.geometry.getAttribute('aLayer') as THREE.BufferAttribute

    const segmentCount = MAX_LINE_VERTICES / 2
    for (let i = 0; i < segmentCount; i++) {
      const i0 = i * 2
      const i1 = i0 + 1

      const r = 0.75 + Math.pow(Math.random(), 0.85) * (galaxy.radius * 2.15)
      const branch = ((i % galaxy.branches) / galaxy.branches) * Math.PI * 2
      const baseTheta = branch + r * galaxy.spin * 0.52 + (Math.random() - 0.5) * galaxy.randomness * 1.35

      // 76% tangential Keplerian orbital arcs, 24% oblique toroidal/meridian vector rays
      const isOrbital = i % 4 !== 0
      const arcSpan = isOrbital ? 0.08 + Math.random() * 0.24 : 0.04 + Math.random() * 0.1
      const dTheta = isOrbital ? arcSpan : arcSpan * 0.45
      const r2 = isOrbital ? r * (0.98 + Math.random() * 0.04) : r + (Math.random() - 0.35) * 1.6

      const ySpread = (Math.random() - 0.5) * (0.28 + r * 0.065) * (isOrbital ? 1.0 : 2.1)
      const yTilt = isOrbital ? (Math.random() - 0.5) * 0.14 : (Math.random() - 0.5) * 0.85

      const x0 = Math.cos(baseTheta) * r
      const z0 = Math.sin(baseTheta) * r
      const x1 = Math.cos(baseTheta + dTheta) * r2
      const z1 = Math.sin(baseTheta + dTheta) * r2

      pos.setXYZ(i0, x0, ySpread, z0)
      pos.setXYZ(i1, x1, ySpread + yTilt, z1)

      arcEnd.setX(i0, 0.0)
      arcEnd.setX(i1, 1.0)

      const s = Math.random()
      seed.setX(i0, s)
      seed.setX(i1, s)

      const d = (0.52 + Math.random() * 0.88) * (Math.random() < 0.08 ? -1 : 1)
      dir.setX(i0, d)
      dir.setX(i1, d)

      const l = isOrbital ? 0.25 : 1.0
      layer.setX(i0, l)
      layer.setX(i1, l)
    }

    pos.needsUpdate = true
    arcEnd.needsUpdate = true
    seed.needsUpdate = true
    dir.needsUpdate = true
    layer.needsUpdate = true
    this.geometry.computeBoundingSphere()
  }

  update(
    elapsed: number,
    vertexCount: number,
    galaxy: GalaxyParams,
    palette: PaletteId,
    audioLevel: number,
    beatPulse: number,
    ghosted: boolean,
    reducedMotion: boolean,
    choreo: {
      spin: number
      compression: number
      shear: number
      funnelPull: number
      curl: number
      lineOpacity: number
    }
  ) {
    this.rebuildIfNeeded(galaxy)
    const evenCount = Math.min(MAX_LINE_VERTICES, Math.max(0, vertexCount - (vertexCount % 2)))
    if (this.geometry.drawRange.count !== evenCount) {
      this.geometry.setDrawRange(0, evenCount)
    }
    this.lines.visible = evenCount > 0

    const p = PALETTES[palette]
    const u = this.material.uniforms
    u.uTime.value = reducedMotion ? 0 : elapsed
    u.uSpin.value = choreo.spin * 0.22
    u.uCompression.value = choreo.compression
    u.uShear.value = choreo.shear
    u.uFunnelPull.value = choreo.funnelPull
    u.uCurl.value = choreo.curl
    u.uAudio.value = audioLevel
    u.uBeat.value = beatPulse
    u.uGhosted.value = ghosted ? 1 : 0
    u.uOpacity.value = choreo.lineOpacity
    const isRose = palette === 'rose_obsidian'
    const isCrimson = palette === 'crimson_obsidian'
    ;(u.uInside.value as THREE.Color).set(p.inside)
    ;(u.uOutside.value as THREE.Color).set(p.outside)
    ;(u.uTipHot.value as THREE.Color).set(isRose ? '#ff7db8' : isCrimson ? '#ff2438' : p.ray)
  }

  dispose() {
    this.geometry.dispose()
    this.material.dispose()
  }
}
