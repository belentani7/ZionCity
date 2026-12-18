import type { LocalizedText } from './belentani'

export interface ArtistPortalEssay {
  doorKey: string
  protocolTag: string
  aestheticSignature: string
  loreEssence: LocalizedText
  curatorNote: LocalizedText
}

export const ARTIST_PORTAL_ESSAYS: Record<string, ArtistPortalEssay> = {
  door_base44: {
    doorKey: 'door_base44',
    protocolTag: 'JUDAS_OS v12 · SWARM PORTAL',
    aestheticSignature: 'Obsidian Terminal / 5 Gems / 0xJUDAS Hex',
    loreEssence: {
      pt: 'A câmara operativa onde o mito da Judas Era funciona como sistema vivo: cinco gemas soberanas respondem à presença do visitante em tempo real através de coordenadas cromáticas de vidro vermelho.',
      es: 'La cámara operativa donde el mito de Judas Era funciona como sistema vivo: cinco gemas soberanas responden en tiempo real mediante coordenadas cromáticas de cristal rojo.',
      en: 'The operative chamber where Judas Era myth runs as a living operating system: five sovereign gems respond in real time across crimson-glass coordinates.',
      ca: 'La cambra operativa on el mite de Judas Era funciona com a sistema viu: cinc gemmes sobiranes responen en temps real mitjançant coordenades cromàtiques de cristall vermell.',
    },
    curatorNote: {
      pt: 'Origina a disciplina de módulos espaciais em camadas escuras sobre as quais repousa o HUD deste universo.',
      es: 'De aquí nace la disciplina modular oscura y el lenguaje cromático 0xJUDAS que articula este universo entero.',
      en: 'Originates the dark modular discipline and 0xJUDAS hex grammar running beneath this entire universe.',
      ca: 'D’aquí neix la disciplina modular fosca i el llenguatge cromàtic 0xJUDAS que articula aquest univers sencer.',
    },
  },
  door_judas: {
    doorKey: 'door_judas',
    protocolTag: 'CREATIVE OS · 138.98 MHZ',
    aestheticSignature: 'Dark Pop / Visceral R&B / Crimson Chrome',
    loreEssence: {
      pt: 'Espaço de choque sensorial onde o drama vocal se cruza com arquitetura digital em alta voltagem. Cada painel respira o mesmo pulso seco de «JUDAS» e «Apaga a Luz».',
      es: 'Espacio de choque sensorial donde la voz cruda se enlaza con arquitectura digital en alta tensión. Cada plano respira el mismo pulso eléctrico de «JUDAS» y «Apaga a Luz».',
      en: 'Sensory collision chamber fusing raw vocal tension with high-voltage digital architecture pulsing to “JUDAS” and “Apaga a Luz”.',
      ca: 'Espai de xoc sensorial on la veu crua s’enllaça amb arquitectura digital en alta tensió al pols elèctric de «JUDAS» i «Apaga a Luz».',
    },
    curatorNote: {
      pt: 'Estabelece o pacto entre som íntimo de madrugadas urbanas e interfaces visuais cortadas a diamante.',
      es: 'Sella el pacto entre confesión nocturna de estudio y tipografía tajante de alto contraste.',
      en: 'Seals the covenant between midnight studio confession and razor-edged editorial typography.',
      ca: 'Segella el pacte entre confessió nocturna d’estudi i tipografia tallant d’alt contrast.',
    },
  },
  door_portal: {
    doorKey: 'door_portal',
    protocolTag: 'SOVEREIGN CANON · BARCELONA',
    aestheticSignature: 'Molten Gold 24K / Melancholic Manifesto',
    loreEssence: {
      pt: 'A casa editorial central de Belentani: onde a estética do Soberano Melancólico encontra palavras definitivas, discografia documentada e a ponte permanente entre São Paulo e Barcelona.',
      es: 'La casa editorial central de Belentani: donde la estética del Soberano Melancólico fija su manifiesto, su discografía viva y el puente continuo entre São Paulo y Barcelona.',
      en: 'Belentani’s central editorial house—where Melancholic Sovereign craft anchors its manifesto, full discography, and lifelong bridge from São Paulo to Barcelona.',
      ca: 'La casa editorial central de Belentani: on l’estètica del Sobirà Melancòlic fixa el seu manifest, la discografia viva i el pont continu entre São Paulo i Barcelona.',
    },
    curatorNote: {
      pt: 'Serve como pedra angular para as quatro línguas do arquivo (PT, ES, EN, CA) e a Bíblia Musical em F#m.',
      es: 'Piedra angular del canon cuadrilingüe (PT, ES, EN, CA) y la Biblia armónica en Fa#m.',
      en: 'Cornerstone for the quad-lingual canon (PT, ES, EN, CA) and harmonic bible in F-sharp minor.',
      ca: 'Pedra angular del cànon quadrilingüe (PT, ES, EN, CA) i la Bíblia harmònica en Fa#m.',
    },
  },
  door_omega: {
    doorKey: 'door_omega',
    protocolTag: 'OMEGA IMMERSIVE · WEBGL ORGANISM',
    aestheticSignature: 'Liquid Gold Torus / Caustic Glass Floor',
    loreEssence: {
      pt: 'Laboratório escultórico tridimensional dedicado ao organismo de plasma e ouro líquido. Aqui os shaders deixam de ilustrar a música e tornam-se carne física que reage ao som.',
      es: 'Laboratorio escultórico tridimensional consagrado al organismo de plasma y oro fundido. Aquí los shaders dejan de acompañar la música para encarnarla en volumen vivo.',
      en: 'Three-dimensional sculptural lab devoted to the molten-gold plasma organism—where shaders quit illustrating tracks and embody them in living light.',
      ca: 'Laboratori escultòric tridimensional consagrat a l’organisme de plasma i or fos, on els shaders encarnen la música en volum viu.',
    },
    curatorNote: {
      pt: 'Inspirou diretamente as texturas procedurais 512×512 de Damasco dourado e vidro Voronoi deste portal.',
      es: 'Inspiración directa de las texturas procedurales de acero Damasco 512 px y cristal Voronoi carmesí en esta galería.',
      en: 'Direct ancestor of the 512px procedural Damascus gold and crimson Voronoi crystal shaders rendered here.',
      ca: 'Inspiració directa de les textures procedurals d’acer Damasc 512 px i cristall Voronoi carmesí d’aquesta galeria.',
    },
  },
  door_kepler: {
    doorKey: 'door_kepler',
    protocolTag: 'RETROGRADE FIELD · 200,000 STARS',
    aestheticSignature: 'Keplerian Orbits / Polar Cyan / GPU Curl',
    loreEssence: {
      pt: 'Simulação estelar pura movida a equações keplerianas e fluxos retrógrados em tempo real. Cada estrela viaja contra a corrente convencional para formar espirais coerentes.',
      es: 'Simulación estelar pura regida por órbitas keplerianas y corrientes retrógradas en tiempo real. Cada partícula cruza a contracorriente para sostener una espiral limpia.',
      en: 'Pure real-time stellar mechanics sculpted with Keplerian trajectories and retrograde streams climbing counter to convention.',
      ca: 'Simulació estel·lar pura regida per òrbites keplerianes i corrents retrògrads en temps real contra la inèrcia ordinària.',
    },
    curatorNote: {
      pt: 'Base matemática das cinco assinaturas galácticas × dez estações exploráveis nesta nave.',
      es: 'Base matemática de las cinco firmas galácticas × diez estaciones navegables dentro de este mapa.',
      en: 'Mathematical bedrock behind all five signatures × ten navigable stations inside this atlas.',
      ca: 'Base matemàtica de les cinc signatures galàctiques × deu estacions navegables dins d’aquest mapa.',
    },
  },
  door_music: {
    doorKey: 'door_music',
    protocolTag: 'AUDIO STREAM · 432 HZ ARCHIVE',
    aestheticSignature: 'JUDAS / La Deuda / Apaga a Luz / Therapist / Mon Amour',
    loreEssence: {
      pt: 'Onde a obra gravada vibra fora dos códigos de laboratório: as faixas oficiais de Belentani disponíveis em fluxo contínuo para atravessar noites reais de viagem ou silêncio.',
      es: 'Donde la obra grabada respira fuera del laboratorio: las grabaciones oficiales de Belentani listas para acompañar madrugadas reales de viaje, pérdida o reconstrucción.',
      en: 'Where mastered studio releases step beyond telemetry labs into open night air across travel, loss, and deliberate renewal.',
      ca: 'On l’obra gravada respira fora del laboratori: les gravacions oficials de Belentani per acompanyar matinades reals de viatge o reconstrucció.',
    },
    curatorNote: {
      pt: 'Cada tema deste catálogo possui síntese viva em 432 Hz e partitura anotada na secção Discografia acima.',
      es: 'Cada pieza de este catálogo cuenta con síntesis interactiva a 432 Hz y libreto anotado arriba.',
      en: 'Every track in this catalog carries interactive 432 Hz synthesis and full annotated libretto upstairs.',
      ca: 'Cada peça d’aquest catàleg compta amb síntesi interactiva a 432 Hz i llibret anotat a dalt.',
    },
  },
  door_noiacore: {
    doorKey: 'door_noiacore',
    protocolTag: 'NOIACORE AI LAB · PRIVACY FIRST',
    aestheticSignature: 'Multi-Model Routing / Edge Apps / Autonomous Agents',
    loreEssence: {
      pt: 'Laboratório de engenharia onde os sistemas autônomos de Belentani se transformam em ferramentas úteis e privadas, incluindo o portal Cruzando el Charco.',
      es: 'Laboratorio de ingeniería donde los sistemas autónomos de Belentani se convierten en herramientas útiles y privadas, incluido Cruzando el Charco.',
      en: 'Engineering umbrella lab powering autonomous agents, multi-model routing, and privacy-first web portals including Cruzando el Charco.',
      ca: 'Laboratori d’enginyeria que impulsa agents autònoms, enrutament multimodel i privacitat primer.',
    },
    curatorNote: {
      pt: 'Conecta a narrativa artística ao código verificável.',
      es: 'Conecta la mitología audiovisual con arquitectura verificable.',
      en: 'Bridges audiovisual mythology directly to verifiable systems engineering.',
      ca: 'Connecta la mitologia audiovisual amb enginyeria verificable.',
    },
  },
  door_system_one: {
    doorKey: 'door_system_one',
    protocolTag: 'POST /V1/SYSTEMONE · DETERMINISTIC',
    aestheticSignature: 'Offline Policy Engine / Typed Contracts / 0xHash',
    loreEssence: {
      pt: 'Motor de decisão determinístico integrado narrativamente às camadas Judas e Omega.',
      es: 'Motor de decisión determinista y offline integrado narrativamente con las capas Judas y Omega.',
      en: 'Offline typed decision engine narratively coupled to the Judas and Omega core layers.',
      ca: 'Motor de decisió determinista i offline integrat amb les capes Judas i Omega.',
    },
    curatorNote: {
      pt: 'Emulado em tempo real dentro de NOIACORE LABS HTML.',
      es: 'Emulado en vivo tanto en Plugins & Lab como en la consola HTML de NOIACORE LABS.',
      en: 'Simulated live inside both Plugins & Lab and the standalone NOIACORE LABS HTML console.',
      ca: 'Emulat en viu dins Plugins & Lab i la consola HTML de NOIACORE LABS.',
    },
  },
  door_meta_skill: {
    doorKey: 'door_meta_skill',
    protocolTag: 'ZERO-TOKEN ROUTER · AGENTIC CODING',
    aestheticSignature: 'Low Entropy / Skill Selection / Modular Specs',
    loreEssence: {
      pt: 'Roteador de skills com custo zero de tokens para fluxos de engenharia assistida.',
      es: 'Enrutador de habilidades de coste cero en tokens para flujos de programación agéntica.',
      en: 'Zero-token skill router designed for low-entropy agentic engineering workflows.',
      ca: 'Enrutador d’habilitats de cost zero en tokens per a enginyeria agèntica.',
    },
    curatorNote: {
      pt: 'Mínima entropia, máxima precisão operacional.',
      es: 'Mínima entropía, máxima precisión operativa.',
      en: 'Minimum entropy, maximum operational precision.',
      ca: 'Mínima entropia, màxima precisió operativa.',
    },
  },
  door_deezer: {
    doorKey: 'door_deezer',
    protocolTag: '2938680 RECORDS DK · DISCOGRAPHY',
    aestheticSignature: 'JUDAS ORIGINS · Dark Gospel · 432 Hz Mastering',
    loreEssence: {
      pt: 'Arquivo discográfico e lançamentos sob o selo 2938680 Records DK.',
      es: 'Archivo discográfico y lanzamientos vocales bajo el sello 2938680 Records DK.',
      en: 'Official discography and vocal releases distributed via 2938680 Records DK.',
      ca: 'Arxiu discogràfic i llançaments vocals sota 2938680 Records DK.',
    },
    curatorNote: {
      pt: 'Parte da constelação sonora de The Judas Experience.',
      es: 'Eje sonoro paralelo a The Judas Experience en BuildAI.space.',
      en: 'Sonic axis running parallel to The Judas Experience on BuildAI.space.',
      ca: 'Eix sonor paral·lel a The Judas Experience a BuildAI.space.',
    },
  },
}
