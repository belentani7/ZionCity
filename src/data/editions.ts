import type { EditionId, Lang } from '../state/universe'

export interface EditionSpec {
  id: EditionId
  code: string
  year: string
  names: Record<Lang, string>
  subtitles: Record<Lang, string>
  accent: string
}

export const ANTES_DE_TUDO_MP3_URL = '/assets/aistudio/Antes_de_tudo_6c2a7d67.mp3'
export const ZION_ORIGINAL_HTML_URL = '/assets/aistudio/BELENTANI_ZION_OUTTA_SPACE_e60e39ec.html'
export const NOIACORE_LABS_HTML_URL = '/assets/noiacore_labs.html'

export const RECOVERED_EDITIONS: EditionSpec[] = [
  {
    id: 'omega_blood',
    code: '01',
    year: 'OMEGA MAX',
    accent: '#ff0024',
    names: {
      es: 'GALAXIA OMEGA · Sangre & Abismo',
      pt: 'GALÁXIA OMEGA · Sangue & Abismo',
      en: 'OMEGA GALAXY · Blood & Abyss',
      ca: 'GALÀXIA OMEGA · Sang & Abisme',
    },
    subtitles: {
      es: 'Rojo sangre arterial + negro profundo, Iris Zion articulado y 72 santuarios grecorromanos.',
      pt: 'Vermelho sangue arterial + preto profundo, Íris Zion articulado e 72 santuários greco-romanos.',
      en: 'Arterial blood red + pitch black void, articulated Zion Iris and 72 Greco-Roman sanctuaries.',
      ca: 'Vermell sang arterial + negre profund, Iris Zion articulat i 72 santuaris grecoromans.',
    },
  },
  {
    id: 'zion_original',
    code: '02',
    year: 'EDICIÓN HTML',
    accent: '#ff003c',
    names: {
      es: 'ZION / OUTTA SPACE · Edición Original',
      pt: 'ZION / OUTTA SPACE · Edição Original',
      en: 'ZION / OUTTA SPACE · Original Edition',
      ca: 'ZION / OUTTA SPACE · Edició Original',
    },
    subtitles: {
      es: 'Versión interactiva original con salto Warp, Diamante Brillante, Llave Dorada y Máquina Viviente.',
      pt: 'Versão interativa original com salto Warp, Diamante Brilhante, Chave Dourada e Máquina Viva.',
      en: 'Recovered standalone HTML edition with Warp jump, Brilliant Diamond, Golden Key & Living Machine.',
      ca: 'Versió interactiva original amb salt Warp, Diamant Brillant, Clau Daurada i Màquina Viva.',
    },
  },
  {
    id: 'chronicle_scroll',
    code: '03',
    year: 'CRÓNICA I–IV',
    accent: '#ff243d',
    names: {
      es: 'CRÓNICA SCROLL · Actos I–IV',
      pt: 'CRÓNICA SCROLL · Atos I–IV',
      en: 'SCROLL CHRONICLE · Acts I–IV',
      ca: 'CRÒNICA SCROLL · Actes I–IV',
    },
    subtitles: {
      es: 'Versión editorial inmersiva con navegación HUD superior, Actos I–IV, Estudio 432 Hz y Epístolas.',
      pt: 'Versão editorial imersiva com barra superior, Atos I–IV, Estúdio 432 Hz e Epístolas.',
      en: 'Immersive scrollable narrative edition over the live galaxy with Acts I–IV, 432 Hz Studio & Epistles.',
      ca: 'Versió editorial immersiva amb barra superior, Actes I–IV, Estudi 432 Hz i Epístoles.',
    },
  },
  {
    id: 'omega_rose',
    code: '04',
    year: 'SANTUARIOS ROSA',
    accent: '#ff529e',
    names: {
      es: 'SANTUARIOS ROSA · Zion Cuarzo',
      pt: 'SANTUÁRIOS ROSA · Zion Quartzo',
      en: 'ROSE SANCTUARIES · Zion Quartz',
      ca: 'SANTUARIS ROSA · Zion Quars',
    },
    subtitles: {
      es: 'Versión rosa cuarzo & obsidiana con columnatas corintias luminosas sobre las 72 ciudades.',
      pt: 'Versão quartzo rosa & obsidiana com colunatas coríntias luminosas nas 72 cidades.',
      en: 'Recovered rose-quartz obsidian marble edition with glowing Corinthian colonnades across 72 cities.',
      ca: 'Versió quars rosa & obsidiana amb columnates corínties lluminoses a les 72 ciutats.',
    },
  },
  {
    id: 'starfield_2d',
    code: '05',
    year: 'MODO 2D',
    accent: '#cc0022',
    names: {
      es: 'ESTELAR 2D · Clásico Ligero',
      pt: 'ESTELAR 2D · Clássico Leve',
      en: '2D STARFIELD · Classic Light',
      ca: 'ESTEL·LAR 2D · Clàssic Lleuger',
    },
    subtitles: {
      es: 'Renderizado estelar 2D minimalista de alto contraste y bajo consumo.',
      pt: 'Renderização estelar 2D minimalista de alto contraste e baixo consumo.',
      en: 'Minimalist high-contrast 2D starfield fallback mode.',
      ca: 'Renderització estel·lar 2D minimalista d’alt contrast i baix consum.',
    },
  },
  {
    id: 'noiacore_labs',
    code: '06',
    year: 'HTML/CSS/JS',
    accent: '#ff0024',
    names: {
      es: 'NOIACORE LABS · System-1 Console',
      pt: 'NOIACORE LABS · Console System-1',
      en: 'NOIACORE LABS · System-1 Console',
      ca: 'NOIACORE LABS · Consola System-1',
    },
    subtitles: {
      es: 'Edición autónoma con red neuronal canvas, emulador POST /v1/systemone, sinte 432 Hz y terminal de lore.',
      pt: 'Edição autónoma com rede neural canvas, emulador POST /v1/systemone, synth 432 Hz e terminal de lore.',
      en: 'Standalone HTML/CSS/JS cyber-lab with neural canvas, offline System-1 router, 432 Hz synth & lore terminal.',
      ca: 'Edició autònoma amb xarxa neuronal canvas, emulador System-1, sinte 432 Hz i terminal de lore.',
    },
  },
]
