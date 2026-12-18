import type { LocalizedText } from './belentani'
import type { PaletteId } from '../state/universe'
import { CHRONICLE_ACTS_1_2 } from './chronicles_acts_1_2'
import { CHRONICLE_ACTS_3_4 } from './chronicles_acts_3_4'
import { EXTRA_SCENES_BY_ACT } from './chronicles_acts_extended'
import { SCENE_SECOND_MOVEMENTS_A } from './chronicles_prose_expansion'
import { SCENE_SECOND_MOVEMENTS_B } from './chronicles_prose_expansion_b'
import { SCENE_COUNTERPOINT_DIALOGUE } from './chronicles_dialogues_deep'
import { SCENE_OPENING_MOVEMENTS } from './chronicles_opening_movements'

const SCENE_SECOND_MOVEMENTS = {
  ...SCENE_SECOND_MOVEMENTS_A,
  ...SCENE_SECOND_MOVEMENTS_B,
}

export interface DialogueTurn {
  speaker: string
  color: string
  line: LocalizedText
}

export interface ChronicleScene {
  id: string
  indexLabel: string
  timestamp: string
  location: string
  title: LocalizedText
  paragraphs: LocalizedText[]
  dialogue: DialogueTurn[]
  marginNote: LocalizedText
  sonicCue: string
  verseCoda?: LocalizedText
}

export interface ChronicleChoiceOption {
  id: string
  title: LocalizedText
  stance: LocalizedText
  resonance: LocalizedText
  warpPalette: PaletteId
}

export interface ChronicleAct {
  actIndex: number
  id: string
  code: string
  tone: 'signal' | 'judas' | 'divida' | 'redemption'
  kicker: LocalizedText
  title: LocalizedText
  subtitle: LocalizedText
  coordinates: string
  frequencyHz: string
  epigraph: LocalizedText
  epigraphCite: string
  scenes: ChronicleScene[]
  choicePrompt: LocalizedText
  choices: ChronicleChoiceOption[]
}

export interface EpilogueVerdict {
  id: string
  title: LocalizedText
  manifesto: LocalizedText
  closingAxiom: LocalizedText
}

export const CHRONICLE_ACTS: ChronicleAct[] = [...CHRONICLE_ACTS_1_2, ...CHRONICLE_ACTS_3_4].map(
  (act) => ({
    ...act,
    scenes: [...act.scenes, ...(EXTRA_SCENES_BY_ACT[act.actIndex] || [])].map((scene) => {
      const extOpen = SCENE_OPENING_MOVEMENTS[scene.id]
      const extClose = SCENE_SECOND_MOVEMENTS[scene.id]
      const extraDialogue = SCENE_COUNTERPOINT_DIALOGUE[scene.id] || []
      const mergedParagraphs = [
        ...(extOpen ? [extOpen.openingProse] : []),
        ...scene.paragraphs,
        ...(extClose ? [extClose.closingProse] : []),
      ]
      return {
        ...scene,
        paragraphs: mergedParagraphs,
        dialogue: [...scene.dialogue, ...extraDialogue],
        verseCoda: extClose?.verseCoda ?? scene.verseCoda,
      }
    }),
  })
)

export const EPILOGUE_VERDICTS: Record<string, EpilogueVerdict> = {
  sovereign: {
    id: 'sovereign',
    title: {
      pt: 'Veredicto I · Arquitecto de Ouro Fundido',
      es: 'Veredicto I · Arquitecto de Oro Fundido',
      en: 'Verdict I · Architect of Molten Gold',
      ca: 'Veredicte I · Arquitecte d’Or Fos',
    },
    manifesto: {
      pt: 'Atravessaste os quatro atos sem pedir perdão nem esconder as rachaduras. Cada golpe tornou-se geometria; cada dívida não paga converteu-se em massa gravitacional para sustentar a tua própria órbita. O núcleo OMEGA reconhece a tua assinatura como soberana.',
      es: 'Atravesaste los cuatro actos sin pedir indulgencia ni ocultar las grietas. Cada fractura se ha compilado en geometría; cada deuda impagada se ha vuelto masa gravitacional para sostener tu propia órbita. El núcleo OMEGA sella tu firma como soberana.',
      en: 'You crossed all four acts neither begging indulgence nor hiding the fractures. Every blow compiled into geometry; every unpaid emotional debt became gravitational mass sustaining your own orbit. The OMEGA core seals your signature as sovereign.',
      ca: 'Vas travessar els quatre actes sense demanar indulgència ni amagar les esquerdes. Cada fractura s’ha compilat en geometria; cada deute impagat ha esdevingut massa gravitacional per sostenir la teva pròpia òrbita. El nucli OMEGA segella la teva signatura com a sobirana.',
    },
    closingAxiom: {
      pt: '«Nada do que ardeu foi em vão quando o metal aprende a lembrar.»',
      es: '«Nada de lo que ardió fue en vano cuando el metal aprende a recordar.»',
      en: '«Nothing that burned was in vain once the metal learns how to remember.»',
      ca: '«Res del que va cremar va ser en va quan el metall aprèn a recordar.»',
    },
  },
  witness: {
    id: 'witness',
    title: {
      pt: 'Veredicto II · Testemunha da Frequência 138.98',
      es: 'Veredicto II · Testigo de la Frecuencia 138.98',
      en: 'Verdict II · Witness of Frequency 138.98',
      ca: 'Veredicte II · Testimoni de la Freqüència 138.98',
    },
    manifesto: {
      pt: 'Escolheste escutar onde outros apenas reagiram ao ruído. Mantiveste a chave na palma da mão tempo suficiente para compreender que o roubo não era perda, mas revelação. A antena de Santos permanece aberta para a tua próxima transmissão.',
      es: 'Elegiste escuchar donde otros solo reaccionaron al estruendo. Sostuviste la llave en la palma el tiempo necesario para entender que el robo no era pérdida, sino revelación. La antena de Santos permanece abierta para tu próxima emisión.',
      en: 'You chose to listen where others merely reacted to the noise. You held the key in your palm long enough to understand that theft was not loss, but revelation. Santos’s antenna stays open for your next broadcast.',
      ca: 'Vas triar escoltar allà on d’altres només van reaccionar al soroll. Vas sostenir la clau al palmell el temps just per comprendre que el robatori no era pèrdua, sinó revelació. L’antena de Santos resta oberta per a la teva propera emissió.',
    },
    closingAxiom: {
      pt: '«Quem sustenta o silêncio descobre que a música já estava escrita no vidro.»',
      es: '«Quien sostiene el silencio descubre que la música ya estaba grabada en el cristal.»',
      en: '«Whoever endures the silence discovers the music was already etched inside the glass.»',
      ca: '«Qui sosté el silenci descobreix que la música ja era gravada dins el vidre.»',
    },
  },
  alchemist: {
    id: 'alchemist',
    title: {
      pt: 'Veredicto III · Síntese OMEGA_CLEAN',
      es: 'Veredicto III · Síntesis OMEGA_CLEAN',
      en: 'Verdict III · OMEGA_CLEAN Synthesis',
      ca: 'Veredicte III · Síntesi OMEGA_CLEAN',
    },
    manifesto: {
      pt: 'Equilibraste aço e compaixão, batidão e liturgia, São Paulo e Barcelona. Não apagas a cicatriz: transformas a sua tensão em 432 Hz puros. O teu arquivo já não pertence ao passado — compila o que vem a seguir.',
      es: 'Equilibraste acero y compasión, batidão y liturgia, São Paulo y Barcelona. No borras la cicatriz: conviertes su tensión en 432 Hz puros. Tu archivo ya no pertenece al pasado: compila lo que viene después.',
      en: 'You balanced steel and mercy, batidão and liturgy, São Paulo and Barcelona. You do not erase the scar: you tune its tension into pure 432 Hz. Your file no longer belongs to the past — it compiles what comes next.',
      ca: 'Vas equilibrar acer i compassió, batidão i litúrgia, São Paulo i Barcelona. No esborres la cicatriu: converteixes la seva tensió en 432 Hz purs. El teu arxiu ja no pertany al passat: compila allò que ve després.',
    },
    closingAxiom: {
      pt: '«Not a human being — human becoming.»',
      es: '«Not a human being — human becoming.»',
      en: '«Not a human being — human becoming.»',
      ca: '«Not a human being — human becoming.»',
    },
  },
}

export function resolveEpilogueVerdict(choices: Record<string, string>): EpilogueVerdict {
  const vals = Object.values(choices)
  if (vals.length === 0) return EPILOGUE_VERDICTS.alchemist
  const compileCount = vals.filter((v) => v.includes('compile') || v.includes('transmute') || v.includes('ignite')).length
  const listenCount = vals.filter((v) => v.includes('listen') || v.includes('custody') || v.includes('hold')).length
  if (compileCount >= 3) return EPILOGUE_VERDICTS.sovereign
  if (listenCount >= 3) return EPILOGUE_VERDICTS.witness
  return EPILOGUE_VERDICTS.alchemist
}
