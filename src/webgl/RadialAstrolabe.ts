import * as THREE from 'three'
import { GOLD_FILIGREE_FRAG, GOLD_FILIGREE_VERT } from './shaders/goldFiligree.glsl.ts'

export class RadialAstrolabeDial {
  readonly mesh: THREE.Mesh
  private readonly mat: THREE.ShaderMaterial
  private readonly geo: THREE.PlaneGeometry

  constructor() {
    this.geo = new THREE.PlaneGeometry(8.4, 8.4)
    this.mat = new THREE.ShaderMaterial({
      vertexShader: GOLD_FILIGREE_VERT,
      fragmentShader: GOLD_FILIGREE_FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uAudio: { value: 0 },
        uBeat: { value: 0 },
        uOmega: { value: 0 },
        uGold: { value: new THREE.Color('#ffd700') },
        uAccent: { value: new THREE.Color('#ff073a') },
      },
    })
    this.mesh = new THREE.Mesh(this.geo, this.mat)
    this.mesh.rotation.x = -Math.PI / 2 + 0.04
    this.mesh.position.y = 0.08
    this.mesh.renderOrder = 3
  }

  update(
    elapsed: number,
    delta: number,
    omega: boolean,
    audioLevel: number,
    beatPulse: number,
    signatureHex: string,
    reducedMotion: boolean,
    crimsonOnly = true
  ) {
    const dt = Math.min(delta, 0.05)
    this.mat.uniforms.uTime.value = reducedMotion ? 0 : elapsed
    this.mat.uniforms.uAudio.value = audioLevel
    this.mat.uniforms.uBeat.value = beatPulse
    this.mat.uniforms.uOmega.value = THREE.MathUtils.damp(
      this.mat.uniforms.uOmega.value,
      omega ? 1 : 0,
      4.5,
      dt
    )
    ;(this.mat.uniforms.uGold.value as THREE.Color).set(crimsonOnly ? '#9e001b' : '#ffd700')
    ;(this.mat.uniforms.uAccent.value as THREE.Color).set(
      crimsonOnly ? '#ff002b' : omega ? '#4de8e0' : signatureHex
    )
    if (!reducedMotion) {
      this.mesh.rotation.z += dt * (omega ? 0.14 : 0.05)
    }
  }

  dispose() {
    this.geo.dispose()
    this.mat.dispose()
  }
}
