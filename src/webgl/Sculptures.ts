import * as THREE from 'three'
import { PALETTES, type PaletteId } from '../state/universe'
import { ACCRETION_FRAG, ACCRETION_VERT } from './shaders/accretion.glsl.ts'
import { PLASMA_CORE_FRAG, PLASMA_CORE_VERT } from './shaders/plasmaCore.glsl.ts'
import { LIQUID_GOLD_FRAG, LIQUID_GOLD_VERT } from './shaders/liquidGold.glsl.ts'
import { createBelentaniMaterials, type BelentaniMaterialLibrary } from './materials'
import { ChapterMonumentsRig } from './ChapterMonuments'
import { RadialAstrolabeDial } from './RadialAstrolabe'

const tmpColor = new THREE.Color()
const tmpColor2 = new THREE.Color()

const SIG_COLORS = ['#FFD700', '#4DE8E0', '#B026FF', '#FF003C', '#F5F5F5']

function makeBladeGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape()
  shape.moveTo(0, -0.66)
  shape.lineTo(0.17, -0.22)
  shape.lineTo(0.085, 0.66)
  shape.lineTo(-0.085, 0.66)
  shape.lineTo(-0.17, -0.22)
  shape.closePath()
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.09,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.03,
    bevelThickness: 0.03,
  })
  geo.center()
  geo.computeVertexNormals()
  return geo
}

function makeContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')!
  const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 124)
  g.addColorStop(0, 'rgba(7, 4, 10, 0.92)')
  g.addColorStop(0.42, 'rgba(212, 175, 55, 0.14)')
  g.addColorStop(0.68, 'rgba(224, 30, 55, 0.16)')
  g.addColorStop(1, 'rgba(7, 4, 10, 0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

export class SculpturesRig {
  readonly group = new THREE.Group()
  readonly sunMesh: THREE.Mesh
  readonly interactables: THREE.Object3D[] = []
  readonly pentadaAnchors: THREE.Group[] = []

  private readonly mats: BelentaniMaterialLibrary
  private readonly monuments: ChapterMonumentsRig
  private readonly radialDial: RadialAstrolabeDial
  private readonly pentadaRings: THREE.Mesh[] = []
  private readonly pentadaCores: THREE.Mesh[] = []
  private readonly pentadaCoreMats: THREE.MeshStandardMaterial[] = []
  private readonly pentadaBeams: THREE.Mesh[] = []
  private readonly pentadaBeamMats: THREE.MeshBasicMaterial[] = []
  private readonly omegaGroup = new THREE.Group()
  private readonly omegaRings: THREE.Mesh[] = []
  private readonly omegaBlades: THREE.Mesh[] = []
  private readonly omegaLiquidCrown: THREE.Mesh
  private readonly omegaLiquidMat: THREE.ShaderMaterial
  private readonly omegaPlasmaMat: THREE.ShaderMaterial
  private readonly omegaWireCage: THREE.Mesh
  private readonly omegaRingDust: THREE.Points
  private readonly omegaRingDustMat: THREE.PointsMaterial
  private readonly accretionMat: THREE.ShaderMaterial
  private readonly ghostGroup = new THREE.Group()
  private readonly ghostMeshes: THREE.Mesh[] = []
  private readonly ghostMats: THREE.MeshStandardMaterial[] = []
  private readonly shadowTex: THREE.CanvasTexture
  // Recovered ZION Living Machine: 36 armor segments + 36 radial spikes + 14 articulated iris blades
  private readonly zionIrisGroup = new THREE.Group()
  private readonly zionSegMesh: THREE.InstancedMesh
  private readonly zionSpikeMesh: THREE.InstancedMesh
  private readonly zionSpikeMat: THREE.MeshStandardMaterial
  private readonly zionPetalMeshes: THREE.Mesh[] = []
  private readonly zionObjScratch = new THREE.Object3D()
  private readonly disposables: { dispose: () => void }[] = []

  constructor(maxAnisotropy = 8) {
    this.mats = createBelentaniMaterials(maxAnisotropy)
    this.monuments = new ChapterMonumentsRig(this.mats)
    this.radialDial = new RadialAstrolabeDial()
    this.group.add(this.monuments.group, this.radialDial.mesh)

    // 1. Central Sun Mesh (feeds GodRaysEffect)
    const sunGeo = new THREE.SphereGeometry(0.42, 28, 28)
    const sunMat = new THREE.MeshBasicMaterial({ color: '#ff0024', toneMapped: false })
    this.sunMesh = new THREE.Mesh(sunGeo, sunMat)
    this.sunMesh.position.set(0, 0.45, 0)
    this.group.add(this.sunMesh)
    this.disposables.push(sunGeo, sunMat)

    // 2. Central OMEGA CORE: Living Simplex Judas Plasma Heart + Molten Obsidian/Blood Crown + PBR Astrolabe
    this.omegaGroup.position.set(0, 0.45, 0)

    const plasmaGeo = new THREE.IcosahedronGeometry(0.58, 5)
    this.omegaPlasmaMat = new THREE.ShaderMaterial({
      vertexShader: PLASMA_CORE_VERT,
      fragmentShader: PLASMA_CORE_FRAG,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uAscend: { value: 0 },
        uAudio: { value: 0 },
        uBeat: { value: 0 },
        uPrimary: { value: new THREE.Color('#ff0024') },
        uAccent: { value: new THREE.Color('#4a0009') },
      },
    })
    const plasmaCore = new THREE.Mesh(plasmaGeo, this.omegaPlasmaMat)
    this.omegaGroup.add(plasmaCore)

    // Molten Crown (TorusKnot sculpted with custom animated shader)
    const crownGeo = new THREE.TorusKnotGeometry(0.84, 0.068, 160, 22, 2, 3)
    this.omegaLiquidMat = new THREE.ShaderMaterial({
      vertexShader: LIQUID_GOLD_VERT,
      fragmentShader: LIQUID_GOLD_FRAG,
      uniforms: {
        uTime: { value: 0 },
        uAudio: { value: 0 },
        uBeat: { value: 0 },
        uViscosity: { value: 1.0 },
        uAscend: { value: 0 },
        uObsidianMode: { value: 1.0 },
        uAccent: { value: new THREE.Color('#ff0024') },
      },
    })
    this.omegaLiquidCrown = new THREE.Mesh(crownGeo, this.omegaLiquidMat)
    this.omegaGroup.add(this.omegaLiquidCrown)

    // Sacred outer icosahedron geometric cage
    const cageGeo = new THREE.IcosahedronGeometry(1.02, 1)
    const cageMat = new THREE.MeshBasicMaterial({
      color: '#ff0024',
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    })
    this.omegaWireCage = new THREE.Mesh(cageGeo, cageMat)
    this.omegaGroup.add(this.omegaWireCage)
    this.disposables.push(plasmaGeo, this.omegaPlasmaMat, crownGeo, this.omegaLiquidMat, cageGeo, cageMat)

    // PBR Textured Astrolabe Rings (alternating Obsidian Chrome, Volcanic Red Glass, Hammered 24k Gold, Matte Obsidian)
    const ringSpecs = [
      { r: 1.15, tube: 0.048, mat: this.mats.obsidianChrome },
      { r: 1.46, tube: 0.036, mat: this.mats.redGlass },
      { r: 1.78, tube: 0.032, mat: this.mats.antiqueGold },
      { r: 2.12, tube: 0.022, mat: this.mats.brushedObsidian },
    ]
    ringSpecs.forEach((spec, idx) => {
      const rGeo = new THREE.TorusGeometry(spec.r, spec.tube, 24, 96)
      const mesh = new THREE.Mesh(rGeo, spec.mat)
      mesh.rotation.x = idx * 0.58
      mesh.rotation.y = idx * 0.42
      this.omegaRings.push(mesh)
      this.omegaGroup.add(mesh)
      this.disposables.push(rGeo)
    })

    // Orbital Beveled Blades (high roughness/material contrast)
    const bladeGeo = makeBladeGeometry()
    this.disposables.push(bladeGeo)
    for (let i = 0; i < 8; i++) {
      const mat =
        i % 3 === 0
          ? this.mats.antiqueGold
          : i % 2 === 0
            ? this.mats.obsidianChrome
            : this.mats.redGlass
      const blade = new THREE.Mesh(bladeGeo, mat)
      const a = (i / 8) * Math.PI * 2
      blade.position.set(Math.cos(a) * 1.54, 0, Math.sin(a) * 1.54)
      blade.rotation.y = -a + Math.PI / 2
      this.omegaBlades.push(blade)
      this.omegaGroup.add(blade)
    }

    // 2,400 Ring Particles (24k Gold + Crimson sparks)
    const rc = 2400
    const rPos = new Float32Array(rc * 3)
    const rCol = new Float32Array(rc * 3)
    for (let i = 0; i < rc; i++) {
      const a = Math.random() * Math.PI * 2
      const rad = 1.88 + Math.random() * 1.85
      rPos[i * 3] = Math.cos(a) * rad
      rPos[i * 3 + 1] = (Math.random() - 0.5) * 0.24
      rPos[i * 3 + 2] = Math.sin(a) * rad
      const goldMix = Math.random()
      rCol[i * 3] = goldMix < 0.35 ? 0.98 : 1.0
      rCol[i * 3 + 1] = goldMix < 0.35 ? 0.82 : 0.08
      rCol[i * 3 + 2] = goldMix < 0.35 ? 0.24 : 0.28
    }
    const ringDustGeo = new THREE.BufferGeometry()
    ringDustGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3))
    ringDustGeo.setAttribute('color', new THREE.BufferAttribute(rCol, 3))
    this.omegaRingDustMat = new THREE.PointsMaterial({
      size: 0.044,
      vertexColors: true,
      transparent: true,
      opacity: 0.56,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    this.omegaRingDust = new THREE.Points(ringDustGeo, this.omegaRingDustMat)
    this.omegaGroup.add(this.omegaRingDust)
    this.disposables.push(ringDustGeo, this.omegaRingDustMat)

    // Relativistic Chromatic Accretion Disc
    const accGeo = new THREE.RingGeometry(1.18, 4.45, 96, 2)
    this.accretionMat = new THREE.ShaderMaterial({
      vertexShader: ACCRETION_VERT,
      fragmentShader: ACCRETION_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uAudio: { value: 0 },
        uOmega: { value: 0 },
        uColorPrimary: { value: new THREE.Color('#ff0024') },
        uColorSecondary: { value: new THREE.Color('#4a0009') },
      },
    })
    const accMesh = new THREE.Mesh(accGeo, this.accretionMat)
    accMesh.rotation.x = -Math.PI / 2 + 0.08
    accMesh.renderOrder = 1
    this.omegaGroup.add(accMesh)
    this.disposables.push(accGeo, this.accretionMat)

    // ZION Articulated Crimson Iris (36 armored segments, 36 radial spikes, 14 obsidian/blood shutter petals)
    const segGeo = new THREE.BoxGeometry(0.24, 0.085, 0.48)
    this.zionSegMesh = new THREE.InstancedMesh(segGeo, this.mats.obsidianChrome, 36)
    this.zionSegMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    const zSpikeGeo = new THREE.ConeGeometry(0.042, 0.34, 6)
    this.zionSpikeMat = new THREE.MeshStandardMaterial({
      color: '#120004',
      metalness: 0.9,
      roughness: 0.14,
      emissive: '#ff0024',
      emissiveIntensity: 1.15,
    })
    this.zionSpikeMesh = new THREE.InstancedMesh(zSpikeGeo, this.zionSpikeMat, 36)
    this.zionSpikeMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)

    const irisBladeGeo = new THREE.BoxGeometry(0.042, 0.62, 0.15)
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2
      const petal = new THREE.Mesh(
        irisBladeGeo,
        i % 2 === 0 ? this.mats.brushedObsidian : this.mats.redGlass
      )
      petal.position.set(Math.cos(a) * 2.38, Math.sin(a) * 2.38, 0)
      petal.rotation.z = a + Math.PI / 4
      this.zionPetalMeshes.push(petal)
      this.zionIrisGroup.add(petal)
    }
    this.zionIrisGroup.rotation.x = 0.36
    this.zionIrisGroup.add(this.zionSegMesh, this.zionSpikeMesh)
    this.omegaGroup.add(this.zionIrisGroup)
    this.disposables.push(segGeo, zSpikeGeo, this.zionSpikeMat, irisBladeGeo)

    this.group.add(this.omegaGroup)

    // Contact Shadow Grounding Plane
    this.shadowTex = makeContactShadowTexture()
    const shGeo = new THREE.PlaneGeometry(11.5, 11.5)
    const shMat = new THREE.MeshBasicMaterial({
      map: this.shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.78,
    })
    const shPlane = new THREE.Mesh(shGeo, shMat)
    shPlane.rotation.x = -Math.PI / 2
    shPlane.position.y = -0.64
    this.group.add(shPlane)
    this.disposables.push(this.shadowTex, shGeo, shMat)

    // 3. Pentada: 5 Composite PBR + Liquid Gold Relics + Conduit Beams
    const pRingGeo = new THREE.TorusGeometry(0.49, 0.038, 18, 52)
    const pGimbalGeo = new THREE.TorusGeometry(0.34, 0.022, 14, 40)
    const pCoreGeos = [
      new THREE.BoxGeometry(0.32, 0.32, 0.32),
      new THREE.OctahedronGeometry(0.26, 0),
      new THREE.TetrahedronGeometry(0.28, 0),
      new THREE.IcosahedronGeometry(0.25, 0),
      new THREE.DodecahedronGeometry(0.25, 0),
    ]
    const pPinGeo = new THREE.ConeGeometry(0.056, 0.25, 14)
    const pHitGeo = new THREE.SphereGeometry(0.7, 12, 12)
    const hitMat = new THREE.MeshBasicMaterial({ visible: false })
    this.disposables.push(pRingGeo, pGimbalGeo, ...pCoreGeos, pPinGeo, pHitGeo, hitMat)

    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2
      const rx = Math.cos(angle) * 3.5
      const rz = Math.sin(angle) * 3.5
      const anchor = new THREE.Group()
      anchor.position.set(rx, 0.45, rz)

      const outerRing = new THREE.Mesh(pRingGeo, this.mats.obsidianChrome)
      outerRing.rotation.x = Math.PI / 3
      anchor.add(outerRing)

      const innerGimbal = new THREE.Mesh(pGimbalGeo, this.mats.antiqueGold)
      innerGimbal.rotation.y = Math.PI / 4
      anchor.add(innerGimbal)
      this.pentadaRings.push(outerRing)

      const coreMat = new THREE.MeshStandardMaterial({
        color: '#220b16',
        metalness: 0.85,
        roughness: 0.14,
        emissive: SIG_COLORS[i],
        emissiveIntensity: 0.55,
      })
      const coreMesh = new THREE.Mesh(pCoreGeos[i], coreMat)
      anchor.add(coreMesh)
      this.pentadaCores.push(coreMesh)
      this.pentadaCoreMats.push(coreMat)
      this.disposables.push(coreMat)

      const topPin = new THREE.Mesh(pPinGeo, this.mats.antiqueGold)
      topPin.position.y = 0.59
      const botPin = new THREE.Mesh(pPinGeo, this.mats.redGlass)
      botPin.position.y = -0.59
      botPin.rotation.x = Math.PI
      anchor.add(topPin, botPin)

      const hit = new THREE.Mesh(pHitGeo, hitMat)
      hit.userData = { type: 'pentada', index: i }
      anchor.add(hit)
      this.interactables.push(hit)

      this.pentadaAnchors.push(anchor)
      this.group.add(anchor)

      // Energy Conduit Beam
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(rx, 0.45, rz),
        new THREE.Vector3(rx * 0.5, 1.4, rz * 0.5),
        new THREE.Vector3(0, 0.45, 0)
      )
      const beamGeo = new THREE.TubeGeometry(curve, 24, 0.018, 8, false)
      const beamMat = new THREE.MeshBasicMaterial({
        color: SIG_COLORS[i],
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      const beam = new THREE.Mesh(beamGeo, beamMat)
      beam.visible = false
      this.pentadaBeams.push(beam)
      this.pentadaBeamMats.push(beamMat)
      this.group.add(beam)
      this.disposables.push(beamGeo, beamMat)
    }

    // 4. Ghost Signal: 3 Molten Gold + Obsidian Beacons
    const gKnotGeo = new THREE.TorusKnotGeometry(0.22, 0.068, 72, 12)
    const gHaloGeo = new THREE.TorusGeometry(0.45, 0.024, 14, 44)
    const gHitGeo = new THREE.SphereGeometry(0.72, 10, 10)
    this.disposables.push(gKnotGeo, gHaloGeo, gHitGeo)

    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.55
      const beacon = new THREE.Group()
      beacon.position.set(Math.cos(a) * 5.7, 2.55, Math.sin(a) * 5.7)

      const gMat = new THREE.MeshStandardMaterial({
        color: '#1a0b14',
        metalness: 0.9,
        roughness: 0.16,
        emissive: '#e01e37',
        emissiveIntensity: 0.4,
      })
      const knot = new THREE.Mesh(gKnotGeo, gMat)
      const halo = new THREE.Mesh(gHaloGeo, this.mats.antiqueGold)
      halo.rotation.x = Math.PI / 2

      const hit = new THREE.Mesh(gHitGeo, hitMat)
      hit.userData = { type: 'ghost', index: i }

      beacon.add(knot, halo, hit)
      this.ghostMeshes.push(knot)
      this.ghostMats.push(gMat)
      this.interactables.push(hit)
      this.disposables.push(gMat)
      this.ghostGroup.add(beacon)
    }
    this.group.add(this.ghostGroup)
  }

  update(
    elapsed: number,
    delta: number,
    palette: PaletteId,
    pentada: boolean[],
    ghostFound: boolean[],
    omega: boolean,
    audioLevel: number,
    beatPulse: number,
    activeSignature: number,
    stationBeatSec: number,
    chapter: number,
    choiceCount: number,
    reducedMotion: boolean
  ) {
    const dt = Math.min(delta, 0.05)
    const p = PALETTES[palette]
    const isRose = palette === 'rose_obsidian'
    const crimsonOnly = palette === 'crimson_obsidian'
    const obsidianCinema = isRose || crimsonOnly
    const dampFactor = 1 - Math.exp(-6.5 * dt)
    const sigHex = isRose ? '#ff4290' : crimsonOnly ? '#ff0024' : SIG_COLORS[activeSignature] || p.ray

    tmpColor.set(p.metalTint)
    this.mats.obsidianChrome.sheenColor?.lerp(tmpColor, dampFactor)
    this.mats.redGlass.emissive.lerp(
      tmpColor.set(isRose ? '#ff4290' : crimsonOnly ? '#ff0024' : omega ? '#4de8e0' : sigHex),
      dampFactor
    )
    // Shift antiqueGold smoothly toward smoked rose-obsidian or deep pitch blood-obsidian when in cinema mode
    this.mats.antiqueGold.color.lerp(
      tmpColor.set(isRose ? '#3a0b22' : crimsonOnly ? '#090002' : '#ffe082'),
      dampFactor
    )
    this.mats.antiqueGold.emissive.lerp(
      tmpColor.set(isRose ? '#ff4290' : crimsonOnly ? '#66000c' : '#b8860b'),
      dampFactor
    )
    this.mats.antiqueGold.emissiveIntensity = THREE.MathUtils.damp(
      this.mats.antiqueGold.emissiveIntensity,
      obsidianCinema ? 0.42 : 0.15,
      4.5,
      dt
    )

    const stationWave = reducedMotion
      ? 0
      : Math.pow(Math.max(0, Math.sin((elapsed * Math.PI) / Math.max(0.4, stationBeatSec))), 4) * 0.28
    const pulseEnergy = Math.min(1, audioLevel + beatPulse * 0.72 + stationWave)

    const sunMat = this.sunMesh.material as THREE.MeshBasicMaterial
    sunMat.color.set(isRose ? '#ff4290' : crimsonOnly ? '#ff0024' : omega ? '#4de8e0' : p.ray)
    this.sunMesh.scale.setScalar(0.46 + pulseEnergy * 0.44)

    const omegaTarget = omega ? 1.54 : 0.84
    const nextScale = THREE.MathUtils.damp(this.omegaGroup.scale.x, omegaTarget, 4.5, dt)
    this.omegaGroup.scale.setScalar(nextScale)

    // Living Simplex Plasma Core + Liquid Crown uniforms
    this.omegaPlasmaMat.uniforms.uTime.value = reducedMotion ? 0 : elapsed
    this.omegaPlasmaMat.uniforms.uAudio.value = audioLevel
    this.omegaPlasmaMat.uniforms.uBeat.value = Math.min(1, beatPulse + stationWave)
    this.omegaPlasmaMat.uniforms.uAscend.value = THREE.MathUtils.damp(
      this.omegaPlasmaMat.uniforms.uAscend.value,
      omega ? 1.0 : 0.0,
      3.5,
      dt
    )
    ;(this.omegaPlasmaMat.uniforms.uPrimary.value as THREE.Color).set(sigHex)
    ;(this.omegaPlasmaMat.uniforms.uAccent.value as THREE.Color).set(
      isRose ? '#8f0042' : crimsonOnly ? '#5e000b' : omega ? '#4de8e0' : '#d4af37'
    )

    this.omegaLiquidMat.uniforms.uTime.value = reducedMotion ? 0 : elapsed
    this.omegaLiquidMat.uniforms.uAudio.value = audioLevel
    this.omegaLiquidMat.uniforms.uBeat.value = Math.min(1, beatPulse + stationWave)
    this.omegaLiquidMat.uniforms.uAscend.value = this.omegaPlasmaMat.uniforms.uAscend.value
    this.omegaLiquidMat.uniforms.uObsidianMode.value = THREE.MathUtils.damp(
      this.omegaLiquidMat.uniforms.uObsidianMode.value,
      obsidianCinema ? 1.0 : 0.0,
      4.5,
      dt
    )
    ;(this.omegaLiquidMat.uniforms.uAccent.value as THREE.Color).set(
      isRose ? '#ff66aa' : crimsonOnly ? '#ff0024' : omega ? '#4de8e0' : sigHex
    )

    const cageMat = this.omegaWireCage.material as THREE.MeshBasicMaterial
    cageMat.color.set(isRose ? '#ff4290' : crimsonOnly ? '#ff0024' : omega ? '#4de8e0' : '#ffd700')
    cageMat.opacity = 0.14 + pulseEnergy * 0.24

    if (!reducedMotion) {
      this.omegaLiquidCrown.rotation.y += dt * (omega ? 0.65 : 0.26)
      this.omegaLiquidCrown.rotation.z -= dt * 0.15
      this.omegaWireCage.rotation.y -= dt * 0.22
      this.omegaWireCage.rotation.x += dt * 0.12
      this.omegaRingDust.rotation.y += dt * (omega ? 0.38 : 0.16)
      this.omegaRings[0].rotation.z += dt * (omega ? 1.15 : 0.36)
      this.omegaRings[1].rotation.x -= dt * (omega ? 0.92 : 0.28)
      this.omegaRings[2].rotation.y += dt * (omega ? 0.78 : 0.22)
      this.omegaRings[3].rotation.x += dt * (omega ? 0.6 : 0.16)
      this.omegaGroup.children[0].rotation.y += dt * 0.35
      this.zionIrisGroup.rotation.z -= dt * (omega ? 0.28 : 0.1)
      this.zionIrisGroup.rotation.y += dt * 0.06
    }
    this.omegaRingDustMat.opacity = 0.44 + pulseEnergy * 0.42
    this.omegaRingDustMat.color.set(isRose ? '#ff5ca4' : crimsonOnly ? '#ff0024' : '#ffffff')

    // Animate recovered ZION Articulated Crimson Iris (36 armor blocks + 36 radial spikes + 14 blades)
    const zBreath = reducedMotion ? 0 : Math.sin(elapsed * 2.1)
    this.zionSpikeMat.emissive.set(isRose ? '#ff4290' : crimsonOnly ? '#ff0024' : sigHex)
    this.zionSpikeMat.emissiveIntensity = 0.9 + pulseEnergy * 1.4
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2
      const w = Math.sin((reducedMotion ? 0 : elapsed * 2.0) + i * 0.36)
      const rSeg = 2.66 + w * 0.12 + pulseEnergy * 0.18
      this.zionObjScratch.position.set(Math.cos(a) * rSeg, Math.sin(a) * rSeg, 0)
      this.zionObjScratch.rotation.set(0, 0, a)
      this.zionObjScratch.scale.set(1.0 + zBreath * 0.12, 1.0, 1.0)
      this.zionObjScratch.updateMatrix()
      this.zionSegMesh.setMatrixAt(i, this.zionObjScratch.matrix)

      const rSp = rSeg + 0.28 + pulseEnergy * 0.16
      this.zionObjScratch.position.set(Math.cos(a) * rSp, Math.sin(a) * rSp, 0)
      this.zionObjScratch.rotation.set(0, 0, a - Math.PI / 2)
      this.zionObjScratch.scale.setScalar(1.0 + pulseEnergy * 0.38)
      this.zionObjScratch.updateMatrix()
      this.zionSpikeMesh.setMatrixAt(i, this.zionObjScratch.matrix)
    }
    this.zionSegMesh.instanceMatrix.needsUpdate = true
    this.zionSpikeMesh.instanceMatrix.needsUpdate = true

    for (let i = 0; i < this.zionPetalMeshes.length; i++) {
      const a = (i / 14) * Math.PI * 2
      const open = Math.sin((reducedMotion ? 0 : elapsed * 1.35) + i * 0.5) * 0.24 + pulseEnergy * 0.3
      const petal = this.zionPetalMeshes[i]
      petal.rotation.z = a + Math.PI / 4 + open
      const pR = 2.38 + pulseEnergy * 0.14
      petal.position.set(Math.cos(a) * pR, Math.sin(a) * pR, 0)
    }

    this.omegaBlades.forEach((blade, idx) => {
      const a = (idx / 8) * Math.PI * 2 + (reducedMotion ? 0 : elapsed * (omega ? 0.58 : 0.18))
      const rad = THREE.MathUtils.damp(
        Math.hypot(blade.position.x, blade.position.z),
        omega ? 1.18 : 1.6,
        4,
        dt
      )
      blade.position.set(
        Math.cos(a) * rad,
        Math.sin(elapsed * 1.5 + idx * 0.8) * (reducedMotion ? 0 : 0.16),
        Math.sin(a) * rad
      )
      blade.rotation.y = -a + Math.PI / 2
    })

    this.accretionMat.uniforms.uTime.value = reducedMotion ? 0 : elapsed
    this.accretionMat.uniforms.uAudio.value = pulseEnergy
    this.accretionMat.uniforms.uOmega.value = omega ? 1.0 : 0.0
    ;(this.accretionMat.uniforms.uColorPrimary.value as THREE.Color).set(sigHex)
    ;(this.accretionMat.uniforms.uColorSecondary.value as THREE.Color).set(
      isRose ? '#7a0038' : crimsonOnly ? '#4a0009' : omega ? '#4de8e0' : '#d4af37'
    )

    for (let i = 0; i < 5; i++) {
      const lit = pentada[i]
      const selected = i === activeSignature
      const anchor = this.pentadaAnchors[i]
      const core = this.pentadaCores[i]
      const ring = this.pentadaRings[i]
      const cMat = this.pentadaCoreMats[i]
      const beam = this.pentadaBeams[i]
      const beamMat = this.pentadaBeamMats[i]

      const scTarget = lit ? 1.32 : selected ? 1.15 : 1.0
      anchor.scale.setScalar(THREE.MathUtils.damp(anchor.scale.x, scTarget, 5, dt))

      if (!reducedMotion) {
        core.rotation.y += dt * (lit ? 1.45 : 0.45)
        core.rotation.x += dt * (lit ? 0.65 : 0.2)
        ring.rotation.z += dt * (lit ? 0.92 : 0.24)
        anchor.position.y = 0.45 + Math.sin(elapsed * 1.2 + i * 1.25) * 0.14
      }

      tmpColor2.set(
        isRose
          ? lit
            ? '#ff85bc'
            : '#ff4290'
          : crimsonOnly
            ? lit
              ? '#ff2e48'
              : '#ff0024'
            : lit
              ? omega
                ? '#4de8e0'
                : '#3ddc84'
              : SIG_COLORS[i]
      )
      cMat.color.lerp(tmpColor2, dampFactor)
      cMat.emissive.lerp(tmpColor2, dampFactor)
      cMat.emissiveIntensity = THREE.MathUtils.damp(
        cMat.emissiveIntensity,
        lit ? 2.5 + pulseEnergy : selected ? 1.2 : 0.55,
        5,
        dt
      )

      beam.visible = lit
      if (lit) {
        beamMat.color.set(isRose ? '#ff4290' : crimsonOnly ? '#ff0024' : omega ? '#4de8e0' : SIG_COLORS[i])
        beamMat.opacity = 0.35 + pulseEnergy * 0.45
      }
    }

    const foundCount = ghostFound.filter(Boolean).length
    if (!reducedMotion) {
      this.ghostGroup.rotation.y -= dt * (0.18 + foundCount * 0.22)
    }
    for (let i = 0; i < 3; i++) {
      const lit = ghostFound[i]
      const mesh = this.ghostMeshes[i]
      const mat = this.ghostMats[i]
      const beacon = mesh.parent!
      const scTarget = lit ? 1.28 : 0.88
      beacon.scale.setScalar(THREE.MathUtils.damp(beacon.scale.x, scTarget, 5, dt))

      if (!reducedMotion) {
        mesh.rotation.x += dt * 0.6
        mesh.rotation.y += dt * 0.8
        beacon.position.y = 2.55 + Math.sin(elapsed * 1.1 + i * 2.1) * 0.18
      }
      mat.emissive.lerp(
        tmpColor.set(
          isRose
            ? lit
              ? '#ff85bc'
              : '#c91868'
            : crimsonOnly
              ? lit
                ? '#ff334b'
                : '#9e0014'
              : lit
                ? '#4de8e0'
                : p.outside
        ),
        dampFactor
      )
      mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, lit ? 2.6 : 0.4, 5, dt)
    }

    this.monuments.update(
      elapsed,
      dt,
      chapter,
      omega,
      audioLevel,
      beatPulse,
      sigHex,
      choiceCount,
      reducedMotion,
      obsidianCinema
    )

    this.radialDial.update(
      elapsed,
      dt,
      omega,
      audioLevel,
      beatPulse,
      sigHex,
      reducedMotion,
      obsidianCinema
    )
  }

  dispose() {
    this.radialDial.dispose()
    this.monuments.dispose()
    this.mats.dispose()
    this.disposables.forEach((d) => d.dispose())
  }
}
