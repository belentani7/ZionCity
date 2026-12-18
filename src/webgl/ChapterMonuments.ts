import * as THREE from 'three'
import type { BelentaniMaterialLibrary } from './materials'
import { CAUSTICS_FLOOR_FRAG, CAUSTICS_FLOOR_VERT } from './shaders/causticsFloor.glsl.ts'

export class ChapterMonumentsRig {
  readonly group = new THREE.Group()

  private readonly signalGroup = new THREE.Group()
  private readonly signalPillars: THREE.Mesh[] = []

  private readonly mirrorGroup = new THREE.Group()
  private readonly mirrorShards: THREE.Mesh[] = []

  private readonly debtGroup = new THREE.Group()
  private readonly debtArches: THREE.Mesh[] = []

  private readonly omegaGroup = new THREE.Group()
  private readonly omegaSpires: THREE.Mesh[] = []

  private readonly causticsMat: THREE.ShaderMaterial
  private readonly disposables: { dispose: () => void }[] = []

  constructor(mats: BelentaniMaterialLibrary) {
    // 0. Molten Gold & Crimson Caustic Reflection Halo beneath core
    const floorGeo = new THREE.PlaneGeometry(16, 16)
    this.causticsMat = new THREE.ShaderMaterial({
      vertexShader: CAUSTICS_FLOOR_VERT,
      fragmentShader: CAUSTICS_FLOOR_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uAudio: { value: 0 },
        uBeat: { value: 0 },
        uOmega: { value: 0 },
        uChapter: { value: 0 },
        uPrimary: { value: new THREE.Color('#ff073a') },
        uGold: { value: new THREE.Color('#ffd700') },
      },
    })
    const floorMesh = new THREE.Mesh(floorGeo, this.causticsMat)
    floorMesh.rotation.x = -Math.PI / 2
    floorMesh.position.y = -0.62
    floorMesh.renderOrder = 2
    this.group.add(floorMesh)
    this.disposables.push(floorGeo, this.causticsMat)

    // ACT I (chapter 0): Signal Antenna Pillars & Meridian Arcs
    const pillarGeo = new THREE.CylinderGeometry(0.032, 0.068, 3.6, 8)
    const tipGeo = new THREE.OctahedronGeometry(0.14, 0)
    this.disposables.push(pillarGeo, tipGeo)

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6
      const radius = 5.4
      const pillar = new THREE.Mesh(pillarGeo, i % 2 === 0 ? mats.obsidianChrome : mats.antiqueGold)
      pillar.position.set(Math.cos(a) * radius, 0.85, Math.sin(a) * radius)
      const tip = new THREE.Mesh(tipGeo, mats.redGlass)
      tip.position.y = 2.02
      pillar.add(tip)
      this.signalPillars.push(pillar)
      this.signalGroup.add(pillar)
    }
    this.group.add(this.signalGroup)

    // ACT II (chapter 1): Shattered Mirror Monolith Shards framed in Obsidian & Liquid Gold
    const shardShape = new THREE.Shape()
    shardShape.moveTo(0, -1.05)
    shardShape.lineTo(0.42, -0.35)
    shardShape.lineTo(0.28, 0.98)
    shardShape.lineTo(-0.22, 1.12)
    shardShape.lineTo(-0.46, -0.18)
    shardShape.closePath()
    const shardGeo = new THREE.ExtrudeGeometry(shardShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    })
    shardGeo.center()
    shardGeo.computeVertexNormals()
    this.disposables.push(shardGeo)

    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2
      const mat = i % 3 === 0 ? mats.antiqueGold : i % 2 === 0 ? mats.redGlass : mats.obsidianChrome
      const shard = new THREE.Mesh(shardGeo, mat)
      shard.position.set(Math.cos(a) * 4.65, 0.65, Math.sin(a) * 4.65)
      shard.rotation.y = -a + Math.PI / 2
      shard.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.24
      this.mirrorShards.push(shard)
      this.mirrorGroup.add(shard)
    }
    this.group.add(this.mirrorGroup)

    // ACT III (chapter 2): Liturgical Gravitational Pendulum Arches
    const archConfigs = [
      { r: 4.1, tube: 0.045, mat: mats.antiqueGold, tiltX: 0.48, tiltZ: -0.32 },
      { r: 4.9, tube: 0.036, mat: mats.redGlass, tiltX: -0.52, tiltZ: 0.42 },
      { r: 5.7, tube: 0.03, mat: mats.obsidianChrome, tiltX: 0.24, tiltZ: 0.56 },
    ]
    archConfigs.forEach((cfg) => {
      const geo = new THREE.TorusGeometry(cfg.r, cfg.tube, 20, 96)
      const mesh = new THREE.Mesh(geo, cfg.mat)
      mesh.position.y = 0.5
      mesh.rotation.set(cfg.tiltX, 0, cfg.tiltZ)
      this.debtArches.push(mesh)
      this.debtGroup.add(mesh)
      this.disposables.push(geo)
    })
    this.group.add(this.debtGroup)

    // ACT IV (chapter 3): Ascending Celestial OMEGA Spires
    const spireGeo = new THREE.ConeGeometry(0.18, 4.4, 6)
    const collarGeo = new THREE.TorusGeometry(0.28, 0.025, 12, 32)
    this.disposables.push(spireGeo, collarGeo)
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2
      const spire = new THREE.Mesh(spireGeo, i % 2 === 0 ? mats.antiqueGold : mats.obsidianChrome)
      spire.position.set(Math.cos(a) * 4.85, 1.35, Math.sin(a) * 4.85)
      const collar = new THREE.Mesh(collarGeo, mats.redGlass)
      collar.rotation.x = Math.PI / 2
      collar.position.y = -0.8
      spire.add(collar)
      this.omegaSpires.push(spire)
      this.omegaGroup.add(spire)
    }
    this.group.add(this.omegaGroup)
  }

  update(
    elapsed: number,
    delta: number,
    chapter: number,
    omega: boolean,
    audioLevel: number,
    beatPulse: number,
    signatureHex: string,
    choiceCount: number,
    reducedMotion: boolean,
    crimsonOnly = true
  ) {
    const dt = Math.min(delta, 0.05)
    const ch = Math.max(0, Math.min(3, chapter))

    // Update Caustic Floor shader
    this.causticsMat.uniforms.uTime.value = reducedMotion ? 0 : elapsed
    this.causticsMat.uniforms.uAudio.value = audioLevel
    this.causticsMat.uniforms.uBeat.value = beatPulse
    this.causticsMat.uniforms.uOmega.value = THREE.MathUtils.damp(
      this.causticsMat.uniforms.uOmega.value,
      omega ? 1 : 0,
      4,
      dt
    )
    this.causticsMat.uniforms.uChapter.value = ch
    ;(this.causticsMat.uniforms.uPrimary.value as THREE.Color).set(crimsonOnly ? '#ff002b' : signatureHex)
    ;(this.causticsMat.uniforms.uGold.value as THREE.Color).set(crimsonOnly ? '#8f0018' : '#ffd700')

    // Smoothly stage & animate chapter monument ensembles via THREE.MathUtils.damp
    const s0Target = ch === 0 ? 1.0 : 0.45
    const s1Target = ch === 1 ? 1.08 : 0.32
    const s2Target = ch === 2 ? 1.05 : 0.35
    const s3Target = ch === 3 || omega ? 1.08 + choiceCount * 0.03 : 0.28

    const y0Target = ch === 0 ? 0.0 : -4.2
    const y1Target = ch === 1 ? 0.0 : -5.5
    const y2Target = ch === 2 ? 0.0 : -5.8
    const y3Target = ch === 3 || omega ? 0.0 : -6.2

    this.signalGroup.scale.setScalar(THREE.MathUtils.damp(this.signalGroup.scale.x, s0Target, 4.5, dt))
    this.signalGroup.position.y = THREE.MathUtils.damp(this.signalGroup.position.y, y0Target, 4.2, dt)
    this.signalGroup.visible = this.signalGroup.position.y > -3.9

    this.mirrorGroup.scale.setScalar(THREE.MathUtils.damp(this.mirrorGroup.scale.x, s1Target, 4.5, dt))
    this.mirrorGroup.position.y = THREE.MathUtils.damp(this.mirrorGroup.position.y, y1Target, 4.2, dt)
    this.mirrorGroup.visible = this.mirrorGroup.position.y > -5.1

    this.debtGroup.scale.setScalar(THREE.MathUtils.damp(this.debtGroup.scale.x, s2Target, 4.5, dt))
    this.debtGroup.position.y = THREE.MathUtils.damp(this.debtGroup.position.y, y2Target, 4.2, dt)
    this.debtGroup.visible = this.debtGroup.position.y > -5.4

    this.omegaGroup.scale.setScalar(THREE.MathUtils.damp(this.omegaGroup.scale.x, s3Target, 4.5, dt))
    this.omegaGroup.position.y = THREE.MathUtils.damp(this.omegaGroup.position.y, y3Target, 4.2, dt)
    this.omegaGroup.visible = this.omegaGroup.position.y > -5.8

    if (!reducedMotion) {
      this.signalGroup.rotation.y += dt * 0.09
      this.signalPillars.forEach((p, idx) => {
        p.position.y = 0.85 + Math.sin(elapsed * 1.1 + idx) * (0.14 + beatPulse * 0.25)
      })

      this.mirrorGroup.rotation.y -= dt * 0.16
      this.mirrorShards.forEach((sh, idx) => {
        sh.position.y = 0.65 + Math.cos(elapsed * 1.35 + idx * 0.7) * (0.2 + audioLevel * 0.3)
        sh.rotation.x = Math.sin(elapsed * 0.6 + idx) * 0.18
      })

      this.debtArches[0].rotation.z += dt * (0.18 + beatPulse * 0.22)
      this.debtArches[1].rotation.x -= dt * (0.15 + audioLevel * 0.2)
      this.debtArches[2].rotation.y += dt * 0.12

      this.omegaGroup.rotation.y += dt * (omega ? 0.26 : 0.11)
      this.omegaSpires.forEach((sp, idx) => {
        sp.position.y = 1.35 + Math.sin(elapsed * 1.4 + idx * 0.8) * (0.18 + beatPulse * 0.28)
      })
    }
  }

  dispose() {
    this.disposables.forEach((d) => d.dispose())
  }
}
