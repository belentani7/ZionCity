export interface NoiacoreProject {
  id: string
  code: string
  title: string
  domain: string
  repo?: string
  status: 'LIVE' | 'CANON' | 'OPEN-SOURCE' | 'RELEASE'
  summary: Record<'es' | 'pt' | 'en' | 'ca', string>
  stack: string[]
  loreConnection: string
  accent: string
}

export interface BelentaniLoreDossier {
  id: string
  era: string
  title: string
  subtitle: string
  frequencyHz: number
  keywords: string[]
  summary: Record<'es' | 'pt' | 'en' | 'ca', string>
  canonQuotes: string[]
  tracksOrArtifacts: string[]
}

export interface SystemOneRule {
  id: string
  signal: string
  threshold: number
  weight: number
  route: 'OMEGA_CORE' | 'JUDAS_ALLEGORY' | 'ZION_SANCTUARY' | 'NOIACORE_ROUTER'
  action: string
  rationale: string
}

export const NOIACORE_IDENTITY = {
  founder: 'Pedro Marcos Santos Belentani',
  handle: 'belentani7',
  domains: ['belentani.es', 'noiacore.com'],
  label: '2938680 Records DK',
  releaseWindow: 'JUDAS ORIGINS · Dic 2026',
  pillars: [
    'AI Systems Architecture & Deterministic Routing',
    'Trust & Safety Engineering & Privacy-First Web Apps',
    'Audiovisual Mythology (The Judas Experience · Omega · Zion)',
    'Real-Time WebGL2 / GLSL / 432 Hz Spatial Composition',
  ],
}

export const NOIACORE_PROJECTS: NoiacoreProject[] = [
  {
    id: 'system-one-unified',
    code: 'NC-01',
    title: 'system-one-unified',
    domain: 'github.com/belentani7/system-one-unified',
    repo: 'https://github.com/belentani7/system-one-unified',
    status: 'OPEN-SOURCE',
    summary: {
      es: 'Motor de decisión determinista, tipado y offline (POST /v1/systemone) inspirado en la cognición Sistema 1. Integrado narrativamente con las capas Judas y Omega como tribunal de baja latencia.',
      pt: 'Motor de decisão determinístico, tipado e offline (POST /v1/systemone) inspirado na cognição Sistema 1. Integrado narrativamente às camadas Judas e Omega como tribunal de baixa latência.',
      en: 'Typed, deterministic, offline decision engine (POST /v1/systemone) modeled on System 1 cognition. Integrated narratively with the Judas and Omega layers as a low-latency tribunal.',
      ca: 'Motor de decisió determinista, tipat i offline (POST /v1/systemone) inspirat en la cognició Sistema 1. Integrat narrativament amb les capes Judas i Omega.',
    },
    stack: ['TypeScript', 'JSON Schema', 'Deterministic Policy Engine', 'Offline API'],
    loreConnection: 'Omega Core · Juicio sin ruido ni alucinación estocástica.',
    accent: '#ff0024',
  },
  {
    id: 'meta-skill',
    code: 'NC-02',
    title: 'meta-skill',
    domain: 'github.com/belentani7/meta-skill',
    repo: 'https://github.com/belentani7/meta-skill',
    status: 'OPEN-SOURCE',
    summary: {
      es: 'Enrutador de habilidades de coste cero en tokens para agentes de código (Claude Code, Qwen Code). Selecciona el módulo exacto antes de invocar contexto pesado.',
      pt: 'Roteador de skills com custo zero de tokens para agentes de código. Seleciona o módulo exato antes de invocar contexto pesado.',
      en: 'Zero-token skill router for agentic coding workflows. Selects the exact skill capability prior to expanding context.',
      ca: 'Enrutador d’habilitats de cost zero en tokens per a agents de codi.',
    },
    stack: ['Routing Heuristics', 'Agentic Workflows', 'Markdown Specs'],
    loreConnection: 'Zion Protocol · Mínima entropía, máxima precisión operativa.',
    accent: '#ff3352',
  },
  {
    id: 'noiacore-ai-lab',
    code: 'NC-03',
    title: 'NOIACORE AI Lab',
    domain: 'noiacore.com',
    status: 'LIVE',
    summary: {
      es: 'Laboratorio paraguas de agentes autónomos, enrutamiento multi-modelo, privacidad por defecto y herramientas de software para ecosistemas creativos y corporativos.',
      pt: 'Laboratório guarda-chuva de agentes autónomos, roteamento multi-modelo, privacidade por padrão e ferramentas de software criativas e empresariais.',
      en: 'Umbrella lab for autonomous agents, multi-model routing systems, privacy-first web apps, and enterprise AI tooling.',
      ca: 'Laboratori paraigua d’agents autònoms, enrutament multimodel i aplicacions centrades en la privacitat.',
    },
    stack: ['Multi-Model Routing', 'WebGL2', 'Edge Web Apps', 'OAuth / Drive Sync'],
    loreConnection: 'La fragua técnica que materializa el universo audiovisual de Belentani.',
    accent: '#ff1a3c',
  },
  {
    id: 'cruzando-el-charco',
    code: 'NC-04',
    title: 'Cruzando el Charco',
    domain: 'noiacore.com',
    status: 'LIVE',
    summary: {
      es: 'Portal gratuito y confidencial de apoyo y recursos creado por Belentani y operado desde la infraestructura de NOIACORE con foco en utilidad humana real.',
      pt: 'Portal gratuito e confidencial de apoio e recursos criado por Belentani e operado pela infraestrutura da NOIACORE.',
      en: 'Free, confidential support and resource portal created by Belentani and powered via noiacore.com.',
      ca: 'Portal gratuït i confidencial de suport i recursos impulsat des de noiacore.com.',
    },
    stack: ['Privacy-First', 'Accessible UX', 'Resource Directory'],
    loreConnection: 'Redención · La tecnología como refugio concreto tras la tormenta.',
    accent: '#ff529e',
  },
  {
    id: 'judas-origins',
    code: 'NC-05',
    title: 'JUDAS ORIGINS',
    domain: '2938680 Records DK',
    status: 'RELEASE',
    summary: {
      es: 'Lanzamiento vocal y conceptual (diciembre de 2026) que reinterpreta la alegoría histórica de Judas Iscariote dentro de la cosmología de The Judas Experience y The Dark Gospel.',
      pt: 'Lançamento vocal e conceitual (dezembro de 2026) que reinterpreta a alegoria histórica de Judas dentro de The Judas Experience.',
      en: 'December 2026 vocal release under 2938680 Records DK exploring dramatic historical allegory around Judas within The Judas Experience.',
      ca: 'Llançament vocal i conceptual (desembre 2026) sobre l’al·legoria històrica de Judes.',
    },
    stack: ['432 Hz Mastering', 'Dark Gospel', 'Choral Arrangements', 'Audio-Reactive'],
    loreConnection: 'El umbral donde la traición se convierte en espejo y catalizador de Omega.',
    accent: '#d4af37',
  },
  {
    id: 'zion-outta-space',
    code: 'NC-06',
    title: 'ZION / OUTTA SPACE',
    domain: 'belentani.es',
    status: 'CANON',
    summary: {
      es: 'Archivo HTML interactivo original de la bóveda ZION, preservado íntegramente e integrado como cápsula histórica junto a la galaxia tridimensional Omega.',
      pt: 'Arquivo HTML interativo original de ZION, preservado integralmente como cápsula histórica junto à galáxia Omega.',
      en: 'Original standalone ZION / OUTTA SPACE interactive HTML vault preserved alongside the Omega 3D galaxy.',
      ca: 'Arxiu HTML interactiu original de ZION preservat dins la galàxia Omega.',
    },
    stack: ['Standalone HTML', 'CSS', 'Canvas 2D', 'Web Audio API'],
    loreConnection: 'El iris carmesí de 36 placas que custodia el núcleo central.',
    accent: '#ff0024',
  },
]

export const BELENTANI_LORE_DOSSIERS: BelentaniLoreDossier[] = [
  {
    id: 'the-judas-experience',
    era: 'ACTO I · 0xJUDAS',
    title: 'The Judas Experience',
    subtitle: 'Alegoría del espejo, la deuda y el evangelio oscuro',
    frequencyHz: 432,
    keywords: ['Judas Origins', 'The Dark Gospel', 'Traición', '30 Monedas', 'Espejo'],
    summary: {
      es: 'La trilogía conceptual de Belentani presenta a Judas no solo como arquetipo de ruptura, sino como la variable necesaria del sistema: el observador que carga la sombra para que la redención pueda medirse. Musicalmente fusiona pulso industrial, bajos sub-armónicos y coros litúrgicos en 432 Hz.',
      pt: 'A trilogia conceitual apresenta Judas não apenas como arquétipo de ruptura, mas como a variável necessária do sistema que carrega a sombra para tornar mensurável a redenção.',
      en: 'Belentani frames Judas not merely as betrayal, but as the system’s necessary shadow variable—carrying the weight of rupture so redemption becomes measurable in 432 Hz.',
      ca: 'La trilogia presenta Judes com la variable necessària del sistema que sosté l’ombra perquè la redempció es pugui mesurar.',
    },
    canonQuotes: [
      'Antes de la luz existió la deuda del silencio.',
      'El traidor y el arquitecto comparten la misma llave en distintos planos.',
      'En 432 Hz, cada fractura recuerda la geometría del origen.',
    ],
    tracksOrArtifacts: [
      'JUDAS ORIGINS (2938680 Records DK · Dic 2026)',
      'Antes de tudo.mp3 (03:03 · sincronizado)',
      'La Señal · 138.98 MHz',
      'Ghost Signal · 3 fragmentos ocultos',
    ],
  },
  {
    id: 'omega-core',
    era: 'ACTO II · OMEGA',
    title: 'Omega Core & La Pentada',
    subtitle: 'Arquitectura soberana de cinco nodos sobre vacío obsidiana',
    frequencyHz: 432,
    keywords: ['Omega', 'Pentada', 'Sangre & Abismo', 'Monolito', 'BVH Raycast'],
    summary: {
      es: 'Omega es la síntesis final entre audio, código y mito: un núcleo de metal obsidiana pulido atravesado por filamentos arteriales carmesí. Cuando los cinco nodos de la Pentada o los tres ecos de Ghost Signal se integran, el universo converge hacia OMEGA_CLEAN.',
      pt: 'Omega é a síntese final entre áudio, código e mito: um núcleo de obsidiana atravessado por filamentos carmesim.',
      en: 'Omega is the synthesis of sound, code, and myth: a polished obsidian core pierced by arterial crimson filaments. Integrating all five Pentada nodes or three Ghost Signal echoes triggers convergence.',
      ca: 'Omega és la síntesi entre àudio, codi i mite: un nucli d’obsidiana travessat per filaments carmesí.',
    },
    canonQuotes: [
      'Omega no borra el abismo; lo afina hasta volverlo habitable.',
      'Doscientas mil estrellas no pesan nada cuando obedecen a un único pulso.',
      'Lo determinista protege la visión; el caos le da pulso.',
    ],
    tracksOrArtifacts: [
      'Pentada Intersecta (5 nodos interactivos en WebGL)',
      '72 Santuarios Greco-Romanos Orbitales',
      'Anillos Dyson NOIACORE (120 pilones + 480 relés)',
      'Iris Carmesí Articulado (36 segmentos + 36 púas)',
    ],
  },
  {
    id: 'zion-sanctuary',
    era: 'ACTO III · ZION',
    title: 'Zion · Outta Space',
    subtitle: 'La metrópolis galáctica de 72 templos sobre pétalos de obsidiana',
    frequencyHz: 432,
    keywords: ['Zion', 'Outta Space', '72 Ciudades', 'Roma & Grecia', 'Rosa Obsidiana'],
    summary: {
      es: 'En la cosmología Zion, cada plataforma orbital funciona como una polis completa: columnatas dóricas, rotondas, acueductos y obeliscos bañados en rojo sangre o rosa obsidiana. El viajero puede alternar entre el archivo HTML original de ZION y el cosmos WebGL2 expandido.',
      pt: 'Na cosmologia Zion, cada plataforma orbital funciona como uma pólis completa inspirada em Roma e Grécia, banhada em vermelho sangue ou rosa obsidiana.',
      en: 'In Zion cosmology, each orbital platform operates as a full classical polis—colonnades, rotundas, aqueducts, and obelisks bathed in blood red or rose obsidian.',
      ca: 'En la cosmologia Zion, cada plataforma orbital és una polis clàssica banyada en roig sang o rosa obsidiana.',
    },
    canonQuotes: [
      'Cada flor es una ciudad; cada ciudad, una memoria que sobrevivió al colapso.',
      'La forma clásica perdura donde el artificio digital se disuelve.',
      'De ZION a Omega solo cambia la profundidad del espejo.',
    ],
    tracksOrArtifacts: [
      'BELENTANI_ZION_OUTTA_SPACE.html (cápsula preservada)',
      'Edición 04 · Rosa Zion',
      'Edición 01 · Omega Sangre & Abismo',
      'Guión de Locución 6–12 minutos',
    ],
  },
  {
    id: 'noiacore-doctrine',
    era: 'ACTO IV · NOIACORE',
    title: 'NOIACORE Labs Doctrine',
    subtitle: 'Ingeniería de agentes, privacidad soberana y decisión tipada',
    frequencyHz: 528,
    keywords: ['NOIACORE', 'System-1', 'meta-skill', 'Google Drive Vault', 'Privacy'],
    summary: {
      es: 'Detrás de la estética cinematográfica opera NOIACORE AI Lab: arquitectura de software real, integraciones seguras con Google Drive para extraer y respaldar el canon directamente desde la nube del creador, y un simulador offline del enrutador System-1 para clasificar señales narrativas.',
      pt: 'Por trás da estética cinematográfica opera o NOIACORE AI Lab: software real, sincronização segura com Google Drive e motor System-1 offline.',
      en: 'Behind the cinema operates NOIACORE AI Lab: real software architecture, user-consented Google Drive lore syncing, and an offline System-1 decision router.',
      ca: 'Darrere l’estètica cinematogràfica opera NOIACORE AI Lab amb sincronització Google Drive i motor System-1.',
    },
    canonQuotes: [
      'Ningún token persistido en disco; la soberanía empieza en la memoria volátil.',
      'La IA útil decide con contratos claros y cede el control final al humano.',
      'Menos ruido ornamental, más geometría verificable.',
    ],
    tracksOrArtifacts: [
      'Edición 06 · NOIACORE LABS (HTML/CSS/JS autónomo)',
      'Bóveda Google Drive (13 scopes OAuth · lectura/actividad/respaldo)',
      'Códice de Arquitectos Open-Source WebGL/Three.js',
    ],
  },
]

export const SYSTEM_ONE_RULES: SystemOneRule[] = [
  {
    id: 'r-omega',
    signal: 'coherence',
    threshold: 0.72,
    weight: 0.94,
    route: 'OMEGA_CORE',
    action: 'Converger filamentos, activar corona arterial y sincronizar anillos Dyson.',
    rationale: 'Alta coherencia estructural habilita el núcleo soberano Omega.',
  },
  {
    id: 'r-judas',
    signal: 'tension',
    threshold: 0.65,
    weight: 0.88,
    route: 'JUDAS_ALLEGORY',
    action: 'Disparar aberración cromática radial, pulso Ghost Signal y resonancia grave.',
    rationale: 'Tensión elevada refleja el conflicto histórico de Judas Origins.',
  },
  {
    id: 'r-zion',
    signal: 'serenity',
    threshold: 0.6,
    weight: 0.82,
    route: 'ZION_SANCTUARY',
    action: 'Abrir órbita lenta sobre los 72 templos clásicos y suavizar bloom carmesí.',
    rationale: 'Equilibrio armónico invita al recorrido contemplativo por Zion.',
  },
  {
    id: 'r-noiacore',
    signal: 'entropy',
    threshold: 0.55,
    weight: 0.79,
    route: 'NOIACORE_ROUTER',
    action: 'Ejecutar poda BVH, reducir carga de partículas y aislar contexto determinista.',
    rationale: 'Entropía alta exige protección de latencia y enrutamiento Sistema 1.',
  },
]

export interface SystemOneInput {
  coherence: number
  tension: number
  serenity: number
  entropy: number
}

export interface SystemOneDecision {
  route: SystemOneRule['route']
  confidence: number
  action: string
  rationale: string
  scores: Record<SystemOneRule['route'], number>
  latencyMs: number
  deterministicHash: string
}

export function evaluateSystemOne(input: SystemOneInput): SystemOneDecision {
  const t0 = typeof performance !== 'undefined' ? performance.now() : 0
  const clamped = {
    coherence: Math.min(1, Math.max(0, input.coherence)),
    tension: Math.min(1, Math.max(0, input.tension)),
    serenity: Math.min(1, Math.max(0, input.serenity)),
    entropy: Math.min(1, Math.max(0, input.entropy)),
  }

  const scores: Record<SystemOneRule['route'], number> = {
    OMEGA_CORE: Number((clamped.coherence * 0.94 + clamped.serenity * 0.16 - clamped.entropy * 0.12).toFixed(3)),
    JUDAS_ALLEGORY: Number((clamped.tension * 0.91 + clamped.entropy * 0.22 - clamped.serenity * 0.15).toFixed(3)),
    ZION_SANCTUARY: Number((clamped.serenity * 0.89 + clamped.coherence * 0.18 - clamped.tension * 0.2).toFixed(3)),
    NOIACORE_ROUTER: Number((clamped.entropy * 0.86 + (1 - clamped.coherence) * 0.2 + clamped.tension * 0.1).toFixed(3)),
  }

  const entries = Object.entries(scores) as [SystemOneRule['route'], number][]
  entries.sort((a, b) => b[1] - a[1])
  const [winner, winScore] = entries[0]
  const runnerUp = entries[1]?.[1] ?? 0
  const margin = Math.max(0, winScore - runnerUp)
  const confidence = Number(Math.min(0.99, Math.max(0.41, 0.55 + margin * 0.72)).toFixed(3))
  const matched = SYSTEM_ONE_RULES.find((r) => r.route === winner) || SYSTEM_ONE_RULES[0]

  const seedStr = `${winner}:${Math.round(clamped.coherence * 100)}:${Math.round(clamped.tension * 100)}:${Math.round(clamped.serenity * 100)}:${Math.round(clamped.entropy * 100)}`
  let h = 2166136261
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  const deterministicHash = `0x${(h >>> 0).toString(16).padStart(8, '0').toUpperCase()}`
  const latencyMs = Number(Math.max(0.04, (typeof performance !== 'undefined' ? performance.now() : 0) - t0).toFixed(3))

  return {
    route: winner,
    confidence,
    action: matched.action,
    rationale: matched.rationale,
    scores,
    latencyMs,
    deterministicHash,
  }
}
