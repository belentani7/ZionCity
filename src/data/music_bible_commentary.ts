import type { LocalizedText } from './belentani'

export interface MusicBibleCommentary {
  ruleId: string
  keyNoteIndex: number
  ratioTag: string
  studioPractice: LocalizedText
  philosophicalCommentary: LocalizedText
}

export interface KeplerOrbitAxiom {
  code: string
  inclinationRange: string
  title: LocalizedText
  lawNote: LocalizedText
}

export const MUSIC_BIBLE_COMMENTARIES: Record<string, MusicBibleCommentary> = {
  tuning: {
    ruleId: 'tuning',
    keyNoteIndex: 4,
    ratioTag: '432 ÷ 2 = 216 · ÷ 8 = 54 Hz',
    studioPractice: {
      pt: 'Alterna entre 432 Hz e 440 Hz no painel sonoro acima durante uma nota sustentada em F#3; observa como a pressão nos ossos do peito relaxa e ganha largura sem aumentar o volume.',
      es: 'Alterna entre 432 Hz y 440 Hz en el estudio superior sobre una nota larga en Fa#3; observa cómo la presión en el pecho descansa y ensancha sin subir un solo decibelio.',
      en: 'Toggle live between 432 Hz and 440 Hz inside the upper studio while holding F#3; feel chest resonance broaden cleanly without adding a single decibel.',
      ca: 'Alterna entre 432 Hz i 440 Hz a l’estudi superior sobre una nota llarga en Fa#3; observa com la pressió al pit descansa i s’eixampla sense apujar un sol decibel.',
    },
    philosophicalCommentary: {
      pt: 'Baixar oito hertz não é misticismo decorativo nem fuga da técnica: é devolver à voz humana uma cama onde os harmónicos graves conversam em inteiros exatos em vez de forçar tensão metálica industrial.',
      es: 'Bajar ocho hercios no es superstición blanda ni capricho místico: es devolver a la voz un lecho grave donde los submúltiplos conversan en números enteros sin crispación de fábrica.',
      en: 'Dropping eight hertz is neither soft superstition nor mystical flight: it returns vocal cords to a low floor where sub-harmonics lock in clean integers free of industrial edge.',
      ca: 'Baixar vuit hertzs no és superstició tova ni caprici místic: és retornar a la veu un llit greu on els submúltiples conversen en nombres enters sense crispació de fàbrica.',
    },
  },
  motif: {
    ruleId: 'motif',
    keyNoteIndex: 0,
    ratioTag: '5 · ♭6 · 5 · 4 · ♭3 · 2 · 1',
    studioPractice: {
      pt: 'Toca primeiro a quinta (C#4), sobe meio tom ao sexto grau menor (D4) e desce passo a passo até F#3 sem saltar nenhuma nota de passagem.',
      es: 'Golpea primero la quinta justa (Do#4), sube medio tono al sexto grado menor (Re4) y desciende peldaño a peldaño hasta Fa#3 sin omitir nota de enlace.',
      en: 'Strike the clean fifth (C#4), bend a half step onto flat-six (D4), then step straight down bar by bar to F#3 leaving out no passing degree.',
      ca: 'Colpeja primer la quinta justa (Do#4), puja mig to al sisè grau menor (Re4) i baixa esglaó a esglaó fins a Fa#3 sense ometre cap nota d’enllaç.',
    },
    philosophicalCommentary: {
      pt: 'A pequena subida do grau 5 para o grau ♭6 cria o espasmo exato de dor lúcida antes da descida inevitável à tónica — uma arquitetura emocional reconhecível em dois segundos tanto no samba lento como no batidão.',
      es: 'Esa breve subida del grado 5 al grado ♭6 dibuja el espasmo exacto de lucidez amarga antes del descenso inevitable a tónica: una firma melódica reconocible en dos segundos desde el batidão hasta la balada.',
      en: 'That fleeting lift from 5 up to ♭6 carves the sharp intake of lucid grief ahead of an unavoidable descent home—an emotional watermark recognized inside two seconds across styles.',
      ca: 'Aquesta breu pujada del grau 5 al grau ♭6 dibuixa l’espasme exacte de lucidesa amarga abans del descens inevitable a tònica: una signatura melòdica reconeixible en dos segons.',
    },
  },
  octave: {
    ruleId: 'octave',
    keyNoteIndex: 7,
    ratioTag: '181.63 Hz → 363.26 Hz (2:1)',
    studioPractice: {
      pt: 'Após completar a descida melódica, salta subitamente da raiz grave F#3 para a oitava superior F#4 para experimentar a libertação do anel OMEGA.',
      es: 'Tras concluir la caída completa hacia la raíz F#3, salta de golpe a la octava superior F#4 para abrir el horizonte de la corona OMEGA.',
      en: 'After completing the full downward staircase onto root F#3, jump abruptly to upper octave F#4 to hear the OMEGA crown burst open.',
      ca: 'Després de concloure la caiguda completa cap a l’arrel F#3, salta de cop a l’octava superior F#4 per obrir l’horitzó de la corona OMEGA.',
    },
    philosophicalCommentary: {
      pt: 'Sem o salto final de oitava a melancolia ficaria presa em círculo fechado. O intervalo 2:1 não nega a gravidade da queda — prova que o mesmo ferro pode erguer-se sobre si próprio.',
      es: 'Sin el salto de octava la melancolía quedaría prisionera en bucle estéril. La razón 2:1 no niega el peso de la caída: prueba que el mismo acero sabe elevarse sobre su propio filo.',
      en: 'Without the octave leap, melancholy circles endlessly inside its own cellar. Ratio 2:1 never denies the fall’s weight—it proves identical steel rises above itself.',
      ca: 'Sense el salt d’octava la malenconia quedaria presonera en bucle estèril. La raó 2:1 no nega el pes de la caiguda: prova que el mateix acer sap elevar-se sobre el seu propi tall.',
    },
  },
  pulse: {
    ruleId: 'pulse',
    keyNoteIndex: 6,
    ratioTag: '132 BPM ↔ 54 Hz Impulse',
    studioPractice: {
      pt: 'Isola as pistas Rhythm e Sub simultaneamente no Estúdio para ouvir como o ataque seco da caixa nunca colide com a cauda gravitacional do sub-baixo.',
      es: 'Aísla únicamente Rhythm y Sub en el Estudio superior para comprobar cómo el golpe seco de caja jamás aplasta la cola onda del subgrave.',
      en: 'Solo Rhythm alongside Sub stems upstairs to hear how dry percussive snare punch never clouds heavy low gravitational bloom.',
      ca: 'Aïlla únicament Rhythm i Sub a l’Estudi superior per comprovar com el cop eixut de caixa mai aixafa la cua ona del subgreu.',
    },
    philosophicalCommentary: {
      pt: 'A engenharia entre o funk de São Paulo e o pop escuro europeu mora no espaço limpo entre golpes: silêncio cirúrgico de trinta milissegundos faz cada impacto soar duas vezes maior.',
      es: 'La ingeniería exacta entre batidão paulistano y club oscuro europeo vive en el aire limpio entre impactos: treinta milisegundos de silencio quirúrgico duplican la fuerza de cada golpe.',
      en: 'Precision between São Paulo batidão and cold dark-pop lives inside clean gaps between hits: thirty surgical milliseconds of rest double the punch of every strike.',
      ca: 'L’enginyeria exacta entre batidão paulistà i club fosc europeu viu a l’aire net entre impactes: trenta mil·lisegons de silenci quirúrgic dupliquen la força de cada cop.',
    },
  },
}

export const KEPLER_ORBITAL_LAWS: KeplerOrbitAxiom[] = [
  {
    code: 'LAW · I · RETROGRADE STREAM',
    inclinationRange: '12° – 28° OPPOSING SPIN',
    title: {
      pt: 'Contra-corrente como método de fidelidade',
      es: 'Corriente retrógrada como método de fidelidad',
      en: 'Retrograde stream as allegiance method',
      ca: 'Corrent retrògrad com a mètode de fidelitat',
    },
    lawNote: {
      pt: 'O fluxo retrógrado das 200 mil estrelas existe para lembrar que fidelidade artística é girar segundo a própria gravidade mesmo contra a inércia da moda.',
      es: 'La corriente retrógrada de las doscientas mil estrellas recuerda que la lealtad artística consiste en girar fiel al propio centro frente al rebaño.',
      en: 'Retrograde drift across two hundred thousand stars remembers artistic loyalty means obeying true internal gravity regardless of crowd drift.',
      ca: 'El corrent retrògrad de les dues-centes mil estrelles recorda que la lleialtat artística consisteix a girar fidel al propi centre enfront del ramat.',
    },
  },
  {
    code: 'LAW · II · KINTSUGI TENSION',
    inclinationRange: 'VORONOI SEAM 24K',
    title: {
      pt: 'Fissuras seladas conduzem luz mais depressa',
      es: 'Las grietas selladas conducen antes la luz',
      en: 'Sealed fractures conduct light faster',
      ca: 'Les esquerdes segellades condueixen abans la llum',
    },
    lawNote: {
      pt: 'Nos shaders de Belentani o vidro partido nunca é disfarçado: as veias douradas das fraturas funcionam como guias óticas principais da cena inteira.',
      es: 'En los shaders del universo la fractura jamás se oculta con maquillaje: las vetas áureas de la rotura actúan como fibra óptica central de la cámara.',
      en: 'In universe shaders fracture is never cosmetically smeared over: 24k solder seams serve as primary optical waveguides across the dome.',
      ca: 'Als shaders de l’univers la fractura mai s’oculta amb maquillatge: les vetes àuries del trencament actuen com a fibra òptica central de la cambra.',
    },
  },
  {
    code: 'LAW · III · PENTADA LOCK',
    inclinationRange: '5 SIGNATURES × 10 STATIONS',
    title: {
      pt: 'Nenhuma voz completa o círculo sozinha',
      es: 'Ninguna voz cierra la órbita en solitario',
      en: 'No single voice seals orbit alone',
      ca: 'Cap veu no tanca l’òrbita en solitari',
    },
    lawNote: {
      pt: 'Pedro guarda o peso, Marcos o registo, Santos a frequência, Belentani o crisol e Human a testemunha. Só quando os cinco assentam abre-se OMEGA_CLEAN.',
      es: 'Pedro custodia el peso, Marcos la memoria, Santos la antena, Belentani el crisol y Human el testigo. Solo al alinear los cinco despierta OMEGA_CLEAN.',
      en: 'Pedro holds weight, Marcos ledger, Santos antenna, Belentani crucible, Human witness. Only when all five lock does OMEGA_CLEAN wake.',
      ca: 'Pedro custodia el pes, Marcos la memòria, Santos l’antena, Belentani el gresol i Human el testimoni. Només en alinear els cinc desperta OMEGA_CLEAN.',
    },
  },
]
