import * as THREE from 'three'
import { PALETTES, type PaletteId } from '../state/universe'

const _dummy = new THREE.Object3D()
const _col = new THREE.Color()

/**
 * High-detail instanced orbital Dyson / Astrolabe matrix encircling the 72
 * Greco-Roman sanctuaries. Zero per-frame GC allocations.
 */
export class NoiacoreRingsEngine {
  readonly group = new THREE.Group()

  private readonly pylonGeo: THREE.BufferGeometry
  private readonly pylonMat: THREE.MeshPhysicalMaterial
  private readonly pylons: THREE.InstancedMesh

  private readonly conduitGeo: THREE.BufferGeometry
  private readonly conduitMat: THREE.MeshBasicMaterial
  private readonly conduits: THREE.InstancedMesh

  private readonly nodeGeo: THREE.BufferGeometry
  private readonly nodeMat: THREE.MeshBasicMaterial
  private readonly nodes: THREE.InstancedMesh

  private readonly ringMeshes: THREE.Mesh[] = []
  private readonly ringGeos: THREE.BufferGeometry[] = []
  private readonly ringMats: THREE.MeshStandardMaterial[] = []

  private readonly pylonCount = 120
  private readonly nodeCount = 480

  private readonly pylonAngles: Float32Array
  private readonly pylonRadii: Float32Array
  private readonly pylonHeights: Float32Array
  private readonly pylonTilt: Float32Array

  private readonly nodeAngles: Float32Array
  private readonly nodeRadii: Float32Array
  private readonly nodeSpeeds: Float32Array
  private readonly nodeElevations: Float32Array
  private readonly nodeScale: Float32Array

  constructor() {
    this.group.name = 'noiacore_dyson_rings'

    // Deterministic pseudo-random helper
    let seed = 13898432
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0
      return seed / 4294967296
    }

    // 1. Beveled Obsidian Gate Pylons (120 instances)
    this.pylonGeo = new THREE.CylinderGeometry(0.06, 0.14, 1.0, 6, 1)
    this.pylonMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0c0204'),
      metalness: 0.94,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      emissive: new THREE.Color('#300007'),
      emissiveIntensity: 0.45,
    })
    this.pylons = new THREE.InstancedMesh(this.pylonGeo, this.pylonMat, this.pylonCount)
    this.pylons.frustumCulled = false
    this.pylons.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    // 2. Arterial Crimson Energy Conduits (120 instances)
    this.conduitGeo = new THREE.BoxGeometry(0.028, 0.86, 0.028)
    this.conduitMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#ff0024'),
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    this.conduits = new THREE.InstancedMesh(this.conduitGeo, this.conduitMat, this.pylonCount)
    this.conduits.frustumCulled = false
    this.conduits.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    // 3. Orbiting Relay Nodes (480 instances)
    this.nodeGeo = new THREE.OctahedronGeometry(0.085, 0)
    this.nodeMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#ff2b45'),
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    this.nodes = new THREE.InstancedMesh(this.nodeGeo, this.nodeMat, this.nodeCount)
    this.nodes.frustumCulled = false
    this.nodes.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    this.pylonAngles = new Float32Array(this.pylonCount)
    this.pylonRadii = new Float32Array(this.pylonCount)
    this.pylonHeights = new Float32Array(this.pylonCount)
    this.pylonTilt = new Float32Array(this.pylonCount)

    for (let i = 0; i < this.pylonCount; i++) {
      const band = i % 3
      const radius = band === 0 ? 16.4 : band === 1 ? 26.8 : 39.2
      this.pylonAngles[i] = (i / (this.pylonCount / 3)) * Math.PI * 2 + band * 0.23
      this.pylonRadii[i] = radius + (rand() - 0.5) * 1.4
      this.pylonHeights[i] = band === 0 ? 1.4 + rand() * 0.9 : band === 1 ? 2.1 + rand() * 1.4 : 2.8 + rand() * 1.8
      this.pylonTilt[i] = (rand() - 0.5) * 0.28
    }

    this.nodeAngles = new Float32Array(this.nodeCount)
    this.nodeRadii = new Float32Array(this.nodeCount)
    this.nodeSpeeds = new Float32Array(this.nodeCount)
    this.nodeElevations = new Float32Array(this.nodeCount)
    this.nodeScale = new Float32Array(this.nodeCount)

    for (let i = 0; i < this.nodeCount; i++) {
      const shell = i % 4
      this.nodeAngles[i] = rand() * Math.PI * 2
      this.nodeRadii[i] = 14.2 + shell * 8.6 + (rand() - 0.5) * 3.4
      this.nodeSpeeds[i] = (shell % 2 === 0 ? 1 : -1) * (0.045 + rand() * 0.09)
      this.nodeElevations[i] = (rand() - 0.5) * (2.6 + shell * 1.2)
      this.nodeScale[i] = 0.55 + rand() * 1.45
    }

    // 4. Four Counter-Rotating Astrolabe Monolith Rings
    const ringSpecs = [
      { r: 16.4, tube: 0.045, tiltX: Math.PI / 2, tiltZ: 0.14, color: '#ff0024' },
      { r: 22.8, tube: 0.032, tiltX: Math.PI / 2 + 0.34, tiltZ: -0.22, color: '#8f0016' },
      { r: 30.6, tube: 0.055, tiltX: Math.PI / 2 - 0.18, tiltZ: 0.41, color: '#ff1f38' },
      { r: 41.2, tube: 0.042, tiltX: Math.PI / 2 + 0.09, tiltZ: -0.35, color: '#61000e' },
    ]
    for (const spec of ringSpecs) {
      const geo = new THREE.TorusGeometry(spec.r, spec.tube, 8, 160)
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#140307'),
        metalness: 0.92,
        roughness: 0.24,
        emissive: new THREE.Color(spec.color),
        emissiveIntensity: 0.95,
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.rotation.x = spec.tiltX
      mesh.rotation.z = spec.tiltZ
      this.ringGeos.push(geo)
      this.ringMats.push(mat)
      this.ringMeshes.push(mesh)
      this.group.add(mesh)
    }

    this.group.add(this.pylons, this.conduits, this.nodes)
    this.update(0, 'crimson_obsidian', 0, 0, false)
  }

  update(
    elapsed: number,
    palette: PaletteId,
    audioLevel: number,
    beatPulse: number,
    reducedMotion: boolean
  ): void {
    const t = reducedMotion ? 0 : elapsed
    const pal = PALETTES[palette] || PALETTES.crimson_obsidian
    const isRose = palette === 'rose_obsidian'
    const isCrimson = palette === 'crimson_obsidian'

    const accent = isRose ? '#ff529e' : isCrimson ? '#ff0024' : pal.ray
    _col.set(accent)
    this.conduitMat.color.copy(_col)
    this.conduitMat.opacity = Math.min(1, 0.56 + audioLevel * 0.34 + beatPulse * 0.18)
    this.nodeMat.color.copy(_col)
    this.nodeMat.opacity = Math.min(1, 0.62 + beatPulse * 0.32)
    this.pylonMat.emissive.set(isRose ? '#4a0022' : isCrimson ? '#360008' : pal.outside)

    // Update 120 pylons & conduits
    for (let i = 0; i < this.pylonCount; i++) {
      const band = i % 3
      const spin = t * (band === 0 ? 0.04 : band === 1 ? -0.025 : 0.015)
      const angle = this.pylonAngles[i] + spin
      const r = this.pylonRadii[i]
      const h = this.pylonHeights[i] * (1 + audioLevel * 0.22 + beatPulse * 0.12)
      const y = Math.sin(angle * 3 + t * 0.45) * (0.45 + band * 0.35) - 0.15

      _dummy.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r)
      _dummy.rotation.set(this.pylonTilt[i], -angle, 0)
      _dummy.scale.set(1, h, 1)
      _dummy.updateMatrix()
      this.pylons.setMatrixAt(i, _dummy.matrix)

      // Offset conduit slightly inward so arterial light slices through obsidian
      _dummy.position.set(Math.cos(angle) * (r - 0.12), y, Math.sin(angle) * (r - 0.12))
      _dummy.scale.set(1, h * 1.04, 1)
      _dummy.updateMatrix()
      this.conduits.setMatrixAt(i, _dummy.matrix)
    }
    this.pylons.instanceMatrix.needsUpdate = true
    this.conduits.instanceMatrix.needsUpdate = true

    // Update 480 orbiting relay nodes
    for (let i = 0; i < this.nodeCount; i++) {
      const angle = this.nodeAngles[i] + t * this.nodeSpeeds[i]
      const r = this.nodeRadii[i] + Math.sin(t * 0.6 + i) * 0.38
      const y = this.nodeElevations[i] + Math.cos(t * 0.9 + i * 0.37) * 0.42
      const sc = this.nodeScale[i] * (1 + beatPulse * 0.28)

      _dummy.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r)
      _dummy.rotation.set(t * 0.7 + i, angle, 0)
      _dummy.scale.setScalar(sc)
      _dummy.updateMatrix()
      this.nodes.setMatrixAt(i, _dummy.matrix)
    }
    this.nodes.instanceMatrix.needsUpdate = true

    // Rotate 4 astrolabe rings
    for (let i = 0; i < this.ringMeshes.length; i++) {
      const dir = i % 2 === 0 ? 1 : -1
      this.ringMeshes[i].rotation.y = t * 0.032 * dir * (1 + i * 0.18)
      const mat = this.ringMats[i]
      mat.emissive.copy(_col)
      mat.emissiveIntensity = (i % 2 === 0 ? 0.92 : 0.48) + audioLevel * 0.55 + beatPulse * 0.4
    }
  }

  dispose(): void {
    this.pylonGeo.dispose()
    this.pylonMat.dispose()
    this.conduitGeo.dispose()
    this.conduitMat.dispose()
    this.nodeGeo.dispose()
    this.nodeMat.dispose()
    this.pylons.dispose()
    this.conduits.dispose()
    this.nodes.dispose()
    for (const g of this.ringGeos) g.dispose()
    for (const m of this.ringMats) m.dispose()
  }
}
