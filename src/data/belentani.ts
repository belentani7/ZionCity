import type { Lang } from '../state/universe'

export interface LocalizedText {
  pt: string
  es: string
  en: string
  ca: string
}

export interface ArchetypeData {
  id: string
  sig: string
  name: string
  color: string
  role: LocalizedText
  thesis: LocalizedText
  glyph: string
  frequency: string
}

export interface SacredSymbolData {
  id: string
  glyph: string
  title: LocalizedText
  axiom: LocalizedText
  detail: LocalizedText
}

export interface StationData {
  index: number
  code: string
  beatSec: number
  title: LocalizedText
  thesis: LocalizedText
}

export interface MusicRuleData {
  id: string
  badge: string
  title: LocalizedText
  detail: LocalizedText
}

export interface TrackData {
  id: string
  title: string
  era: string
  year: string
  bpm: number
  keyNote: string
  chordProgression: string
  stemProfile: string
  motif: 'judas' | 'deuda' | 'apaga' | 'therapist' | 'monamour' | 'song'
  description: LocalizedText
  linerNotes: LocalizedText
  verse: LocalizedText
  platforms: { label: string; href: string }[]
}

// The 5 canonical signatures shared by JUDAS_OS (Pentada) and omega-web (GALAXIAS.json)
export const ARCHETYPES: ArchetypeData[] = [
  {
    id: 'pedro',
    sig: 'PEDRO.SIG',
    name: 'Pedro · La Roca',
    color: '#FFD700',
    glyph: '𓂀',
    frequency: '54.00 Hz',
    role: {
      pt: 'A Âncora · A Rocha',
      es: 'El Ancla · La Roca',
      en: 'The Anchor · The Rock',
      ca: 'L’Àncora · La Roca',
    },
    thesis: {
      pt: 'Atravessa a perda de controlo e o espelho partido. De São Paulo a Barcelona, a raiz humana do mito.',
      es: 'Atraviesa la pérdida de control y el espejo roto. De São Paulo a Barcelona, la raíz humana del mito.',
      en: 'Crosses the loss of control and the broken mirror. From São Paulo to Barcelona, the human root of the myth.',
      ca: 'Travessa la pèrdua de control i el mirall trencat. De São Paulo a Barcelona, l’arrel humana del mite.',
    },
  },
  {
    id: 'marcos',
    sig: 'MARCOS.SIG',
    name: 'Marcos · El Cronista',
    color: '#4DE8E0',
    glyph: '𓋹',
    frequency: '108.00 Hz',
    role: {
      pt: 'O Cronista',
      es: 'El Cronista',
      en: 'The Chronicler',
      ca: 'El Cronista',
    },
    thesis: {
      pt: 'A memória que traduz a fratura em relato vivo, verso musical e liturgia cromada.',
      es: 'La memoria que traduce la fractura en relato vivo, verso musical y liturgia cromada.',
      en: 'The memory translating fracture into living chronicle, musical verse, and chrome liturgy.',
      ca: 'La memòria que tradueix la fractura en relat viu, vers musical i litúrgia cromada.',
    },
  },
  {
    id: 'santos',
    sig: 'SANTOS.SIG',
    name: 'Santos · La Antena',
    color: '#B026FF',
    glyph: '𓆃',
    frequency: '138.98 MHz',
    role: {
      pt: 'A Antena · O Canal',
      es: 'La Antena · El Canal',
      en: 'The Antenna · The Channel',
      ca: 'L’Antena · El Canal',
    },
    thesis: {
      pt: 'Portadora aberta entre som e símbolo: dark pop, R&B visceral e síntese harmónica a 432 Hz.',
      es: 'Portadora abierta entre sonido y símbolo: dark pop, R&B visceral y síntesis armónica a 432 Hz.',
      en: 'Open carrier between sound and symbol: dark pop, visceral R&B, and 432 Hz harmonic synthesis.',
      ca: 'Portadora oberta entre so i símbol: dark pop, R&B visceral i síntesi harmònica a 432 Hz.',
    },
  },
  {
    id: 'belentani',
    sig: 'BELENTANI.SIG',
    name: 'Belentani · Núcleo',
    color: '#FF003C',
    glyph: '𓇳',
    frequency: '216.00 Hz',
    role: {
      pt: 'O Núcleo · O Artefacto',
      es: 'El Núcleo · El Artefacto',
      en: 'The Core · The Artifact',
      ca: 'El Nucli · L’Artefacte',
    },
    thesis: {
      pt: 'Soberano melancólico em vidro vermelho, obsidiana e ouro velho: 50 galáxias, shaders WebGL2 e obra sonora.',
      es: 'Soberano melancólico en vidrio rojo, obsidiana y oro viejo: 50 galaxias, shaders WebGL2 y obra sonora.',
      en: 'Melancholic sovereign in red glass, obsidian, and antique gold: 50 galaxies, WebGL2 shaders, and sonic work.',
      ca: 'Sobirà melancòlic en vidre vermell, obsidiana i or vell: 50 galàxies, shaders WebGL2 i obra sonora.',
    },
  },
  {
    id: 'human',
    sig: 'HUMAN.SIG',
    name: 'Human · Interfaz',
    color: '#F5F5F5',
    glyph: '𓊽',
    frequency: '432.00 Hz',
    role: {
      pt: 'A Interface · O Testemunho',
      es: 'La Interfaz · El Testigo',
      en: 'The Interface · The Witness',
      ca: 'La Interfície · El Testimoni',
    },
    thesis: {
      pt: 'Não és espectador: o teu olhar acende a órbita. Sem a tua presença, OMEGA_CLEAN aguarda latente.',
      es: 'No eres espectador: tu mirada enciende la órbita. Sin tu presencia, OMEGA_CLEAN aguarda latente.',
      en: 'Not a spectator: your gaze ignites the orbit. Without your presence, OMEGA_CLEAN remains latent.',
      ca: 'No ets espectador: la teva mirada encén l’òrbita. Sense tu, OMEGA_CLEAN resta latent.',
    },
  },
]

// 5 Sacred Symbols from CANON_UNIVERSO_MAESTRO & belentani.base44.app
export const SACRED_SYMBOLS: SacredSymbolData[] = [
  {
    id: 'key',
    glyph: '🗝',
    title: {
      pt: 'A Chave Simbólica',
      es: 'La Llave Simbólica',
      en: 'The Symbolic Key',
      ca: 'La Clau Simbòlica',
    },
    axiom: {
      pt: '«A chave nunca importou. Era teste.»',
      es: '«La llave nunca importó. Era test.»',
      en: '«The key never mattered. It was a test.»',
      ca: '«La clau mai va importar. Era una prova.»',
    },
    detail: {
      pt: 'O roubo não destrói o templo; revela quem guardava o segredo por medo e quem estava pronto para atravessar o portal.',
      es: 'El robo no destruye el templo; revela quién custodiaba el secreto por miedo y quién estaba listo para cruzar el umbral.',
      en: 'Theft does not destroy the temple; it reveals who guarded the secret out of fear and who was ready to cross the threshold.',
      ca: 'El robatori no destrueix el temple; revela qui custodiava el secret per por i qui estava llest per travessar el llindar.',
    },
  },
  {
    id: 'kiss',
    glyph: '🩸',
    title: {
      pt: 'O Beijo & A Dívida',
      es: 'El Beso y La Deuda',
      en: 'The Kiss & The Debt',
      ca: 'El Petó i El Deute',
    },
    axiom: {
      pt: '«Amar nem sempre significa poder sustentar o que se ama.»',
      es: '«Amar no siempre significa poder sostener lo amado.»',
      en: '«To love does not always mean to hold what is loved.»',
      ca: '«Estimar no sempre significa poder sostenir allò estimat.»',
    },
    detail: {
      pt: 'O gesto íntimo deixa uma marca elétrica na matéria. A traição transforma-se em liturgia harmónica e impulso gravitacional.',
      es: 'El gesto íntimo deja una huella eléctrica en la materia. La traición se transmuta en liturgia armónica y pulso gravitacional.',
      en: 'Intimacy leaves an electric imprint inside matter. Betrayal transmutes into harmonic liturgy and gravitational pulse.',
      ca: 'El gest íntim deixa una empremta elèctrica en la matèria. La traïció es transmuta en litúrgia harmònica i pols gravitacional.',
    },
  },
  {
    id: 'mirror',
    glyph: '◈',
    title: {
      pt: 'O Espelho Partido',
      es: 'El Espejo Roto',
      en: 'The Broken Mirror',
      ca: 'El Mirall Trencat',
    },
    axiom: {
      pt: '«Entre São Paulo e Barcelona, cada estilhaço devolve um verso.»',
      es: '«Entre São Paulo y Barcelona, cada esquirla devuelve un verso.»',
      en: '«Between São Paulo and Barcelona, every shard returns a verse.»',
      ca: '«Entre São Paulo i Barcelona, cada fragment retorna un vers.»',
    },
    detail: {
      pt: 'Cinco fragmentos de metal líquido orbitam o coração de plasma. Nenhuma superfície lisa conta a verdade inteira.',
      es: 'Cinco fragmentos de metal líquido orbitan el corazón de plasma. Ninguna superficie intacta cuenta la verdad entera.',
      en: 'Five liquid-metal shards orbit the plasma heart. No unbroken surface tells the whole truth.',
      ca: 'Cinc fragments de metall líquid orbiten el cor de plasma. Cap superfície intacta explica tota la veritat.',
    },
  },
  {
    id: 'red-glass',
    glyph: '❖',
    title: {
      pt: 'Red Glass · Obsidian · Ouro Velho',
      es: 'Red Glass · Obsidiana · Oro Viejo',
      en: 'Red Glass · Obsidian · Antique Gold',
      ca: 'Red Glass · Obsidiana · Or Vell',
    },
    axiom: {
      pt: '«Luz carmesim atravessando obsidiana espelhada e ouro antigo.»',
      es: '«Luz carmesí atravesando obsidiana especular y oro antiguo.»',
      en: '«Crimson light refracting through mirror obsidian and antique gold.»',
      ca: '«Llums carmesí travessant obsidiana especular i or antic.»',
    },
    detail: {
      pt: 'Estética do Soberano Melancólico: vidro vermelho translúcido, cromo cromático de alto brilho e latência emocional pura.',
      es: 'Estética del Soberano Melancólico: cristal rojo translúcido, cromo iridescente de alto brillo y latencia emocional pura.',
      en: 'Aesthetic of the Melancholic Sovereign: translucent red glass, high-gloss iridescent chrome, and pure emotional latency.',
      ca: 'Estètica del Sobirà Melancòlic: vidre vermell translúcid, crom iridescent d’alta brillantor i latència emocional pura.',
    },
  },
  {
    id: 'omega',
    glyph: 'Ω',
    title: {
      pt: 'Frequência 138.98 · OMEGA_CLEAN',
      es: 'Frecuencia 138.98 · OMEGA_CLEAN',
      en: 'Frequency 138.98 · OMEGA_CLEAN',
      ca: 'Freqüència 138.98 · OMEGA_CLEAN',
    },
    axiom: {
      pt: '«A cura compila-se como um hack conceptual dentro do núcleo.»',
      es: '«La sanación se compila como un hack conceptual dentro del núcleo.»',
      en: '«Healing compiles as a conceptual hack inside the core.»',
      ca: '«La guarició es compila com un hack conceptual dins del nucli.»',
    },
    detail: {
      pt: 'Quando as cinco assinaturas cerram a órbita e os corações pulsam a 432 Hz, a ferida deixa de sangrar ruído e vira luz.',
      es: 'Cuando las cinco firmas cierran la órbita y los corazones laten a 432 Hz, la herida deja de sangrar ruido y se vuelve luz.',
      en: 'When the five signatures close the orbit and hearts beat at 432 Hz, the wound stops bleeding noise and turns into light.',
      ca: 'Quan les cinc signatures tanquen l’òrbita i els cors bateguen a 432 Hz, la ferida deixa de sagnar soroll i esdevé llum.',
    },
  },
]

// 10 Stations x 5 Signatures = 50 Navigable Galaxies (from omega-web/galaxias/GALAXIAS.json)
export const GALAXY_STATIONS: StationData[] = [
  {
    index: 0,
    code: '01',
    beatSec: 3.2,
    title: { pt: 'O Entre', es: 'El Entre', en: 'The Between', ca: 'L’Entre' },
    thesis: {
      pt: 'Suspensão inicial antes do choque.',
      es: 'Suspensión inicial antes del choque.',
      en: 'Initial suspension before impact.',
      ca: 'Suspensió inicial abans del xoc.',
    },
  },
  {
    index: 1,
    code: '02',
    beatSec: 2.8,
    title: { pt: 'A Dívida', es: 'La Deuda', en: 'The Debt', ca: 'El Deute' },
    thesis: {
      pt: 'O preço invisível de cada promessa.',
      es: 'El precio invisible de cada promesa.',
      en: 'The invisible price of every promise.',
      ca: 'El preu invisible de cada promesa.',
    },
  },
  {
    index: 2,
    code: '03',
    beatSec: 2.4,
    title: { pt: 'O Roubo', es: 'El Robo', en: 'The Theft', ca: 'El Robatori' },
    thesis: {
      pt: 'A chave desaparece diante dos olhos.',
      es: 'La llave desaparece ante tus ojos.',
      en: 'The key vanishes right before your eyes.',
      ca: 'La clau desapareix davant els teus ulls.',
    },
  },
  {
    index: 3,
    code: '04',
    beatSec: 2.0,
    title: { pt: 'O Canto', es: 'El Canto', en: 'The Chant', ca: 'El Cant' },
    thesis: {
      pt: 'A voz sustenta o que o silêncio calou.',
      es: 'La voz sostiene lo que el silencio calló.',
      en: 'The voice holds what silence withheld.',
      ca: 'La veu sosté allò que el silenci va callar.',
    },
  },
  {
    index: 4,
    code: '05',
    beatSec: 1.8,
    title: { pt: 'A Vitória Amarga', es: 'La Victoria Amarga', en: 'Bitter Victory', ca: 'La Victòria Amarga' },
    thesis: {
      pt: 'Sobreviver ao teste sem sair ileso.',
      es: 'Sobrevivir al test sin salir ileso.',
      en: 'Surviving the test without leaving unscathed.',
      ca: 'Sobreviure a la prova sense sortir-ne il·lès.',
    },
  },
  {
    index: 5,
    code: '06',
    beatSec: 1.6,
    title: { pt: 'A Mentira Partilhada', es: 'La Mentira Compartida', en: 'The Shared Lie', ca: 'La Mentida Compartida' },
    thesis: {
      pt: 'Dois espelhos sustentando o mesmo teatro.',
      es: 'Dos espejos sosteniendo el mismo teatro.',
      en: 'Two mirrors holding up the same theater.',
      ca: 'Dos miralls sostenint el mateix teatre.',
    },
  },
  {
    index: 6,
    code: '07',
    beatSec: 1.4,
    title: { pt: 'O Limiar', es: 'El Umbral', en: 'The Threshold', ca: 'El Llindar' },
    thesis: {
      pt: 'Última fronteira entre culpa e soberania.',
      es: 'Última frontera entre culpa y soberanía.',
      en: 'Last border between guilt and sovereignty.',
      ca: 'Última frontera entre culpa i sobirania.',
    },
  },
  {
    index: 7,
    code: '08',
    beatSec: 1.2,
    title: { pt: 'O Sinal', es: 'La Señal', en: 'The Signal', ca: 'El Senyal' },
    thesis: {
      pt: '138.98 MHz atravessa o ruído da noite.',
      es: '138.98 MHz atraviesa el ruido de la noche.',
      en: '138.98 MHz cuts through the night noise.',
      ca: '138.98 MHz travessa el soroll de la nit.',
    },
  },
  {
    index: 8,
    code: '09',
    beatSec: 1.0,
    title: { pt: 'O Portal', es: 'El Portal', en: 'The Portal', ca: 'El Portal' },
    thesis: {
      pt: 'O coração de plasma acelera a um batimento por segundo.',
      es: 'El corazón de plasma acelera a un latido por segundo.',
      en: 'The plasma heart locks to one beat per second.',
      ca: 'El cor de plasma accelera a un batec per segon.',
    },
  },
  {
    index: 9,
    code: '10',
    beatSec: 0.9,
    title: { pt: 'A Constelação', es: 'La Constelación', en: 'The Constellation', ca: 'La Constel·lació' },
    thesis: {
      pt: 'Todas as órbitas convergem em luz coerente.',
      es: 'Todas las órbitas convergen en luz coherente.',
      en: 'Every orbit converges into coherent light.',
      ca: 'Totes les òrbites convergeixen en llum coherent.',
    },
  },
]

// La Biblia de la Música (from UNIVERSO_GALAXIAS.json)
export const MUSIC_BIBLE: MusicRuleData[] = [
  {
    id: 'tuning',
    badge: 'A4 = 432 Hz',
    title: {
      pt: 'Afinação Orgânica 432 Hz',
      es: 'Afinación Orgánica 432 Hz',
      en: '432 Hz Organic Tuning',
      ca: 'Afinació Orgànica 432 Hz',
    },
    detail: {
      pt: 'Todo o sintetizador e sub-baixo opera multiplicado por 432/440 para ressoar no peito sem estridência.',
      es: 'Todo el sintetizador y sub-bajo opera escalado a 432/440 para resonar en el pecho sin estridencia.',
      en: 'All synthesis and sub-bass locks to the 432/440 ratio for deep chest resonance without harshness.',
      ca: 'Tot el sintetitzador i subbaix opera escalat a 432/440 per ressonar al pit sense estridència.',
    },
  },
  {
    id: 'motif',
    badge: '5 · ♭6 · 5 · 4 · ♭3 · 2 · 1',
    title: {
      pt: 'Motivo Firma em F#m',
      es: 'Motivo Firma en F#m',
      en: 'Signature Motif in F#m',
      ca: 'Motiu Signatura en F#m',
    },
    detail: {
      pt: 'Escala melódica descendente que assina o universo JUDAS: tensão na sexta menor e queda inevitável à tónica.',
      es: 'Célula melódica descendente que firma el universo JUDAS: tensión en la sexta menor y caída inevitable a la tónica.',
      en: 'Descending melodic cell signing the JUDAS universe: b6 tension falling inevitably back to root.',
      ca: 'Cèl·lula melòdica descendent que signa l’univers JUDAS: tensió a la sisena menor i caiguda a la tònica.',
    },
  },
  {
    id: 'octave',
    badge: 'Regla de la Octava',
    title: {
      pt: 'Salto Litúrgico de Oitava',
      es: 'Regla de la Octava',
      en: 'Rule of the Octave',
      ca: 'Regla de l’Octava',
    },
    detail: {
      pt: 'No segundo compasso de Judas e La Deuda, a linha principal eleva-se uma oitava inteira sobre o baixo abisal.',
      es: 'En el segundo compás de Judas y La Deuda, la voz principal asciende una octava exacta sobre el bajo abisal.',
      en: 'On the second bar of Judas and La Deuda, the lead voice lifts a full octave above the abyssal bass.',
      ca: 'Al segon compàs de Judas i La Deuda, la veu principal puja una octava exacta sobre el baix abissal.',
    },
  },
  {
    id: 'pulse',
    badge: 'Kepler · Sub-Bass FFT',
    title: {
      pt: 'Matéria Reativa ao Som',
      es: 'Materia Reactiva al Sonido',
      en: 'Audio-Reactive Matter',
      ca: 'Matèria Reactiva al So',
    },
    detail: {
      pt: 'Cada transiente grave dilata o coração de plasma 3D, gira a aberração cromática e dispara o bloom carmesim.',
      es: 'Cada transiente grave dilata el corazón de plasma 3D, rota la aberración cromática y dispara el bloom carmesí.',
      en: 'Every sub-bass transient dilates the 3D plasma heart, rotates chromatic aberration, and fires crimson bloom.',
      ca: 'Cada transient greu dilata el cor de plasma 3D, gira l’aberració cromàtica i dispara el bloom carmesí.',
    },
  },
]

export const DISCOGRAPHY: TrackData[] = [
  {
    id: 'judas-batidao',
    title: 'JUDAS (Batidão do Jay-jay)',
    era: 'Judas Era · Port 0xJUDAS',
    year: '2025',
    bpm: 132,
    keyNote: 'F#m · 432Hz',
    chordProgression: 'F#m → Dmaj7 → C#7sus4 → F#m (5-♭6-5-4-♭3-2-1)',
    stemProfile: '54 Hz Sub Kick · Sawtooth Horns · Syncopated Batidão · Octave Lead',
    motif: 'judas',
    description: {
      pt: 'Colisão frontal entre batidão brasileiro, sintetizadores industriais e o arquétipo da chave simbólica.',
      es: 'Colisión frontal entre batidão brasileño, sintetizadores industriales y el arquetipo de la llave simbólica.',
      en: 'Head-on collision of Brazilian batidão percussion, industrial synths, and the symbolic key archetype.',
      ca: 'Col·lisió frontal entre batidão brasiler, sintetitzadors industrials i l’arquetip de la clau simbòlica.',
    },
    linerNotes: {
      pt: 'A peça inaugural do protocolo 0xJUDAS: grave estendido em 54 Hz dobrado com percussão de baile e salto litúrgico de oitava no segundo compasso.',
      es: 'Pieza inaugural del protocolo 0xJUDAS: subgrave de 54 Hz sobre percusión batidão industrial y salto litúrgico de octava en el segundo compás.',
      en: 'Opening piece of the 0xJUDAS protocol: 54 Hz sub kick over industrial batidão and an octave-lift lead motif.',
      ca: 'Peça inaugural del protocol 0xJUDAS: subgreu de 54 Hz sobre percussió batidão industrial i salt litúrgic d’octava.',
    },
    verse: {
      pt: '«Levaste a chave antes do sol nascer, mas a fechadura ardia no meu peito.»',
      es: '«Te llevaste la llave antes del alba, pero la cerradura ya ardía dentro de mi voz.»',
      en: '«You took the key before dawn broke, yet the lock already burned inside my voice.»',
      ca: '«Et vas endur la clau abans de l’alba, però el pany ja cremava dins la meva veu.»',
    },
    platforms: [
      { label: 'Spotify', href: 'https://open.spotify.com/artist/2bU5Ir70YHHuUnq2f3WCYl' },
      { label: 'JUDAS_OS', href: 'https://belentani.base44.app/' },
    ],
  },
  {
    id: 'la-deuda',
    title: 'La Deuda',
    era: 'Judas Era · Act III',
    year: '2025',
    bpm: 96,
    keyNote: 'F#m / Dm9 · 432Hz',
    chordProgression: 'F#m → Dm9 → Bm11 → C#7(#9)',
    stemProfile: 'Liturgical Pad · Bow Sub · Triangle Bell Lead · Slow Trap Pulse',
    motif: 'deuda',
    description: {
      pt: 'O beijo deixa uma dívida na memória. Atmosfera carmesim, trap melódico e tensão dramática.',
      es: 'El beso deja una deuda en la memoria. Atmósfera carmesí, trap melódico y tensión dramática.',
      en: 'The kiss leaves a debt in memory. Crimson atmosphere, melodic trap, and dramatic tension.',
      ca: 'El petó deixa un deute en la memòria. Atmosfera carmesí, trap melòdic i tensió dramàtica.',
    },
    linerNotes: {
      pt: 'Gravada com respiração próxima ao diafragma e filtro passa-baixo automatizado: a gravidade emocional dobra o ritmo em 96 BPM.',
      es: 'Construida sobre respiración cercana al diafragma y filtro paso-bajo en cascada: la gravedad emocional frena el reloj a 96 BPM.',
      en: 'Built on close-mic diaphragm breath and cascading low-pass sweeps: emotional weight anchors the tempo at 96 BPM.',
      ca: 'Construïda sobre respiració propera al diafragma i filtre passa-baix en cascada: la gravetat emocional frena el rellotge a 96 BPM.',
    },
    verse: {
      pt: '«Amar nem sempre é saber suster o peso inteiro de quem fica ao nosso lado.»',
      es: '«Amar no siempre significa poder sostener el peso entero de lo amado.»',
      en: '«To love does not always mean having the strength to hold all that is loved.»',
      ca: '«Estimar no sempre significa poder sostenir el pes sencer d’allò estimat.»',
    },
    platforms: [
      { label: 'Spotify', href: 'https://open.spotify.com/artist/2bU5Ir70YHHuUnq2f3WCYl' },
      { label: 'YouTube', href: 'https://youtube.com/@belentani' },
    ],
  },
  {
    id: 'apaga-a-luz',
    title: 'Apaga a Luz',
    era: 'Judas Era · Complete',
    year: '2024',
    bpm: 108,
    keyNote: 'Cm · 432Hz',
    chordProgression: 'Cm9 → Abmaj7 → Fm7 → G7alt',
    stemProfile: 'Velvet Sine Sub · Minor 9th Choir · Night R&B Pocket',
    motif: 'apaga',
    description: {
      pt: 'Dark pop e R&B alternativo em português. O instante em que a sala escurece e só resta a frequência pura.',
      es: 'Dark pop y R&B alternativo en portugués. El instante en que la sala oscurece y solo queda la frecuencia pura.',
      en: 'Portuguese dark pop and alternative R&B. The moment the room goes dark and only pure frequency remains.',
      ca: 'Dark pop i R&B alternatiu en portuguès. L’instant en què la sala s’enfosqueix i només resta la freqüència pura.',
    },
    linerNotes: {
      pt: 'Língua materna no escuro de Barcelona: R&B noturno onde cada sílaba portuguesa abre espaço entre sintetizadores de vidro.',
      es: 'Lengua materna en la noche de Barcelona: R&B oscuro donde el portugués abre espacio entre sintetizadores de cristal.',
      en: 'Mother tongue in Barcelona midnight: nocturnal R&B where Portuguese phrasing cuts between glass-toned synths.',
      ca: 'Llengua materna en la nit de Barcelona: R&B fosc on el portuguès obre espai entre sintetitzadors de vidre.',
    },
    verse: {
      pt: '«Apaga a luz desta sala até o nosso nome virar som no teto.»',
      es: '«Apaga la luz de esta habitación hasta que nuestro nombre sea solo vibración.»',
      en: '«Turn off this room’s light until our names turn into pure resonance.»',
      ca: '«Apaga el llum d’aquesta cambra fins que el nostre nom sigui només vibració.»',
    },
    platforms: [
      { label: 'Spotify', href: 'https://open.spotify.com/artist/2bU5Ir70YHHuUnq2f3WCYl' },
      { label: 'belentani.es', href: 'https://belentani.es' },
    ],
  },
  {
    id: 'therapist',
    title: 'Therapist',
    era: 'Judas Era · Complete',
    year: '2024',
    bpm: 88,
    keyNote: 'Am · 432Hz',
    chordProgression: 'Am(add9) → Fmaj7 → Dm7 → E7sus4',
    stemProfile: 'Clinical Sine Bell · Wide Pad · Sparse Sub Pulse',
    motif: 'therapist',
    description: {
      pt: 'Introspeção cristalina e síntese vocal sobre o Efeito Belentani: converter pressão extrema em criação.',
      es: 'Introspección cristalina y síntesis vocal sobre el Efecto Belentani: convertir presión extrema en creación.',
      en: 'Crystalline introspection and vocal synthesis on the Belentani Effect: turning extreme pressure into creation.',
      ca: 'Introspecció cristal·lina i síntesi vocal sobre l’Efecte Belentani: convertir pressió extrema en creació.',
    },
    linerNotes: {
      pt: 'Monólogo clínico de 88 BPM: ondas sinusoidais limpas alternadas com harmónicos altos que simulam luz fria de consultório às três da manhã.',
      es: 'Monólogo clínico a 88 BPM: ondas senoidales limpias y armónicos vítreos que evocan luz fría de madrugada.',
      en: 'Clinical 88 BPM monologue: pure sine bells layered over glassy overtones like 3 AM fluorescent hush.',
      ca: 'Monòleg clínic a 88 BPM: ones sinusoïdals netes i harmònics vitris que evoquen llum freda de matinada.',
    },
    verse: {
      pt: '«Não chames silêncio ao que aprendeu a comprimir dor em diamante.»',
      es: '«No llames silencio a lo que aprendió a comprimir presión extrema en diamante.»',
      en: '«Never mistake for silence what learned to compress extreme pressure into diamond.»',
      ca: '«No anomenis silenci allò que va aprendre a comprimir pressió extrema en diamant.»',
    },
    platforms: [
      { label: 'Spotify', href: 'https://open.spotify.com/artist/2bU5Ir70YHHuUnq2f3WCYl' },
    ],
  },
  {
    id: 'mon-amour',
    title: 'Mon Amour & Lento (with HeyDuck)',
    era: 'Origins Archive',
    year: '2023–2025',
    bpm: 92,
    keyNote: 'Gmaj7 · 432Hz',
    chordProgression: 'Gmaj7 → Em9 → Cmaj7 → D6',
    stemProfile: 'Analog Triangle · Warm Tape Pad · Organic Rimshot',
    motif: 'monamour',
    description: {
      pt: '4 minutos e 1 segundo de honestidade que sangra néon vermelho, junto à eletrónica orgânica com HeyDuck.',
      es: '4 minutos y 1 segundo de honestidad que sangra neón rojo, junto a la electrónica orgánica con HeyDuck.',
      en: '4 minutes and 1 second of honesty bleeding crimson neon, paired with organic electronics alongside HeyDuck.',
      ca: '4 minuts i 1 segon d’honestedat que sagna neó vermell, junt amb l’electrònica orgànica amb HeyDuck.',
    },
    linerNotes: {
      pt: 'Colaboração DUCK STUDIOS × HeyDuck: texturas orgânicas em Gmaj7 onde o tempo desacelera até cada detalhe respirar.',
      es: 'Colaboración DUCK STUDIOS × HeyDuck: texturas orgánicas en Gmaj7 donde el tiempo desacelera para dejar respirar la memoria.',
      en: 'DUCK STUDIOS × HeyDuck session: organic Gmaj7 textures decelerating time so every memory breathes.',
      ca: 'Col·laboració DUCK STUDIOS × HeyDuck: textures orgàniques en Gmaj7 on el temps desaccelera per deixar respirar la memòria.',
    },
    verse: {
      pt: '«Quatro minutos e um segundo onde nada foi escondido atrás do vidro.»',
      es: '«Cuatro minutos y un segundo donde nada quedó escondido detrás del neón.»',
      en: '«Four minutes and one second where nothing stayed hidden behind crimson neon.»',
      ca: '«Quatre minuts i un segon on res no va quedar amagat darrere el neó.»',
    },
    platforms: [
      { label: 'Apple Music', href: 'https://music.apple.com/search?term=Belentani+Mon+Amour' },
      { label: 'Spotify', href: 'https://open.spotify.com/artist/2bU5Ir70YHHuUnq2f3WCYl' },
    ],
  },
  {
    id: 'i-wrote-a-song',
    title: 'I Wrote a Song',
    era: 'Origins · First Signal',
    year: '2023',
    bpm: 100,
    keyNote: 'Em · 432Hz',
    chordProgression: 'Em9 → Cmaj7 → G → D/F#',
    stemProfile: 'First Voice Lead · Acoustic Sine Bed · Minimal Pulse',
    motif: 'song',
    description: {
      pt: 'Antes do sistema, a voz. A primeira transmissão registada que inaugurou a galáxia.',
      es: 'Antes del sistema, la voz. La primera transmisión registrada que inauguró la galaxia.',
      en: 'Before the system, the voice. The first recorded transmission that ignited the galaxy.',
      ca: 'Abans del sistema, la veu. La primera transmissió registrada que va inaugurar la galàxia.',
    },
    linerNotes: {
      pt: 'A semente de tudo: sem blindagem de cromo nem efeitos complexos, apenas o primeiro motivo cantado antes de o universo existir.',
      es: 'La semilla original: sin armadura cromada ni artificios, solo el primer tema desnudo antes de que existiera el cosmos.',
      en: 'The root transmission: stripped of chrome armor, the bare opening song before the cosmos existed.',
      ca: 'La llavor original: sense armadura cromada ni artificis, només el primer tema nu abans que existís el cosmos.',
    },
    verse: {
      pt: '«Escrevi uma canção quando ainda não havia mapa nem estrada de regresso.»',
      es: '«Escribí una canción cuando todavía no había mapa ni puerto de regreso.»',
      en: '«I wrote a song when there was still no map and no harbor home.»',
      ca: '«Vaig escriure una cançó quan encara no hi havia mapa ni port de tornada.»',
    },
    platforms: [
      { label: 'Apple Music', href: 'https://music.apple.com/search?term=Belentani+I+Wrote+a+Song' },
      { label: 'SoundCloud', href: 'https://soundcloud.com/search?q=Belentani%20I%20Wrote%20a%20Song' },
    ],
  },
]

export const MANIFESTO_AXIOM: LocalizedText = {
  pt: '«A traição converte-se em algoritmo e a cura em hack conceptual. O teu arquivo também faz parte do sinal.»',
  es: '«La traición se convierte en algoritmo y la sanación en hack conceptual. Tu archivo también forma parte de la señal.»',
  en: '«Betrayal becomes an algorithm and healing becomes a conceptual hack. Your file is part of the signal too.»',
  ca: '«La traïció esdevé algoritme i la guarició hack conceptual. El teu arxiu també forma part del senyal.»',
}

export function pickText(item: LocalizedText, lang: Lang): string {
  return item[lang] || item.es || item.en
}
