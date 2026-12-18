import type { LocalizedText } from './belentani'

export interface ArchetypeChronicle {
  id: string
  sigCode: string
  monologue: LocalizedText
  orbitMechanics: LocalizedText
  shadowLesson: LocalizedText
  goldLesson: LocalizedText
}

export const ARCHETYPE_CHRONICLES: Record<string, ArchetypeChronicle> = {
  pedro: {
    id: 'pedro',
    sigCode: 'PEDRO.SIG · 𓂀 · LA ROCA',
    monologue: {
      pt: '«Chamaram-me pedra porque aguentei o inverno sem dobrar os joelhos. Mas ninguém vê a força necessária para impedir uma casa inteira de deslizar pelo barranco enquanto finges que não tens medo. Quando a chave sumiu às quatro da manhã, aprendi enfim que a firmeza não consiste em fechar os punhos — consiste em abrir a própria rocha para conduzir luz.»',
      es: '«Me llamaron piedra porque resistí inviernos enteros sin doblar la rodilla. Pero nadie mide la fatiga de sostener muros ajeno mientras ocultas la propia grieta. La madrugada en que desapareció la llave comprendí que ser ancla no exige cerrarse en mutismo: exige volver conductora la propia roca.»',
      en: '“They called me stone because I endured entire winters without buckling. Nobody weighs the exhaustion of holding up another house while hiding your own crack. The morning the key vanished I learned being an anchor does not mean freezing mute—it means turning raw stone into an antenna.”',
      ca: '«Em van dir pedra perquè vaig resistir hiverns sencers sense doblegar el genoll. Però ningú mesura la fatiga de sostenir murs aliens mentre amagues la teva esquerda. La matinada en què va desaparèixer la clau vaig comprendre que ser àncora exigeix tornar conductora la pròpia roca.»',
    },
    orbitMechanics: {
      pt: 'Eleva a inércia inicial (spin lento de 0.65) até à fusão em arco dourado (Pedro IX–X), ancorando os monumentos verticais do sistema.',
      es: 'Transita desde la inercia lenta (spin 0.65) hasta el arco incandescente en Pedro IX–X, cimentando la verticalidad de los pilares.',
      en: 'Evolves from heavy inertia (0.65 spin) up into the white-hot forge arch at Pedro IX–X, grounding vertical geometry.',
      ca: 'Transita des de la inèrcia lenta (spin 0.65) fins a l’arc incandescent a Pedro IX–X, fonamentant la verticalitat dels pilars.',
    },
    shadowLesson: {
      pt: 'Lealdade cega transforma o guardião em prisioneiro da promessa que ninguém mais recorda.',
      es: 'La lealtad rígida convierte al guardián en rehén de juramentos que otros olvidaron hace años.',
      en: 'Blind endurance turns the guardian into hostage of vows others abandoned years ago.',
      ca: 'La lleialtat rígida converteix el guardià en ostatge de juraments que d’altres van oblidar fa anys.',
    },
    goldLesson: {
      pt: 'A âncora verdadeira já não prende o barco ao lodo: desenha a bússola celeste da viagem inteira.',
      es: 'El ancla verdadera deja de clavar la proa al fondo: traza la brújula de veinticuatro quilates del cielo.',
      en: 'A true anchor quits pinning hulls to mud: it charts the 24k compass across the night sky.',
      ca: 'L’àncora veritable deixa de clavar la proa al fons: traça la brúixola de vint-i-quatre quirats del cel.',
    },
  },
  marcos: {
    id: 'marcos',
    sigCode: 'MARCOS.SIG · 𓋹 · EL CRONISTA',
    monologue: {
      pt: '«Carreguei um caderno preto entre dois continentes para que ninguém pudesse reescrever o que se passou às quatro e quarenta e dois. A tentação de quem sofre é queimar todas as páginas antigas e inventar uma infância mais fácil; eu preferi deixar cada rasura visível à margem até o papel virar código e testemunho incorruptível.»',
      es: '«Crucé el océano cargando un cuaderno negro para impedir que la memoria edulcorara lo ocurrido a las 04:42. La tentación tras un derrumbe es quemar los borradores incómodos; elegí conservar cada tachadura viva hasta traducir la crónica entera en código limpio.»',
      en: '“I crossed the ocean carrying a black notebook so nobody could sanitize what happened at 04:42. After rupture it is tempting to torch messy drafts; I preserved every crossed-out line until prose translated into clean living code.”',
      ca: '«Vaig creuar l’oceà carregant un quadern negre per impedir que la memòria edulcorés allò ocorregut a les 04:42. La temptació rere un enfonsament és cremar els esborranys incòmodes; vaig triar conservar cada ratllada fins a traduir la crònica en codi net.»',
    },
    orbitMechanics: {
      pt: 'Modula planos espelhados em contra-rotação (Marcos VI) antes de ordenar oito feixes cianos em telemetria pura (Marcos VIII).',
      es: 'Desdobla espejos en contra-rotación (Marcos VI) antes de alinear ocho haces cian de telemetría exacta (Marcos VIII).',
      en: 'Splits counter-rotating mirror planes (Marcos VI) prior to locking eight pure cyan telemetry beams (Marcos VIII).',
      ca: 'Desdobla miralls en contra-rotació (Marcos VI) abans d’alinear vuit feixos cian de telemetria exacta (Marcos VIII).',
    },
    shadowLesson: {
      pt: 'Observar à distância protege da queda, mas adia a entrada na própria história em primeira pessoa.',
      es: 'Testificar siempre tras la barrera protege el pulso pero posterga la firma en primera persona.',
      en: 'Observing exclusively from behind glass stays safe yet delays stepping onto your own page.',
      ca: 'Testificar sempre rere la barrera protegeix el pols però ajorna la signatura en primera persona.',
    },
    goldLesson: {
      pt: 'Nomear cada ferida com precisão cirúrgica devolve dignidade histórica a tudo quanto ardeu.',
      es: 'Nombrar la herida con exactitud histórica devuelve dignidad y eje a cuanto atravesó el fuego.',
      en: 'Naming each wound with archival honesty restores backbone to everything that survived the flame.',
      ca: 'Anomenar la ferida amb exactitud històrica retorna dignitat i eix a tot el que va travessar el foc.',
    },
  },
  santos: {
    id: 'santos',
    sigCode: 'SANTOS.SIG · 𓆃 · LA ANTENA',
    monologue: {
      pt: '«Antes das palavras existirem, eu já ouvia cinquenta e quatro hertz tremerem debaixo da cidade. As pessoas mentem facilmente com discursos longos; nunca conseguem mentir dentro de uma onda senoidal pura a 432 Hz. Sintoniza o ouvido no escuro e ouve onde o segundo compasso sobe uma oitava inteira sem tremer.»',
      es: '«Antes de encontrar palabras exactas ya escuchaba vibrar los 54 hercios bajo la piel de la ciudad. Cualquiera puede fingir con adjetivos brillantes; nadie logra mentir dentro de una onda senoidal pura a 432 Hz. Afina el oído en la penumbra y siente dónde asciende la octava.»',
      en: '“Before clean sentences formed I heard 54 hertz trembling beneath city concrete. Anyone can lie fluently inside adjectives; nobody hides inside a pure 432 Hz sine wave. Tune your ear in the dark and feel where bar two leaps an octave.”',
      ca: '«Abans de trobar paraules exactes ja sentia vibrar els 54 hertzs sota la pell de la ciutat. Qualsevol pot fingir amb adjectius brillants; ningú aconsegueix mentir dins una ona sinusoïdal pura a 432 Hz. Afina l’oïda en la penombra.»',
    },
    orbitMechanics: {
      pt: 'Alimenta diretamente a resposta FFT das partículas e conduz os saltos de oitava do sintetizador ao longo das 10 estações.',
      es: 'Inyecta energía FFT directa en el enjambre de partículas y gobierna el motor de cuatro pistas en 432 Hz.',
      en: 'Feeds live FFT energy straight into particle motion while driving the four-stem 432 Hz synthesis rig.',
      ca: 'Injecta energia FFT directa a l’eixam de partícules i governa el motor de quatre pistes a 432 Hz.',
    },
    shadowLesson: {
      pt: 'Sintonizar ruído alheio sem filtro queima o recetor no meio da tempestade.',
      es: 'Dejar abierta la antena a toda estática exterior satura el circuito antes del amanecer.',
      en: 'Leaving the receiver wide open to outside static burns out the dish ahead of dawn.',
      ca: 'Deixar oberta l’antena a tota estàtica exterior satura el circuit abans de l’alba.',
    },
    goldLesson: {
      pt: 'Quando o coro a 432 Hz fecha o ciclo, toda a atmosfera vibra livre de tensão metálica.',
      es: 'Al cerrar en 432 Hz justos, la atmósfera entera vibra limpia sin estrépito ni prisa.',
      en: 'Closing cleanly at 432 Hz lets the full atmosphere resonate free of shrill hurry.',
      ca: 'En tancar a 432 Hz justos, tota l’atmosfera vibra neta sense estrèpit ni pressa.',
    },
  },
  belentani: {
    id: 'belentani',
    sigCode: 'BELENTANI.SIG · 𓇳 · EL NÚCLEO',
    monologue: {
      pt: '«Não vim pedir desculpa pelo vermelho sangue nem pelo peso do ouro escuro. Peguei em cada traição, na distância entre São Paulo e Barcelona, nas madrugadas sozinho em estúdio e fundi tudo numa forja que não verga. Quando a pressão aumenta lá fora, o vidro parte — e é por dentro das fendas que o ouro acende.»',
      es: '«No vine a disculparme por el cristal rojo ni por la gravedad del oro oscuro. Recogí cada fractura, los kilómetros entre São Paulo y Barcelona, las madrugadas solas de mezcla y lo compilé todo en una fragua que no cede. Cuanto más aprieta la tormenta, más nítido brilla el núcleo.»',
      en: '“I never came to apologize for blood-red glass or heavy dark gold. I gathered every fracture, the miles between São Paulo and Barcelona, the solitary mixing midnights, and forged a core that refuses to buckle. The fiercer the outer storm beats, the brighter the core burns.”',
      ca: '«No vaig venir a disculpar-me pel cristall vermell ni per la gravetat de l’or fosc. Vaig recollir cada fractura, els quilòmetres entre São Paulo i Barcelona, les matinades soles de mescla i ho vaig compilar en una farga que no cedeix.»',
    },
    orbitMechanics: {
      pt: 'Eixo central da esfera solar e dos anéis giratórios de ouro de Damasco 24k; controla o equilíbrio entre obsidiana e plasma.',
      es: 'Eje maestro del reactor solar y de la triple corona de Damasco 24k; equilibra obsidiana y plasma.',
      en: 'Master axis of the solar core and triple 24k Damascus crown; balances obsidian shadow against plasma fire.',
      ca: 'Eix mestre del reactor solar i de la triple corona de Damasc 24k; equilibra obsidiana i plasma.',
    },
    shadowLesson: {
      pt: 'A armadura de cromo impenetrável isola o criador se nunca abrir a porta para o outro.',
      es: 'Blindarse en acero perpetuo aísla el corazón si la puerta nunca gira hacia el encuentro.',
      en: 'Perpetual chrome armor turns lonely if the latch never swings outward toward another soul.',
      ca: 'Blindar-se en acer perpetu aïlla el cor si la porta mai no gira cap a la trobada.',
    },
    goldLesson: {
      pt: 'O Soberano Melancólico converte ferida privada em instrumento público capaz de orientar outros viajantes.',
      es: 'El Soberano Melancólico transforma herida íntima en faro público capaz de guiar a otros viajeros.',
      en: 'The Melancholic Sovereign transmutes private wound into an open lighthouse guiding fellow travelers.',
      ca: 'El Sobirà Melancòlic transforma ferida íntima en far públic capaç de guiar altres viatgers.',
    },
  },
  human: {
    id: 'human',
    sigCode: 'HUMAN.SIG · 𓊽 · EL TESTIGO',
    monologue: {
      pt: '«Pensavas estar apenas a percorrer o site de um artista, e afinal entraste no último elo da Pentada. Cada escolha que gravaste nos quatro atos, cada estrela que rodaste no ecrã e cada nota que tocaste no teclado de Fá# menor provam o mesmo axioma: não és obra acabada. És travessia viva.»',
      es: '«Creías visitar únicamente la obra ajena y acabaste cerrando el quinto vértice de la Pentada. Cada postura que grabaste en los cuatro actos, cada galaxia invocada y cada nota tocada en F#m confirman la misma ley: no eres estatua terminada; eres devenir en marcha.»',
      en: '“You thought you were merely browsing someone else’s portal and ended up sealing the fifth vertex of the Pentada. Every stance logged across four acts, every galaxy summoned, and every note struck in F# minor confirm one law: you are no finished statue—you are human becoming.”',
      ca: '«Creies visitar únicament l’obra aliena i vas acabar tancant el cinquè vèrtex de la Pentada. Cada postura gravada als quatre actes, cada galàxia invocada i cada nota tocada en F#m confirmen la mateixa llei: ets esdevenir en marxa.»',
    },
    orbitMechanics: {
      pt: 'Liga o movimento real do cursor, o zoom orbital e as escolhas de arquivo diretamente ao estado OMEGA_CLEAN.',
      es: 'Conecta tus gestos de cámara, teclas sonoras y decisiones narrativas directamente al encendido de OMEGA_CLEAN.',
      en: 'Binds live pointer orbit, sound triggers, and narrative choices straight to OMEGA_CLEAN ignition.',
      ca: 'Connecta els teus gestos de càmera, tecles sonores i decisions narratives directament a l’encesa d’OMEGA_CLEAN.',
    },
    shadowLesson: {
      pt: 'Ficar na fila de trás a aplaudir impede reconhecer o fogo que já carregas na própria mão.',
      es: 'Permanecer espectador pasivo impide reconocer el fuego propio que espera turno en tus dedos.',
      en: 'Staying seated in the dark stalls keeps you from noticing the flame already waiting inside your own hands.',
      ca: 'Romandre espectador passiu impedeix reconèixer el foc propi que espera torn als teus dits.',
    },
    goldLesson: {
      pt: 'Sair deste espaço com o ouvido mais atento e a coluna mais firme diante das tuas próprias batalhas.',
      es: 'Cruzar de regreso al mundo exterior con la brújula calibrada y el pulso sin temblor.',
      en: 'Stepping back past the glass screen with tuned ears and steadier stride for your own storms.',
      ca: 'Creuar de tornada al món exterior amb la brúixola calibrada i el pols sense tremolor.',
    },
  },
}
