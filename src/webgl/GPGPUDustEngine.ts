import * as THREE from 'three'
import { GPUComputationRenderer, type Variable } from 'three/examples/jsm/misc/GPUComputationRenderer.js'
import { PALETTES, TIERS, type PaletteId, type SimParams, type Tier } from '../state/universe'
import { SIM_POS_FRAG } from './shaders/sim.position.frag.ts'
import { SIM_VEL_FRAG } from './shaders/sim.velocity.frag.ts'
import { DUST_VERT } from './shaders/dust.vert.ts'
import { DUST_FRAG } from './shaders/dust.frag.ts'

export class GPGPUDustEngine {
  readonly points: THREE.Points
  private readonly gl: THREE.WebGLRenderer
  private geometry: THREE.BufferGeometry
  private readonly material: THREE.ShaderMaterial
  private gpu: GPUComputationRenderer | null = null
  private posVar: Variable | null = null
  private velVar: Variable | null = null
  private posTex: THREE.DataTexture | null = null
  private velTex: THREE.DataTexture | null = null
  private currentSize = 0
  private failed = false

  constructor(gl: THREE.WebGLRenderer, initialTier: Tier, initialRadius: number) {
    this.gl = gl
    this.geometry = new THREE.BufferGeometry()
    this.material = new THREE.ShaderMaterial({
      vertexShader: DUST_VERT,
      fragmentShader: DUST_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        texturePosition: { value: null },
        uSize: { value: 14 },
        uPixelRatio: { value: 1 },
        uTime: { value: 0 },
        uAudio: { value: 0 },
        uGhosted: { value: 0 },
        uInside: { value: new THREE.Color('#ffb020') },
        uOutside: { value: new THREE.Color('#e01e37') },
        uRadius: { value: initialRadius },
      },
    })

    this.points = new THREE.Points(this.geometry, this.material)
    this.points.frustumCulled = false
    this.points.renderOrder = 3

    this.build(TIERS[initialTier].sim, initialRadius)
  }

  private build(size: number, radius: number) {
    if (this.currentSize === size || this.failed) return
    this.disposeSim()
    this.currentSize = size

    const count = size * size
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(count * 3)
    const refs = new Float32Array(count * 2)
    const seeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      refs[i * 2] = (i % size) / size + 0.5 / size
      refs[i * 2 + 1] = Math.floor(i / size) / size + 0.5 / size
      seeds[i] = Math.random()
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('aRef', new THREE.BufferAttribute(refs, 2))
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1))
    this.geometry.dispose()
    this.geometry = geo
    this.points.geometry = geo

    try {
      const gpu = new GPUComputationRenderer(size, size, this.gl)
      if (!this.gl.capabilities.isWebGL2) {
        gpu.dispose()
        this.failed = true
        return
      }
      if (!this.gl.extensions.has('EXT_color_buffer_float')) {
        if (this.gl.extensions.has('EXT_color_buffer_half_float')) {
          gpu.setDataType(THREE.HalfFloatType)
        } else {
          gpu.dispose()
          this.failed = true
          return
        }
      }
      const posTex = gpu.createTexture()
      const velTex = gpu.createTexture()
      const pData = posTex.image.data as Float32Array
      const vData = velTex.image.data as Float32Array
      for (let i = 0; i < pData.length; i += 4) {
        const r = Math.random() * radius
        const a = Math.random() * Math.PI * 2
        pData[i] = Math.cos(a) * r
        pData[i + 1] = (Math.random() - 0.5) * 0.5
        pData[i + 2] = Math.sin(a) * r
        pData[i + 3] = 1
        vData[i] = (Math.random() - 0.5) * 0.2
        vData[i + 1] = 0
        vData[i + 2] = (Math.random() - 0.5) * 0.2
        vData[i + 3] = 1
      }

      const posVar = gpu.addVariable('texturePosition', SIM_POS_FRAG, posTex)
      const velVar = gpu.addVariable('textureVelocity', SIM_VEL_FRAG, velTex)
      gpu.setVariableDependencies(posVar, [posVar, velVar])
      gpu.setVariableDependencies(velVar, [posVar, velVar])

      Object.assign(posVar.material.uniforms, {
        uDt: { value: 0.016 },
        uSpeed: { value: 1 },
        uRadius: { value: radius },
        uTime: { value: 0 },
      })
      Object.assign(velVar.material.uniforms, {
        uTime: { value: 0 },
        uDt: { value: 0.016 },
        uCurl: { value: 1.15 },
        uScale: { value: 0.16 },
        uDamping: { value: 0.965 },
        uPull: { value: 0.55 },
        uFlatten: { value: 0.9 },
        uRadius: { value: radius },
      })

      posVar.wrapS = posVar.wrapT = THREE.RepeatWrapping
      velVar.wrapS = velVar.wrapT = THREE.RepeatWrapping

      const err = gpu.init()
      if (err) {
        console.warn('GPGPU init warning:', err)
        posTex.dispose()
        velTex.dispose()
        gpu.dispose()
        this.failed = true
        return
      }

      this.gpu = gpu
      this.posVar = posVar
      this.velVar = velVar
      this.posTex = posTex
      this.velTex = velTex
    } catch (e) {
      console.warn('GPGPU setup error:', e)
      this.failed = true
    }
  }

  update(
    elapsed: number,
    delta: number,
    dpr: number,
    tier: Tier,
    simParams: SimParams,
    radius: number,
    palette: PaletteId,
    audioLevel: number,
    ghosted: boolean,
    reducedMotion: boolean
  ) {
    const targetSize = TIERS[tier].sim
    if (targetSize !== this.currentSize && !this.failed) {
      this.build(targetSize, radius)
    }
    if (!this.gpu || !this.posVar || !this.velVar || this.failed) {
      this.points.visible = false
      return
    }
    this.points.visible = true

    const dt = reducedMotion ? 0 : Math.min(delta, 0.033)
    const pu = this.posVar.material.uniforms
    pu.uDt.value = dt
    pu.uSpeed.value = simParams.speed
    pu.uRadius.value = radius
    pu.uTime.value = elapsed

    const vu = this.velVar.material.uniforms
    vu.uTime.value = elapsed
    vu.uDt.value = dt
    vu.uCurl.value = simParams.curl
    vu.uScale.value = simParams.scale
    vu.uDamping.value = simParams.damping
    vu.uPull.value = simParams.pull
    vu.uFlatten.value = simParams.flatten
    vu.uRadius.value = radius

    this.gpu.compute()

    const mu = this.material.uniforms
    mu.texturePosition.value = this.gpu.getCurrentRenderTarget(this.posVar).texture
    mu.uTime.value = elapsed
    mu.uSize.value = simParams.size
    mu.uPixelRatio.value = dpr
    mu.uAudio.value = audioLevel
    mu.uGhosted.value = ghosted ? 1 : 0
    mu.uRadius.value = radius
    const p = PALETTES[palette]
    ;(mu.uInside.value as THREE.Color).set(p.dust)
    ;(mu.uOutside.value as THREE.Color).set(p.outside)
  }

  private disposeSim() {
    if (this.posVar) {
      this.posVar.renderTargets.forEach((rt) => rt.dispose())
      this.posVar.material.dispose()
    }
    if (this.velVar) {
      this.velVar.renderTargets.forEach((rt) => rt.dispose())
      this.velVar.material.dispose()
    }
    this.posTex?.dispose()
    this.velTex?.dispose()
    this.gpu?.dispose()
    this.gpu = null
    this.posVar = null
    this.velVar = null
    this.posTex = null
    this.velTex = null
  }

  dispose() {
    this.disposeSim()
    this.geometry.dispose()
    this.material.dispose()
  }
}
