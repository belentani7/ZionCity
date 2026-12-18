import type { LocalizedText, TrackData } from './belentani'
import { ARCHIVE_LETTERS_EXTENDED } from './letters_archive_extended'

export interface ArchiveLetter {
  id: string
  number: string
  dateCode: string
  origin: string
  destination: string
  motif: TrackData['motif']
  galaxiesRef: string
  title: LocalizedText
  epigraph: LocalizedText
  body: LocalizedText[]
  postscript: LocalizedText
}

export const ARCHIVE_LETTERS: ArchiveLetter[] = [
  {
    id: 'letter-01',
    number: 'EPÍSTOLA · I',
    dateCode: '2011.02 · SÃO PAULO',
    origin: 'Zona Sul · 23°33′S',
    destination: 'Archivo Futuro · 41°23′N',
    motif: 'song',
    galaxiesRef: 'GLX-01-PED',
    title: {
      pt: 'Carta I · Sobre o Primeiro Microfone Coberto de Fita Preta',
      es: 'Carta I · Sobre el Primer Micrófono Cubierto de Cinta Negra',
      en: 'Letter I · On the First Microphone Wrapped in Black Tape',
      ca: 'Carta I · Sobre el Primer Micròfon Cobert de Cinta Negra',
    },
    epigraph: {
      pt: '«A voz nasce antes do vocabulário; quando o quarto é pequeno demais, o peito inventa um céu.»',
      es: '«La voz nace antes del vocabulario; cuando la habitación es estrecha, el pecho inventa un cielo.»',
      en: '«The voice is born ahead of vocabulary; whenever a room feels too tight, the chest invents a sky.»',
      ca: '«La veu neix abans del vocabulari; quan l’habitació és estreta, el pit s’inventa un cel.»',
    },
    body: [
      {
        pt: 'Escrevo-te antes de saberes o que é um mistério de 432 Hz. Esta noite chove tanto sobre os telhados de zinco que o som das gotas parece aplauso invertido. Com dezasseis anos aprende-se rápido que ninguém vem bater à porta para te oferecer o palco pronto: ou constróis o altar com madeira sobrante e cabos remendados, ou o silêncio dos outros engole o que trazes na garganta.',
        es: 'Te escribo antes de que sepas siquiera qué significa afinar a 432 Hz. Esta noche llueve con tanta fuerza sobre las chapas del patio que el agua suena como un aplauso al revés. A los dieciséis años se aprende deprisa que nadie llama a la puerta para regalarte un escenario limpio: o levantas el altar con maderas sueltas y cables soldados a mano, o la indiferencia ajena devora cuanto llevas dentro.',
        en: 'I am writing to you before you even know what tuning to 432 Hz means. Tonight rain hammers the corrugated roof hard enough to sound like reversed applause. At sixteen you learn swiftly that nobody knocks to hand you a clean stage: either you raise the altar from scrap wood and hand-soldered cables, or outside indifference swallows everything inside your throat.',
        ca: 'T’escric abans que sàpigues què vol dir afinar a 432 Hz. Aquesta nit plou tan fort sobre les planxes del pati que l’aigua sona com un aplaudiment al revés. Als setze anys s’aprèn de pressa que ningú truca a la porta per regalar-te un escenari net: o aixeques l’altar amb fustes soltes i cables soldats a mà, o la indiferència devora el que portes dins.',
      },
      {
        pt: 'Cada vez que erro uma entrada na fita, não apago a respiração anterior. Deixo a hesitação lá dentro porque um dia alguém noutra cidade vai precisar de ouvir que a coragem não é ausência de tremor — é cantar exatamente através dele.',
        es: 'Cada vez que fallo una entrada sobre la pista, no borro la respiración anterior. Dejo el temblor intacto porque algún día alguien en otra latitud necesitará comprobar que el coraje no es ausencia de miedo: es cantar exactamente a través del temblor.',
        en: 'Whenever I miss a cue on the take, I never erase the breath before it. I leave the tremor intact because one day someone in another latitude will need proof that courage is not the absence of fear—it is singing straight through the shake.',
        ca: 'Cada vegada que fallo una entrada a la pista, no esborro la respiració anterior. Deixo el tremolor intacte perquè algun dia algú en una altra latitud necessitarà comprovar que el coratge no és absència de por: és cantar exactament a través del tremolor.',
      },
    ],
    postscript: {
      pt: 'Guarda este ficheiro bruto. Um dia ele vai ligar uma galáxia inteira.',
      es: 'Conserva esta toma cruda. Un día encenderá una galaxia entera.',
      en: 'Keep this raw take. One day it will ignite an entire galaxy.',
      ca: 'Conserva aquesta presa crua. Un dia encendrà una galàxia sencera.',
    },
  },
  {
    id: 'letter-02',
    number: 'EPÍSTOLA · II',
    dateCode: '2016.10 · SÃO PAULO → ATLÁNTICO',
    origin: 'Guarulhos · Pista 09R',
    destination: 'El Prat · 04:08 UTC',
    motif: 'monamour',
    galaxiesRef: 'GLX-01-MAR',
    title: {
      pt: 'Carta II · O Inventário das Coisas Que Cabem Numa Mochila',
      es: 'Carta II · Inventario de Lo Que Cabe en Una Mochila',
      en: 'Letter II · Inventory of What Fits Inside One Backpack',
      ca: 'Carta II · Inventari del Que Cap en Una Motxilla',
    },
    epigraph: {
      pt: '«Quem atravessa o mar aprende que a pátria não pesa em quilos: pesa em frequências que só o ouvido reconhece no escuro.»',
      es: '«Quien cruza el océano descubre que la patria no se mide en kilos: pesa en frecuencias que solo reconoce el oído nocturno.»',
      en: '«Whoever crosses the sea learns home is never weighed in kilos: it weighs in frequencies only the midnight ear recognizes.»',
      ca: '«Qui travessa l’oceà descobreix que la pàtria no es mesura en quilos: pesa en freqüències que només reconeix l’oïda nocturna.»',
    },
    body: [
      {
        pt: 'Doze horas de voo deixam tempo de sobra para ver a curvatura da terra escurecer pela janela pequena. Quando deixas para trás ruas onde cada esquina conhece o teu sobrenome, entras numa matemática estranha: ganhas horizonte e perdes testemunhas da tua infância.',
        es: 'Doce horas de vuelo dejan margen de sobra para mirar cómo se oscurece la curvatura de la tierra tras el plástico rayado. Al dejar atrás calles donde cada esquina conocía tu voz de niño, entras en una aritmética extraña: ganas horizonte y pierdes testigos de quién fuiste.',
        en: 'Twelve hours airborne leave plenty of room to watch earth’s curvature darken behind scratched plexiglass. Leaving streets where every corner knew your childhood voice plunges you into strange arithmetic: you gain horizon while losing witnesses of who you were.',
        ca: 'Dotze hores de vol deixen marge de sobres per mirar com s’enfosqueix la curvatura de la terra rere el plàstic ratllat. En deixar enrere carrers on cada cantonada coneixia la teva veu d’infant, entres en una aritmètica estranya: guanyes horitzó i perds testimonis de qui vas ser.',
      },
      {
        pt: 'É por isso que o Cronista nasceu na mala: para não deixar que a distância apague o acento, o ritmo do batidão nem a delicadeza das canções antigas. Chego à Europa sem pedir desculpa pelo calor que trago nos ossos.',
        es: 'Por eso nació el Cronista dentro del equipaje: para impedir que la distancia borre el acento, el golpe eléctrico del batidão ni la ternura de las baladas de origen. Llego a otra lengua sin pedir perdón por el fuego que traigo en la sangre.',
        en: 'That is why the Chronicler was born inside that luggage: to stop distance from bleaching out the accent, the kick of batidão, or the tenderness of early ballads. I arrive in a new tongue refusing to apologize for the heat inside my bones.',
        ca: 'Per això va néixer el Cronista dins l’equipatge: per impedir que la distància esborri l’accent, el cop elèctric del batidão ni la tendresa de les balades d’origen. Arribo a una altra llengua sense demanar perdó pel foc que porto a la sang.',
      },
    ],
    postscript: {
      pt: 'Próxima paragem: aprender a traduzir saudade para catalão, castelhano e código.',
      es: 'Siguiente parada: traducir la saudade al catalán, al castellano y al lenguaje de los shaders.',
      en: 'Next stop: translating saudade into Catalan, Spanish, and shader code.',
      ca: 'Següent parada: traduir la saudade al català, al castellà i al llenguatge dels shaders.',
    },
  },
  {
    id: 'letter-03',
    number: 'EPÍSTOLA · III',
    dateCode: '2024.03 · BARCELONA',
    origin: "L'Hospitalet · Estudio Sur",
    destination: 'Puerto 0xJUDAS',
    motif: 'apaga',
    galaxiesRef: 'GLX-04-BEL',
    title: {
      pt: 'Carta III · Três e Dezassete da Madrugada com a Luz Apagada',
      es: 'Carta III · Tres y Diecisiete con la Luz Apagada',
      en: 'Letter III · Three Seventeen AM with Every Light Out',
      ca: 'Carta III · Tres i Disset amb el Llum Apagat',
    },
    epigraph: {
      pt: '«Apagar a luz não serve para fugir da sala; serve para obrigar os olhos a ver o que brilha por conta própria.»',
      es: '«Apagar la luz no sirve para esconderse del cuarto; sirve para obligar a los ojos a distinguir qué brilla por luz propia.»',
      en: '«Killing the overhead light is not hiding from the room; it forces the eye to tell what shines on its own.»',
      ca: '«Apagar el llum no serveix per amagar-se de la cambra; serveix per obligar els ulls a distingir què brilla amb llum pròpia.»',
    },
    body: [
      {
        pt: 'Hoje desliguei todos os candeeiros do estúdio e deixei apenas o brilho vermelho dos vúmetros sobre a obsidiana da mesa. Foi assim que nasceu «Apaga a Luz»: não como renúncia, mas como limpeza visual para que só permanecesse o que tinha pulso verdadeiro.',
        es: 'Hoy apagué todas las lámparas del estudio y dejé únicamente el reflejo rojo de los vúmetros sobre la mesa oscura. Así brotó «Apaga a Luz»: no como huida, sino como depuración óptica para que solo sobreviviera aquello capaz de latir por sí mismo.',
        en: 'Tonight I killed every lamp in the studio, leaving only crimson VU glow reflected across dark obsidian glass. That was how «Apaga a Luz» emerged: not as retreat, but visual purging so only things carrying a true pulse survived.',
        ca: 'Avui he apagat tots els llums de l’estudi i hi he deixat únicament el reflex vermell dels vúmetres sobre la taula fosca. Així va brollar «Apaga a Luz»: no com a fugida, sinó com a depuració òptica perquè només sobrevisqués allò capaç de bategar per si sol.',
      },
      {
        pt: 'Reparei que o vidro escuro devolve o teu próprio rosto misturado com as ondas de áudio. Nessa duplicação nasceu a primeira intuição do universo 3D: vidro vermelho translúcido, cromo cromático e ouro antigo flutuando dentro da noite.',
        es: 'Noté cómo el cristal oscuro devolvía mi rostro superpuesto a la forma de onda. En esa doble exposición nació la arquitectura visual del universo: cristal rojo translúcido, cromo iridescente y oro fundido suspendidos en plena noche.',
        en: 'I watched dark glass mirror my face directly atop the waveform. From that double exposure grew the universe’s visual grammar: translucent red glass, iridescent chrome, and molten gold suspended in midnight.',
        ca: 'Vaig notar com el vidre fosc tornava el meu rostre superposat a la forma d’ona. En aquella doble exposició va néixer l’arquitectura visual de l’univers: vidre vermell translúcid, crom iridescent i or fos suspesos dins la nit.',
      },
    ],
    postscript: {
      pt: 'A sala escura revelou mais do que o meio-dia alguma vez mostrou.',
      es: 'La habitación oscura reveló más verdad de la que jamás enseñó el mediodía.',
      en: 'The darkened room revealed more truth than noon ever showed.',
      ca: 'L’habitació fosca va revelar més veritat de la que mai no va mostrar el migdia.',
    },
  },
  {
    id: 'letter-04',
    number: 'EPÍSTOLA · IV',
    dateCode: '2024.11 · ESTACIÓN 03',
    origin: 'Mesa del Altar · 04:42',
    destination: 'La Llave Simbólica',
    motif: 'judas',
    galaxiesRef: 'GLX-03-PED',
    title: {
      pt: 'Carta IV · Depois que a Chave Desapareceu da Mesa',
      es: 'Carta IV · Después de que la Llave Desapareciera',
      en: 'Letter IV · After the Key Vanished from the Table',
      ca: 'Carta IV · Després que la Clau Desaparegués',
    },
    epigraph: {
      pt: '«A traição dói na primeira hora; na segunda, oferece-te a planta inteira das tuas defesas.»',
      es: '«La traición hiere en la primera hora; en la segunda te entrega el plano exacto de tus propias murallas.»',
      en: '«Betrayal stings during the first hour; by the second, it hands you the exact blueprint of your walls.»',
      ca: '«La traïció fereix a la primera hora; a la segona et lliura el plànol exacte de les teves pròpies muralles.»',
    },
    body: [
      {
        pt: 'Podia ter gasto meses a tentar perceber por que razão alguém que partilhou o pão escolheu levar a chave antes de o sol nascer. Em vez disso, liguei o sintetizador a 132 BPM, abri o sub-baixo em 54 Hz e deixei o golpe bater de frente no peito até se transformar em «JUDAS».',
        es: 'Pude haber gastado meses descifrando por qué quien compartió la mesa eligió llevarse la llave antes del alba. En su lugar clavé el reloj en 132 BPM, empujé el subgrave hasta 54 Hz y dejé que el impacto golpeara de frente hasta compilarse en «JUDAS».',
        en: 'I could have spent months dissecting why someone who shared the table chose to take the key before sunrise. Instead I locked the clock to 132 BPM, drove sub-bass to 54 Hz, and let the impact strike head-on until it compiled into «JUDAS».',
        ca: 'Podia haver gastat mesos desxifrant per què qui va compartir la taula va triar endur-se la clau abans de l’alba. En lloc d’això vaig clavar el rellotge a 132 BPM, vaig empènyer el subgreu fins a 54 Hz i vaig deixar que l’impacte colpís de front fins a compilar-se en «JUDAS».',
      },
      {
        pt: 'E foi aí que a frase mais livre do cânone se revelou: a chave nunca importou. Era teste. Quem vigia portas fechadas vive refém; quem entende o teste caminha para a frente.',
        es: 'Fue entonces cuando brotó la sentencia más libre del canon: la llave nunca importó. Era test. Quien vive custodiando cerraduras acaba preso; quien supera la prueba sigue adelante sin mirar atrás con rencor.',
        en: 'That is when the canon’s freest verdict surfaced: the key never mattered. It was a test. Whoever guards deadbolts ends up imprisoned; whoever passes the test walks outward whole.',
        ca: 'Va ser llavors quan va brollar la sentència més lliure del cànon: la clau mai va importar. Era una prova. Qui viu custodiant panys acaba pres; qui supera la prova tira endavant.',
      },
    ],
    postscript: {
      pt: 'Protocolo 0xJUDAS compilado com zero remorso.',
      es: 'Protocolo 0xJUDAS compilado sin veneno residual.',
      en: 'Protocol 0xJUDAS compiled with zero lingering poison.',
      ca: 'Protocol 0xJUDAS compilat sense verí residual.',
    },
  },
  {
    id: 'letter-05',
    number: 'EPÍSTOLA · V',
    dateCode: '2025.02 · ESTACIÓN 02',
    origin: 'Cámara Carmesí · 96 BPM',
    destination: 'La Deuda',
    motif: 'deuda',
    galaxiesRef: 'GLX-02-BEL',
    title: {
      pt: 'Carta V · O Que Fica Por Dizer em La Deuda',
      es: 'Carta V · Lo Que Duele Nombrar en La Deuda',
      en: 'Letter V · What Hurts to Name in La Deuda',
      ca: 'Carta V · El Que Fa Mal Anomenar a La Deuda',
    },
    epigraph: {
      pt: '«É fácil apontar traidores; difícil é olhar o próprio limite e admitir onde não conseguiste sustentar quem amavas.»',
      es: '«Es fácil señalar culpables; lo arduo es mirar el propio límite y confesar dónde no alcanzaste a sostener lo amado.»',
      en: '«It is easy to point at traitors; the hard part is staring at your own limit and confessing where you failed to hold what you loved.»',
      ca: '«És fàcil assenyalar culpables; el que costa és mirar el propi límit i confessar on no vas poder sostenir allò estimat.»',
    },
    body: [
      {
        pt: 'Se o universo parasse no furor de Judas, seria apenas uma vingança estética bem iluminada. Faltaria a segunda metade da verdade: aquela onde o espelho vira para dentro e reconhece que amar não significa automaticamente ter capacidade emocional para carregar duas vidas sob tempestade.',
        es: 'Si el universo se detuviera en la furia de Judas, no pasaría de ser una revancha elegante bien iluminada. Faltaría la mitad más honesta: aquella donde el espejo gira hacia dentro y admite que amar no garantiza fuerza suficiente para sostenerlo todo bajo tormenta.',
        en: 'If this universe stopped at Judas’s fury, it would remain mere well-lit aesthetic revenge. Its truer half would be missing: the turn where the mirror faces inward and admits love never guarantees enough strength to hold two lives in a gale.',
        ca: 'Si l’univers s’aturés en la fúria de Judes, no passaria d’una revenja elegant ben il·luminada. Hi faltaria la meitat més honesta: aquella on el mirall gira cap endins i admet que estimar no garanteix prou força per sostenir-ho tot sota tempesta.',
      },
      {
        pt: 'Por isso «La Deuda» desliza de F#m para Dm9 sem pressa de resolver. Há feridas que merecem respeito de catedral antes de serem fundidas em ouro.',
        es: 'Por eso «La Deuda» desciende de F#m hacia Dm9 sin prisa por consolarse. Hay verdades que exigen silencio de catedral antes de poder fundirse en oro.',
        en: 'That is why «La Deuda» sinks from F#m into Dm9 in no hurry for cheap comfort. Some truths demand cathedral stillness before they can be cast into gold.',
        ca: 'Per això «La Deuda» davalla de F#m cap a Dm9 sense pressa per consolar-se. Hi ha veritats que exigeixen silenci de catedral abans de poder fondre’s en or.',
      },
    ],
    postscript: {
      pt: 'Sem esta carta o ouro brilharia falso.',
      es: 'Sin esta confesión el oro del reactor brillaría hueco.',
      en: 'Without this confession the reactor gold would gleam hollow.',
      ca: 'Sense aquesta confessió l’or del reactor brillaria buit.',
    },
  },
  {
    id: 'letter-06',
    number: 'EPÍSTOLA · VI',
    dateCode: '2025.06 · BIBLIA DE LA MÚSICA',
    origin: 'Laboratorio 432 Hz',
    destination: 'SANTOS.SIG',
    motif: 'therapist',
    galaxiesRef: 'GLX-04-SAN',
    title: {
      pt: 'Carta VI · Porque Recusámos os 440 Hz de Fábrica',
      es: 'Carta VI · Por Qué Rechazamos el Estándar de 440 Hz',
      en: 'Letter VI · Why We Refused Factory-Standard 440 Hz',
      ca: 'Carta VI · Per Què Vam Rebutjar l’Estàndard de 440 Hz',
    },
    epigraph: {
      pt: '«A diferença entre ruído e medicina sonora cabe em oito hertz que a maioria nunca se dá ao trabalho de escutar.»',
      es: '«La distancia entre ruido clínico y refugio sonoro cabe en ocho hercios que casi nadie se detiene a comprobar.»',
      en: '«The distance between sterile noise and sonic shelter lives inside eight hertz few slow down enough to test.»',
      ca: '«La distància entre soroll clínic i refugi sonor cap en vuit hertzs que gairebé ningú s’atura a comprovar.»',
    },
    body: [
      {
        pt: 'No estúdio podes alternar o botão entre 432 Hz e 440 Hz enquanto o acorde sustenta. Não se trata de superstição mística: é ergonomia acústica aplicada ao corpo cansado depois de um dia inteiro de ecrãs frios. Quando baixas a referência para 432 Hz, os harmónicos agudos deixam de cortar o ouvido e o sub-baixo de 54 Hz assenta exatamente onde mora a respiração.',
        es: 'Dentro del estudio puedes conmutar entre 432 Hz y 440 Hz con un solo pulso. No es superstición vacía: es ergonomía acústica para un cuerpo saturado de pantallas frías. Al descender a 432 Hz, las crestas agudas dejan de morder y el subgrave de 54 Hz reposa exactamente donde nace la respiración.',
        en: 'Inside the studio you can toggle live between 432 Hz and 440 Hz on a sustained chord. It is not empty superstition: it is acoustic ergonomics for bodies worn thin by harsh screens. Dropping reference pitch to 432 Hz softens brittle highs so 54 Hz sub-bass settles right where breath lives.',
        ca: 'Dins l’estudi pots commutar entre 432 Hz i 440 Hz amb un sol pols. No és superstició buida: és ergonomia acústica per a un cos saturat de pantalles fredes. En baixar a 432 Hz, les crestes agudes deixen de mossegar i el subgreu de 54 Hz reposa on neix la respiració.',
      },
      {
        pt: 'E sobre essa cama grave escrevemos a célula secreta do projeto — 5 · ♭6 · 5 · 4 · ♭3 · 2 · 1 — seguida da Regra da Oitava no segundo compasso. Quem reconhece essa escada sabe imediatamente em que galáxia aterrou.',
        es: 'Sobre esa base gravamos la firma secreta de la casa — 5 · ♭6 · 5 · 4 · ♭3 · 2 · 1 — elevada una octava entera en el segundo compás. Quien oye esa escalera sabe al instante en qué galaxia acaba de aterrizar.',
        en: 'Across that low bed we carved our house signature — 5 · ♭6 · 5 · 4 · ♭3 · 2 · 1 — lifted a clean octave on the second bar. Anyone hearing that staircase knows at once which galaxy they have entered.',
        ca: 'Sobre aquesta base gravem la signatura secreta de la casa — 5 · ♭6 · 5 · 4 · ♭3 · 2 · 1 — elevada una octava sencera al segon compàs. Qui sent aquesta escala sap a l’instant en quina galàxia acaba d’aterrar.',
      },
    ],
    postscript: {
      pt: 'Testa a diferença ao vivo no arquivo sonoro.',
      es: 'Comprueba la diferencia en vivo dentro del Estudio 4 Pistas.',
      en: 'Test the difference live inside the 4-Stem Studio.',
      ca: 'Comprova la diferència en viu dins l’Estudi 4 Pistes.',
    },
  },
  {
    id: 'letter-07',
    number: 'EPÍSTOLA · VII',
    dateCode: '2026.01 · ARCHIVO KEPLER',
    origin: 'Núcleo OMEGA',
    destination: '50 Galaxias',
    motif: 'deuda',
    galaxiesRef: 'GLX-05-BEL',
    title: {
      pt: 'Carta VII · O Que Chamamos de Efeito Belentani',
      es: 'Carta VII · Qué Llamamos el Efecto Belentani',
      en: 'Letter VII · What We Name the Belentani Effect',
      ca: 'Carta VII · Què Anomenem l’Efecte Belentani',
    },
    epigraph: {
      pt: '«Sob pressão suficiente, até a melancolia muda de estado físico e torna-se ouro líquido condutor.»',
      es: '«Bajo suficiente presión atmosférica, hasta la melancolía cambia de fase y se vuelve oro líquido conductor.»',
      en: '«Under sufficient pressure, even melancholy changes phase and turns into conductive liquid gold.»',
      ca: '«Sota prou pressió atmosfèrica, fins i tot la melangia canvia de fase i esdevé or líquid conductor.»',
    },
    body: [
      {
        pt: 'Durante muito tempo ensinaram-nos que ser forte significava parecer impenetrável, liso e sem emoções visíveis. O Efeito Belentani demonstra o contrário: o metal mais nobre deste universo é líquido em movimento constante e o vidro mais belo é aquele atravessado por fendas luminosas de carmesim.',
        es: 'Durante años nos enseñaron que ser fuerte exigía mostrarse opaco, liso y blindado sin fisuras. El Efecto Belentani demuestra lo opuesto: el metal más valioso aquí es fluido vivo en rotación continua, y el cristal más honesto es aquel que deja pasar la luz carmesí por sus grietas.',
        en: 'For years we were told strength required smooth, opaque armor with zero cracks. The Belentani Effect proves the reverse: our noblest metal is living fluid in motion, and the truest glass is fractured crimson letting molten gold shine straight through.',
        ca: 'Durant anys ens van ensenyar que ser fort exigia mostrar-se opac, llis i blindat sense fissures. L’Efecte Belentani demostra el contrari: el metall més valuós aquí és fluid viu en rotació contínua, i el vidre més honest és el que deixa passar la llum carmesí per les esquerdes.',
      },
    ],
    postscript: {
      pt: 'A fragilidade assumida sem teatro torna-se invulnerável.',
      es: 'La vulnerabilidad asumida sin pose se vuelve inexpugnable.',
      en: 'Vulnerability owned without theatrics becomes unbreakable.',
      ca: 'La vulnerabilitat assumida sense posa esdevé inexpugnable.',
    },
  },
  {
    id: 'letter-08',
    number: 'EPÍSTOLA · VIII',
    dateCode: '2026.11 · OMEGA_CLEAN',
    origin: 'BELENTANI · NÚCLEO',
    destination: 'HUMAN.SIG (Tú)',
    motif: 'judas',
    galaxiesRef: 'GLX-10-HUM',
    title: {
      pt: 'Carta VIII · Para Quem Chegou Até Ao Fim da Órbita',
      es: 'Carta VIII · Para Quien Llegó Hasta el Borde de la Órbita',
      en: 'Letter VIII · To Whoever Walked to the Orbit’s Edge',
      ca: 'Carta VIII · Per a Qui Va Arribar Fins a la Vora de l’Òrbita',
    },
    epigraph: {
      pt: '«Not a human being — human becoming. O universo espera pelo que vais criar a seguir.»',
      es: '«Not a human being — human becoming. El universo aguarda lo que decidas encender al salir.»',
      en: '«Not a human being — human becoming. The universe waits for what you ignite next.»',
      ca: '«Not a human being — human becoming. L’univers espera el que decideixis encendre en sortir.»',
    },
    body: [
      {
        pt: 'Se leste até aqui, ouviste os motivos musicais, giraste os anéis de ouro com os teus dedos e decidiste nos quatro atos, então este lugar já não pertence apenas a quem o programou. Tornou-se teu espelho de bolso.',
        es: 'Si has recorrido estos capítulos, disparado los armónicos en 432 Hz, tocado los anillos de oro y sellado tu postura en los cuatro actos, entonces esta galaxia ya no pertenece solo a su autor. Es ahora tu propia brújula nocturna.',
        en: 'If you have walked these chapters, triggered the 432 Hz harmonics, spun the golden rings, and sealed your stance across all four acts, this galaxy no longer belongs solely to its maker. It is now your own midnight compass.',
        ca: 'Si has recorregut aquests capítols, disparat els harmònics a 432 Hz, tocat els anells d’or i segellat la teva postura als quatre actes, aquesta galàxia ja no pertany només al seu autor. És ara la teva pròpia brúixola nocturna.',
      },
    ],
    postscript: {
      pt: 'Vemo-nos na frequência 138.98.',
      es: 'Nos encontramos en 138.98 MHz.',
      en: 'See you on 138.98 MHz.',
      ca: 'Ens trobem a 138.98 MHz.',
    },
  },
  ...ARCHIVE_LETTERS_EXTENDED,
]
