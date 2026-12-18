import type { PaletteId } from '../state/universe'

export interface ParallelProcess {
  id: 'angel' | 'guerrero' | 'analitico' | 'cronista' | 'integrado'
  code: string
  label: Record<'es' | 'pt' | 'en' | 'ca', string>
  role: string
  hex: string
  palette: PaletteId
  hz: 432 | 440
  branches: number
  spin: number
  curl: number
  bloom: number
  manifesto: Record<'es' | 'pt' | 'en' | 'ca', string>
}

export interface EcosystemPlace {
  id: string
  group: 'BUILDAI_JUDAS' | 'OMEGA_WEBGL' | 'NOIACORE_CODE' | 'MUSIC_RELEASES' | 'INTERNAL_EDITION'
  code: string
  title: string
  subtitle: string
  url: string
  internalEdition?: 'omega_blood' | 'zion_original' | 'chronicle_scroll' | 'omega_rose' | 'starfield_2d' | 'noiacore_labs'
  badge: string
  accent: string
  description: Record<'es' | 'pt' | 'en' | 'ca', string>
}

export interface ExtendedPluginEntry {
  id: string
  name: string
  creator: string
  ecosystem: 'Core' | 'Animation' | 'Shaders / TSL' | 'Physics' | 'Acceleration' | 'Typography' | 'Post-FX' | 'Prototyping'
  status: 'INSTALLED' | 'ACTIVE_PATTERN' | 'ECOSYSTEM_REF'
  license: string
  url: string
  benefit: string
  snippet: string
}

export const BUILDAI_JUDAS_MANIFESTO = {
  headline: 'BELENTANI // OMEGA CORE — JUDAS ERA',
  frequency: '138.98 MHz · 432 Hz',
  origin: 'São Paulo → Barcelona → España',
  tagline: {
    es: 'Una frecuencia hiperreal y arquitectura del alma: el trauma funciona como código, la voz actúa como la llave robada y la sanación se compila como un hack conceptual.',
    pt: 'Uma frequência hiper-real e arquitetura da alma: o trauma funciona como código, a voz atua como a chave roubada e a cura compila-se como um hack conceitual.',
    en: 'A hyper-real frequency and architecture of the soul: trauma functions as code, voice acts as the stolen key, and healing compiles as a conceptual hack.',
    ca: 'Una freqüència hiperreal i arquitectura de l’ànima: el trauma funciona com a codi, la veu actua com la clau robada i la sanació es compila com un hack conceptual.',
  },
  fivePhases: [
    { phase: '01', name: 'RUPTURA', detail: 'El espejo de Judas: duda, traición y caída de control.' },
    { phase: '02', name: 'DEUDA', detail: 'Contabilidad emocional en rojo sangre y ruido industrial.' },
    { phase: '03', name: 'CÓDIGO', detail: 'Compilación de los cuatro procesos paralelos en arquitectura.' },
    { phase: '04', name: 'ZION', detail: '72 santuarios clásicos sobre el abismo de obsidiana.' },
    { phase: '05', name: 'OMEGA', detail: 'El Hombre Integrado: redención y soberanía en 432 Hz.' },
  ],
}

/**
 * The 4 Parallel Processes + Integrated Man from belentani.es & buildaispace.app
 */
export const PARALLEL_PROCESSES: ParallelProcess[] = [
  {
    id: 'angel',
    code: 'PROC_01',
    label: {
      es: 'El Ángel',
      pt: 'O Anjo',
      en: 'The Angel',
      ca: 'L’Àngel',
    },
    role: 'Gracia · Cuarzo Rosa · Contemplación',
    hex: '#ff529e',
    palette: 'rose_obsidian',
    hz: 432,
    branches: 6,
    spin: 0.72,
    curl: 0.85,
    bloom: 1.62,
    manifesto: {
      es: 'Sostiene la memoria pura antes de la fractura. Abre las columnatas rosa obsidiana y reduce el pulso para escuchar el silencio entre notas.',
      pt: 'Sustenta a memória pura antes da fratura e abre as colunatas quartzo rosa em silêncio.',
      en: 'Holds pure memory prior to rupture, opening rose-obsidian colonnades and softening tempo into stillness.',
      ca: 'Sosté la memòria pura abans de la fractura i obre les columnates rosa obsidiana.',
    },
  },
  {
    id: 'guerrero',
    code: 'PROC_02',
    label: {
      es: 'El Guerrero',
      pt: 'O Guerreiro',
      en: 'The Warrior',
      ca: 'El Guerrer',
    },
    role: 'Voluntad · Rojo Sangre · Choque',
    hex: '#ff0024',
    palette: 'crimson_obsidian',
    hz: 432,
    branches: 5,
    spin: 1.55,
    curl: 1.68,
    bloom: 1.82,
    manifesto: {
      es: 'Cruza la tormenta arterial sin retroceder. Enciende el Iris Zion de 36 placas y acelera los filamentos cósmicos al ritmo de Judas Origins.',
      pt: 'Atravessa a tempestade arterial, acende a Íris Zion e acelera os filamentos cósmicos.',
      en: 'Walks straight through the arterial storm, igniting the 36-plate Zion Iris and accelerating cosmic filaments.',
      ca: 'Travessa la tempesta arterial i encén l’Iris Zion de 36 plaques.',
    },
  },
  {
    id: 'analitico',
    code: 'PROC_03',
    label: {
      es: 'El Analítico',
      pt: 'O Analítico',
      en: 'The Analyst',
      ca: 'L’Analític',
    },
    role: 'System-1 · Señal 138.98 · Precisión',
    hex: '#4de8e0',
    palette: 'signal',
    hz: 440,
    branches: 4,
    spin: 0.96,
    curl: 1.05,
    bloom: 1.24,
    manifesto: {
      es: 'Ejecuta poda BVH, evalúa contratos deterministas POST /v1/systemone y convierte la emoción caótica en topología verificable.',
      pt: 'Executa poda BVH, avalia contratos System-1 e transforma caos emocional em topologia verificável.',
      en: 'Runs BVH spatial pruning, evaluates deterministic System-1 contracts, and turns chaos into verifiable topology.',
      ca: 'Executa poda BVH i avalua contractes deterministes System-1.',
    },
  },
  {
    id: 'cronista',
    code: 'PROC_04',
    label: {
      es: 'El Cronista',
      pt: 'O Cronista',
      en: 'The Chronicler',
      ca: 'El Cronista',
    },
    role: 'Archivo · Epístolas · La Deuda',
    hex: '#ff6a3d',
    palette: 'divida',
    hz: 432,
    branches: 7,
    spin: -1.12,
    curl: 1.28,
    bloom: 1.44,
    manifesto: {
      es: 'Guarda las cuatro lenguas (ES/PT/EN/CA), las epístolas y la llave robada. Sincroniza cada versión recuperada con Google Drive Vault.',
      pt: 'Guarda as quatro línguas, as epístolas e a chave roubada, sincronizando com o Google Drive Vault.',
      en: 'Preserves all four languages, epistles, and the stolen key, syncing recovered editions to Google Drive Vault.',
      ca: 'Guarda les quatre llengües, les epístoles i la clau robada.',
    },
  },
  {
    id: 'integrado',
    code: 'OMEGA_05',
    label: {
      es: 'Hombre Integrado',
      pt: 'Homem Integrado',
      en: 'Integrated Man',
      ca: 'Home Integrat',
    },
    role: 'Síntesis · Omega Core · Soberanía',
    hex: '#ffd700',
    palette: 'omega',
    hz: 432,
    branches: 8,
    spin: 1.08,
    curl: 1.15,
    bloom: 1.56,
    manifesto: {
      es: 'No borra ni a Pedro ni a Judas: compila los cuatro procesos en un único pulso armónico donde la sombra y la luz cooperan sin fricción.',
      pt: 'Não apaga Pedro nem Judas: compila os quatro processos num único pulso harmónico.',
      en: 'Erases neither Pedro nor Judas: compiles all four parallel processes into one sovereign harmonic pulse.',
      ca: 'Compila els quatre processos paral·lels en un únic pols harmònic sobirà.',
    },
  },
]

export const ECOSYSTEM_PLACES: EcosystemPlace[] = [
  {
    id: 'buildai-judas',
    group: 'BUILDAI_JUDAS',
    code: 'PL-01',
    title: 'The Judas Experience · BuildAI.space',
    subtitle: 'judas-experience-13898.buildaispace.app',
    url: 'https://judas-experience-13898.buildaispace.app/',
    badge: 'BUILDAI.SPACE',
    accent: '#ff0024',
    description: {
      es: 'Estudio neuronal interactivo oficial de BELENTANI // OMEGA CORE — JUDAS ERA: estética neon/cristal, narrativa de 5 fases y mezcla dark-pop / R&B visceral.',
      pt: 'Estúdio neural interativo oficial da Judas Era em BuildAI.space.',
      en: 'Official BuildAI.space neural studio for BELENTANI // OMEGA CORE — JUDAS ERA.',
      ca: 'Estudi neuronal interactiu oficial de la Judas Era a BuildAI.space.',
    },
  },
  {
    id: 'base44-judas-os',
    group: 'BUILDAI_JUDAS',
    code: 'PL-02',
    title: 'JUDAS_OS v12 · Swarm Portal',
    subtitle: 'belentani.base44.app',
    url: 'https://belentani.base44.app/',
    badge: 'BASE44',
    accent: '#ff2442',
    description: {
      es: 'Cámara operativa con las cinco gemas soberanas y el sistema de coordenadas cromáticas 0xJUDAS.',
      pt: 'Câmara operativa com cinco gemas soberanas e gramática 0xJUDAS.',
      en: 'Operative chamber hosting the five sovereign gems and 0xJUDAS hex grammar.',
      ca: 'Cambra operativa amb cinc gemmes sobiranes 0xJUDAS.',
    },
  },
  {
    id: 'belentani-canon',
    group: 'BUILDAI_JUDAS',
    code: 'PL-03',
    title: 'BELENTANI.ES · Casa Editorial',
    subtitle: 'belentani.es',
    url: 'https://belentani.es',
    badge: 'CANON',
    accent: '#ffd700',
    description: {
      es: 'Portal oficial del artista con los cuatro procesos paralelos (Ángel, Guerrero, Analítico, Cronista), Dimensión Zion y el Hombre Integrado.',
      pt: 'Portal oficial do artista com os quatro processos paralelos e Dimensão Zion.',
      en: 'Official artist house featuring the four parallel processes and Dimension Zion.',
      ca: 'Portal oficial de l’artista amb els quatre processos paral·lels.',
    },
  },
  {
    id: 'omega-vercel',
    group: 'OMEGA_WEBGL',
    code: 'PL-04',
    title: 'Omega Immersive Portal',
    subtitle: 'belentani-omega-immersive-portal.vercel.app',
    url: 'https://belentani-omega-immersive-portal.vercel.app',
    badge: 'WEBGL',
    accent: '#ff3352',
    description: {
      es: 'Laboratorio escultórico 3D del organismo de plasma y oro líquido con suelo cáustico reactivo.',
      pt: 'Laboratório escultórico 3D do organismo de plasma e ouro líquido.',
      en: '3D sculptural lab of the molten-gold plasma organism over caustic glass.',
      ca: 'Laboratori escultòric 3D de l’organisme de plasma i or líquid.',
    },
  },
  {
    id: 'kepler-retrograde',
    group: 'OMEGA_WEBGL',
    code: 'PL-05',
    title: 'Kepler Retrograde Field',
    subtitle: 'belentani7.github.io/kepler',
    url: 'https://belentani7.github.io/kepler',
    badge: 'GITHUB PAGES',
    accent: '#4de8e0',
    description: {
      es: 'Simulación estelar pura regida por órbitas keplerianas y corrientes retrógradas en tiempo real.',
      pt: 'Simulação estelar pura regida por órbitas keplerianas e fluxos retrógrados.',
      en: 'Real-time Keplerian stellar mechanics and retrograde spiral streams.',
      ca: 'Simulació estel·lar pura amb òrbites keplerianes retrògrades.',
    },
  },
  {
    id: 'ed-omega-blood',
    group: 'INTERNAL_EDITION',
    code: 'PL-06',
    title: '01 · Galaxia Omega · Sangre & Abismo',
    subtitle: 'Edición WebGL2 Principal',
    url: '#omega_blood',
    internalEdition: 'omega_blood',
    badge: 'LOCAL 3D',
    accent: '#ff0024',
    description: {
      es: '200k partículas, 72 santuarios clásicos, Iris Zion, anillos Dyson, inscripciones 3D y BVH raycasting.',
      pt: '200k partículas, 72 santuários clássicos, Íris Zion e anéis Dyson.',
      en: '200k particles, 72 classical sanctuaries, Zion Iris, Dyson rings, and BVH raycasting.',
      ca: '200k partícules, 72 santuaris clàssics, Iris Zion i anells Dyson.',
    },
  },
  {
    id: 'ed-zion-html',
    group: 'INTERNAL_EDITION',
    code: 'PL-07',
    title: '02 · ZION / OUTTA SPACE (HTML Original)',
    subtitle: '/assets/aistudio/BELENTANI_ZION_OUTTA_SPACE_e60e39ec.html',
    url: '/assets/aistudio/BELENTANI_ZION_OUTTA_SPACE_e60e39ec.html',
    internalEdition: 'zion_original',
    badge: 'HTML CAPSULE',
    accent: '#ff1f4b',
    description: {
      es: 'Archivo HTML interactivo original preservado con salto Warp, Diamante Brillante y Llave Dorada.',
      pt: 'Arquivo HTML original preservado com salto Warp e Chave Dourada.',
      en: 'Original preserved interactive HTML capsule with Warp jump and Golden Key.',
      ca: 'Arxiu HTML original preservat amb salt Warp i Clau Daurada.',
    },
  },
  {
    id: 'ed-noiacore-html',
    group: 'INTERNAL_EDITION',
    code: 'PL-08',
    title: '06 · NOIACORE LABS (HTML/CSS/JS)',
    subtitle: '/assets/noiacore_labs.html',
    url: '/assets/noiacore_labs.html',
    internalEdition: 'noiacore_labs',
    badge: 'HTML LAB',
    accent: '#ff0024',
    description: {
      es: 'Consola autónoma con emulador POST /v1/systemone, sintetizador 432 Hz, portal BuildAI.space y matriz de plugins.',
      pt: 'Consola autónoma com emulador System-1, synth 432 Hz e matriz de plugins.',
      en: 'Standalone HTML cyber-lab with System-1 router, 432 Hz synth, BuildAI hub & plugin matrix.',
      ca: 'Consola autònoma amb emulador System-1, sinte 432 Hz i matriu de plugins.',
    },
  },
  {
    id: 'ed-omega-rose',
    group: 'INTERNAL_EDITION',
    code: 'PL-09',
    title: '04 · Santuarios Rosa · Zion Cuarzo',
    subtitle: 'Modo Roma & Grecia Rosa',
    url: '#omega_rose',
    internalEdition: 'omega_rose',
    badge: 'LOCAL 3D',
    accent: '#ff529e',
    description: {
      es: 'Los 72 templos clásicos bañados en cuarzo rosa y obsidiana brillante.',
      pt: 'Os 72 templos clássicos banhados em quartzo rosa e obsidiana.',
      en: 'All 72 classical temples bathed in glowing rose quartz and obsidian.',
      ca: 'Els 72 temples clàssics banyats en quars rosa i obsidiana.',
    },
  },
  {
    id: 'ed-chronicle',
    group: 'INTERNAL_EDITION',
    code: 'PL-10',
    title: '03 · Crónica Scroll · Actos I–IV',
    subtitle: 'Experiencia editorial continua',
    url: '#chronicle_scroll',
    internalEdition: 'chronicle_scroll',
    badge: 'EDITORIAL',
    accent: '#ff3b5c',
    description: {
      es: 'Narración editorial sobre la galaxia viva con navegación por actos, estudio 432 Hz y epístolas.',
      pt: 'Narração editorial sobre a galáxia viva com atos e epístolas.',
      en: 'Editorial scroll narrative layered over the live galaxy.',
      ca: 'Narració editorial sobre la galàxia viva amb actes i epístoles.',
    },
  },
  {
    id: 'noiacore-web',
    group: 'NOIACORE_CODE',
    code: 'PL-11',
    title: 'NOIACORE AI Lab',
    subtitle: 'noiacore.com',
    url: 'https://noiacore.com',
    badge: 'LAB',
    accent: '#ff0024',
    description: {
      es: 'Infraestructura matriz de agentes autónomos, enrutamiento multi-modelo y aplicaciones de privacidad primero.',
      pt: 'Infraestrutura matriz de agentes autónomos e privacidade por padrão.',
      en: 'Umbrella AI lab for autonomous agents, multi-model routing, and privacy-first web apps.',
      ca: 'Infraestructura matriu d’agents autònoms i privacitat primer.',
    },
  },
  {
    id: 'repo-system-one',
    group: 'NOIACORE_CODE',
    code: 'PL-12',
    title: 'belentani7 / system-one-unified',
    subtitle: 'GitHub · Open Source',
    url: 'https://github.com/belentani7/system-one-unified',
    badge: 'GITHUB',
    accent: '#ff3352',
    description: {
      es: 'Motor de decisión determinista, tipado y offline (POST /v1/systemone).',
      pt: 'Motor de decisão determinístico, tipado e offline.',
      en: 'Typed, deterministic, offline System-1 decision engine.',
      ca: 'Motor de decisió determinista, tipat i offline.',
    },
  },
  {
    id: 'repo-meta-skill',
    group: 'NOIACORE_CODE',
    code: 'PL-13',
    title: 'belentani7 / meta-skill',
    subtitle: 'GitHub · Zero-Token Router',
    url: 'https://github.com/belentani7/meta-skill',
    badge: 'GITHUB',
    accent: '#ff5c77',
    description: {
      es: 'Enrutador de habilidades de coste cero en tokens para agentes de código.',
      pt: 'Roteador de skills com custo zero de tokens.',
      en: 'Zero-token skill router for coding agents.',
      ca: 'Enrutador d’habilitats de cost zero en tokens.',
    },
  },
  {
    id: 'github-profile',
    group: 'NOIACORE_CODE',
    code: 'PL-14',
    title: 'GitHub @belentani7',
    subtitle: 'github.com/belentani7',
    url: 'https://github.com/belentani7',
    badge: 'REPOS',
    accent: '#d9d9e0',
    description: {
      es: 'Perfil completo de código abierto, motores experimentales y herramientas de arquitectura.',
      pt: 'Perfil completo de código aberto e ferramentas de arquitetura.',
      en: 'Full open-source repository index and experimental architecture.',
      ca: 'Perfil complet de codi obert i arquitectura.',
    },
  },
  {
    id: 'spotify-artist',
    group: 'MUSIC_RELEASES',
    code: 'PL-15',
    title: 'Spotify · BELENTANI',
    subtitle: 'Catálogo Oficial 432 Hz',
    url: 'https://open.spotify.com/artist/2bU5Ir70YHHuUnq2f3WCYl',
    badge: 'AUDIO',
    accent: '#3ddc84',
    description: {
      es: 'Escucha oficial de JUDAS, La Deuda, Apaga a Luz, Therapist y Mon Amour.',
      pt: 'Audição oficial do catálogo BELENTANI no Spotify.',
      en: 'Official BELENTANI catalog streaming on Spotify.',
      ca: 'Escolta oficial del catàleg BELENTANI a Spotify.',
    },
  },
  {
    id: 'deezer-artist',
    group: 'MUSIC_RELEASES',
    code: 'PL-16',
    title: 'Deezer · Belentani',
    subtitle: '2938680 Records DK',
    url: 'https://www.deezer.com/search/belentani',
    badge: 'RELEASE',
    accent: '#ff529e',
    description: {
      es: 'Discografía y lanzamientos de estudio bajo el sello 2938680 Records DK.',
      pt: 'Discografia e lançamentos de estúdio pelo selo 2938680 Records DK.',
      en: 'Studio discography and releases under 2938680 Records DK.',
      ca: 'Discografia sota el segell 2938680 Records DK.',
    },
  },
]

export const EXTENDED_DEV_PLUGINS: ExtendedPluginEntry[] = [
  {
    id: 'gsap',
    name: 'GSAP (GreenSock Animation Platform)',
    creator: 'GreenSock',
    ecosystem: 'Animation',
    status: 'INSTALLED',
    license: 'Standard Free',
    url: 'https://gsap.com',
    benefit: 'Coreografía fluida de parámetros de cámara, bloom, exposiciones y transiciones armónicas.',
    snippet: `gsap.to(proxy, { bloom: proc.bloom, duration: 1.4, ease: 'power3.out', onUpdate: sync })`,
  },
  {
    id: 'three-mesh-bvh',
    name: 'three-mesh-bvh',
    creator: 'Garrett Johnson (@gkjohnson)',
    ecosystem: 'Acceleration',
    status: 'INSTALLED',
    license: 'MIT',
    url: 'https://github.com/gkjohnson/three-mesh-bvh',
    benefit: 'Raycasting O(log n) 10x–100x más rápido sobre esculturas interactivas y mallas densas.',
    snippet: `THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;`,
  },
  {
    id: 'postprocessing',
    name: 'postprocessing',
    creator: 'Raumendesign (@vanruesc)',
    ecosystem: 'Post-FX',
    status: 'INSTALLED',
    license: 'Zlib',
    url: 'https://github.com/pmndrs/postprocessing',
    benefit: 'Fusión de pases Mipmap Bloom, GodRays, grano fílmico, aberración radial y SMAA en una pasada.',
    snippet: `new EffectPass(camera, bloomFx, godRaysFx, hueSatFx, contrastFx, noiseFx, vignetteFx);`,
  },
  {
    id: 'lenis-zustand-maath',
    name: 'Lenis + Zustand + Maath',
    creator: 'Darkroom Eng & Poimandres (@pmndrs)',
    ecosystem: 'Core',
    status: 'INSTALLED',
    license: 'MIT',
    url: 'https://github.com/pmndrs',
    benefit: 'Scroll cinematográfico suave, estado atómico sin re-renders React y damping matemático 3D.',
    snippet: `const tier = useUniverse((s) => s.tier);`,
  },
  {
    id: 'tsl-webgpu',
    name: 'TSL (Three.js Shading Language)',
    creator: 'Three.js Core Team (@mrdoob / @sunag)',
    ecosystem: 'Shaders / TSL',
    status: 'ACTIVE_PATTERN',
    license: 'MIT',
    url: 'https://github.com/mrdoob/three.js',
    benefit: 'Shaders nodales en JS/TS compilables a GLSL (WebGL2) y WGSL (WebGPU) con futuro nativo.',
    snippet: `// Próxima evolución de StarNest y Nebula hacia WebGPU`,
  },
  {
    id: 'theatre-js',
    name: 'Theatre.js',
    creator: 'Aria Minaei & Community',
    ecosystem: 'Animation',
    status: 'ECOSYSTEM_REF',
    license: 'Apache-2.0',
    url: 'https://www.theatrejs.com',
    benefit: 'Editor visual de timelines y keyframes en el navegador para dirigir cinemáticas 3D complejas.',
    snippet: `// Ideal para dirigir el vuelo de 12 minutos por los 72 santuarios`,
  },
  {
    id: 'rapier-wasm',
    name: 'Rapier 3D (WebAssembly Physics)',
    creator: 'Dimforge',
    ecosystem: 'Physics',
    status: 'ECOSYSTEM_REF',
    license: 'Apache-2.0',
    url: 'https://rapier.rs',
    benefit: 'Colisiones y gravedad ultra-rápidas en WASM para futuras reliquias interactivas en Zion.',
    snippet: `// Física rígida para fragmentos orbitales y polvo reactivo`,
  },
  {
    id: 'troika-sdf',
    name: 'troika-three-text',
    creator: 'Jason Johnston (@lojjic)',
    ecosystem: 'Typography',
    status: 'ACTIVE_PATTERN',
    license: 'MIT',
    url: 'https://github.com/protectwise/troika',
    benefit: 'Tipografía 3D SDF en Web Worker con nitidez infinita sobre los santuarios cardinales.',
    snippet: `// Patrón replicado vía CanvasTexture anisotropic sprites en SanctuaryInscriptions.ts`,
  },
  {
    id: 'meshline',
    name: 'THREE.MeshLine',
    creator: 'Jaume Sánchez (@spite)',
    ecosystem: 'Shaders / TSL',
    status: 'ACTIVE_PATTERN',
    license: 'MIT',
    url: 'https://github.com/spite',
    benefit: 'Líneas gruesas proyectadas en pantalla para conductos arteriales y órbitas HiDPI.',
    snippet: `// Inspiración directa para anillos y haces de energía en NoiacoreRingsEngine`,
  },
  {
    id: 'shaderfrog',
    name: 'Shaderfrog / ThreeUI',
    creator: 'Andy Ray & Open Community',
    ecosystem: 'Prototyping',
    status: 'ECOSYSTEM_REF',
    license: 'MIT',
    url: 'https://shaderfrog.com',
    benefit: 'Prototipado visual de shaders híbridos y exportación directa a materiales Three.js.',
    snippet: `// Flujo rápido para experimentar vetas de mármol carmesí y oro líquido`,
  },
]
