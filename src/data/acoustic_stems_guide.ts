import type { LocalizedText } from './belentani'
import type { StemKey } from '../state/universe'

export interface StemEngineeringSpec {
  key: StemKey
  code: string
  bandHz: string
  signalChain: string
  title: LocalizedText
  architectureNote: LocalizedText
}

export interface HarmonicRatioRow {
  id: string
  motifKeyIndex: number
  degree: string
  noteName: string
  role: string
  hz432: number
  hz440: number
  centsDelta: string
  physicalNote: LocalizedText
}

export const STEM_GUIDE_SPECS: StemEngineeringSpec[] = [
  {
    key: 'sub',
    code: 'STEM 01 · SUB',
    bandHz: '36 – 92 Hz',
    signalChain: 'Sine/Tri Oscillator → Soft Clip → Lowpass 110Hz → Sub Bus',
    title: {
      pt: 'Sub-Baixo Tectónico (54 Hz / F#1)',
      es: 'Subgrave Tectónico (54 Hz / F#1)',
      en: 'Tectonic Sub-Bass (54 Hz / F#1)',
      ca: 'Subgreu Tectònic (54 Hz / F#1)',
    },
    architectureNote: {
      pt: 'Sustenta a massa física do universo sem saturar médios. A fundamental em 54 Hz (oitava grave de 432 Hz) dobra a pressão acústica durante os golpes de Acto I e Acto III.',
      es: 'Sostiene la gravedad física de la mezcla sin ensuciar el rango medio. Su fundamental a 54 Hz (submúltiplo exacto de 432 Hz) articula el peso corporal de La Deuda y Judas.',
      en: 'Holds physical gravitational mass without clouding midrange air. Locked to 54 Hz (an exact sub-octave of 432 Hz), it carries sternum weight across La Deuda and Judas.',
      ca: 'Sosté la gravetat física de la mescla sense embrutar el rang mitjà. La seva fonamental a 54 Hz (submúltiple exacte de 432 Hz) articula el pes corporal de La Deuda i Judas.',
    },
  },
  {
    key: 'pad',
    code: 'STEM 02 · PAD',
    bandHz: '185 – 1.8 kHz',
    signalChain: 'Detuned Tri Choir → Resonant Filter → BBD Chorus → Stereo Hall',
    title: {
      pt: 'Acordes Litúrgicos & Vidro',
      es: 'Acordes Litúrgicos y Cristal',
      en: 'Liturgical Pads & Glass',
      ca: 'Acords Litúrgics i Vidre',
    },
    architectureNote: {
      pt: 'Tríades e tétrades abertas em fá sustenido menor com ligeiro batimento estéreo. Desenham o teto de catedral onde as vozes faladas encontram espaço respirável.',
      es: 'Acordes abiertos en fa sostenido menor con microdesafinación coral estéreo. Trazan la bóveda respirable donde las voces habladas del archivo nunca compiten por frecuencia.',
      en: 'Open-voiced F-sharp minor chords with subtle stereo chorus drift. They carve out cathedral headroom so spoken archival dialogues stay effortless and clear.',
      ca: 'Acords oberts en fa sostingut menor amb microdesafinació coral estèreo. Tracen la volta respirable on les veus parlades de l’arxiu mai competeixen per freqüència.',
    },
  },
  {
    key: 'rhythm',
    code: 'STEM 03 · RHYTHM',
    bandHz: '90 – 8.5 kHz',
    signalChain: 'Pitch-Env Membrane + Filtered Noise → Clipper → Transient Bus',
    title: {
      pt: 'Batidão Industrial & Pulso',
      es: 'Batidão Industrial y Pulso',
      en: 'Industrial Batidão & Pulse',
      ca: 'Batidão Industrial i Pols',
    },
    architectureNote: {
      pt: 'Transientes secos inspirados no funk paulistano fundido ao metal frio eletrónico. Modula diretamente o pulso radial dos cinco anéis no motor WebGL2.',
      es: 'Transitorios secos heredados del batidão paulistano fundido con hierro electrónico de club europeo. Alimenta directamente el pulso radial de los anillos 3D en pantalla.',
      en: 'Dry percussive transients born where São Paulo batidão meets European industrial electronics. Directly drives radial ring expansion across the WebGL2 canvas.',
      ca: 'Transitoris eixuts heretats del batidão paulistà fos amb ferro electrònic de club europeu. Alimenta directament el pols radial dels anells 3D en pantalla.',
    },
  },
  {
    key: 'lead',
    code: 'STEM 04 · LEAD',
    bandHz: '240 – 6.2 kHz',
    signalChain: 'Motivo Firma Synth → Glide Portamento → Tape Delay 3/16',
    title: {
      pt: 'Linha Soberana · Motivo Firma',
      es: 'Línea Soberana · Motivo Firma',
      en: 'Sovereign Line · Motivo Firma',
      ca: 'Línia Sobirana · Motiu Signatura',
    },
    architectureNote: {
      pt: 'O desenho descendente de sete graus que identifica todas as obras de Belentani. Funciona como assinatura harmónica entre São Paulo e Barcelona.',
      es: 'El dibujo descendente de siete grados que unifica cada obra del universo Belentani. Actúa como firma armónica inmediata reconocible desde la primera nota.',
      en: 'The seven-degree descending contour unifying every work in the Belentani canon. Functions as an unmistakable harmonic seal across albums and WebGL portals.',
      ca: 'El dibuix descendent de set graus que unifica cada obra de l’univers Belentani. Actua com a signatura harmònica immediata reconeixible des de la primera nota.',
    },
  },
]

export const HARMONIC_RATIO_TABLE: HarmonicRatioRow[] = [
  {
    id: 'hr-01',
    motifKeyIndex: 6,
    degree: '1 (F#1 Sub)',
    noteName: 'F#3 / Sub ÷ 4',
    role: 'Tónica Tectónica',
    hz432: 181.63,
    hz440: 185.0,
    centsDelta: '-31.77 ¢',
    physicalNote: {
      pt: 'Âncora absoluta de fá sustenido; ancora o centro de gravidade da câmara.',
      es: 'Ancla absoluta en fa sostenido; fija el centro de gravedad de toda la cámara.',
      en: 'Absolute F-sharp anchor; locks the gravitational floor of the entire chamber.',
      ca: 'Àncora absoluta en fa sostingut; fixa el centre de gravetat de tota la cambra.',
    },
  },
  {
    id: 'hr-02',
    motifKeyIndex: 5,
    degree: '2 (G#3)',
    noteName: 'G#3',
    role: 'Segunda Maior',
    hz432: 203.88,
    hz440: 207.65,
    centsDelta: '-31.77 ¢',
    physicalNote: {
      pt: 'Passo penúltimo que prepara o pouso sem perder tensão dramática.',
      es: 'Peldaño penúltimo que prepara el descanso sin ceder tensión dramática.',
      en: 'Penultimate step preparing final rest without releasing dramatic poise.',
      ca: 'Esglaó penúltim que prepara el descans sense cedir tensió dramàtica.',
    },
  },
  {
    id: 'hr-03',
    motifKeyIndex: 4,
    degree: '♭3 (A3)',
    noteName: 'A3 · ½ 432',
    role: 'Sub-Oitava Pura',
    hz432: 216.0,
    hz440: 220.0,
    centsDelta: '-31.77 ¢',
    physicalNote: {
      pt: 'Número inteiro exato (216 Hz); define o caráter melancólico da terça menor.',
      es: 'Entero puro (216 Hz); define el carácter melancólico exacto de la tercera menor.',
      en: 'Clean integer 216 Hz; establishes the melancholic spine of the minor third.',
      ca: 'Sencer pur (216 Hz); defineix el caràcter melancòlic exacte de la tercera menor.',
    },
  },
  {
    id: 'hr-04',
    motifKeyIndex: 3,
    degree: '4 (B3)',
    noteName: 'B3',
    role: 'Quarta Justa',
    hz432: 242.45,
    hz440: 246.94,
    centsDelta: '-31.77 ¢',
    physicalNote: {
      pt: 'Espaço de suspensão onde a Dívida respira antes de cair para a terça.',
      es: 'Corredor suspendido donde La Deuda respira antes de descender hacia la tercera.',
      en: 'Suspended corridor where The Debt breathes before stepping into the minor third.',
      ca: 'Corredor suspès on El Deute respira abans de baixar cap a la tercera.',
    },
  },
  {
    id: 'hr-05',
    motifKeyIndex: 0,
    degree: '5 (C#4)',
    noteName: 'C#4',
    role: 'Ataque Dominante',
    hz432: 272.14,
    hz440: 277.18,
    centsDelta: '-31.77 ¢',
    physicalNote: {
      pt: 'Nota de abertura do Motivo Firma; rasga o silêncio inicial sem aviso.',
      es: 'Nota inicial del Motivo Firma; rasga el silencio previo sin concesiones.',
      en: 'Opening strike of Motivo Firma; cuts straight through prior silence.',
      ca: 'Nota inicial del Motiu Signatura; esquinça el silenci previ sense concessions.',
    },
  },
  {
    id: 'hr-06',
    motifKeyIndex: 1,
    degree: '♭6 (D4)',
    noteName: 'D4',
    role: 'Apex Emocional',
    hz432: 288.32,
    hz440: 293.66,
    centsDelta: '-31.77 ¢',
    physicalNote: {
      pt: 'Meio-tom acima da quinta; gera a mordida trágica inconfundível de Belentani.',
      es: 'Semitono sobre la quinta; genera la mordida trágica inconfundible del canon.',
      en: 'Half-step inflection above the fifth; creates the unmistakable tragic bite.',
      ca: 'Semitò sobre la quinta; genera la mossegada tràgica inconfusible del cànon.',
    },
  },
  {
    id: 'hr-07',
    motifKeyIndex: 7,
    degree: '8va (F#4)',
    noteName: 'F#4',
    role: 'Coroa OMEGA',
    hz432: 363.26,
    hz440: 369.99,
    centsDelta: '-31.77 ¢',
    physicalNote: {
      pt: 'Salto de oitava que abre o horizonte no fecho de Redenção e OMEGA_CLEAN.',
      es: 'Salto de octava que abre el cielo luminoso al cierre de Redención y OMEGA_CLEAN.',
      en: 'Upper octave leap that blows open the skyline across Redemption and OMEGA_CLEAN.',
      ca: 'Salt d’octava que obre el cel lluminós al tancament de Redempció i OMEGA_CLEAN.',
    },
  },
]
