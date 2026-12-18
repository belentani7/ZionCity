import type { LocalizedText } from './belentani'

export interface GalaxyTransmission {
  id: string
  epoch: string
  radioLog: LocalizedText
}

export const GALAXY_TRANSMISSIONS_A: GalaxyTransmission[] = [
  {
    id: 'pedro-01',
    epoch: 'LOG 01 · SP 03:18',
    radioLog: {
      pt: 'Chuva mansa no vidro da Avenida Paulista. Guardei a fita seca dentro do casaco antes de atravessar a rua.',
      es: 'Llovizna lenta contra los ventanales de la Paulista. Protegí la bobina bajo el abrigo antes de cruzar.',
      en: 'Slow drizzle streaking Paulista windows. I tucked the dry reel beneath my coat before stepping out.',
      ca: 'Pluja fina contra els finestrals de la Paulista. Vaig protegir la bobina sota l’abric abans de travessar.',
    },
  },
  {
    id: 'pedro-02',
    epoch: 'LOG 02 · WEIGHT +0.4G',
    radioLog: {
      pt: 'A moeda partida ainda pesa mais do que todo o equipamento de metal na mochila.',
      es: 'La moneda partida pesa más en la palma que todo el chasis de acero del estudio.',
      en: 'The split coin still weighs heavier inside my palm than the entire steel studio rack.',
      ca: 'La moneda partida pesa més al palmell que tot el xassís d’acer de l’estudi.',
    },
  },
  {
    id: 'pedro-03',
    epoch: 'LOG 03 · 04:42 UTC',
    radioLog: {
      pt: 'Fui à mesa procurar o ferro frio; encontrei apenas o risco limpo onde pousava ontem.',
      es: 'Busqué la llave sobre la mesa oscura y hallé únicamente la marca limpia del polvo desplazado.',
      en: 'I reached for cold brass on dark wood and met only a crisp dust outline.',
      ca: 'Vaig cercar la clau sobre la taula fosca i vaig trobar només la marca neta de la pols desplaçada.',
    },
  },
  {
    id: 'pedro-04',
    epoch: 'LOG 04 · 181.63 HZ',
    radioLog: {
      pt: 'Mantive o grave até as janelas vibrarem em compasso certo. Ninguém derruba uma casa que canta baixo.',
      es: 'Sostuve el F# grave hasta que los cristales vibraron en fase. Nada cae mientras respira el muro.',
      en: 'I held low F# until the windowpanes hummed in phase. Nothing collapses while the wall breathes.',
      ca: 'Vaig sostenir el F# greu fins que els vidres van vibrar en fase. Res no cau mentre respira el mur.',
    },
  },
  {
    id: 'pedro-05',
    epoch: 'LOG 05 · ANEL GOLPEADO',
    radioLog: {
      pt: 'A vitória deixou um corte fundo no ouro, mas a luz entra precisamente pelo corte.',
      es: 'Superar la prueba dejó una muesca honda en el aro; justo por ahí entra la luz viva.',
      en: 'Clearing the ordeal left a deep nick along the gold ring—the exact groove letting light through.',
      ca: 'Superar la prova va deixar una osca fonda a l’anell; just per aquí hi entra la llum viva.',
    },
  },
  {
    id: 'pedro-06',
    epoch: 'LOG 06 · SPLIT PHASE',
    radioLog: {
      pt: 'Dois silêncios à mesma mesa pesam mais do que uma discussão aberta aos gritos.',
      es: 'Dos silencios educados en la misma mesa hieren más hondo que un portazo franco.',
      en: 'Two polite silences seated across the same table cut deeper than an honest slammed door.',
      ca: 'Dos silencis educats a la mateixa taula fereixen més fons que un cop de porta franc.',
    },
  },
  {
    id: 'pedro-07',
    epoch: 'LOG 07 · EL PRAT THRESHOLD',
    radioLog: {
      pt: 'Pousei a mochila no cais húmido e escolhi atravessar sem olhar o bilhete antigo.',
      es: 'Solté el lastre en el andén húmedo y di el paso al otro lado del cristal sin bajar la vista.',
      en: 'Dropped old ballast on the damp platform and stepped through the glass without blinking.',
      ca: 'Vaig deixar anar el llast a l’andana humida i vaig fer el pas a l’altra banda del vidre.',
    },
  },
  {
    id: 'pedro-08',
    epoch: 'LOG 08 · 138.98 LOCK',
    radioLog: {
      pt: 'A rocha aprendeu a emitir ondas de rádio claras sobre as nuvens negras do Mediterrâneo.',
      es: 'La piedra sólida conduce ahora la portadora 138.98 atravesando la borrasca nocturna.',
      en: 'Solid stone now conducts clean 138.98 waves straight through the midnight gale.',
      ca: 'La pedra sòlida condueix ara la portadora 138.98 travessant la borrasca nocturna.',
    },
  },
  {
    id: 'pedro-09',
    epoch: 'LOG 09 · FORGE ARC',
    radioLog: {
      pt: 'Um pulso por segundo abre o arco de fogo limpo. O ferro velho desfaz-se em cinza leve.',
      es: 'Sesenta latidos por minuto abren la fragua: todo hierro muerto se vuelve humo ligero.',
      en: 'Sixty beats a minute unlatch the furnace: dead iron drifts off as pale ash.',
      ca: 'Seixanta batecs per minut obren la farga: tot ferro mort esdevé fum lleuger.',
    },
  },
  {
    id: 'pedro-10',
    epoch: 'LOG 10 · ZENITH',
    radioLog: {
      pt: 'A âncora tornou-se bússola solar de 24 quilates no ponto mais alto do mapa.',
      es: 'El ancla se ha vuelto brújula de 24 quilates en el punto exacto del cenit.',
      en: 'The anchor turned into a 24k compass at orbital zenith.',
      ca: 'L’àncora s’ha tornat brúixola de 24 quirats al punt exacte del zenit.',
    },
  },
  {
    id: 'marcos-01',
    epoch: 'LOG 11 · CADERNO I',
    radioLog: {
      pt: 'Página virgem, tinta seca, cais calmo antes do primeiro acorde.',
      es: 'Folio limpio, pluma cargada y niebla azul esperando el primer verbo exacto.',
      en: 'Blank page, poised nib, cyan mist waiting on the first accurate verb.',
      ca: 'Foli net, ploma carregada i boira blava esperant el primer verb exacte.',
    },
  },
  {
    id: 'marcos-02',
    epoch: 'LOG 12 · MARGEN',
    radioLog: {
      pt: 'Anotei cada promessa quebrada sem adjetivos fáceis para não perder a exatidão da prova.',
      es: 'Registré cada promesa caída sin adjetivos baratos para proteger la memoria del hecho.',
      en: 'I logged every broken vow minus cheap adjectives so memory stays razor clean.',
      ca: 'Vaig registrar cada promesa caiguda sense adjectius barats per protegir la memòria del fet.',
    },
  },
  {
    id: 'marcos-03',
    epoch: 'LOG 13 · PLACA 04:42',
    radioLog: {
      pt: 'A fotografia mostra o contorno vazio onde o objeto descansava — prova mais forte que a presença.',
      es: 'El negativo revela el hueco vacío sobre la repisa: evidencia más nítida que la propia llave.',
      en: 'The plate captures the empty outline on the shelf—sharper evidence than the key itself.',
      ca: 'El negatiu revela el buit sobre el prestatge: evidència més nítida que la pròpia clau.',
    },
  },
  {
    id: 'marcos-04',
    epoch: 'LOG 14 · VERSO VIVO',
    radioLog: {
      pt: 'A prosa entrou no ritmo de 432 Hz até cada frase ter peso de compás musical.',
      es: 'La crónica se dobló al compás de 432 Hz hasta sonar con filo métrico limpio.',
      en: 'Chronicle folded cleanly into 432 Hz meter until prose cut like lyric brass.',
      ca: 'La crònica es va doblegar al compàs de 432 Hz fins a sonar amb tall mètric net.',
    },
  },
  {
    id: 'marcos-05',
    epoch: 'LOG 15 · RASURAS',
    radioLog: {
      pt: 'Mantive as bordas chamuscadas da folha: ninguém confia num manuscrito sem cicatriz.',
      es: 'Conservé intactos los márgenes quemados del folio: la verdad desconfía de borradores inmaculados.',
      en: 'I kept the scorched page margins intact: truth distrusts spotless first drafts.',
      ca: 'Vaig conservar intactes els marges cremats del foli: la veritat desconfia d’esborranys immaculats.',
    },
  },
  {
    id: 'marcos-06',
    epoch: 'LOG 16 · PRISMA',
    radioLog: {
      pt: 'Coloquei as duas versões no prisma até o ângulo morto revelar a primeira fissura.',
      es: 'Encaré las dos coartadas en el prisma hasta que el reflejo delató la grieta inicial.',
      en: 'Set both alibis across the prism until infinity exposed the hairline fracture.',
      ca: 'Vaig encarar les dues coartades al prisma fins que el reflex va delatar l’esquerda inicial.',
    },
  },
  {
    id: 'marcos-07',
    epoch: 'LOG 17 · SINETE 𓋹',
    radioLog: {
      pt: 'Carimbo o glifo de platina no rodapé: hoje o cronista assina em carne e código.',
      es: 'Estampo el sello 𓋹 al pie de página: hoy el cronista entra en escena.',
      en: 'Pressing the 𓋹 signet at the footer: today the chronicler enters stage right.',
      ca: 'Estampo el segell 𓋹 al peu de pàgina: avui el cronista entra en escena.',
    },
  },
  {
    id: 'marcos-08',
    epoch: 'LOG 18 · TELEMETRIA CIANO',
    radioLog: {
      pt: 'Oito feixes cianos atravessam a tormenta com o texto completo encriptado à vista.',
      es: 'Ocho haces cian cruzan la borrasca llevando intacto el despacho entero en 138.98.',
      en: 'Eight cyan beams punch through static carrying the unedited dispatch on 138.98.',
      ca: 'Vuit feixos cian creuen la borrasca portant intacte tot el despatx a 138.98.',
    },
  },
  {
    id: 'marcos-09',
    epoch: 'LOG 19 · CÓDICE ABERTO',
    radioLog: {
      pt: 'Todos os volumes antigos encaixam agora no corredor luminoso frente à coroa.',
      es: 'Todos los diarios dispersos convergen por fin en un solo corredor dorado ante la puerta.',
      en: 'Every scattered volume clicks into one lit hallway right before the golden gate.',
      ca: 'Tots els diaris dispersos convergeixen per fi en un sol corredor daurat davant la porta.',
    },
  },
  {
    id: 'marcos-10',
    epoch: 'LOG 20 · ASTROLÁBIO',
    radioLog: {
      pt: 'Nenhuma lágrima ficou fora da conta; tudo brilha em ouro de vinte e quatro quilates.',
      es: 'Ni una cicatriz quedó fuera del registro: el astrolabio brilla entero en oro líquido.',
      en: 'Not a single scar slipped past record: the whole astrolabe shines in molten gold.',
      ca: 'Ni una cicatriu va quedar fora del registre: l’astrolabi brilla sencer en or líquid.',
    },
  },
  {
    id: 'santos-01',
    epoch: 'LOG 21 · ANTENNA COLD',
    radioLog: {
      pt: 'Cristal piezoelétrico quieto no vale antes do primeiro ataque rítmico.',
      es: 'Cuarzo violeta calibrado sobre la ladera antes de que estalle el primer bombo.',
      en: 'Violet piezo quartz humming cold across the valley before the first drum hits.',
      ca: 'Quars violeta calibrat sobre el vessant abans que esclati el primer bombo.',
    },
  },
  {
    id: 'santos-02',
    epoch: 'LOG 22 · COIL 432',
    radioLog: {
      pt: 'Captei um acorde menor suspenso no ar marítimo sem querer resolver.',
      es: 'La bobina recoge un acorde suspenso sobre el mar negándose todavía a cerrar cadencia.',
      en: 'The coil catches an unresolved minor chord above the sea still refusing cadence.',
      ca: 'La bobina recull un acord suspès sobre el mar negant-se encara a tancar cadència.',
    },
  },
  {
    id: 'santos-03',
    epoch: 'LOG 23 · TRANSIENTE',
    radioLog: {
      pt: 'Pico elétrico puro a 132 BPM: a ferida virou ataque de batidão.',
      es: 'Latigazo sónico limpio a 132 BPM: la traición se compiló en pulso bailable.',
      en: 'Razor sonic spike at 132 BPM: betrayal compiled straight into unstoppable batidão.',
      ca: 'Fuetada sònica neta a 132 BPM: la traïció es va compilar en pols ballable.',
    },
  },
  {
    id: 'santos-04',
    epoch: 'LOG 24 · MOTIVO FIRMA',
    radioLog: {
      pt: 'Quinto grau, sexta menor, queda direta à tónica: ninguém confunde esta voz no escuro.',
      es: 'Cinco, sexta menor, caída a tónica: ninguna otra nave transmite esta melodía en la noche.',
      en: 'Five, flat six, clean fall to root: no other beacon transmits this motif through dark sky.',
      ca: 'Cinc, sisena menor, caiguda a tònica: cap altra nau transmet aquesta melodia a la nit.',
    },
  },
  {
    id: 'santos-05',
    epoch: 'LOG 25 · OCTAVE LIFT',
    radioLog: {
      pt: 'Dobrei a melodia doze semitons acima enquanto o subgrave segurou firme a gravidade.',
      es: 'Subí la voz doce semitonos limpios sin soltar un gramo del subgrave en 54 Hz.',
      en: 'Vaulted the voice twelve clean semitones skyward without losing an ounce of 54 Hz bass.',
      ca: 'Vaig pujar la veu dotze semitons nets sense deixar anar ni un gram del subgreu a 54 Hz.',
    },
  },
]
