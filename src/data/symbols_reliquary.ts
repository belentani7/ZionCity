import type { LocalizedText } from './belentani'

export interface SymbolReliquaryDossier {
  id: string
  provenance: string
  materialFormula: string
  ritualUsage: LocalizedText
  archiveExcerpt: LocalizedText
}

export const SYMBOL_RELIQUARY_LORE: Record<string, SymbolReliquaryDossier> = {
  key: {
    id: 'key',
    provenance: 'São Paulo ↔ El Prat · Timestamp 04:42',
    materialFormula: 'Aged Cast Brass · Roughness 0.28 · 432 Hz Latch Transient',
    ritualUsage: {
      pt: 'Representa o instante em que a perda aparente de controlo revela que a soberania nunca dependeu de um objeto exterior.',
      es: 'Simboliza el segundo exacto en que perder la custodia material revela que la soberanía verdadera jamás dependió del hierro externo.',
      en: 'Marks the split second where losing material custody exposes that true sovereignty never rested inside external brass.',
      ca: 'Simbolitza el segon exacte en què perdre la custòdia material revela que la sobirania veritable mai no va dependre del ferro extern.',
    },
    archiveExcerpt: {
      pt: '«Quem leva a chave na madrugada apenas destranca o reator que dormia sob os teus pés.»',
      es: '«Quien roba la llave de madrugada únicamente despierta el reactor que dormía bajo tu suelo.»',
      en: '“Whoever pockets the key at 04:42 merely wakes the reactor sleeping beneath your floorboards.”',
      ca: '«Qui roba la clau de matinada únicament desperta el reactor que dormia sota el teu terra.»',
    },
  },
  kiss: {
    id: 'kiss',
    provenance: 'Barcelona Invierno · F#m → Dm9 Gravity Drop',
    materialFormula: 'Blood Crimson Neon · 54.00 Hz Sub-Harmonic Lock',
    ritualUsage: {
      pt: 'Marca física deixada por uma promessa dita com sinceridade absoluta antes de descobrir o limite das próprias forças.',
      es: 'Huella térmica de un juramento pronunciado con fe ciega antes de medir la fuerza real para sostenerlo en invierno.',
      en: 'Thermal imprint of a vow spoken in full faith ahead of discovering one’s true strength to bear winter.',
      ca: 'Empremta tèrmica d’un jurament pronunciat amb fe cega abans de mesurar la força real per sostenir-lo a l’hivern.',
    },
    archiveExcerpt: {
      pt: '«O beijo suspenso na janela transforma a dívida num acorde que recusa esquecimento.»',
      es: '«El beso suspendido sobre el cristal vuelve la deuda una armonía inmune al olvido.»',
      en: '“A kiss hovering across frozen glass turns emotional debt into harmony immune to amnesia.”',
      ca: '«El petó suspès sobre el vidre torna el deute una harmonia immune a l’oblit.»',
    },
  },
  mirror: {
    id: 'mirror',
    provenance: 'Voronoi Act II Chamber · 28-Cell Crimson Fracture',
    materialFormula: 'Specular Obsidian + IOR 1.56 Ruby Glass',
    ritualUsage: {
      pt: 'Cinco placas partidas em órbita recusam devolver uma fachada dócil — cada face mostra o ângulo exato onde a mentira cedeu.',
      es: 'Cinco hojas partidas en órbita rechazan devolver una imagen edulcorada: cada cara expone el ángulo exacto del corte.',
      en: 'Five fractured blades refuse comforting distortion: each face reflects the exact angle where illusion split.',
      ca: 'Cinc fulles partides en òrbita rebutgen tornar una imatge edulcorada: cada cara exposa l’angle exacte del tall.',
    },
    archiveExcerpt: {
      pt: '«Só quem aceita mirar o reflexo dividido constrói algo que não quebra com o vento.»',
      es: '«Solo quien sostiene la mirada ante el cristal dividido forja arquitectura que resiste el vendaval.»',
      en: '“Only someone willing to face fractured glass builds forms capable of outlasting the gale.”',
      ca: '«Només qui sosté la mirada davant el vidre dividit forja arquitectura que resisteix el vendaval.»',
    },
  },
  'red-glass': {
    id: 'red-glass',
    provenance: 'Soberano Forge · 512×512 Procedural PBR Kernel',
    materialFormula: 'Voronoi Red Glass (M03) × Warped 24k Damascus Gold (M01)',
    ritualUsage: {
      pt: 'Equilibra 75% de obsidiana silenciosa, 15% de ouro 24k e 10% de brilho carmesim refrativo para evitar qualquer excesso barato.',
      es: 'Gobierna la proporción sagrada: 75% vacío de obsidiana, 15% oro de ley y 10% incandescencia carmesí pura.',
      en: 'Enforces the sacred balance: 75% obsidian stillness, 15% 24k alloy, 10% glowing crimson refraction.',
      ca: 'Governa la proporció sagrada: 75% buit d’obsidiana, 15% or de llei i 10% incandescència carmesí pura.',
    },
    archiveExcerpt: {
      pt: '«A luz vermelha dentro da obsidiana mede a temperatura exata do que sobreviveu ao fogo.»',
      es: '«La luz roja atravesando obsidiana mide la temperatura exacta de cuanto sobrevivió limpio al crisol.»',
      en: '“Crimson light threading obsidian measures the exact heat of everything surviving the crucible.”',
      ca: '«La llum vermella travessant obsidiana mesura la temperatura exacta del que va sobreviure net al gresol.»',
    },
  },
  omega: {
    id: 'omega',
    provenance: 'Station X Zenith · 138.98 MHz / 432 Hz',
    materialFormula: 'Gold Filigree Astrolabe · 4-Stem Phase Lock',
    ritualUsage: {
      pt: 'Fecha o circuito das cinco assinaturas e converte a cicatriz inteira numa constelação aberta para o viajante.',
      es: 'Cierra el circuito completo de la Pentada y transforma la travesía entera en brújula luminosa fuera de pantalla.',
      en: 'Closes the full Pentada circuit, transforming the whole crossing into an open compass past the glass screen.',
      ca: 'Tanca el circuit complet de la Pentada i transforma tota la travessia en brúixola lluminosa fora de pantalla.',
    },
    archiveExcerpt: {
      pt: '«Not a human being — human becoming. O circuito fecha apenas para te lançar mais longe.»',
      es: '«Not a human being — human becoming. El circuito cierra únicamente para abrir un cielo mayor.»',
      en: '“Not a human being—human becoming. The circuit closes solely to launch an open sky ahead.”',
      ca: '«Not a human being — human becoming. El circuit tanca únicament per obrir un cel major.»',
    },
  },
}
