import * as THREE from 'three'
import { PALETTES, type PaletteId } from '../state/universe'

export const GALACTIC_PLATFORM_COUNT = 72
const ARMS = 5
const PETALS_PER_CITY = 8
const COLUMNS_PER_CITY = 28
const ARCHES_PER_CITY = 8
const DOMES_PER_CITY = 3
const PEDIMENTS_PER_CITY = 2
const ARCHITRAVES_PER_CITY = 6
const RINGS_PER_CITY = 2
const WISPS_PER_CITY = 8
const UNDERSTRUTS_PER_CITY = 4

// Pre-allocated scratch helpers (zero per-frame GC allocations)
const _dummy = new THREE.Object3D()
const _cityMat = new THREE.Matrix4()
const _tmpMat = new THREE.Matrix4()
const _cityPos = new THREE.Vector3()
const _cityQuat = new THREE.Quaternion()
const _cityEuler = new THREE.Euler()
const _cityScale = new THREE.Vector3()
const _color = new THREE.Color()
const _roseCore = new THREE.Color('#ff0024')
const _roseBright = new THREE.Color('#ff384e')
const _marbleObsidian = new THREE.Color('#070102')
const _roseMarble = new THREE.Color('#1d0207')

function hash01(seed: number): number {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123
  return s - Math.floor(s)
}

interface SanctuarySpec {
  baseRadius: number
  baseAngle: number
  baseY: number
  scale: number
  thickness: number
  spireHeight: number
  keplerSpeed: number
  bobPhase: number
  tiltX: number
  tiltZ: number
  armIndex: number
  deckLocal: THREE.Matrix4
  plazaLocal: THREE.Matrix4
  amphitheaterLocal: THREE.Matrix4
  rimLocal: THREE.Matrix4
  coreLocal: THREE.Matrix4
  spireLocal: THREE.Matrix4
  petalLocals: THREE.Matrix4[]
  columnLocals: THREE.Matrix4[]
  capitalLocals: THREE.Matrix4[]
  archLocals: THREE.Matrix4[]
  domeLocals: THREE.Matrix4[]
  pedimentLocals: THREE.Matrix4[]
  architraveLocals: THREE.Matrix4[]
  ringLocals: THREE.Matrix4[]
  underStrutLocals: THREE.Matrix4[]
  wispOrbits: { r: number; y: number; speed: number; phase: number; size: number }[]
  skyBeamHeight: number
}

function makeRoseAcropolisWingGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape()
  shape.moveTo(0, 0)
  shape.lineTo(0.32, 0.16)
  shape.lineTo(0.24, 0.68)
  shape.lineTo(0, 0.94)
  shape.lineTo(-0.24, 0.68)
  shape.lineTo(-0.32, 0.16)
  shape.closePath()
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.02,
    bevelThickness: 0.02,
  })
  geo.rotateX(-Math.PI / 2)
  geo.computeVertexNormals()
  return geo
}

function makeRomanArchGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape()
  shape.moveTo(-0.2, 0)
  shape.lineTo(0.2, 0)
  shape.lineTo(0.2, 0.34)
  shape.lineTo(-0.2, 0.34)
  shape.closePath()

  const hole = new THREE.Path()
  hole.moveTo(-0.105, 0)
  hole.lineTo(-0.105, 0.16)
  hole.absarc(0, 0.16, 0.105, Math.PI, 0, true)
  hole.lineTo(0.105, 0)
  hole.closePath()
  shape.holes.push(hole)

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.09,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.01,
    bevelThickness: 0.01,
  })
  geo.translate(0, 0, -0.045)
  geo.computeVertexNormals()
  return geo
}

function makeClassicalPedimentGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape()
  shape.moveTo(-0.36, 0)
  shape.lineTo(0.36, 0)
  shape.lineTo(0.36, 0.055)
  shape.lineTo(0, 0.21)
  shape.lineTo(-0.36, 0.055)
  shape.closePath()

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.56,
    bevelEnabled: true,
    bevelSegments: 1,
    steps: 1,
    bevelSize: 0.012,
    bevelThickness: 0.012,
  })
  geo.translate(0, 0, -0.28)
  geo.computeVertexNormals()
  return geo
}

export class GalacticPlatformsEngine {
  readonly group = new THREE.Group()

  private readonly specs: SanctuarySpec[] = []
  private readonly worldPositions = new Float32Array(GALACTIC_PLATFORM_COUNT * 3)
  private lastColorMode: 'crimson' | 'rose' | 'chroma' | null = null

  // Expanded Marble-Obsidian Stylobates & Rose-Terrace Wings
  private readonly deckGeo: THREE.CylinderGeometry
  private readonly deckMat: THREE.MeshPhysicalMaterial
  private readonly deckMesh: THREE.InstancedMesh

  private readonly plazaGeo: THREE.CylinderGeometry
  private readonly plazaMat: THREE.MeshPhysicalMaterial
  private readonly plazaMesh: THREE.InstancedMesh

  private readonly petalGeo: THREE.ExtrudeGeometry
  private readonly petalMat: THREE.MeshPhysicalMaterial
  private readonly petalMesh: THREE.InstancedMesh

  private readonly amphitheaterGeo: THREE.CylinderGeometry
  private readonly amphitheaterMat: THREE.MeshPhysicalMaterial
  private readonly amphitheaterMesh: THREE.InstancedMesh

  private readonly rimGeo: THREE.TorusGeometry
  private readonly rimMat: THREE.MeshBasicMaterial
  private readonly rimMesh: THREE.InstancedMesh

  private readonly coreGeo: THREE.CylinderGeometry
  private readonly coreMat: THREE.MeshBasicMaterial
  private readonly coreMesh: THREE.InstancedMesh

  // Classical Greco-Roman Architecture: 2,016 Columns + 2,016 Capitals + 576 Arches + 216 Domes + 144 Pediments
  private readonly columnGeo: THREE.CylinderGeometry
  private readonly columnMat: THREE.MeshPhysicalMaterial
  private readonly columnMesh: THREE.InstancedMesh

  private readonly capitalGeo: THREE.BoxGeometry
  private readonly capitalMat: THREE.MeshBasicMaterial
  private readonly capitalMesh: THREE.InstancedMesh

  private readonly archGeo: THREE.ExtrudeGeometry
  private readonly archMat: THREE.MeshPhysicalMaterial
  private readonly archMesh: THREE.InstancedMesh

  private readonly domeGeo: THREE.SphereGeometry
  private readonly domeMat: THREE.MeshPhysicalMaterial
  private readonly domeMesh: THREE.InstancedMesh

  private readonly pedimentGeo: THREE.ExtrudeGeometry
  private readonly pedimentMat: THREE.MeshPhysicalMaterial
  private readonly pedimentMesh: THREE.InstancedMesh

  private readonly architraveGeo: THREE.BoxGeometry
  private readonly architraveMat: THREE.MeshStandardMaterial
  private readonly architraveMesh: THREE.InstancedMesh

  // Orbital Celestial Halos, Luminous Rose Wisps & Inverted Vault Foundations
  private readonly haloRingGeo: THREE.TorusGeometry
  private readonly haloRingMat: THREE.MeshBasicMaterial
  private readonly haloRingMesh: THREE.InstancedMesh

  private readonly wispGeo: THREE.OctahedronGeometry
  private readonly wispMat: THREE.MeshBasicMaterial
  private readonly wispMesh: THREE.InstancedMesh

  private readonly spireGeo: THREE.ConeGeometry
  private readonly spireMat: THREE.MeshStandardMaterial
  private readonly spireMesh: THREE.InstancedMesh

  private readonly underStrutGeo: THREE.BoxGeometry
  private readonly underStrutMat: THREE.MeshStandardMaterial
  private readonly underStrutMesh: THREE.InstancedMesh

  private readonly bridgeGeo: THREE.BufferGeometry
  private readonly bridgeMat: THREE.LineBasicMaterial
  private readonly bridgeLines: THREE.LineSegments

  constructor() {
    const mScratch = new THREE.Object3D()

    for (let i = 0; i < GALACTIC_PLATFORM_COUNT; i++) {
      const armIndex = i % ARMS
      const progress = i / (GALACTIC_PLATFORM_COUNT - 1)
      const armOffset = (armIndex / ARMS) * Math.PI * 2
      // Much wider, deeply expanded spiral arm layout (r = 7.6 .. 54.0)
      const baseRadius = 7.6 + Math.pow(progress, 0.85) * 46.4
      const spiralTwist = baseRadius * 0.165 + Math.sin(i * 1.73) * 0.24
      const baseAngle = armOffset + spiralTwist
      const tierBand = i % 3
      const baseY =
        (Math.sin(i * 2.41) * 2.25 + (tierBand - 1) * 1.35) * (0.52 + progress * 1.15)

      // Expanded monumental Greco-Roman Acropolis footprint (scale 1.85 .. 3.65)
      const scale = 1.85 + (1.0 - progress * 0.2) * 1.15 + (i % 7 === 0 ? 0.65 : 0)
      const thickness = 0.22 + (i % 4) * 0.04
      const spireHeight = 1.35 + (i % 5) * 0.42
      const keplerSpeed = (0.095 + 0.72 / (baseRadius + 0.8)) * (i % 13 === 0 ? -0.58 : 1.0)

      const deckTopY = thickness * 0.5
      const plazaTopY = deckTopY + 0.14

      mScratch.position.set(0, 0, 0)
      mScratch.rotation.set(0, 0, 0)
      mScratch.scale.set(1, thickness / 0.22, 1)
      mScratch.updateMatrix()
      const deckLocal = mScratch.matrix.clone()

      mScratch.position.set(0, deckTopY + 0.07, 0)
      mScratch.rotation.set(0, Math.PI / 16, 0)
      mScratch.scale.set(1, 1, 1)
      mScratch.updateMatrix()
      const plazaLocal = mScratch.matrix.clone()

      // Curved Roman Colosseum / Greek Odeon Amphitheater on southern arc
      mScratch.position.set(0, deckTopY + 0.095, 0)
      mScratch.rotation.set(0, (i % 6) * 0.6, 0)
      mScratch.scale.set(1, 1, 1)
      mScratch.updateMatrix()
      const amphitheaterLocal = mScratch.matrix.clone()

      mScratch.position.set(0, deckTopY + 0.02, 0)
      mScratch.rotation.set(0, 0, 0)
      mScratch.scale.set(1, 1, 1)
      mScratch.updateMatrix()
      const rimLocal = mScratch.matrix.clone()

      mScratch.position.set(0, plazaTopY + 0.03, 0)
      mScratch.rotation.set(0, 0, 0)
      mScratch.scale.set(1, 1, 1)
      mScratch.updateMatrix()
      const coreLocal = mScratch.matrix.clone()

      mScratch.position.set(0, -spireHeight * 0.58, 0)
      mScratch.rotation.set(0, 0, 0)
      mScratch.scale.set(1.05, spireHeight, 1.05)
      mScratch.updateMatrix()
      const spireLocal = mScratch.matrix.clone()

      // 8 Broad Blooming Rose-Marble Acropolis Terrace Wings
      const petalLocals: THREE.Matrix4[] = []
      const petalTilt = 0.14 + (i % 3) * 0.04
      for (let p = 0; p < PETALS_PER_CITY; p++) {
        const a = (p / PETALS_PER_CITY) * Math.PI * 2 + Math.PI / 8
        mScratch.position.set(Math.cos(a) * 1.15, deckTopY * 0.45, Math.sin(a) * 1.15)
        mScratch.rotation.set(0, -a + Math.PI / 2, 0)
        mScratch.rotateX(-petalTilt)
        mScratch.scale.set(1.05 + (p % 2) * 0.14, 1, 1.05 + (p % 2) * 0.2)
        mScratch.updateMatrix()
        petalLocals.push(mScratch.matrix.clone())
      }

      // 28 Fluted Corinthian/Ionic Columns + 28 Glowing Rose Capitals
      const columnLocals: THREE.Matrix4[] = []
      const capitalLocals: THREE.Matrix4[] = []
      const addColumn = (cx: number, cy: number, cz: number, height: number, thick = 1.0) => {
        mScratch.position.set(cx, cy, cz)
        mScratch.rotation.set(0, 0, 0)
        mScratch.scale.set(thick, height, thick)
        mScratch.updateMatrix()
        columnLocals.push(mScratch.matrix.clone())

        mScratch.position.set(cx, cy + height, cz)
        mScratch.rotation.set(0, Math.PI / 4, 0)
        mScratch.scale.set(thick, 1.0, thick)
        mScratch.updateMatrix()
        capitalLocals.push(mScratch.matrix.clone())
      }

      // 12 Parthenon Inner Temple Columns (2 rows of 6 framing the upper Forum!)
      const parthenonAngle = (i % 4) * (Math.PI / 4)
      const cosP = Math.cos(parthenonAngle)
      const sinP = Math.sin(parthenonAngle)
      for (let row = 0; row < 2; row++) {
        const localX = (row === 0 ? -0.26 : 0.26)
        for (let col = 0; col < 6; col++) {
          const localZ = -0.24 + (col / 5) * 0.48
          const wx = localX * cosP - localZ * sinP + 0.34 * cosP
          const wz = localX * sinP + localZ * cosP + 0.34 * sinP
          addColumn(wx, plazaTopY, wz, 0.42, 1.05)
        }
      }

      // 12 Sweeping Outer Pantheon / Peristyle Colonnade Columns ringing the Acropolis
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2
        const rCol = 1.12
        addColumn(Math.cos(a) * rCol, deckTopY, Math.sin(a) * rCol, 0.38, 1.0)
      }

      // 4 Tall Imperial Forum Victory Columns flanking the grand entrance axis
      for (let v = 0; v < 4; v++) {
        const side = v % 2 === 0 ? -0.22 : 0.22
        const dist = v < 2 ? -0.92 : -0.62
        const wx = side * cosP - dist * sinP
        const wz = side * sinP + dist * cosP
        addColumn(wx, deckTopY, wz, 0.56 + hash01(i * 19 + v) * 0.14, 1.2)
      }

      // 8 Hollowed Roman Triumphal & Aqueduct Arches
      const archLocals: THREE.Matrix4[] = []
      for (let ar = 0; ar < ARCHES_PER_CITY; ar++) {
        const a = (ar / ARCHES_PER_CITY) * Math.PI * 2
        const isPortal = ar % 2 === 0
        const rArch = isPortal ? 0.88 : 1.24
        const sArch = isPortal ? 1.15 : 0.92
        mScratch.position.set(Math.cos(a) * rArch, deckTopY, Math.sin(a) * rArch)
        mScratch.rotation.set(0, -a + Math.PI / 2, 0)
        mScratch.scale.set(sArch, sArch, sArch)
        mScratch.updateMatrix()
        archLocals.push(mScratch.matrix.clone())
      }

      // 3 Classical Coffered Domes (1 Central Pantheon Rotunda + 2 Flanking Greek Tholoi)
      const domeLocals: THREE.Matrix4[] = []
      mScratch.position.set(-0.24 * cosP, plazaTopY + 0.14, -0.24 * sinP)
      mScratch.rotation.set(0, 0, 0)
      mScratch.scale.set(1.12, 0.98, 1.12)
      mScratch.updateMatrix()
      domeLocals.push(mScratch.matrix.clone())

      for (let d = 0; d < 2; d++) {
        const a = parthenonAngle + (d === 0 ? Math.PI * 0.65 : -Math.PI * 0.65)
        mScratch.position.set(Math.cos(a) * 0.78, deckTopY + 0.16, Math.sin(a) * 0.78)
        mScratch.rotation.set(0, a, 0)
        mScratch.scale.set(0.58, 0.62, 0.58)
        mScratch.updateMatrix()
        domeLocals.push(mScratch.matrix.clone())
      }

      // 2 Triangular Greek Parthenon Pediments crowning the colonnade temples
      const pedimentLocals: THREE.Matrix4[] = []
      mScratch.position.set(0.34 * cosP, plazaTopY + 0.42, 0.34 * sinP)
      mScratch.rotation.set(0, -parthenonAngle, 0)
      mScratch.scale.set(0.88, 0.95, 1.02)
      mScratch.updateMatrix()
      pedimentLocals.push(mScratch.matrix.clone())

      mScratch.position.set(-0.56 * cosP, deckTopY + 0.36, -0.56 * sinP)
      mScratch.rotation.set(0, -parthenonAngle + Math.PI / 2, 0)
      mScratch.scale.set(0.68, 0.78, 0.74)
      mScratch.updateMatrix()
      pedimentLocals.push(mScratch.matrix.clone())

      // 6 Marble Entablature / Aqueduct Lintels bridging the outer peristyle
      const architraveLocals: THREE.Matrix4[] = []
      for (let at = 0; at < ARCHITRAVES_PER_CITY; at++) {
        const a = (at / ARCHITRAVES_PER_CITY) * Math.PI * 2 + Math.PI / 6
        mScratch.position.set(Math.cos(a) * 1.12, deckTopY + 0.38, Math.sin(a) * 1.12)
        mScratch.rotation.set(0, -a, 0)
        mScratch.scale.set(0.11, 0.055, 0.64)
        mScratch.updateMatrix()
        architraveLocals.push(mScratch.matrix.clone())
      }

      // 2 Celestial Astrolabe Rose-Neon Rings hovering above the Acropolis domes
      const ringLocals: THREE.Matrix4[] = []
      for (let rIdx = 0; rIdx < RINGS_PER_CITY; rIdx++) {
        const tilt = rIdx === 0 ? 0.12 : -0.15
        const yOff = plazaTopY + 0.55 + rIdx * 0.3
        const rScale = rIdx === 0 ? 0.96 : 0.68
        mScratch.position.set(0, yOff, 0)
        mScratch.rotation.set(Math.PI / 2 + tilt, 0, rIdx * 0.55)
        mScratch.scale.set(rScale, rScale, 1)
        mScratch.updateMatrix()
        ringLocals.push(mScratch.matrix.clone())
      }

      // 4 Underslung Roman Vault Buttresses beneath the sanctuary island
      const underStrutLocals: THREE.Matrix4[] = []
      for (let u = 0; u < UNDERSTRUTS_PER_CITY; u++) {
        const a = (u / UNDERSTRUTS_PER_CITY) * Math.PI * 2
        mScratch.position.set(Math.cos(a) * 0.52, -spireHeight * 0.42, Math.sin(a) * 0.52)
        mScratch.rotation.set(0, -a, 0.38)
        mScratch.scale.set(0.08, spireHeight * 0.72, 0.34)
        mScratch.updateMatrix()
        underStrutLocals.push(mScratch.matrix.clone())
      }

      const wispOrbits = []
      for (let sh = 0; sh < WISPS_PER_CITY; sh++) {
        const sA = hash01(i * 41 + sh * 7 + 1)
        const sB = hash01(i * 41 + sh * 7 + 2)
        wispOrbits.push({
          r: 0.52 + sA * 0.92,
          y: plazaTopY + 0.25 + sB * 0.68,
          speed: (0.62 + sA * 0.95) * (sh % 2 === 0 ? 1 : -1),
          phase: (sh / WISPS_PER_CITY) * Math.PI * 2 + sB * 1.2,
          size: 0.85 + sA * 0.65,
        })
      }

      this.specs.push({
        baseRadius,
        baseAngle,
        baseY,
        scale,
        thickness,
        spireHeight,
        keplerSpeed,
        bobPhase: i * 0.618,
        tiltX: Math.sin(i * 1.9) * 0.055,
        tiltZ: Math.cos(i * 2.3) * 0.055,
        armIndex,
        deckLocal,
        plazaLocal,
        amphitheaterLocal,
        rimLocal,
        coreLocal,
        spireLocal,
        petalLocals,
        columnLocals,
        capitalLocals,
        archLocals,
        domeLocals,
        pedimentLocals,
        architraveLocals,
        ringLocals,
        underStrutLocals,
        wispOrbits,
        skyBeamHeight: 1.65 + hash01(i * 19) * 1.25,
      })
    }

    // Shared Materials (Rose-Quartz Marble, Obsidian Smoked Glass & Neon Rose Light)
    this.deckGeo = new THREE.CylinderGeometry(1.32, 1.02, 0.22, 16, 1)
    this.deckMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#14040c'),
      metalness: 0.88,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      iridescence: 0.86,
      iridescenceIOR: 1.48,
      sheen: 1.0,
      sheenColor: new THREE.Color('#ff529e'),
      emissive: new THREE.Color('#300018'),
      emissiveIntensity: 0.45,
      envMapIntensity: 2.3,
    })
    this.deckMesh = new THREE.InstancedMesh(this.deckGeo, this.deckMat, GALACTIC_PLATFORM_COUNT)
    this.deckMesh.frustumCulled = false
    this.deckMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    this.plazaGeo = new THREE.CylinderGeometry(0.74, 0.86, 0.14, 16, 1)
    this.plazaMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#240816'),
      metalness: 0.82,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      sheen: 0.9,
      sheenColor: new THREE.Color('#ff80ba'),
      emissive: new THREE.Color('#470022'),
      emissiveIntensity: 0.42,
      envMapIntensity: 2.1,
    })
    this.plazaMesh = new THREE.InstancedMesh(this.plazaGeo, this.plazaMat, GALACTIC_PLATFORM_COUNT)
    this.plazaMesh.frustumCulled = false
    this.plazaMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    this.petalGeo = makeRoseAcropolisWingGeometry()
    this.petalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1a0510'),
      metalness: 0.92,
      roughness: 0.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      iridescence: 0.92,
      sheen: 1.0,
      sheenColor: new THREE.Color('#ff4594'),
      emissive: new THREE.Color('#4d0024'),
      emissiveIntensity: 0.48,
      envMapIntensity: 2.4,
    })
    this.petalMesh = new THREE.InstancedMesh(
      this.petalGeo,
      this.petalMat,
      GALACTIC_PLATFORM_COUNT * PETALS_PER_CITY
    )
    this.petalMesh.frustumCulled = false
    this.petalMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    // Stepped Roman Colosseum / Odeon Semicircle
    this.amphitheaterGeo = new THREE.CylinderGeometry(0.95, 1.06, 0.19, 24, 1, false, 0, Math.PI)
    this.amphitheaterMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#2a0b1b'),
      metalness: 0.78,
      roughness: 0.2,
      clearcoat: 0.88,
      sheen: 0.85,
      sheenColor: new THREE.Color('#ff70ae'),
      emissive: new THREE.Color('#3b001c'),
      emissiveIntensity: 0.36,
      envMapIntensity: 1.9,
    })
    this.amphitheaterMesh = new THREE.InstancedMesh(
      this.amphitheaterGeo,
      this.amphitheaterMat,
      GALACTIC_PLATFORM_COUNT
    )
    this.amphitheaterMesh.frustumCulled = false
    this.amphitheaterMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    this.rimGeo = new THREE.TorusGeometry(1.33, 0.026, 8, 32)
    this.rimGeo.rotateX(Math.PI / 2)
    this.rimMat = new THREE.MeshBasicMaterial({
      color: '#ff4290',
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    })
    this.rimMesh = new THREE.InstancedMesh(this.rimGeo, this.rimMat, GALACTIC_PLATFORM_COUNT)
    this.rimMesh.frustumCulled = false
    this.rimMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    this.coreGeo = new THREE.CylinderGeometry(0.28, 0.34, 0.22, 16, 1)
    this.coreMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.94,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    })
    this.coreMesh = new THREE.InstancedMesh(this.coreGeo, this.coreMat, GALACTIC_PLATFORM_COUNT)
    this.coreMesh.frustumCulled = false
    this.coreMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    // 2,016 Fluted Greco-Roman Columns
    this.columnGeo = new THREE.CylinderGeometry(0.032, 0.044, 1.0, 10)
    this.columnGeo.translate(0, 0.5, 0)
    this.columnMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      metalness: 0.72,
      roughness: 0.16,
      clearcoat: 1.0,
      sheen: 0.9,
      sheenColor: new THREE.Color('#ff85bc'),
      emissive: new THREE.Color('#4a0a28'),
      emissiveIntensity: 0.42,
      envMapIntensity: 2.2,
    })
    this.columnMesh = new THREE.InstancedMesh(
      this.columnGeo,
      this.columnMat,
      GALACTIC_PLATFORM_COUNT * COLUMNS_PER_CITY
    )
    this.columnMesh.frustumCulled = false
    this.columnMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    // 2,016 Luminous Rose Corinthian Capitals
    this.capitalGeo = new THREE.BoxGeometry(0.095, 0.038, 0.095)
    this.capitalMat = new THREE.MeshBasicMaterial({
      color: '#ff66aa',
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    })
    this.capitalMesh = new THREE.InstancedMesh(
      this.capitalGeo,
      this.capitalMat,
      GALACTIC_PLATFORM_COUNT * COLUMNS_PER_CITY
    )
    this.capitalMesh.frustumCulled = false
    this.capitalMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    // 576 Hollowed Semicircular Roman Triumphal & Aqueduct Arches
    this.archGeo = makeRomanArchGeometry()
    this.archMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      metalness: 0.76,
      roughness: 0.16,
      clearcoat: 1.0,
      sheen: 0.95,
      sheenColor: new THREE.Color('#ff5ca4'),
      emissive: new THREE.Color('#52052b'),
      emissiveIntensity: 0.48,
      envMapIntensity: 2.3,
    })
    this.archMesh = new THREE.InstancedMesh(
      this.archGeo,
      this.archMat,
      GALACTIC_PLATFORM_COUNT * ARCHES_PER_CITY
    )
    this.archMesh.frustumCulled = false
    this.archMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    // 216 Pantheon & Greek Tholos Coffered Domes
    this.domeGeo = new THREE.SphereGeometry(0.32, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52)
    this.domeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#2d091c'),
      metalness: 0.88,
      roughness: 0.12,
      clearcoat: 1.0,
      iridescence: 0.95,
      sheen: 1.0,
      sheenColor: new THREE.Color('#ff80ba'),
      emissive: new THREE.Color('#6b0838'),
      emissiveIntensity: 0.52,
      envMapIntensity: 2.5,
    })
    this.domeMesh = new THREE.InstancedMesh(
      this.domeGeo,
      this.domeMat,
      GALACTIC_PLATFORM_COUNT * DOMES_PER_CITY
    )
    this.domeMesh.frustumCulled = false
    this.domeMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    // 144 Greek Parthenon Triangular Pediments
    this.pedimentGeo = makeClassicalPedimentGeometry()
    this.pedimentMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#380d22'),
      metalness: 0.84,
      roughness: 0.14,
      clearcoat: 1.0,
      sheen: 1.0,
      sheenColor: new THREE.Color('#ff66aa'),
      emissive: new THREE.Color('#5c0830'),
      emissiveIntensity: 0.48,
      envMapIntensity: 2.3,
    })
    this.pedimentMesh = new THREE.InstancedMesh(
      this.pedimentGeo,
      this.pedimentMat,
      GALACTIC_PLATFORM_COUNT * PEDIMENTS_PER_CITY
    )
    this.pedimentMesh.frustumCulled = false
    this.pedimentMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    // 432 Classical Entablature Lintels
    this.architraveGeo = new THREE.BoxGeometry(1, 1, 1)
    this.architraveMat = new THREE.MeshStandardMaterial({
      color: '#2a0919',
      metalness: 0.78,
      roughness: 0.22,
      emissive: '#590830',
      emissiveIntensity: 0.42,
    })
    this.architraveMesh = new THREE.InstancedMesh(
      this.architraveGeo,
      this.architraveMat,
      GALACTIC_PLATFORM_COUNT * ARCHITRAVES_PER_CITY
    )
    this.architraveMesh.frustumCulled = false
    this.architraveMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    // 144 Celestial Rose-Pink Astrolabe Rings
    this.haloRingGeo = new THREE.TorusGeometry(1.18, 0.014, 6, 36)
    this.haloRingMat = new THREE.MeshBasicMaterial({
      color: '#ff529e',
      transparent: true,
      opacity: 0.46,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    })
    this.haloRingMesh = new THREE.InstancedMesh(
      this.haloRingGeo,
      this.haloRingMat,
      GALACTIC_PLATFORM_COUNT * RINGS_PER_CITY
    )
    this.haloRingMesh.frustumCulled = false
    this.haloRingMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    // 576 Seraphic Rose-Light Wisps Orbiting Each Sanctuary
    this.wispGeo = new THREE.OctahedronGeometry(0.026, 0)
    this.wispMat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    })
    this.wispMesh = new THREE.InstancedMesh(
      this.wispGeo,
      this.wispMat,
      GALACTIC_PLATFORM_COUNT * WISPS_PER_CITY
    )
    this.wispMesh.frustumCulled = false
    this.wispMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    // 72 Inverted Temple Vault Keels + 288 Underslung Buttresses
    this.spireGeo = new THREE.ConeGeometry(0.46, 1.38, 8)
    this.spireGeo.rotateX(Math.PI)
    this.spireMat = new THREE.MeshStandardMaterial({
      color: '#18040e',
      metalness: 0.88,
      roughness: 0.22,
      emissive: '#7a0038',
      emissiveIntensity: 0.42,
    })
    this.spireMesh = new THREE.InstancedMesh(this.spireGeo, this.spireMat, GALACTIC_PLATFORM_COUNT)
    this.spireMesh.frustumCulled = false
    this.spireMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    this.underStrutGeo = new THREE.BoxGeometry(1, 1, 1)
    this.underStrutMat = new THREE.MeshStandardMaterial({
      color: '#1b0510',
      metalness: 0.9,
      roughness: 0.2,
      emissive: '#8f0042',
      emissiveIntensity: 0.36,
    })
    this.underStrutMesh = new THREE.InstancedMesh(
      this.underStrutGeo,
      this.underStrutMat,
      GALACTIC_PLATFORM_COUNT * UNDERSTRUTS_PER_CITY
    )
    this.underStrutMesh.frustumCulled = false
    this.underStrutMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    // Aqueduct Sky-Bridges Linking All 72 Greco-Roman Sanctuaries + 72 Oculus Sky Beams
    const bridgeCount = GALACTIC_PLATFORM_COUNT - ARMS
    const totalSegments = bridgeCount + GALACTIC_PLATFORM_COUNT
    this.bridgeGeo = new THREE.BufferGeometry()
    this.bridgeGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array(totalSegments * 2 * 3), 3)
    )
    this.bridgeMat = new THREE.LineBasicMaterial({
      color: '#ff4290',
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    this.bridgeLines = new THREE.LineSegments(this.bridgeGeo, this.bridgeMat)
    this.bridgeLines.frustumCulled = false
    this.bridgeLines.renderOrder = 2

    this.applyColorMode('crimson')

    this.group.add(
      this.bridgeLines,
      this.spireMesh,
      this.underStrutMesh,
      this.deckMesh,
      this.plazaMesh,
      this.petalMesh,
      this.amphitheaterMesh,
      this.rimMesh,
      this.coreMesh,
      this.columnMesh,
      this.capitalMesh,
      this.architraveMesh,
      this.archMesh,
      this.domeMesh,
      this.pedimentMesh,
      this.haloRingMesh,
      this.wispMesh
    )
  }

  getPlatformWorldPosition(index: number, out: THREE.Vector3): THREE.Vector3 {
    const clamped =
      ((index % GALACTIC_PLATFORM_COUNT) + GALACTIC_PLATFORM_COUNT) % GALACTIC_PLATFORM_COUNT
    const o = clamped * 3
    out.set(this.worldPositions[o], this.worldPositions[o + 1], this.worldPositions[o + 2])
    return out
  }

  getPlatformScale(index: number): number {
    const clamped =
      ((index % GALACTIC_PLATFORM_COUNT) + GALACTIC_PLATFORM_COUNT) % GALACTIC_PLATFORM_COUNT
    return this.specs[clamped]?.scale ?? 2.4
  }

  private applyColorMode(mode: 'crimson' | 'rose' | 'chroma') {
    if (this.lastColorMode === mode) return
    this.lastColorMode = mode

    if (mode === 'rose') {
      _marbleObsidian.set('#1c0813')
      _roseMarble.set('#381026')
      _roseCore.set('#ff4290')
      _roseBright.set('#ff99c8')
      this.deckMat.color.set('#14040c')
      this.deckMat.sheenColor.set('#ff529e')
      this.deckMat.emissive.set('#300018')
      this.plazaMat.color.set('#240816')
      this.plazaMat.sheenColor.set('#ff80ba')
      this.plazaMat.emissive.set('#470022')
      this.petalMat.color.set('#1a0510')
      this.petalMat.sheenColor.set('#ff4594')
      this.petalMat.emissive.set('#4d0024')
      this.amphitheaterMat.color.set('#2a0b1b')
      this.amphitheaterMat.sheenColor.set('#ff70ae')
      this.amphitheaterMat.emissive.set('#3b001c')
      this.columnMat.sheenColor.set('#ff85bc')
      this.columnMat.emissive.set('#4a0a28')
      this.archMat.sheenColor.set('#ff5ca4')
      this.archMat.emissive.set('#52052b')
      this.domeMat.color.set('#2d091c')
      this.domeMat.sheenColor.set('#ff80ba')
      this.domeMat.emissive.set('#6b0838')
      this.pedimentMat.color.set('#380d22')
      this.pedimentMat.sheenColor.set('#ff66aa')
      this.pedimentMat.emissive.set('#5c0830')
      this.architraveMat.color.set('#2a0919')
      this.architraveMat.emissive.set('#590830')
      this.spireMat.color.set('#18040e')
      this.spireMat.emissive.set('#7a0038')
      this.underStrutMat.color.set('#1b0510')
      this.underStrutMat.emissive.set('#8f0042')
    } else if (mode === 'crimson') {
      _marbleObsidian.set('#050001')
      _roseMarble.set('#1c0105')
      _roseCore.set('#ff0024')
      _roseBright.set('#ff3044')
      this.deckMat.color.set('#050001')
      this.deckMat.sheenColor.set('#ff0024')
      this.deckMat.emissive.set('#220005')
      this.plazaMat.color.set('#090002')
      this.plazaMat.sheenColor.set('#ff1f38')
      this.plazaMat.emissive.set('#360008')
      this.petalMat.color.set('#070001')
      this.petalMat.sheenColor.set('#ff0024')
      this.petalMat.emissive.set('#3d0009')
      this.amphitheaterMat.color.set('#0b0002')
      this.amphitheaterMat.sheenColor.set('#ff1e3a')
      this.amphitheaterMat.emissive.set('#2b0006')
      this.columnMat.sheenColor.set('#ff1f38')
      this.columnMat.emissive.set('#2b0006')
      this.archMat.sheenColor.set('#ff0024')
      this.archMat.emissive.set('#360008')
      this.domeMat.color.set('#0a0002')
      this.domeMat.sheenColor.set('#ff1f38')
      this.domeMat.emissive.set('#4d000b')
      this.pedimentMat.color.set('#0d0003')
      this.pedimentMat.sheenColor.set('#ff1a36')
      this.pedimentMat.emissive.set('#400009')
      this.architraveMat.color.set('#0a0002')
      this.architraveMat.emissive.set('#3a0008')
      this.spireMat.color.set('#060001')
      this.spireMat.emissive.set('#5c000d')
      this.underStrutMat.color.set('#080002')
      this.underStrutMat.emissive.set('#6e0010')
    } else {
      _marbleObsidian.set('#0c080a')
      _roseMarble.set('#261419')
      this.deckMat.color.set('#0c080a')
      this.deckMat.sheenColor.set('#ffd700')
      this.deckMat.emissive.set('#24080e')
      this.plazaMat.color.set('#140c10')
      this.plazaMat.sheenColor.set('#4de8e0')
      this.plazaMat.emissive.set('#2e0a12')
      this.petalMat.color.set('#0e090c')
      this.petalMat.sheenColor.set('#ff2b4d')
      this.petalMat.emissive.set('#30060e')
      this.amphitheaterMat.color.set('#160d12')
      this.amphitheaterMat.sheenColor.set('#ff6a3d')
      this.amphitheaterMat.emissive.set('#26070c')
      this.columnMat.sheenColor.set('#ffd700')
      this.columnMat.emissive.set('#26090e')
      this.archMat.sheenColor.set('#4de8e0')
      this.archMat.emissive.set('#2e080e')
      this.domeMat.color.set('#180d12')
      this.domeMat.sheenColor.set('#ffd700')
      this.domeMat.emissive.set('#3d0a12')
      this.pedimentMat.color.set('#1c0f14')
      this.pedimentMat.sheenColor.set('#ffd700')
      this.pedimentMat.emissive.set('#360a10')
      this.architraveMat.color.set('#150c10')
      this.architraveMat.emissive.set('#2e0810')
      this.spireMat.color.set('#0b0709')
      this.spireMat.emissive.set('#590014')
      this.underStrutMat.color.set('#0e080b')
      this.underStrutMat.emissive.set('#660018')
    }

    for (let i = 0; i < GALACTIC_PLATFORM_COUNT; i++) {
      for (let c = 0; c < COLUMNS_PER_CITY; c++) {
        const idx = i * COLUMNS_PER_CITY + c
        _color.copy(_marbleObsidian).lerp(_roseMarble, 0.35 + hash01(idx * 17) * 0.65)
        this.columnMesh.setColorAt(idx, _color)
      }
      for (let a = 0; a < ARCHES_PER_CITY; a++) {
        const idx = i * ARCHES_PER_CITY + a
        _color.copy(_marbleObsidian).lerp(_roseMarble, 0.4 + hash01(idx * 29) * 0.6)
        this.archMesh.setColorAt(idx, _color)
      }
      for (let sh = 0; sh < WISPS_PER_CITY; sh++) {
        const idx = i * WISPS_PER_CITY + sh
        _color.copy(_roseCore).lerp(_roseBright, hash01(idx * 23))
        this.wispMesh.setColorAt(idx, _color)
      }
    }
    if (this.columnMesh.instanceColor) this.columnMesh.instanceColor.needsUpdate = true
    if (this.archMesh.instanceColor) this.archMesh.instanceColor.needsUpdate = true
    if (this.wispMesh.instanceColor) this.wispMesh.instanceColor.needsUpdate = true
  }

  update(
    elapsed: number,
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
    const p = PALETTES[palette]
    const isRose = palette === 'rose_obsidian'
    const isCrimson = palette === 'crimson_obsidian'
    const spinRate = choreo.spin * 0.08
    const t = reducedMotion ? 0 : elapsed

    _roseCore.set(isRose ? '#ff4290' : isCrimson ? '#ff0024' : p.inside)
    _roseBright.set(isRose ? '#ff99c8' : isCrimson ? '#ff364d' : p.ray)
    this.applyColorMode(isRose ? 'rose' : isCrimson ? 'crimson' : 'chroma')

    this.rimMat.color.copy(_roseCore)
    this.rimMat.opacity = ghosted ? 0.34 : 0.82 + beatPulse * 0.18
    this.capitalMat.color.copy(_roseBright)
    this.capitalMat.opacity = ghosted ? 0.3 : 0.78 + beatPulse * 0.22
    this.haloRingMat.color.copy(_roseCore)
    this.haloRingMat.opacity = ghosted ? 0.16 : 0.4 + audioLevel * 0.28 + beatPulse * 0.18
    this.bridgeMat.color.copy(_roseCore)
    this.bridgeMat.opacity = ghosted ? 0.14 : 0.28 + audioLevel * 0.26 + beatPulse * 0.16

    let petalIdx = 0
    let colIdx = 0
    let archIdx = 0
    let domeIdx = 0
    let pedIdx = 0
    let archiIdx = 0
    let ringIdx = 0
    let underIdx = 0
    let wispIdx = 0

    for (let i = 0; i < GALACTIC_PLATFORM_COUNT; i++) {
      const sp = this.specs[i]
      const r = sp.baseRadius * (0.64 + 0.36 * choreo.compression)
      const angle = sp.baseAngle + t * spinRate * sp.keplerSpeed

      let x = Math.cos(angle) * r
      let z = Math.sin(angle) * r
      let y = sp.baseY

      if (choreo.shear > 0.01) {
        const rip = Math.sin(angle * 3.0 + t * 0.9 + sp.bobPhase) * choreo.shear
        x *= 1 + rip * 0.16
        z *= 1 + rip * 0.16
        y += Math.cos(r * 0.55 - t * 1.4 + sp.bobPhase) * choreo.shear * 1.05
      }

      y -= Math.exp(-r * 0.085) * choreo.funnelPull * 2.8
      if (!reducedMotion) {
        y += Math.sin(t * 0.58 + sp.bobPhase) * (0.2 + audioLevel * 0.3)
      }

      this.worldPositions[i * 3] = x
      this.worldPositions[i * 3 + 1] = y
      this.worldPositions[i * 3 + 2] = z

      const pulseScale = sp.scale * (1 + beatPulse * 0.045 * (i % 3 === 0 ? 1 : 0.35))
      const yaw = -angle + t * 0.045 * (i % 2 === 0 ? 1 : -1)
      const pitch = sp.tiltX + Math.sin(t * 0.35 + sp.bobPhase) * 0.03 * (1 + choreo.shear * 2.0)
      const roll = sp.tiltZ + Math.cos(t * 0.3 + sp.bobPhase) * 0.03 * (1 + choreo.shear * 2.0)

      _cityPos.set(x, y, z)
      _cityEuler.set(pitch, yaw, roll)
      _cityQuat.setFromEuler(_cityEuler)
      _cityScale.set(pulseScale, pulseScale, pulseScale)
      _cityMat.compose(_cityPos, _cityQuat, _cityScale)

      // Stylobate Foundations
      _tmpMat.multiplyMatrices(_cityMat, sp.deckLocal)
      this.deckMesh.setMatrixAt(i, _tmpMat)

      _tmpMat.multiplyMatrices(_cityMat, sp.plazaLocal)
      this.plazaMesh.setMatrixAt(i, _tmpMat)

      _tmpMat.multiplyMatrices(_cityMat, sp.amphitheaterLocal)
      this.amphitheaterMesh.setMatrixAt(i, _tmpMat)

      _tmpMat.multiplyMatrices(_cityMat, sp.rimLocal)
      this.rimMesh.setMatrixAt(i, _tmpMat)

      _tmpMat.multiplyMatrices(_cityMat, sp.coreLocal)
      this.coreMesh.setMatrixAt(i, _tmpMat)

      const shimmer = 0.55 + 0.45 * Math.sin(t * 1.8 + sp.bobPhase * 3.1)
      _color.copy(_marbleObsidian).lerp(_roseBright, 0.48 + 0.52 * shimmer)
      if (ghosted) _color.multiplyScalar(0.45)
      this.coreMesh.setColorAt(i, _color)

      _tmpMat.multiplyMatrices(_cityMat, sp.spireLocal)
      this.spireMesh.setMatrixAt(i, _tmpMat)

      for (let pIdx = 0; pIdx < PETALS_PER_CITY; pIdx++) {
        _tmpMat.multiplyMatrices(_cityMat, sp.petalLocals[pIdx])
        this.petalMesh.setMatrixAt(petalIdx++, _tmpMat)
      }

      for (let cIdx = 0; cIdx < COLUMNS_PER_CITY; cIdx++) {
        _tmpMat.multiplyMatrices(_cityMat, sp.columnLocals[cIdx])
        this.columnMesh.setMatrixAt(colIdx, _tmpMat)

        _tmpMat.multiplyMatrices(_cityMat, sp.capitalLocals[cIdx])
        this.capitalMesh.setMatrixAt(colIdx, _tmpMat)
        colIdx++
      }

      for (let aIdx = 0; aIdx < ARCHES_PER_CITY; aIdx++) {
        _tmpMat.multiplyMatrices(_cityMat, sp.archLocals[aIdx])
        this.archMesh.setMatrixAt(archIdx++, _tmpMat)
      }

      for (let dIdx = 0; dIdx < DOMES_PER_CITY; dIdx++) {
        _tmpMat.multiplyMatrices(_cityMat, sp.domeLocals[dIdx])
        this.domeMesh.setMatrixAt(domeIdx++, _tmpMat)
      }

      for (let pdIdx = 0; pdIdx < PEDIMENTS_PER_CITY; pdIdx++) {
        _tmpMat.multiplyMatrices(_cityMat, sp.pedimentLocals[pdIdx])
        this.pedimentMesh.setMatrixAt(pedIdx++, _tmpMat)
      }

      for (let atIdx = 0; atIdx < ARCHITRAVES_PER_CITY; atIdx++) {
        _tmpMat.multiplyMatrices(_cityMat, sp.architraveLocals[atIdx])
        this.architraveMesh.setMatrixAt(archiIdx++, _tmpMat)
      }

      for (let rIdx = 0; rIdx < RINGS_PER_CITY; rIdx++) {
        _tmpMat.multiplyMatrices(_cityMat, sp.ringLocals[rIdx])
        this.haloRingMesh.setMatrixAt(ringIdx++, _tmpMat)
      }

      for (let uIdx = 0; uIdx < UNDERSTRUTS_PER_CITY; uIdx++) {
        _tmpMat.multiplyMatrices(_cityMat, sp.underStrutLocals[uIdx])
        this.underStrutMesh.setMatrixAt(underIdx++, _tmpMat)
      }

      for (let sh = 0; sh < WISPS_PER_CITY; sh++) {
        const orbit = sp.wispOrbits[sh]
        const sAngle = orbit.phase + t * orbit.speed
        _dummy.position.set(
          Math.cos(sAngle) * orbit.r,
          orbit.y + Math.sin(t * 2.0 + orbit.phase) * 0.05,
          Math.sin(sAngle) * orbit.r
        )
        _dummy.rotation.set(0, -sAngle, 0)
        _dummy.scale.set(orbit.size, orbit.size * 0.65, orbit.size * 1.8)
        _dummy.updateMatrix()
        _tmpMat.multiplyMatrices(_cityMat, _dummy.matrix)
        this.wispMesh.setMatrixAt(wispIdx++, _tmpMat)
      }
    }

    this.deckMesh.instanceMatrix.needsUpdate = true
    this.plazaMesh.instanceMatrix.needsUpdate = true
    this.petalMesh.instanceMatrix.needsUpdate = true
    this.amphitheaterMesh.instanceMatrix.needsUpdate = true
    this.rimMesh.instanceMatrix.needsUpdate = true
    this.coreMesh.instanceMatrix.needsUpdate = true
    if (this.coreMesh.instanceColor) this.coreMesh.instanceColor.needsUpdate = true
    this.columnMesh.instanceMatrix.needsUpdate = true
    this.capitalMesh.instanceMatrix.needsUpdate = true
    this.archMesh.instanceMatrix.needsUpdate = true
    this.domeMesh.instanceMatrix.needsUpdate = true
    this.pedimentMesh.instanceMatrix.needsUpdate = true
    this.architraveMesh.instanceMatrix.needsUpdate = true
    this.haloRingMesh.instanceMatrix.needsUpdate = true
    this.wispMesh.instanceMatrix.needsUpdate = true
    this.spireMesh.instanceMatrix.needsUpdate = true
    this.underStrutMesh.instanceMatrix.needsUpdate = true

    const bPos = this.bridgeGeo.getAttribute('position') as THREE.BufferAttribute
    let seg = 0
    for (let i = ARMS; i < GALACTIC_PLATFORM_COUNT; i++) {
      const prev = i - ARMS
      const o0 = prev * 3
      const o1 = i * 3
      bPos.setXYZ(seg * 2, this.worldPositions[o0], this.worldPositions[o0 + 1], this.worldPositions[o0 + 2])
      bPos.setXYZ(seg * 2 + 1, this.worldPositions[o1], this.worldPositions[o1 + 1], this.worldPositions[o1 + 2])
      seg++
    }
    for (let i = 0; i < GALACTIC_PLATFORM_COUNT; i++) {
      const o = i * 3
      const cx = this.worldPositions[o]
      const cy = this.worldPositions[o + 1]
      const cz = this.worldPositions[o + 2]
      const beamH = this.specs[i].skyBeamHeight * this.specs[i].scale * (1 + audioLevel * 0.45)
      bPos.setXYZ(seg * 2, cx, cy + 0.15, cz)
      bPos.setXYZ(seg * 2 + 1, cx, cy + beamH, cz)
      seg++
    }
    bPos.needsUpdate = true
    this.bridgeGeo.setDrawRange(0, seg * 2)
  }

  dispose() {
    this.deckGeo.dispose()
    this.deckMat.dispose()
    this.plazaGeo.dispose()
    this.plazaMat.dispose()
    this.petalGeo.dispose()
    this.petalMat.dispose()
    this.amphitheaterGeo.dispose()
    this.amphitheaterMat.dispose()
    this.rimGeo.dispose()
    this.rimMat.dispose()
    this.coreGeo.dispose()
    this.coreMat.dispose()
    this.columnGeo.dispose()
    this.columnMat.dispose()
    this.capitalGeo.dispose()
    this.capitalMat.dispose()
    this.archGeo.dispose()
    this.archMat.dispose()
    this.domeGeo.dispose()
    this.domeMat.dispose()
    this.pedimentGeo.dispose()
    this.pedimentMat.dispose()
    this.architraveGeo.dispose()
    this.architraveMat.dispose()
    this.haloRingGeo.dispose()
    this.haloRingMat.dispose()
    this.wispGeo.dispose()
    this.wispMat.dispose()
    this.spireGeo.dispose()
    this.spireMat.dispose()
    this.underStrutGeo.dispose()
    this.underStrutMat.dispose()
    this.bridgeGeo.dispose()
    this.bridgeMat.dispose()
  }
}
