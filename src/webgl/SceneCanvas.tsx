import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import {
  BlendFunction,
  BloomEffect,
  BrightnessContrastEffect,
  ChromaticAberrationEffect,
  EffectComposer,
  EffectPass,
  GodRaysEffect,
  HueSaturationEffect,
  NoiseEffect,
  RenderPass,
  SMAAEffect,
  VignetteEffect,
} from 'postprocessing'
import {
  PALETTES,
  TIERS,
  TIER_ORDER,
  effectiveGalaxyCount,
  effectiveLineCount,
  useUniverse,
  type Tier,
} from '../state/universe'
import { PENTADA_NAMES, t } from '../i18n'
import { audio } from '../audio/engine'
import { GalaxyEngine } from './GalaxyEngine'
import { CosmicLinesEngine } from './CosmicLinesEngine'
import { GalacticPlatformsEngine } from './GalacticPlatformsEngine'
import { GPGPUDustEngine } from './GPGPUDustEngine'
import { CosmicNebulaEngine } from './CosmicNebulaEngine'
import { SculpturesRig } from './Sculptures'
import { NoiacoreRingsEngine } from './NoiacoreRingsEngine'
import { SanctuaryInscriptions } from './SanctuaryInscriptions'
import { acceleratedRaycast, computeBoundsTree, disposeBoundsTree } from 'three-mesh-bvh'
import { evaluateVoyageChoreography } from './voyageChoreography'
import { exporter } from './Exporter'
import { STAR_NEST_FRAG, STAR_NEST_VERT } from './shaders/starNest.frag.ts'

// Patch Three.js prototypes once for BVH-accelerated pointer raycasting
if (!Object.prototype.hasOwnProperty.call(THREE.BufferGeometry.prototype, 'computeBoundsTree')) {
  THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree
  THREE.BufferGeometry.prototype.disposeBoundsTree = disposeBoundsTree
  THREE.Mesh.prototype.raycast = acceleratedRaycast
}

// Module-scope reusable math helpers (zero per-frame GC allocations)
const _tmpPos = new THREE.Vector3()
const _tmpLook = new THREE.Vector3(0, 0.28, 0)
const _cityPosA = new THREE.Vector3()
const _cityPosB = new THREE.Vector3()
const _tmpOffset = new THREE.Vector3()
const _spherical = new THREE.Spherical()
const _ndcPointer = new THREE.Vector2()
const _simChoreo = {
  curl: 1.15,
  scale: 0.16,
  speed: 1.0,
  damping: 0.965,
  pull: 0.55,
  flatten: 0.9,
  size: 14,
}

let cachedSoftwareGl: boolean | null = null
function detectSoftwareGl(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2')
    if (!gl) {
      cachedSoftwareGl = true
      return true
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER
    const gpu = String(gl.getParameter(param) || '')
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu)
    return cachedSoftwareGl
  } catch {
    cachedSoftwareGl = true
    return true
  }
}

export function SceneCanvas() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const isSoftwareGl = detectSoftwareGl()
    const initialState = useUniverse.getState()

    // 1. Renderer
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: false,
        stencil: false,
      })
    } catch {
      useUniverse.getState().setWebgl(false)
      return
    }

    if (!renderer.capabilities.isWebGL2) {
      renderer.dispose()
      useUniverse.getState().setWebgl(false)
      return
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.16
    renderer.setSize(window.innerWidth, window.innerHeight)
    const initialDpr = isSoftwareGl
      ? 1
      : Math.min(window.devicePixelRatio || 1, TIERS[initialState.tier].dpr)
    renderer.setPixelRatio(initialDpr)

    container.appendChild(renderer.domElement)
    renderer.domElement.style.position = 'fixed'
    renderer.domElement.style.inset = '0'
    renderer.domElement.style.zIndex = '1'
    renderer.domElement.style.width = '100vw'
    renderer.domElement.style.height = '100vh'
    renderer.domElement.style.height = '100dvh'

    // 2. Scene, Studio Reflection Environment & Deep Pitch Obsidian Void Fog
    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#000001')
    scene.fog = new THREE.FogExp2('#000001', 0.0036)

    const pmrem = new THREE.PMREMGenerator(renderer)
    const roomEnv = new RoomEnvironment()
    const envTarget = pmrem.fromScene(roomEnv, 0.04)
    scene.environment = envTarget.texture
    roomEnv.dispose()
    pmrem.dispose()

    const camera = new THREE.PerspectiveCamera(
      54,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      420
    )
    camera.position.set(0, 8.2, 22.0)

    // 3. Dramatic Pitch-Black + Arterial Blood-Crimson Studio Lighting Rig
    const hemi = new THREE.HemisphereLight('#c90018', '#000000', 0.56)
    const keyLight = new THREE.PointLight('#ff0024', 44, 48, 1.8)
    keyLight.position.set(0, 2.5, 0)
    const crimsonRim = new THREE.PointLight('#ff1f38', 28, 38, 1.7)
    crimsonRim.position.set(7.5, 5.2, 6.2)
    const deepRim = new THREE.PointLight('#4a0009', 22, 34, 2)
    deepRim.position.set(-9, 5.5, -7)
    const underLight = new THREE.PointLight('#b30016', 18, 28, 2)
    underLight.position.set(8.5, -2.5, 7.5)
    const dirRim = new THREE.DirectionalLight('#ffccd2', 1.35)
    dirRim.position.set(8, 14, -10)
    scene.add(hemi, keyLight, crimsonRim, deepRim, underLight, dirRim)

    // 4. Star Nest Raymarched Background Quad (Crimson Obsidian Void)
    const starNestGeo = new THREE.PlaneGeometry(2, 2)
    const starNestMat = new THREE.ShaderMaterial({
      vertexShader: STAR_NEST_VERT,
      fragmentShader: STAR_NEST_FRAG,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        uTime: { value: 0 },
        uAspect: { value: window.innerWidth / Math.max(window.innerHeight, 1) },
        uIntensity: { value: 1 },
        uColorA: { value: new THREE.Color('#ff0024') },
        uColorB: { value: new THREE.Color('#280006') },
        uSpeed: { value: 1 },
        uIterations: { value: 10 },
      },
    })
    const starNestMesh = new THREE.Mesh(starNestGeo, starNestMat)
    starNestMesh.frustumCulled = false
    starNestMesh.renderOrder = -10
    scene.add(starNestMesh)

    // 5. Galaxy Stars (up to 200k), Neon-Red Trajectory Filaments, 72 Obsidian Platforms, GPGPU Dust, Sculptures
    const galaxy = new GalaxyEngine()
    scene.add(galaxy.deepField, galaxy.points)

    const cosmicLines = new CosmicLinesEngine()
    scene.add(cosmicLines.lines)

    const galacticPlatforms = new GalacticPlatformsEngine()
    scene.add(galacticPlatforms.group)

    const nebula = new CosmicNebulaEngine()
    scene.add(nebula.group)

    const dust = new GPGPUDustEngine(renderer, initialState.tier, initialState.galaxy.radius)
    scene.add(dust.points)

    const maxAniso = isSoftwareGl ? 2 : Math.min(8, renderer.capabilities.getMaxAnisotropy())
    const sculptures = new SculpturesRig(maxAniso)
    scene.add(sculptures.group)

    const noiacoreRings = new NoiacoreRingsEngine()
    scene.add(noiacoreRings.group)

    const inscriptions = new SanctuaryInscriptions(maxAniso)
    scene.add(inscriptions.group)

    // Precompute BVH spatial trees on interactive sculpture meshes for O(log n) raycasting
    const bvhGeometries: THREE.BufferGeometry[] = []
    for (const obj of sculptures.interactables) {
      const geo = (obj as THREE.Mesh).geometry
      if (geo && typeof geo.computeBoundsTree === 'function' && !geo.boundsTree) {
        try {
          geo.computeBoundsTree()
          bvhGeometries.push(geo)
        } catch {
          // ignore unsupported non-indexed edge geometries
        }
      }
    }

    const gridHelper = new THREE.GridHelper(96, 64, '#ff0024', '#1a0004')
    gridHelper.position.y = -0.66
    gridHelper.visible = initialState.grid
    scene.add(gridHelper)

    // 6. Post-Processing Pipeline (GPU hardware path)
    // ChromaticAberrationEffect stays in its own EffectPass so convolution effects never conflict
    let composer: EffectComposer | null = null
    let bloomFx: BloomEffect | null = null
    let godRaysFx: GodRaysEffect | null = null
    let aberrationFx: ChromaticAberrationEffect | null = null
    let hueSatFx: HueSaturationEffect | null = null
    let contrastFx: BrightnessContrastEffect | null = null
    let noiseFx: NoiseEffect | null = null
    let vignetteFx: VignetteEffect | null = null

    if (!isSoftwareGl) {
      const supportsHalfFloat =
        renderer.extensions.has('EXT_color_buffer_half_float') ||
        renderer.extensions.has('EXT_color_buffer_float')
      composer = new EffectComposer(renderer, {
        frameBufferType: supportsHalfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType,
      })
      const renderPass = new RenderPass(scene, camera)
      composer.addPass(renderPass)

      bloomFx = new BloomEffect({
        mipmapBlur: true,
        luminanceThreshold: 0.18,
        luminanceSmoothing: 0.36,
        intensity: initialState.fx.bloom,
      })

      godRaysFx = new GodRaysEffect(camera, sculptures.sunMesh, {
        samples: 30,
        density: 0.94,
        decay: 0.93,
        weight: 0.34,
        exposure: 0.32,
        clampMax: 1,
      })

      aberrationFx = new ChromaticAberrationEffect({
        offset: new THREE.Vector2(initialState.fx.aberration, initialState.fx.aberration * 0.6),
        radialModulation: true,
        modulationOffset: 0.4,
      })

      hueSatFx = new HueSaturationEffect({
        hue: 0,
        saturation: initialState.fx.saturation,
      })

      contrastFx = new BrightnessContrastEffect({
        brightness: 0.01,
        contrast: initialState.fx.contrast,
      })

      noiseFx = new NoiseEffect({ blendFunction: BlendFunction.OVERLAY })
      noiseFx.blendMode.opacity.value = initialState.fx.grain

      vignetteFx = new VignetteEffect({
        eskil: false,
        offset: 0.24,
        darkness: initialState.fx.vignette,
      })

      const smaaFx = new SMAAEffect()

      const corePass = new EffectPass(
        camera,
        bloomFx,
        godRaysFx,
        hueSatFx,
        contrastFx,
        noiseFx,
        vignetteFx
      )
      const aberrationPass = new EffectPass(camera, aberrationFx)
      const smaaPass = new EffectPass(camera, smaaFx)

      composer.addPass(corePass)
      composer.addPass(aberrationPass)
      composer.addPass(smaaPass)
    }

    // 7. Damped Orbit Controls + Raycast Interaction
    const orbit = { theta: 0, phi: 0.26, radius: 18.5, tTheta: 0, tPhi: 0.26, tRadius: 18.5 }
    const drag = { active: false, moved: false, startX: 0, startY: 0, x: 0, y: 0, pinch: 0 }
    const lookCurrent = new THREE.Vector3(0, 0.28, 0)
    const raycaster = new THREE.Raycaster()
    let lastHoverCheck = 0
    let lastStoreSync = 0

    const el = renderer.domElement

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return
      drag.active = true
      drag.moved = false
      drag.startX = e.clientX
      drag.startY = e.clientY
      drag.x = e.clientX
      drag.y = e.clientY
      useUniverse.getState().setDragging(true)
      try {
        el.setPointerCapture(e.pointerId)
      } catch {
        // ignore synthetic capture issues
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      if (drag.active) {
        const dx = e.clientX - drag.x
        const dy = e.clientY - drag.y
        drag.x = e.clientX
        drag.y = e.clientY
        if (Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 5) {
          drag.moved = true
        }
        orbit.tTheta -= dx * 0.0052
        orbit.tPhi = THREE.MathUtils.clamp(orbit.tPhi - dy * 0.0042, -1.12, 1.12)
        return
      }
      const now = performance.now()
      if (now - lastHoverCheck < 65) return
      lastHoverCheck = now
      _ndcPointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1)
      raycaster.setFromCamera(_ndcPointer, camera)
      const hits = raycaster.intersectObjects(sculptures.interactables, false)
      el.style.cursor = hits.length > 0 ? 'pointer' : 'grab'
    }

    const onPointerUp = (e: PointerEvent) => {
      const wasClick = drag.active && !drag.moved
      drag.active = false
      useUniverse.getState().setDragging(false)
      try {
        el.releasePointerCapture(e.pointerId)
      } catch {
        // ignore
      }
      if (wasClick) {
        _ndcPointer.set(
          (e.clientX / window.innerWidth) * 2 - 1,
          -(e.clientY / window.innerHeight) * 2 + 1
        )
        raycaster.setFromCamera(_ndcPointer, camera)
        const hits = raycaster.intersectObjects(sculptures.interactables, false)
        if (hits.length > 0) {
          const data = hits[0].object.userData as { type: string; index: number }
          const st = useUniverse.getState()
          if (data.type === 'pentada') {
            if (!st.pentada[data.index]) {
              st.integrate(data.index)
              audio.pluck()
              st.toast(`${PENTADA_NAMES[data.index]} · ${t(st.lang, 'integrated')}`, 'ok')
            }
          } else if (data.type === 'ghost') {
            st.setGhostOpen(true)
            audio.glitch()
          }
        }
      }
    }

    const onWheel = (e: WheelEvent) => {
      // Only handle wheel zoom when drawer/deck aren't scrolling underneath
      if (useUniverse.getState().voyage.drawerOpen || useUniverse.getState().deckOpen) return
      e.preventDefault()
      orbit.tRadius = THREE.MathUtils.clamp(orbit.tRadius + e.deltaY * 0.014, 4.2, 76)
    }

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        const d = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        )
        if (drag.pinch) {
          orbit.tRadius = THREE.MathUtils.clamp(orbit.tRadius - (d - drag.pinch) * 0.028, 4.2, 76)
        }
        drag.pinch = d
        e.preventDefault()
      } else {
        drag.pinch = 0
      }
    }

    let resizeTimer = 0
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        const w = window.innerWidth
        const h = Math.max(window.innerHeight, 1)
        const s = useUniverse.getState()
        const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, TIERS[s.tier].dpr)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
        renderer.setPixelRatio(dpr)
        renderer.setSize(w, h)
        composer?.setSize(w, h)
      }, 120)
    }

    const onContextLost = (e: Event) => {
      e.preventDefault()
      useUniverse.getState().setWebgl(false)
    }

    const onContextRestored = () => {
      useUniverse.getState().setWebgl(true)
      onResize()
    }

    el.addEventListener('pointerdown', onPointerDown)
    el.addEventListener('pointermove', onPointerMove)
    el.addEventListener('pointerup', onPointerUp)
    el.addEventListener('pointercancel', onPointerUp)
    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('touchmove', onTouchMove, { passive: false })
    el.addEventListener('webglcontextlost', onContextLost)
    el.addEventListener('webglcontextrestored', onContextRestored)
    window.addEventListener('resize', onResize)

    // 8. Synchronous on-demand PNG Export binding
    const renderSceneNow = () => {
      if (composer && !isSoftwareGl) composer.render()
      else renderer.render(scene, camera)
    }

    let wantCapture = false
    exporter.capture = () => {
      wantCapture = true
    }

    // 9. Single Render Loop + 15-Minute Choreography Clock + Software WebGL Pacing
    let frameId = 0
    let pendingSync: WebGLSync | null = null
    let disposed = false
    let prevTime = performance.now()
    const startTime = prevTime
    let emaMs = 16
    let frameCount = 0
    let goodStreak = 0
    let localElapsedSec = initialState.voyage.elapsedSec

    // Pre-warm shaders on real GPU
    if (!isSoftwareGl) {
      try {
        renderer.compile(scene, camera)
      } catch {
        // ignore compile pre-warm failure
      }
    }

    const bootEl = document.getElementById('boot')
    if (bootEl) {
      bootEl.classList.add('done')
      bootEl.setAttribute('aria-hidden', 'true')
      window.setTimeout(() => bootEl.remove(), 750)
    }

    function cancelScheduledFrame() {
      if (isSoftwareGl) window.clearTimeout(frameId)
      else cancelAnimationFrame(frameId)
      frameId = 0
      if (pendingSync) {
        const gl2 = renderer.getContext() as WebGL2RenderingContext
        gl2.deleteSync(pendingSync)
        pendingSync = null
      }
    }

    function afterDraw(cb: () => void) {
      const gl2 = renderer.getContext() as WebGL2RenderingContext
      const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0)
      pendingSync = sync
      gl2.flush()
      const poll = () => {
        if (disposed || document.hidden) {
          cancelScheduledFrame()
          return
        }
        const status = sync ? gl2.getSyncParameter(sync, gl2.SYNC_STATUS) : gl2.SIGNALED
        if (status === gl2.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5)
        } else {
          if (sync) gl2.deleteSync(sync)
          pendingSync = null
          frameId = window.setTimeout(cb, 80)
        }
      }
      frameId = window.setTimeout(poll, 5)
    }

    function tick(now: number) {
      if (disposed || document.hidden) return

      const rawDt = (now - prevTime) / 1000
      prevTime = now
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05)
      const elapsed = (now - startTime) / 1000
      const s = useUniverse.getState()

      audio.sample()

      // Continuous 15-minute clock (or custom loaded 6-12 min audio track time sync)
      const dur = Math.max(10, s.voyage.durationSec)
      if (s.voyage.audioSourceMode === 'file' && audio.hasFile()) {
        localElapsedSec = audio.getFileTime()
      } else {
        // If user scrubbed store externally, follow that delta cleanly
        if (Math.abs(localElapsedSec - s.voyage.elapsedSec) > 0.35) {
          localElapsedSec = s.voyage.elapsedSec
        }
        if (s.voyage.playing && !s.reducedMotion) {
          localElapsedSec = (localElapsedSec + dt) % dur
        }
      }

      const progressNorm = Math.min(1, Math.max(0, localElapsedSec / dur))
      const choreo = evaluateVoyageChoreography(progressNorm)

      // Throttle React store clock updates to ~10 Hz so timeline UI glides smoothly with zero React churn
      if (now - lastStoreSync > 95) {
        lastStoreSync = now
        if (
          Math.abs(s.voyage.elapsedSec - localElapsedSec) > 0.08 ||
          s.voyage.movementIndex !== choreo.movementIndex
        ) {
          s.setVoyage({
            elapsedSec: localElapsedSec,
            movementIndex: choreo.movementIndex,
          })
          if (s.edition !== 'chronicle_scroll') {
            s.setProgress(progressNorm)
            s.setChapter(Math.min(3, Math.floor(progressNorm * 4)))
          }
        }
      }

      // Adaptive quality governor (never downgrades while dragging!)
      emaMs = emaMs * 0.92 + rawDt * 1000 * 0.08
      frameCount++
      if (!isSoftwareGl && frameCount % 45 === 0) {
        const targetDpr = Math.min(window.devicePixelRatio || 1, TIERS[s.tier].dpr)
        if (Math.abs(renderer.getPixelRatio() - targetDpr) > 0.05) {
          renderer.setPixelRatio(targetDpr)
        }
        if (s.quality === 'auto' && !s.isDragging) {
          const idx = TIER_ORDER.indexOf(s.tier)
          if (emaMs > 28 && idx > 0) {
            s.setTier(TIER_ORDER[idx - 1] as Tier)
            goodStreak = 0
          } else if (emaMs < 13.5 && idx < 3) {
            goodStreak++
            if (goodStreak >= 4) {
              s.setTier(TIER_ORDER[idx + 1] as Tier)
              goodStreak = 0
            }
          } else {
            goodStreak = 0
          }
        }
      }

      // Blend continuous choreography with user Studio overrides
      const useChoreo = s.voyage.choreographyEnabled
      const activeSpin = useChoreo ? choreo.spin * (s.galaxy.spin / 1.15) : s.galaxy.spin
      const activeCompression = useChoreo
        ? choreo.compression + Math.sin(elapsed * 0.35) * choreo.radialBreath * 0.14
        : 1.0
      const activeShear = useChoreo ? choreo.shear : 0.0
      const activeFunnel = useChoreo ? choreo.funnelPull : 0.0
      const activeLineOpacity = useChoreo ? choreo.lineOpacity : 0.85

      _simChoreo.curl = useChoreo ? choreo.curl * (s.sim.curl / 1.15) : s.sim.curl
      _simChoreo.scale = s.sim.scale
      _simChoreo.speed = useChoreo ? choreo.simSpeed * s.sim.speed : s.sim.speed
      _simChoreo.damping = s.sim.damping
      _simChoreo.pull = useChoreo ? Math.max(0.25, s.sim.pull + activeFunnel * 0.45) : s.sim.pull
      _simChoreo.flatten = s.sim.flatten
      _simChoreo.size = s.sim.size

      // Update Galactic Cities FIRST so camera flyby locks onto exact rotating city coordinates
      galacticPlatforms.update(
        elapsed,
        s.palette,
        audio.level,
        audio.beatPulse,
        s.ghosted,
        s.reducedMotion,
        {
          spin: activeSpin,
          compression: activeCompression,
          shear: activeShear,
          funnelPull: activeFunnel,
        }
      )

      // Camera smooth whole-galaxy orbital tour across the 72 Zion lotus cities + damped user drag/zoom
      const activeDrift = useChoreo ? choreo.camDrift * (s.cam.drift / 0.32) : s.cam.drift
      if (s.cam.autoOrbit && !s.reducedMotion && !drag.active) {
        orbit.tTheta += dt * (0.048 + activeShear * 0.024) * Math.max(0.35, activeDrift)
      }
      orbit.theta = THREE.MathUtils.damp(orbit.theta, orbit.tTheta, 4.2, dt)
      orbit.phi = THREE.MathUtils.damp(
        orbit.phi,
        drag.active ? orbit.tPhi : THREE.MathUtils.lerp(orbit.tPhi, choreo.camPitch, useChoreo ? 0.024 : 0),
        4.2,
        dt
      )
      orbit.radius = THREE.MathUtils.damp(orbit.radius, orbit.tRadius, 3.8, dt)

      const choreoZoomRatio = useChoreo ? choreo.camDistance / 18.5 : 1.0
      const targetRadius = s.omega
        ? Math.max(5.2, orbit.radius * 0.78)
        : Math.max(4.2, orbit.radius * (s.cam.distance / 18.5) * choreoZoomRatio)

      // Glide camera look-center smoothly onto rotating 72-city Greco-Roman sanctuaries
      _tmpLook.set(0, (useChoreo ? choreo.lookY : 0.35) - activeFunnel * 0.55, 0)
      if (useChoreo && !drag.active && choreo.cityWeight > 0.001) {
        galacticPlatforms.getPlatformWorldPosition(choreo.cityA, _cityPosA)
        galacticPlatforms.getPlatformWorldPosition(choreo.cityB, _cityPosB)
        _cityPosA.lerp(_cityPosB, choreo.cityBlend)
        _cityPosA.y += 0.72
        _tmpLook.lerp(_cityPosA, choreo.cityWeight)
      }
      const camBobX = s.reducedMotion ? 0 : Math.sin(elapsed * 0.14) * 0.42 * activeDrift
      const camBobY = s.reducedMotion ? 0 : Math.cos(elapsed * 0.1) * 0.26 * activeDrift

      _spherical.set(targetRadius, Math.PI / 2 - orbit.phi, orbit.theta)
      _tmpOffset.setFromSpherical(_spherical)
      _tmpPos.copy(_tmpLook).add(_tmpOffset)
      _tmpPos.x += camBobX
      _tmpPos.y += camBobY

      const camLerp = 1 - Math.exp(-3.2 * dt)
      camera.position.lerp(_tmpPos, camLerp)
      lookCurrent.lerp(_tmpLook, camLerp)
      camera.lookAt(lookCurrent)

      if (Math.abs(camera.fov - s.cam.fov) > 0.05) {
        camera.fov = THREE.MathUtils.damp(camera.fov, s.cam.fov, 4.2, dt)
        camera.updateProjectionMatrix()
      }

      // Update StarNest background (Rose-Obsidian & Crimson void)
      const pal = PALETTES[s.palette]
      const isRose = s.palette === 'rose_obsidian'
      const isCrimson = s.palette === 'crimson_obsidian'
      starNestMat.uniforms.uTime.value = s.reducedMotion ? 12 : elapsed
      starNestMat.uniforms.uAspect.value = window.innerWidth / Math.max(window.innerHeight, 1)
      starNestMat.uniforms.uIntensity.value = 0.7 + s.fx.bloom * 0.22
      starNestMat.uniforms.uSpeed.value = _simChoreo.speed
      starNestMat.uniforms.uIterations.value = isSoftwareGl
        ? 6
        : s.tier === 'ultra'
          ? 14
          : s.tier === 'high'
            ? 12
            : s.tier === 'balanced'
              ? 10
              : 7
      ;(starNestMat.uniforms.uColorA.value as THREE.Color).set(
        isRose ? '#ff4290' : isCrimson ? '#ff0024' : pal.ray
      )
      ;(starNestMat.uniforms.uColorB.value as THREE.Color).set(
        isRose ? '#4a0022' : isCrimson ? '#260005' : pal.outside
      )

      // Update Studio Lighting & Optional Grid
      keyLight.color.set(isRose ? '#ff4290' : isCrimson ? '#ff0024' : s.omega ? '#37e0ff' : pal.ray)
      keyLight.intensity = 40 + audio.level * 40 + audio.beatPulse * 16
      crimsonRim.color.set(isRose ? '#ff70ae' : isCrimson ? '#ff1f38' : pal.metalTint)
      hemi.color.set(isRose ? '#ff4290' : isCrimson ? '#c90018' : pal.ray)
      gridHelper.visible = s.grid

      // Update 200k Galaxy Stars + Neon-Red Trajectory Filaments + GPGPU Dust + Sculptures
      const dpr = renderer.getPixelRatio()
      galaxy.update(
        elapsed,
        dpr,
        effectiveGalaxyCount(s),
        s.galaxy,
        s.palette,
        audio.level,
        audio.beatPulse,
        s.ghosted,
        s.reducedMotion,
        {
          spin: activeSpin,
          compression: activeCompression,
          shear: activeShear,
          funnelPull: activeFunnel,
        }
      )

      cosmicLines.update(
        elapsed,
        effectiveLineCount(s),
        s.galaxy,
        s.palette,
        audio.level,
        audio.beatPulse,
        s.ghosted,
        s.reducedMotion,
        {
          spin: activeSpin,
          compression: activeCompression,
          shear: activeShear,
          funnelPull: activeFunnel,
          curl: _simChoreo.curl,
          lineOpacity: activeLineOpacity,
        }
      )

      dust.update(
        elapsed,
        dt,
        dpr,
        s.tier,
        _simChoreo,
        s.galaxy.radius * activeCompression,
        s.palette,
        audio.level,
        s.ghosted,
        s.reducedMotion
      )

      const stationBeats = [3.2, 2.8, 2.4, 2.0, 1.8, 1.6, 1.4, 1.2, 1.0, 0.9]
      const stationBeatSec = stationBeats[s.activeStation] ?? 1.8
      const monumentChapter = useChoreo ? Math.min(3, Math.floor(progressNorm * 4)) : s.chapter

      sculptures.update(
        elapsed,
        dt,
        s.palette,
        s.pentada,
        s.ghostFound,
        s.omega,
        audio.level,
        audio.beatPulse,
        s.activeSignature,
        stationBeatSec,
        monumentChapter,
        Object.keys(s.choices).length,
        s.reducedMotion
      )

      nebula.update(
        elapsed,
        dt,
        s.palette,
        s.omega,
        audio.level,
        s.ghosted,
        s.reducedMotion
      )

      noiacoreRings.update(
        elapsed,
        s.palette,
        audio.level,
        audio.beatPulse,
        s.reducedMotion
      )

      inscriptions.update(
        elapsed,
        s.palette,
        audio.level,
        s.reducedMotion
      )

      // Update Post-FX live parameters + choreography bloom/aberration
      if (composer && !isSoftwareGl) {
        const targetBloom = useChoreo ? (s.fx.bloom + choreo.bloom) * 0.52 : s.fx.bloom
        const targetAberr = useChoreo ? (s.fx.aberration + choreo.aberration) * 0.55 : s.fx.aberration
        const chromaMag = targetAberr + audio.beatPulse * 0.0024
        const chromaAngle = s.reducedMotion ? 0.5 : elapsed * 1.65

        if (bloomFx) bloomFx.intensity = targetBloom + audio.beatPulse * 0.58
        if (godRaysFx) {
          const enableRays = TIERS[s.tier].godRays && s.fx.godRays > 0.01
          godRaysFx.blendMode.opacity.value = enableRays ? Math.min(1, s.fx.godRays * 0.78) : 0
        }
        if (aberrationFx) {
          aberrationFx.offset.set(
            Math.cos(chromaAngle) * chromaMag,
            Math.sin(chromaAngle) * chromaMag
          )
        }
        if (hueSatFx) {
          hueSatFx.hue = pal.hue * 0.12
          hueSatFx.saturation = s.fx.saturation
        }
        if (contrastFx) {
          contrastFx.contrast = s.fx.contrast
        }
        if (noiseFx) {
          noiseFx.blendMode.opacity.value = s.fx.grain
        }
        if (vignetteFx) {
          vignetteFx.darkness = Math.max(0.18, s.fx.vignette - audio.beatPulse * 0.12)
        }
      }

      // Render frame + synchronous on-demand capture before buffer swap
      renderSceneNow()
      if (wantCapture) {
        wantCapture = false
        renderer.domElement.toBlob((blob) => {
          if (!blob) return
          const a = document.createElement('a')
          a.href = URL.createObjectURL(blob)
          a.download = `belentani-cosmos-${Date.now()}.png`
          a.click()
          setTimeout(() => URL.revokeObjectURL(a.href), 4000)
          useUniverse.getState().toast('PNG · estado actual exportado', 'ok')
        }, 'image/png')
      }

      if (document.hidden) return

      if (isSoftwareGl) {
        afterDraw(() => {
          if (!disposed && !document.hidden) tick(performance.now())
        })
      } else {
        frameId = requestAnimationFrame(tick)
      }
    }

    const onVisibilityChange = () => {
      cancelScheduledFrame()
      if (!document.hidden && !disposed) {
        prevTime = performance.now()
        if (isSoftwareGl) tick(prevTime)
        else frameId = requestAnimationFrame(tick)
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    if (isSoftwareGl) {
      tick(performance.now())
    } else {
      frameId = requestAnimationFrame(tick)
    }

    return () => {
      disposed = true
      cancelScheduledFrame()
      clearTimeout(resizeTimer)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      el.removeEventListener('pointerdown', onPointerDown)
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerup', onPointerUp)
      el.removeEventListener('pointercancel', onPointerUp)
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('touchmove', onTouchMove)
      el.removeEventListener('webglcontextlost', onContextLost)
      el.removeEventListener('webglcontextrestored', onContextRestored)
      window.removeEventListener('resize', onResize)
      exporter.capture = () => {}

      galaxy.dispose()
      cosmicLines.dispose()
      galacticPlatforms.dispose()
      nebula.dispose()
      dust.dispose()
      for (const geo of bvhGeometries) {
        try {
          geo.disposeBoundsTree?.()
        } catch {
          // ignore
        }
      }
      inscriptions.dispose()
      noiacoreRings.dispose()
      sculptures.dispose()
      gridHelper.dispose()
      starNestGeo.dispose()
      starNestMat.dispose()
      envTarget.dispose()
      composer?.dispose()
      renderer.dispose()
      if (el.parentNode === container) container.removeChild(el)
    }
  }, [])

  return <div ref={mountRef} aria-label="Galaxia BELENTANI WebGL2" />
}
