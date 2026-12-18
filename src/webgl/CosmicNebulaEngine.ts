import * as THREE from 'three'
import { PALETTES, type PaletteId } from '../state/universe'
import { NEBULA_FRAG, NEBULA_VERT } from './shaders/nebula.glsl.ts'

export class CosmicNebulaEngine {
  readonly group = new THREE.Group()
  private readonly shells: THREE.Mesh[] = []
  private readonly mat: THREE.ShaderMaterial
  private readonly geos: THREE.BufferGeometry[] = []

  constructor() {
    this.mat = new THREE.ShaderMaterial({
      vertexShader: NEBULA_VERT,
      fragmentShader: NEBULA_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uAudio: { value: 0 },
        uOmega: { value: 0 },
        uGhosted: { value: 0 },
        uColorPrimary: { value: new THREE.Color('#ff0024') },
        uColorSecondary: { value: new THREE.Color('#4a0009') },
        uVeinTint: { value: new THREE.Color('#ff1f38') },
      },
    })

    // Layered volumetric cosmic nebula belts + wide galactic rose-plasma disc
    const specs = [
      { radius: 17.5, tube: 3.2, tiltX: Math.PI / 2 - 0.1, tiltZ: 0.14 },
      { radius: 29.5, tube: 4.8, tiltX: Math.PI / 2 + 0.14, tiltZ: -0.2 },
    ]

    specs.forEach((s) => {
      const geo = new THREE.TorusGeometry(s.radius, s.tube, 20, 84)
      geo.scale(1, 1, 0.24)
      const mesh = new THREE.Mesh(geo, this.mat)
      mesh.rotation.x = s.tiltX
      mesh.rotation.z = s.tiltZ
      mesh.renderOrder = 1
      mesh.frustumCulled = false
      this.shells.push(mesh)
      this.geos.push(geo)
      this.group.add(mesh)
    })

    // Expansive flat spiral nebula cloud sheet spanning the 72 Greco-Roman sanctuaries
    const discGeo = new THREE.RingGeometry(4.5, 44.0, 96, 2)
    const discMesh = new THREE.Mesh(discGeo, this.mat)
    discMesh.rotation.x = -Math.PI / 2 + 0.04
    discMesh.position.y = -0.35
    discMesh.renderOrder = 1
    discMesh.frustumCulled = false
    this.shells.push(discMesh)
    this.geos.push(discGeo)
    this.group.add(discMesh)
  }

  update(
    elapsed: number,
    delta: number,
    palette: PaletteId,
    omega: boolean,
    audioLevel: number,
    ghosted: boolean,
    reducedMotion: boolean
  ) {
    const p = PALETTES[palette]
    const isRose = palette === 'rose_obsidian'
    const isCrimson = palette === 'crimson_obsidian'
    const obsidianCinema = isRose || isCrimson
    const u = this.mat.uniforms
    u.uTime.value = reducedMotion ? 4.0 : elapsed
    u.uAudio.value = audioLevel
    u.uOmega.value = omega ? 1.0 : 0.0
    u.uGhosted.value = ghosted ? 1.0 : 0.0
    ;(u.uColorPrimary.value as THREE.Color).set(p.outside)
    ;(u.uColorSecondary.value as THREE.Color).set(
      obsidianCinema ? p.dust : omega ? '#37e0ff' : p.dust
    )
    ;(u.uVeinTint.value as THREE.Color).set(isRose ? '#ff529e' : isCrimson ? '#ff0024' : '#d6b038')

    if (!reducedMotion) {
      this.shells[0].rotation.z += delta * 0.022
      this.shells[1].rotation.z -= delta * 0.014
      this.shells[2].rotation.z += delta * 0.008
    }
  }

  dispose() {
    this.geos.forEach((g) => g.dispose())
    this.mat.dispose()
  }
}
