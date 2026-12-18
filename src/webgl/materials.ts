import * as THREE from 'three'

function hash2(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123
  return n - Math.floor(n)
}

function smoothNoise(x: number, y: number, seed: number): number {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const ux = fx * fx * (3 - 2 * fx)
  const uy = fy * fy * (3 - 2 * fy)

  const a = hash2(ix, iy, seed)
  const b = hash2(ix + 1, iy, seed)
  const c = hash2(ix, iy + 1, seed)
  const d = hash2(ix + 1, iy + 1, seed)

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy
}

function fbm(x: number, y: number, seed: number, octaves = 4): number {
  let value = 0
  let amp = 0.5
  let freq = 1
  for (let i = 0; i < octaves; i++) {
    value += amp * smoothNoise(x * freq, y * freq, seed + i * 19)
    freq *= 2.02
    amp *= 0.5
  }
  return value
}

function buildNormalFromHeight(
  height: Float32Array,
  size: number,
  strength: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  const img = ctx.createImageData(size, size)
  const d = img.data

  for (let y = 0; y < size; y++) {
    const ym = (y - 1 + size) % size
    const yp = (y + 1) % size
    for (let x = 0; x < size; x++) {
      const xm = (x - 1 + size) % size
      const xp = (x + 1) % size
      const dx = (height[y * size + xp] - height[y * size + xm]) * strength
      const dy = (height[yp * size + x] - height[ym * size + x]) * strength
      const len = Math.hypot(-dx, -dy, 1)
      const i = (y * size + x) * 4
      d[i] = Math.round(((-dx / len) * 0.5 + 0.5) * 255)
      d[i + 1] = Math.round(((-dy / len) * 0.5 + 0.5) * 255)
      d[i + 2] = Math.round(((1 / len) * 0.5 + 0.5) * 255)
      d[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.NoColorSpace
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.needsUpdate = true
  return tex
}

function makeGreyMap(height: Float32Array, size: number, minV: number, maxV: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  const img = ctx.createImageData(size, size)
  const d = img.data
  for (let i = 0; i < height.length; i++) {
    const v = Math.round((minV + height[i] * (maxV - minV)) * 255)
    const o = i * 4
    d[o] = v
    d[o + 1] = v
    d[o + 2] = v
    d[o + 3] = 255
  }
  ctx.putImageData(img, 0, 0)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.NoColorSpace
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.needsUpdate = true
  return tex
}

function makeDamascusGoldMaps(size: number): {
  map: THREE.CanvasTexture
  normalMap: THREE.CanvasTexture
  roughnessMap: THREE.CanvasTexture
} {
  const height = new Float32Array(size * size)

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * 6
      const v = (y / size) * 6
      // Domain-warped fBm for flowing Damascus 24k molten gold ripples
      const qx = fbm(u, v, 3, 3)
      const qy = fbm(u + 5.2, v + 1.3, 7, 3)
      const warp = fbm(u + 3.4 * qx, v + 3.4 * qy, 13, 4)
      const damascus = Math.sin((u * 2.2 + warp * 5.8) * Math.PI) * 0.5 + 0.5
      const micro = hash2(x, y, 29) * 0.04
      height[y * size + x] = Math.min(1, Math.max(0, warp * 0.58 + damascus * 0.38 + micro))
    }
  }

  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  const img = ctx.createImageData(size, size)
  const d = img.data

  for (let i = 0; i < height.length; i++) {
    const h = height[i]
    const crest = Math.pow(h, 1.45)
    const o = i * 4
    // Rich 24k antique bronze troughs rising into bright molten gold crests
    d[o] = Math.round(154 + crest * 101)
    d[o + 1] = Math.round(104 + crest * 116)
    d[o + 2] = Math.round(24 + crest * 72)
    d[o + 3] = 255
  }
  ctx.putImageData(img, 0, 0)
  const map = new THREE.CanvasTexture(canvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.wrapS = THREE.RepeatWrapping
  map.wrapT = THREE.RepeatWrapping
  map.needsUpdate = true

  return {
    map,
    normalMap: buildNormalFromHeight(height, size, 3.1),
    roughnessMap: makeGreyMap(height, size, 0.04, 0.22),
  }
}

function makeVoronoiRedGlassMaps(size: number): {
  map: THREE.CanvasTexture
  emissiveMap: THREE.CanvasTexture
  normalMap: THREE.CanvasTexture
  roughnessMap: THREE.CanvasTexture
} {
  const height = new Float32Array(size * size)
  const vein = new Float32Array(size * size)

  // Generate 28 tiled Voronoi crystal fracture seeds in UV [0..1]
  const pts: { x: number; y: number }[] = []
  for (let i = 0; i < 28; i++) {
    pts.push({
      x: hash2(i, 1, 41),
      y: hash2(1, i, 73),
    })
  }

  for (let y = 0; y < size; y++) {
    const v = y / size
    for (let x = 0; x < size; x++) {
      const u = x / size
      let d1 = 99
      let d2 = 99
      for (let i = 0; i < pts.length; i++) {
        // Toroidal distance so texture tiles seamlessly
        let dx = Math.abs(u - pts[i].x)
        let dy = Math.abs(v - pts[i].y)
        if (dx > 0.5) dx = 1 - dx
        if (dy > 0.5) dy = 1 - dy
        const dist = Math.hypot(dx, dy)
        if (dist < d1) {
          d2 = d1
          d1 = dist
        } else if (dist < d2) {
          d2 = dist
        }
      }
      const edge = Math.max(0, 1 - (d2 - d1) * 18.0)
      const crystalCrack = Math.pow(edge, 2.2)
      const innerRipple = fbm(u * 8, v * 8, 91, 3)
      const idx = y * size + x
      vein[idx] = Math.min(1, crystalCrack * 1.15 + innerRipple * 0.16)
      height[idx] = Math.min(1, 0.3 + innerRipple * 0.32 + (1 - crystalCrack) * 0.35)
    }
  }

  const cCanvas = document.createElement('canvas')
  cCanvas.width = size
  cCanvas.height = size
  const cCtx = cCanvas.getContext('2d')!
  const cImg = cCtx.createImageData(size, size)

  const eCanvas = document.createElement('canvas')
  eCanvas.width = size
  eCanvas.height = size
  const eCtx = eCanvas.getContext('2d')!
  const eImg = eCtx.createImageData(size, size)

  for (let i = 0; i < vein.length; i++) {
    const f = vein[i]
    const o = i * 4
    cImg.data[o] = Math.round(34 + f * 218)
    cImg.data[o + 1] = Math.round(3 + f * 22)
    cImg.data[o + 2] = Math.round(12 + f * 52)
    cImg.data[o + 3] = 255

    const em = Math.pow(f, 1.45)
    eImg.data[o] = Math.round(em * 255)
    eImg.data[o + 1] = Math.round(em * 32)
    eImg.data[o + 2] = Math.round(em * 64)
    eImg.data[o + 3] = 255
  }
  cCtx.putImageData(cImg, 0, 0)
  eCtx.putImageData(eImg, 0, 0)

  const map = new THREE.CanvasTexture(cCanvas)
  map.colorSpace = THREE.SRGBColorSpace
  map.wrapS = THREE.RepeatWrapping
  map.wrapT = THREE.RepeatWrapping

  const emissiveMap = new THREE.CanvasTexture(eCanvas)
  emissiveMap.colorSpace = THREE.SRGBColorSpace
  emissiveMap.wrapS = THREE.RepeatWrapping
  emissiveMap.wrapT = THREE.RepeatWrapping

  return {
    map,
    emissiveMap,
    normalMap: buildNormalFromHeight(height, size, 3.6),
    roughnessMap: makeGreyMap(vein, size, 0.04, 0.34),
  }
}

export interface BelentaniMaterialLibrary {
  obsidianChrome: THREE.MeshPhysicalMaterial
  antiqueGold: THREE.MeshPhysicalMaterial
  redGlass: THREE.MeshPhysicalMaterial
  brushedObsidian: THREE.MeshStandardMaterial
  dispose: () => void
}

export function createBelentaniMaterials(maxAnisotropy = 8): BelentaniMaterialLibrary {
  const size = 512
  const disposables: { dispose: () => void }[] = []

  // 1. Anisotropic Brushed Chrome Titanium Heightfield (512x512)
  const brushHeight = new Float32Array(size * size)
  for (let y = 0; y < size; y++) {
    const band = Math.sin((y / size) * Math.PI * 24) * 0.14
    const rowRand = hash2(0, y, 5) * 0.52
    for (let x = 0; x < size; x++) {
      const micro = hash2(Math.floor(x / 8), y, 11) * 0.28 + fbm((x / size) * 4, (y / size) * 18, 21, 2) * 0.1
      brushHeight[y * size + x] = Math.min(1, Math.max(0, 0.18 + band + rowRand + micro))
    }
  }
  const brushNormal = buildNormalFromHeight(brushHeight, size, 2.3)
  const brushRough = makeGreyMap(brushHeight, size, 0.03, 0.17)
  brushNormal.repeat.set(3, 2)
  brushRough.repeat.set(3, 2)
  brushNormal.anisotropy = maxAnisotropy
  brushRough.anisotropy = maxAnisotropy
  disposables.push(brushNormal, brushRough)

  // 2. Damascus Molten 24k Gold Maps (512x512)
  const goldMaps = makeDamascusGoldMaps(size)
  ;[goldMaps.map, goldMaps.normalMap, goldMaps.roughnessMap].forEach((tx) => {
    tx.repeat.set(3, 2)
    tx.anisotropy = maxAnisotropy
    disposables.push(tx)
  })

  // 3. Voronoi Fractured Red Glass Maps (512x512)
  const redMaps = makeVoronoiRedGlassMaps(size)
  ;[redMaps.map, redMaps.emissiveMap, redMaps.normalMap, redMaps.roughnessMap].forEach((tx) => {
    tx.repeat.set(2, 2)
    tx.anisotropy = maxAnisotropy
    disposables.push(tx)
  })

  // 4. Matte Smoked Obsidian Titanium Contrast Maps (512x512)
  const obsHeight = new Float32Array(size * size)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const weave =
        Math.sin((x / size) * Math.PI * 32) * Math.cos((y / size) * Math.PI * 32) * 0.18
      const grain = fbm((x / size) * 12, (y / size) * 12, 61, 3) * 0.24
      obsHeight[y * size + x] = Math.min(1, Math.max(0, 0.42 + weave + grain))
    }
  }
  const obsNormal = buildNormalFromHeight(obsHeight, size, 1.9)
  const obsRough = makeGreyMap(obsHeight, size, 0.34, 0.58)
  obsNormal.repeat.set(4, 4)
  obsRough.repeat.set(4, 4)
  obsNormal.anisotropy = maxAnisotropy
  obsRough.anisotropy = maxAnisotropy
  disposables.push(obsNormal, obsRough)

  const obsidianChrome = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#2c1a2e'),
    metalness: 0.98,
    roughness: 0.13,
    roughnessMap: brushRough,
    normalMap: brushNormal,
    normalScale: new THREE.Vector2(0.5, 0.5),
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    iridescence: 1.0,
    iridescenceIOR: 1.52,
    iridescenceThicknessMinimum: 160,
    iridescenceThicknessMaximum: 580,
    anisotropy: 0.92,
    sheen: 0.78,
    sheenRoughness: 0.16,
    sheenColor: new THREE.Color('#ff073a'),
    envMapIntensity: 2.45,
  })

  const antiqueGold = new THREE.MeshPhysicalMaterial({
    map: goldMaps.map,
    color: new THREE.Color('#ffe082'),
    metalness: 0.99,
    roughness: 0.17,
    roughnessMap: goldMaps.roughnessMap,
    normalMap: goldMaps.normalMap,
    normalScale: new THREE.Vector2(0.6, 0.6),
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    anisotropy: 0.94,
    emissive: new THREE.Color('#b8860b'),
    emissiveIntensity: 0.15,
    envMapIntensity: 2.6,
  })

  const redGlass = new THREE.MeshPhysicalMaterial({
    map: redMaps.map,
    emissiveMap: redMaps.emissiveMap,
    emissive: new THREE.Color('#ff073a'),
    emissiveIntensity: 0.82,
    normalMap: redMaps.normalMap,
    normalScale: new THREE.Vector2(0.7, 0.7),
    roughnessMap: redMaps.roughnessMap,
    metalness: 0.7,
    roughness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    iridescence: 0.88,
    iridescenceIOR: 1.44,
    envMapIntensity: 2.2,
  })

  const brushedObsidian = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#130a15'),
    metalness: 0.84,
    roughness: 1.0,
    roughnessMap: obsRough,
    normalMap: obsNormal,
    normalScale: new THREE.Vector2(0.45, 0.45),
    envMapIntensity: 1.25,
  })

  disposables.push(obsidianChrome, antiqueGold, redGlass, brushedObsidian)

  return {
    obsidianChrome,
    antiqueGold,
    redGlass,
    brushedObsidian,
    dispose: () => disposables.forEach((d) => d.dispose()),
  }
}
