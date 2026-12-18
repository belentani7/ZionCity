import * as THREE from 'three'
import { PALETTES, type PaletteId } from '../state/universe'

interface BeaconSpec {
  code: string
  title: string
  sub: string
  radius: number
  angle: number
  elevation: number
}

const BEACON_SPECS: BeaconSpec[] = [
  { code: '01', title: 'THE JUDAS EXPERIENCE', sub: 'BUILDAI.SPACE · 138.98', radius: 16.4, angle: 0, elevation: 2.8 },
  { code: '02', title: 'EL ÁNGEL', sub: 'PROC_01 · ROSA OBSIDIANA', radius: 16.4, angle: Math.PI * 0.5, elevation: 2.5 },
  { code: '03', title: 'EL GUERRERO', sub: 'PROC_02 · ROJO SANGRE', radius: 16.4, angle: Math.PI, elevation: 2.9 },
  { code: '04', title: 'EL ANALÍTICO', sub: 'PROC_03 · SYSTEM-1', radius: 16.4, angle: Math.PI * 1.5, elevation: 2.5 },
  { code: '05', title: 'EL CRONISTA', sub: 'PROC_04 · LA DEUDA', radius: 26.8, angle: Math.PI * 0.25, elevation: 3.8 },
  { code: '06', title: 'NOIACORE LABS', sub: 'NOIACORE.COM · OAUTH', radius: 26.8, angle: Math.PI * 0.75, elevation: 4.1 },
  { code: '07', title: 'ZION SANCTUARY', sub: '72 TEMPLOS CLÁSICOS', radius: 26.8, angle: Math.PI * 1.25, elevation: 3.9 },
  { code: '08', title: 'OMEGA INTEGRADO', sub: 'HOMBRE INTEGRADO · 432 HZ', radius: 26.8, angle: Math.PI * 1.75, elevation: 4.2 },
  { code: '09', title: 'KEPLER FIELD', sub: 'ÓRBITAS RETRÓGRADAS', radius: 39.2, angle: Math.PI * 0.15, elevation: 4.8 },
  { code: '10', title: 'JUDAS ORIGINS', sub: '2938680 RECORDS DK', radius: 39.2, angle: Math.PI * 1.15, elevation: 4.8 },
]

/**
 * High-resolution anisotropic floating place inscriptions circling the
 * cardinal sanctuaries and Dyson rings. Safely skips canvas creation in
 * headless Node verification environments.
 */
export class SanctuaryInscriptions {
  readonly group = new THREE.Group()
  private readonly sprites: THREE.Sprite[] = []
  private readonly textures: THREE.Texture[] = []
  private readonly materials: THREE.SpriteMaterial[] = []
  private readonly baseAngles: Float32Array
  private readonly baseRadii: Float32Array
  private readonly baseY: Float32Array

  constructor(maxAnisotropy = 4) {
    this.group.name = 'sanctuary_inscriptions'
    this.baseAngles = new Float32Array(BEACON_SPECS.length)
    this.baseRadii = new Float32Array(BEACON_SPECS.length)
    this.baseY = new Float32Array(BEACON_SPECS.length)

    const canDraw = typeof document !== 'undefined'

    BEACON_SPECS.forEach((spec, idx) => {
      this.baseAngles[idx] = spec.angle
      this.baseRadii[idx] = spec.radius
      this.baseY[idx] = spec.elevation

      let tex: THREE.Texture | null = null
      if (canDraw) {
        const canvas = document.createElement('canvas')
        canvas.width = 512
        canvas.height = 128
        const ctx = canvas.getContext('2d')
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height)
          // Obsidian hairline plate
          ctx.fillStyle = 'rgba(6, 0, 2, 0.74)'
          ctx.strokeStyle = 'rgba(255, 0, 36, 0.65)'
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.roundRect(14, 16, 484, 96, 12)
          ctx.fill()
          ctx.stroke()

          // Corner accent bar
          ctx.fillStyle = '#ff0024'
          ctx.fillRect(28, 30, 5, 68)

          ctx.fillStyle = '#ff526b'
          ctx.font = '700 18px ui-monospace, SFMono-Regular, Menlo, monospace'
          ctx.fillText(`${spec.code} · ${spec.sub}`, 46, 54)

          ctx.fillStyle = '#ffffff'
          ctx.font = '800 30px system-ui, -apple-system, Segoe UI, sans-serif'
          ctx.fillText(spec.title, 46, 92)
        }
        tex = new THREE.CanvasTexture(canvas)
        tex.colorSpace = THREE.SRGBColorSpace
        tex.anisotropy = Math.min(8, maxAnisotropy)
        this.textures.push(tex)
      }

      const mat = new THREE.SpriteMaterial({
        ...(tex ? { map: tex } : {}),
        color: new THREE.Color('#ffffff'),
        transparent: true,
        opacity: 0.84,
        depthWrite: false,
      })
      const sprite = new THREE.Sprite(mat)
      sprite.scale.set(5.4, 1.35, 1)
      sprite.position.set(
        Math.cos(spec.angle) * spec.radius,
        spec.elevation,
        Math.sin(spec.angle) * spec.radius
      )
      this.materials.push(mat)
      this.sprites.push(sprite)
      this.group.add(sprite)
    })
  }

  update(elapsed: number, palette: PaletteId, audioLevel: number, reducedMotion: boolean): void {
    const t = reducedMotion ? 0 : elapsed
    const pal = PALETTES[palette] || PALETTES.crimson_obsidian
    const tintHex =
      palette === 'rose_obsidian'
        ? '#ffd6ea'
        : palette === 'crimson_obsidian'
          ? '#ffe5e9'
          : palette === 'signal'
            ? '#d9fffc'
            : palette === 'omega'
              ? '#fff4cc'
              : '#ffffff'

    const baseOpacity = Math.min(0.95, 0.54 + audioLevel * 0.25 + (pal.hue > 0 ? 0.08 : 0))

    for (let i = 0; i < this.sprites.length; i++) {
      const bandSpeed = i < 4 ? 0.032 : i < 8 ? -0.02 : 0.012
      const angle = this.baseAngles[i] + t * bandSpeed
      const r = this.baseRadii[i]
      const y = this.baseY[i] + Math.sin(t * 0.65 + i * 0.9) * 0.28
      this.sprites[i].position.set(Math.cos(angle) * r, y, Math.sin(angle) * r)
      const mat = this.materials[i]
      mat.color.set(tintHex)
      mat.opacity = baseOpacity
    }
  }

  dispose(): void {
    for (const tex of this.textures) tex.dispose()
    for (const mat of this.materials) mat.dispose()
    this.sprites.length = 0
  }
}
