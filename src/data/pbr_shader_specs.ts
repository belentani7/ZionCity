import type { LocalizedText } from './belentani'
import type { PaletteId } from '../state/universe'

export interface PbrShaderSpec {
  id: string
  code: string
  resolution: string
  palette: PaletteId
  curl: number
  speed: number
  bloom: number
  aberration: number
  materialName: LocalizedText
  shaderNote: LocalizedText
}

export const PBR_SHADER_SPECS: PbrShaderSpec[] = [
  {
    id: 'damascus-gold',
    code: 'MAP · 01',
    resolution: '512 × 512',
    palette: 'divida',
    curl: 0.95,
    speed: 0.72,
    bloom: 1.55,
    aberration: 0.001,
    materialName: {
      pt: 'Aço Damasco & Ouro 24K',
      es: 'Acero Damasco y Oro 24K',
      en: 'Damascus Gold 24K',
      ca: 'Acer Damasc i Or 24K',
    },
    shaderNote: {
      pt: 'Dobra procedural multi-oitava com iridescência quente e brilho metálico 0.94.',
      es: 'Pliegue procedural multioctava con metalicidad 0.94 y reflejo de fragua limpia.',
      en: 'Multi-octave procedural fold at 0.94 metalness with warm specular gleam.',
      ca: 'Plec procedural multioctava amb metal·licitat 0.94 i reflex de farga neta.',
    },
  },
  {
    id: 'voronoi-ruby',
    code: 'MAP · 02',
    resolution: '28 SEEDS',
    palette: 'judas',
    curl: 1.85,
    speed: 1.32,
    bloom: 1.72,
    aberration: 0.0034,
    materialName: {
      pt: 'Vidro Vermelho Voronoi',
      es: 'Cristal Carmesí Voronoi',
      en: 'Voronoi Red Glass',
      ca: 'Cristall Carmesí Voronoi',
    },
    shaderNote: {
      pt: 'Vinte e oito sementes toroidais sem costura com juntas fresnel carmesim.',
      es: 'Veintiocho celdas toroidales continuas con costura carmesí en borde Fresnel.',
      en: 'Twenty-eight seamless toroidal fracture cells catching sharp crimson Fresnel fire.',
      ca: 'Vint-i-vuit cel·les toroidals contínues amb costura carmesí en vora Fresnel.',
    },
  },
  {
    id: 'brushed-chrome',
    code: 'MAP · 03',
    resolution: 'ANISO 512',
    palette: 'signal',
    curl: 0.65,
    speed: 0.9,
    bloom: 1.25,
    aberration: 0.0014,
    materialName: {
      pt: 'Cromo Escovado Radial',
      es: 'Cromo Cepillado Radial',
      en: 'Brushed Chrome Astrolabe',
      ca: 'Crom Raspallat Radial',
    },
    shaderNote: {
      pt: 'Grão anisotrópico radial com resposta seca de precisão cirúrgica.',
      es: 'Grano anisotrópico circular con respuesta limpia de precisión instrumental.',
      en: 'Radial anisotropic lathe grain tuned for surgical optical sheen.',
      ca: 'Gra anisotròpic circular amb resposta neta de precisió instrumental.',
    },
  },
  {
    id: 'caustic-floor',
    code: 'GLSL · 04',
    resolution: 'RAY CAUSTIC',
    palette: 'omega',
    curl: 0.55,
    speed: 0.85,
    bloom: 1.88,
    aberration: 0.0005,
    materialName: {
      pt: 'Solo Cáustico & OMEGA',
      es: 'Suelo Cáustico OMEGA',
      en: 'Omega Caustic Floor',
      ca: 'Terra Càustic OMEGA',
    },
    shaderNote: {
      pt: 'Ondas estacionárias a 432 Hz refletindo ouro líquido e ciano polar.',
      es: 'Ondas estacionarias a 432 Hz reflejando oro fundido y horizonte cian polar.',
      en: 'Standing 432 Hz light waves reflecting molten gold against polar cyan.',
      ca: 'Ones estacionàries a 432 Hz reflectint or fos i horitzó cian polar.',
    },
  },
]
