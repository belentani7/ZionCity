import * as THREE from 'three'
import { PALETTES, type GalaxyParams, type PaletteId } from '../state/universe'
import { GALAXY_VERT } from './shaders/galaxy.vert.ts'
import { GALAXY_FRAG } from './shaders/galaxy.frag.ts'

const MAX_STARS = 200000
const DEEP_STARS = 7200

const tmpColor = new THREE.Color()
const insideColor = new THREE.Color()
const outsideColor = new THREE.Color()
const highlightColor = new THREE.Color()

export class GalaxyEngine {
  readonly points: THREE.Points
  readonly deepField: THREE.Points
  private readonly geometry: THREE.BufferGeometry
  private readonly material: THREE.ShaderMaterial
  private readonly deepGeo: THREE.BufferGeometry
  private readonly deepMat: THREE.PointsMaterial
  private lastKey = ''
  private lastDeepMode: string | null = null

  constructor() {
    this.geometry = new THREE.BufferGeometry()
    this.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAX_STARS * 3), 3))
    this.geometry.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(MAX_STARS * 3), 3))
    this.geometry.setAttribute('aScale', new THREE.BufferAttribute(new Float32Array(MAX_STARS), 1))
    this.geometry.setAttribute('aSeed', new THREE.BufferAttribute(new Float32Array(MAX_STARS), 1))
    this.geometry.setAttribute('aDirection', new THREE.BufferAttribute(new Float32Array(MAX_STARS), 1))

    this.material = new THREE.ShaderMaterial({
      vertexShader: GALAXY_VERT,
      fragmentShader: GALAXY_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: 26 },
        uPixelRatio: { value: 1 },
        uSpin: { value: 1 },
        uTwinkle: { value: 0.68 },
        uAudio: { value: 0 },
        uBeat: { value: 0 },
        uGhosted: { value: 0 },
        uCompression: { value: 1.0 },
        uShear: { value: 0.0 },
        uFunnelPull: { value: 0.0 },
        uCrimsonBias: { value: 1.0 },
        uRoseBias: { value: 0.0 },
      },
    })

    this.points = new THREE.Points(this.geometry, this.material)
    this.points.frustumCulled = false
    this.points.renderOrder = 2

    // Expanded 7,200-star deep cosmic halo shell
    this.deepGeo = new THREE.BufferGeometry()
    const dPos = new Float32Array(DEEP_STARS * 3)
    const dCol = new Float32Array(DEEP_STARS * 3)
    for (let i = 0; i < DEEP_STARS; i++) {
      const r = 34 + Math.random() * 76
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      dPos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      dPos[i * 3 + 1] = r * Math.cos(phi) * 0.72
      dPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    }
    this.deepGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3))
    this.deepGeo.setAttribute('color', new THREE.BufferAttribute(dCol, 3))
    this.deepMat = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    this.deepField = new THREE.Points(this.deepGeo, this.deepMat)
    this.deepField.frustumCulled = false
    this.deepField.renderOrder = 0
    this.recolorDeepField('crimson')
  }

  private recolorDeepField(mode: 'rose' | 'crimson' | 'chroma') {
    if (this.lastDeepMode === mode) return
    this.lastDeepMode = mode
    const colAttr = this.deepGeo.getAttribute('color') as THREE.BufferAttribute
    for (let i = 0; i < DEEP_STARS; i++) {
      const tint = (Math.sin(i * 12.9898) * 43758.5453) % 1
      const tAbs = tint < 0 ? tint + 1 : tint
      if (mode === 'rose') {
        if (tAbs < 0.44) {
          colAttr.setXYZ(i, 1.0, 0.3, 0.62)
        } else if (tAbs < 0.78) {
          colAttr.setXYZ(i, 0.6, 0.04, 0.28)
        } else {
          colAttr.setXYZ(i, 1.0, 0.74, 0.88)
        }
      } else if (mode === 'crimson') {
        if (tAbs < 0.5) {
          colAttr.setXYZ(i, 1.0, 0.03, 0.1)
        } else if (tAbs < 0.84) {
          colAttr.setXYZ(i, 0.42, 0.0, 0.04)
        } else {
          colAttr.setXYZ(i, 1.0, 0.24, 0.28)
        }
      } else {
        if (tAbs < 0.24) {
          colAttr.setXYZ(i, 0.92, 0.22, 0.34)
        } else if (tAbs < 0.45) {
          colAttr.setXYZ(i, 0.35, 0.85, 1.0)
        } else {
          colAttr.setXYZ(i, 0.96, 0.92, 0.9)
        }
      }
    }
    colAttr.needsUpdate = true
  }

  rebuildIfNeeded(galaxy: GalaxyParams, palette: PaletteId) {
    const key = `${galaxy.branches}|${galaxy.radius}|${galaxy.spin}|${galaxy.randomness}|${galaxy.power}|${palette}`
    if (key === this.lastKey) return
    this.lastKey = key

    const pos = this.geometry.getAttribute('position') as THREE.BufferAttribute
    const col = this.geometry.getAttribute('aColor') as THREE.BufferAttribute
    const scale = this.geometry.getAttribute('aScale') as THREE.BufferAttribute
    const seed = this.geometry.getAttribute('aSeed') as THREE.BufferAttribute
    const dir = this.geometry.getAttribute('aDirection') as THREE.BufferAttribute

    const p = PALETTES[palette]
    insideColor.set(p.inside)
    outsideColor.set(p.outside)
    highlightColor.set(p.ray)

    // Wide expanded distribution reaching outer Greco-Roman sanctuaries (~2.05x galaxy.radius)
    const maxSpan = galaxy.radius * 2.05
    for (let i = 0; i < MAX_STARS; i++) {
      const isOuterHalo = i % 11 === 0
      const r = isOuterHalo
        ? galaxy.radius * (0.65 + Math.random() * 1.45)
        : Math.pow(Math.random(), 0.86) * maxSpan
      const branch = ((i % galaxy.branches) / galaxy.branches) * Math.PI * 2
      const spin = r * galaxy.spin * 0.52
      const spreadScale = isOuterHalo ? 1.45 : 1.0

      const rx =
        Math.pow(Math.random(), galaxy.power) *
        (Math.random() < 0.5 ? 1 : -1) *
        galaxy.randomness *
        r *
        spreadScale
      const ry =
        Math.pow(Math.random(), galaxy.power) *
        (Math.random() < 0.5 ? 1 : -1) *
        galaxy.randomness *
        r *
        (isOuterHalo ? 0.56 : 0.34)
      const rz =
        Math.pow(Math.random(), galaxy.power) *
        (Math.random() < 0.5 ? 1 : -1) *
        galaxy.randomness *
        r *
        spreadScale

      pos.setXYZ(i, Math.cos(branch + spin) * r + rx, ry, Math.sin(branch + spin) * r + rz)
      const radT = Math.min(1, r / Math.max(maxSpan, 0.1))
      tmpColor.copy(insideColor).lerp(outsideColor, radT)
      if (i % 17 === 0) tmpColor.lerp(highlightColor, 0.52)
      col.setXYZ(i, tmpColor.r, tmpColor.g, tmpColor.b)
      scale.setX(i, 0.38 + Math.random() * 1.25)
      seed.setX(i, Math.random())
      dir.setX(i, (0.52 + Math.random() * 0.88) * (Math.random() < 0.06 ? -1 : 1))
    }

    pos.needsUpdate = true
    col.needsUpdate = true
    scale.needsUpdate = true
    seed.needsUpdate = true
    dir.needsUpdate = true
    this.geometry.computeBoundingSphere()
  }

  update(
    elapsed: number,
    dpr: number,
    count: number,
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
    }
  ) {
    this.rebuildIfNeeded(galaxy, palette)
    const isRose = palette === 'rose_obsidian'
    const isCrimson = palette === 'crimson_obsidian'
    this.recolorDeepField(isRose ? 'rose' : isCrimson ? 'crimson' : 'chroma')

    if (this.geometry.drawRange.count !== count) {
      this.geometry.setDrawRange(0, count)
    }
    const u = this.material.uniforms
    u.uTime.value = reducedMotion ? 0 : elapsed
    u.uSize.value = galaxy.size
    u.uPixelRatio.value = dpr
    u.uSpin.value = choreo.spin * 0.22
    u.uTwinkle.value = reducedMotion ? 0 : galaxy.twinkle
    u.uAudio.value = audioLevel
    u.uBeat.value = beatPulse
    u.uGhosted.value = ghosted ? 1 : 0
    u.uCompression.value = choreo.compression
    u.uShear.value = choreo.shear
    u.uFunnelPull.value = choreo.funnelPull
    u.uCrimsonBias.value = isCrimson ? 1.0 : 0.0
    u.uRoseBias.value = isRose ? 1.0 : 0.0

    if (!reducedMotion) {
      this.deepField.rotation.y = elapsed * 0.008
    }
    this.deepMat.opacity = ghosted ? 0.24 : 0.68
  }

  dispose() {
    this.geometry.dispose()
    this.material.dispose()
    this.deepGeo.dispose()
    this.deepMat.dispose()
  }
}
