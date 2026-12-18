import type { LocalizedText } from './belentani'

export interface SceneOpeningMovement {
  openingProse: LocalizedText
}

export const SCENE_OPENING_MOVEMENTS: Record<string, SceneOpeningMovement> = {
  'act0-s1': {
    openingProse: {
      pt: 'A chuva da Avenida Paulista não caía na vertical: riscava o vidro fumado em diagonais metálicas enquanto o transformador da subestação próxima entoava um zumbido constante próximo de cinquenta e quatro hertz. Dentro do pequeno quarto forrado a espuma desgastada, nenhuma mesa tinha orçamento de estúdio — havia apenas uma placa de áudio arranhada, um microfone preso com fita isoladora e a teimosia absoluta de transformar o barulho urbano numa gramática própria antes que a noite engolisse o nome.',
      es: 'La lluvia de Paulista no caía vertical: rayaba los ventanales en diagonales metálicas mientras el transformador de la esquina sostenía un zumbido constante próximo a los cincuenta y cuatro hercios. Dentro de aquel cuarto de espuma gastada no existía presupuesto ni padrino: solo una interfaz arañada, un pie sujetado con cinta negra y la obstinación feroz de convertir el estruendo urbano en gramática propia antes de que el anonimato borrara la firma.',
      en: 'Rain along Paulista never fell straight down: it etched diagonal metallic streaks across smoked glass while the corner substation hummed near fifty-four hertz. Inside that small room lined with worn acoustic foam there was no studio budget or patron—only a scuffed audio interface, a mic stand braced with black tape, and the fierce refusal to let urban static erase a name before it could speak.',
      ca: 'La pluja de Paulista no queia vertical: ratllava els finestrals en diagonals metàl·liques mentre el transformador de la cantonada sostenia un brunzit constant prop dels cinquanta-quatre hertzs. Dins d’aquella cambra d’escuma gastada no hi havia pressupost ni padrí: només una interfície ratllada, un peu subjectat amb cinta negra i l’obstinació feraç de convertir el brogit urbà en gramàtica pròpia abans que l’anonimat esborrés la signatura.',
    },
  },
  'act0-s2': {
    openingProse: {
      pt: 'Visto de dez mil metros de altitude sobre o Atlântico Sul, o oceano parecia uma placa de grafite imóvel sem costura entre duas vidas. Na bandeja estreita do assento junto à janela, três cadernos abertos disputavam espaço com um computador cuja bateria marcava dezoito por cento: listas de acordes em fá sustenido menor, rascunhos em português, espanhol e catalão, e o peso estranho de saber que o retorno nunca devolveria a mesma pessoa ao mesmo cais.',
      es: 'A diez mil metros sobre el Atlántico Sur, el océano parecía una plancha de grafito inmóvil sin costura aparente entre dos vidas. Sobre la bandeja estrecha del asiento de ventanilla, tres libretas abiertas competían por espacio junto a un portátil al dieciocho por ciento de carga: cifrados en fa sostenido menor, versos cruzados en portugués, español y catalán, y la certeza fría de saber que ningún billete de vuelta devuelve a la misma persona al mismo muelle.',
      en: 'From thirty-three thousand feet above the South Atlantic, the ocean resembled a seamless graphite slab stretched between two lives. Across the narrow window tray table, three open notebooks fought for room beside a laptop hovering at eighteen percent battery: chord charts in F-sharp minor, crossed drafts in Portuguese, Spanish, and Catalan, and the sober knowledge that no return ticket brings the same traveler back to the same pier.',
      ca: 'A deu mil metres sobre l’Atlàntic Sud, l’oceà semblava una planxa de grafit immòbil sense costura aparent entre dues vides. Sobre la safata estreta del seient de finestreta, tres llibretes obertes competien per espai al costat d’un portàtil al divuit per cent de càrrega: xifrats en fa sostingut menor, versos creuats en portuguès, espanyol i català, i la certesa freda de saber que cap bitllet de tornada no retorna la mateixa persona al mateix moll.',
    },
  },
  'act0-s3': {
    openingProse: {
      pt: 'Quando o código de rede foi aberto pela primeira vez em Barcelona, a madrugada mediterrânica cheirava a sal seco, ozono e ferro quente dos carris de Sants. Cada pacote transmitido a 138.98 MHz não carregava texto decorativo nem saudações convencionais: transportava coordenadas sonoras, amostras não comprimidas de sub-baixo e a decisão irreversível de tratar a memória pessoal como infraestrutura pública navegável.',
      es: 'Al abrir el primer zócalo de red en Barcelona, la madrugada mediterránea olía a sal seca, ozono limpio y hierro tibio sobre las vías de Sants. Cada paquete emitido a 138.98 MHz prescindía de saludos amables o retórica vacía: transportaba coordenadas armónicas, impulsos crudos de subgrave y la decisión irreversible de levantar la memoria íntima como infraestructura pública navegable.',
      en: 'When the first network socket opened in Barcelona, the Mediterranean small hours smelled of dry salt, ozone, and warm rail iron down near Sants. Every packet clocked at 138.98 MHz bypassed ornamental greetings and polite prose: it carried harmonic coordinates, uncompressed sub-bass transients, and the irreversible choice to build personal memory as navigable public architecture.',
      ca: 'Quan es va obrir el primer sòcol de xarxa a Barcelona, la matinada mediterrània feia olor de sal eixuta, ozó net i ferro tebi sobre les vies de Sants. Cada paquet emès a 138.98 MHz prescindia de salutacions amables o retòrica buida: transportava coordenades harmòniques, impulsos crus de subgreu i la decisió irreversible d’alçar la memòria íntima com a infraestructura pública navegable.',
    },
  },
  'act0-s4': {
    openingProse: {
      pt: 'A parede norte da oficina guardava uma fila cronológica de folhas riscadas a carvão e marcadores vermelhos quase secos. Ali não estava uma biografia linear para agradar a curadores: via-se a matemática teimosa de quem aprendeu a soldar o próprio som entre perdas sucessivas, trocando aplauso rápido por resistência estrutural capaz de atravessar línguas e fronteiras sem diluir o núcleo.',
      es: 'El muro norte del estudio conservaba una hilera cronológica de hojas tachadas con grafito blando y rotulador carmesí casi agotado. Allí no colgaba una biografía amable para contentar programadores de festivales: quedaba expuesta la ingeniería terca de quien aprendió a templar su propio metal entre mudanzas, cambiando el aplauso inmediato por una resistencia capaz de cruzar idiomas sin diluir el nervio.',
      en: 'The north studio wall held a chronological row of sheets scarred with soft graphite and half-dry crimson markers. No tidy press biography hung there to flatter festival bookers: what showed instead was the stubborn craft of someone who tempered his own metal across departures, trading quick applause for structural nerve tough enough to survive crossing languages intact.',
      ca: 'El mur nord de l’estudi conservava una filera cronològica de fulls ratllats amb grafit tou i retolador carmesí gairebé esgotat. Allà no hi penjava una biografia amable per acontentar programadors de festivals: hi restava exposada l’enginyeria tossuda de qui va aprendre a trempar el seu propi metall entre mudances, canviant l’aplaudiment immediat per una resistència capaç de creuar idiomes sense diluir el nervi.',
    },
  },
  'act0-s5': {
    openingProse: {
      pt: 'Antes da primeira descida para o terreno da traição, o anel exterior de obsidiana parou por dois compassos completos de silêncio clínico. Nesse intervalo não havia drama exagerado nem trombetas fáceis: apenas o clique seco do metrónomo a marcar o instante em que a inocência terminava e começava o trabalho cirúrgico de olhar a rutura sem baixar os olhos.',
      es: 'Antes de cruzar hacia el territorio de la fractura, el anillo exterior de obsidiana detuvo su giro durante dos compases exactos de silencio clínico. En ese intervalo no sonó ninguna fanfarria fácil ni lamento teatral: solo el chasquido seco del metrónomo fijando el segundo preciso en que terminaba la ingenuidad y empezaba la disección lúcida de lo roto.',
      en: 'Just prior to entering the territory of fracture, the outer obsidian ring halted for two exact bars of clinical silence. In that margin neither easy fanfare nor theatrical lament sounded—only the dry click of a metronome marking the exact second innocence ended and lucid dissection of the break began.',
      ca: 'Abans de creuar cap al territori de la fractura, l’anell exterior d’obsidiana va aturar el gir durant dos compassos exactes de silenci clínic. En aquell interval no va sonar cap fanfàrria fàcil ni lament teatral: només el clic eixut del metrònom fixant el segon precís en què acabava la ingenuïtat i començava la dissecció lúcida d’allò trencat.',
    },
  },

  'act1-s1': {
    openingProse: {
      pt: 'Às quatro e quarenta e dois da manhã a luz fria dos postes atravessava a persiana sem pedir licença, cortando o chão de madeira em barras iguais de prata e sombra. Ninguém arrombou a porta nem partiu nenhuma fechadura: o espaço vazio sobre a consola denunciava que a entrada tinha sido feita por quem conhecia o peso de cada degrau e a hora exata em que a guarda dormia.',
      es: 'A las cuatro y cuarenta y dos de la madrugada la luz pálida de la calle rebanaba las persianas sin pedir paso, partiendo la tarima en franjas alternas de plomo y sombra. Nadie forzó la madera ni astilló el marco: el hueco nítido sobre la mesa probaba que quien entró conocía de memoria el crujido de cada peldaño y la hora exacta de confianza.',
      en: 'At four forty-two in the morning cold streetlamps sliced through half-shut blinds without asking leave, dividing floorboards into bare strips of pewter and shadow. No lock was pried and no jamb splintered: the sharp void atop the console proved whoever walked in knew every creaking stair by heart and the exact hour trust sleeps.',
      ca: 'A les quatre i quaranta-dos de la matinada la llum pàl·lida del carrer llescava les persianes sense demanar pas, partint la tarima en franges alternes de plom i ombra. Ningú va forçar la fusta ni va estellar el marc: el buit nítid sobre la taula provava que qui va entrar coneixia de memòria el grinyol de cada esglaó i l’hora exacta de confiança.',
    },
  },
  'act1-s2': {
    openingProse: {
      pt: 'Durante dias o objeto desaparecido ocupou o centro das conversas como se um pedaço de metal moldado contivesse todo o poder da obra. Só quando a poeira baixou sobre os cabos enrolados ficou claro que a peça levada era apenas o invólucro exterior — a matriz harmónica verdadeira nunca tinha saído das mãos de quem sabia escrevê-la de cor no escuro.',
      es: 'Durante jornadas enteras la pieza sustraída ocupó el centro de cada sospecha como si un molde de latón encerrara el origen del canto. Solo cuando se asentó el polvo sobre los cables quedó evidente que el objeto robado era cáscara vacía: la matriz verdadera jamás abandonó el pulso de quien podía reescribirla entera a ciegas.',
      en: 'For days the missing brass object dominated every suspicion as though a cast piece of hardware held the whole power of the work. Only once studio dust settled across coiled cables did the plain truth emerge: the stolen thing was hollow shell, while the true harmonic matrix stayed intact inside the hands that could write it blind.',
      ca: 'Durant jornades senceres la peça sostreta va ocupar el centre de cada sospita com si un motlle de llautó tanqués l’origen del cant. Només quan es va assentar la pols sobre els cables va quedar evident que l’objecte robat era closca buida: la matriu veritable mai va abandonar el pols de qui podia reescriure-la sencera a cegues.',
    },
  },
  'act1-s3': {
    openingProse: {
      pt: 'Na oficina do espelho partido cada estilhaço recusava-se a devolver uma cara inteira, multiplicando sete versões ligeiramente inclinadas do mesmo gesto. Em vez de colar os cacos para fingir inocência, a luz de trabalho foi apontada de viés até os cantos cortantes desenharem o mapa exato de todas as fissuras no teto da sala.',
      es: 'En el taller del espejo partido cada esquirla se negaba a devolver un rostro completo, multiplicando siete ángulos inclinados de la misma mirada. Lejos de pegar las piezas para simular un pasado intacto, el foco se orientó rasante hasta que cada arista afilada proyectó sobre el techo el plano exacto de la ruptura.',
      en: 'Inside the workshop of the fractured mirror every shard refused a whole face, multiplying seven slightly tilted angles of the same gaze. Rather than gluing pieces shut to counterfeit unbroken history, a low work lamp raked across the glass until razor seams mapped every fault line right across the ceiling.',
      ca: 'Al taller del mirall partit cada estella es negava a retornar un rostre complet, multiplicant set angles inclinats de la mateixa mirada. Lluny d’enganxar les peces per simular un passat intacte, el focus es va orientar rasant fins que cada aresta esmolada va projectar sobre el sostre el plànol exacte de la ruptura.',
    },
  },
  'act1-s4': {
    openingProse: {
      pt: 'A cento e trinta e dois batimentos por minuto a sala deixou de responder à tristeza lenta e entrou em regime de forja elétrica. Cada impacto da caixa seca não pedia desculpa pelo dano recebido; transformava o tremor das mãos em precisão mecânica, fundindo vidro vermelho sobre a linha de baixo até o metal não tremer mais.',
      es: 'A ciento treinta y dos pulsos por minuto la cámara abandonó la elegía lenta y entró en régimen de fragua eléctrica. Cada golpe de caja no mendigaba reparación ni disculpa: convertía el temblor de la rabia en precisión mecánica, sellando cristal carmesí sobre la línea de bajo hasta volver el metal inquebrantable.',
      en: 'At one hundred thirty-two beats per minute the room stepped past slow elegy and locked into electric forge time. Each dry snare strike neither begged repair nor offered apology: it hammered raw tremor into clockwork precision, brazing crimson glass across the bassline until the alloy held fast.',
      ca: 'A cent trenta-dos polsos per minut la cambra va abandonar l’elegia lenta i va entrar en règim de farga elèctrica. Cada cop de caixa no pidolava reparació ni disculpa: convertia el tremolor de la ràbia en precisió mecànica, segellant cristall carmesí sobre la línia de baix fins tornar el metall indestructible.',
    },
  },
  'act1-s5': {
    openingProse: {
      pt: 'No final do segundo ato não restava nenhuma ilusão piedosa a proteger quem entrara por curiosidade. As cinco folhas negras sobre a mesa exibiam apenas o saldo cru do que se perdera e do que sobrevivera ao fogo; porém, pela primeira vez, a caligrafia nas margens já não tremia diante do próprio nome.',
      es: 'Al término del segundo acto no quedaba ningún velo amable resguardando al visitante distraído. Las cinco hojas oscuras sobre la mesa mostraban el balance exacto entre lo perdido y lo que resistió al horno; sin embargo, por primera vez desde el corte, el trazo en los márgenes no temblaba al firmar.',
      en: 'By the close of the second act not one tender veil remained to shield a casual bystander. Five dark sheets along the bench held the ledger between what burned away and what survived the kiln; yet for the first time since the break, ink in the margin no longer shook beside the signature.',
      ca: 'Al final del segon acte no quedava cap vel amable resguardant el visitant distret. Els cinc fulls foscos sobre la taula mostraven el balanç exacte entre allò perdut i allò que va resistir al forn; tanmateix, per primera vegada d’ençà del tall, el traç als marges no tremolava en signar.',
    },
  },

  'act2-s1': {
    openingProse: {
      pt: 'A descida para a Dívida começou muito abaixo do alcance das vozes habituais, numa região onde cinquenta e quatro hertz vibram diretamente nos ossos do peito antes de atingirem o ouvido. Ali não se discutia culpa nem vingança: media-se com rigor físico quanto custa continuar a amar alguém depois de compreender que o amor sozinho não consegue segurar o edifício.',
      es: 'El descenso hacia La Deuda comenzó muy por debajo de la tesitura hablada, en esa franja grave donde cincuenta y cuatro hercios sacuden el esternón antes de traducirse en nota. Allí no se litigaba culpa ni revancha: se medía con rigor físico cuánto pesa seguir queriendo algo cuando ya sabes que el afecto solo no basta para sostener el techo.',
      en: 'Descent into The Debt began far below everyday speech, down where fifty-four hertz strike the sternum ahead of the eardrum. No trial of blame or vengeance unfolded there: only a blunt physical reckoning of what it costs to keep loving someone after learning affection alone cannot hold up a collapsing roof.',
      ca: 'El descens cap a El Deute va començar molt per sota de la tessitura parlada, en aquella franja greu on cinquanta-quatre hertzs sacsegen l’estern abans de traduir-se en nota. Allà no es litigava culpa ni revenja: es mesurava amb rigor físic quant pesa seguir estimant algú quan ja saps que l’afecte sol no basta per sostenir el sostre.',
    },
  },
  'act2-s2': {
    openingProse: {
      pt: 'O quarto onde a partitura foi afinada a 432 Hz não tinha ornamentos nem espelhos altos: apenas uma cadeira de ferro, um teclado desgastado nas oitavas centrais e duas janelas fechadas contra o vento de novembro. Quando a referência caiu oito hertz abaixo do padrão industrial, o acorde de fá sustenido menor perdeu a pressa metálica e assentou como madeira antiga respirando sob carga.',
      es: 'La habitación donde se calibró la partitura a 432 Hz prescindía de espejos o adornos: apenas una silla metálica, un teclado gastado en sus octavas medias y dos contraventanas cerradas frente al viento húmedo. Al descender ocho hercios desde el patrón estándar, el acorde de fa sostenido menor perdió la crispación artificial y asentó como viga vieja bajo techo.',
      en: 'The room where the score was tuned down to 432 Hz held neither tall mirrors nor ornament—just an iron chair, a keyboard worn glossy along its center octaves, and shuttered glass against November wind. Once reference dropped eight hertz under factory standard, F-sharp minor shed brittle haste and settled like seasoned timber taking load.',
      ca: 'L’habitació on es va calibrar la partitura a 432 Hz prescindia de miralls o adorns: només una cadira metàl·lica, un teclat gastat a les seves octaves mitjanes i dues porticons tancades davant el vent humit. En baixar vuit hertzs des del patró estàndard, l’acord de fa sostingut menor va perdre la crispació artificial i va assentar com biga vella sota sostre.',
    },
  },
  'act2-s3': {
    openingProse: {
      pt: 'Nas madrugadas mais longas o silêncio entre uma resposta e outra alongava-se até parecer uma fronteira marítima impossível de atravessar a nado. Cada acorde suspenso sobre a mesa pedia resolução imediata, mas o Soberano recusou atalhos fáceis — preferiu habitar a quarta justa sem descanso até o próprio atraso ganhar estatuto de arquitetura.',
      es: 'En las noches más espesas el intervalo entre pregunta y respuesta se alargaba como un estrecho imposible de cruzar a brazadas. Cada acorde suspendido pedía resolver rápido hacia la tónica, pero el Soberano rechazó atajos blandos: prefirió habitar la cuarta suspendida hasta que la espera misma adquiriera peso de piedra.',
      en: 'Through the longest nights the pause between question and reply stretched wide as a sea channel no swimmer crosses cleanly. Every suspended chord begged quick resolution back to tonic, yet the Sovereign refused easy shortcuts—choosing to inhabit the unresolved fourth until delay itself hardened into stone.',
      ca: 'En les nits més espesses l’interval entre pregunta i resposta s’allargava com un estret impossible de creuar a braçades. Cada acord suspès demanava resoldre ràpid cap a la tònica, però el Sobirà va rebutjar dreceres toves: va preferir habitar la quarta suspesa fins que l’espera mateixa adquirís pes de pedra.',
    },
  },
  'act2-s4': {
    openingProse: {
      pt: 'Apagar a luz não significou fugir do quarto nem esconder o estrago debaixo do tapete: tratou-se de retirar o brilho falso das vitrinas para enxergar o que continuava aceso por conta própria. Na escuridão calibrada da sala, apenas duas fontes resistiram ao corte — o fio fino de ouro nas fissuras e a cadência grave impossível de desligar.',
      es: 'Apagar la luz no implicó huir del cuarto ni ocultar la rotura bajo la alfombra: consistió en retirar el neón comercial de los escaparates para comprobar qué brillaba por combustión propia. En esa oscuridad medida solo dos trazos resistieron el corte: la veta fina de oro en las grietas y el pulso grave imposible de silenciar.',
      en: 'Turning off the light meant neither fleeing the room nor sweeping wreckage under the rug: it meant stripping shop-window glare so one could test whatever still glowed by its own heat. In calibrated dark only two lines survived the switch—the hair-thin vein of gold inside the cracks and the low pulse no breaker could silence.',
      ca: 'Apagar la llum no va implicar fugir de la cambra ni amagar el trencament sota la catifa: va consistir a retirar el neó comercial dels aparadors per comprovar què brillava per combustió pròpia. En aquella foscor mesurada només dos traços van resistir el tall: la veta fina d’or a les esquerdes i el pols greu impossible de silenciar.',
    },
  },
  'act2-s5': {
    openingProse: {
      pt: 'Antes da subida final, todo o ouro reunido ao longo da travessia repousava num cadinho baixo, denso e silencioso como mercúrio antigo. Nenhuma moeda falsa sobreviveu à temperatura daquele crisol: apenas a matéria que aceitou ser fundida sem perder memória subiu lentamente até a superfície pronta para receber a forma da coroa.',
      es: 'Antes de iniciar el ascenso, todo el metal recogido en la travesía reposaba en un crisol bajo, espeso y silencioso como mercurio denso. Ninguna aleación falsa resistió aquella temperatura sin evaporarse: solo la materia dispuesta a fundirse sin borrar su cicatriz afloró limpia hacia la superficie, lista para recibir el molde de la corona.',
      en: 'Ahead of the final climb, every grain of ore gathered across the crossing rested in a low crucible, thick and still as dark mercury. No counterfeit alloy survived that furnace heat unsplit: only metal willing to melt without erasing its scars rose clean to the surface, ready to take the ring of the crown.',
      ca: 'Abans d’iniciar l’ascens, tot el metall recollit en la travessia reposava en un gresol baix, espès i silenciós com mercuri dens. Cap aliatge fals no va resistir aquella temperatura sense evaporar-se: només la matèria disposada a fondre’s sense esborrar la seva cicatriu va aflorar neta cap a la superfície, llesta per rebre el motlle de la corona.',
    },
  },

  'act3-s1': {
    openingProse: {
      pt: 'O último ato abriu sem pressa triunfal, como uma sala branca depois de semanas de tempestade elétrica sobre o cais. As cinco assinaturas espalhadas por órbitas distantes deixaram de competir por centro isolado e alinharam os seus eixos sobre o plano equatorial, transformando ruído antigo num único circuito fechado de luz serena.',
      es: 'El acto final se abrió sin fanfarria triunfalista, como una sala clara después de semanas de tormenta eléctrica sobre el muelle. Las cinco firmas dispersas en órbitas distantes dejaron de disputar protagonismo aislado y alinearon sus planos sobre el ecuador, cerrando el antiguo ruido dentro de un único circuito sereno.',
      en: 'The closing act opened without triumphal bluster, like a clear upper hall after weeks of electric storms above the pier. Five scattered signatures drifting along distant orbits stopped fighting for isolated spotlight and aligned their planes along the equator, locking old static inside one calm continuous circuit.',
      ca: 'L’acte final es va obrir sense fanfàrria triomfalista, com una sala clara després de setmanes de tempesta elèctrica sobre el moll. Les cinc signatures disperses en òrbites distants van deixar de disputar protagonisme aïllat i van alinear els seus plans sobre l’equador, tancant l’antic soroll dins d’un únic circuit serè.',
    },
  },
  'act3-s2': {
    openingProse: {
      pt: 'Do alto do observatório kepleriano duzentas mil trajetórias retrógradas giravam sem colidir apesar das inclinações opostas de cada órbita. O que em terra firme parecera caos inútil revelou-se coreografia gravitacional exata — bastava recuar à distância certa para ver o fio dourado ligar cada estação isolada do atlas.',
      es: 'Desde la cúpula kepleriana doscientas mil trayectorias retrógradas giraban sin colisionar pese a la inclinación diversa de cada órbita. Lo que a ras de suelo pareció desorden ingobernable se reveló coreografía exacta: bastaba tomar la altura justa para distinguir el hilo de oro uniendo cada estación del atlas.',
      en: 'From the Keplerian gallery two hundred thousand retrograde paths wheeled past one another without collision despite steep orbital tilts. What looked like sheer disorder from street level stood revealed as exact choreography—one needed only the proper vantage to watch the golden thread stitch every distant station of the atlas.',
      ca: 'Des de la cúpula kepleriana dues-centes mil trajectòries retrògrades giraven sense col·lidir malgrat la inclinació diversa de cada òrbita. Allò que arran de terra va semblar desordre ingovernable es va revelar coreografia exacta: bastava prendre l’altura justa per distingir el fil d’or unint cada estació de l’atles.',
    },
  },
  'act3-s3': {
    openingProse: {
      pt: 'Quando o circuito OMEGA fechou sobre o anel central, o vidro vermelho deixou de partir o rosto do visitante em fragmentos nervosos e atuou como lente limpa de alta precisão. Nada fora negado nem reescrito por decreto: a história inteira continuava visível sob a cúpula, agora ordenada segundo a sua própria lei harmónica.',
      es: 'Al cerrar el circuito OMEGA sobre el núcleo, el vidrio rojo dejó de fragmentar la silueta en astillas ansiosas para comportarse como lente limpia de alta precisión. Nada había sido borrado ni maquillado por decreto: la historia entera seguía legible bajo la bóveda, ordenada al fin bajo su propia ley interna.',
      en: 'When the OMEGA loop closed around the center ring, crimson glass quit shattering silhouettes into anxious slivers and behaved instead like precision-ground optical crown. Nothing had been erased or whitewashed by decree: the whole past stayed legible beneath the dome, ordered at last under its own internal law.',
      ca: 'En tancar el circuit OMEGA sobre el nucli, el vidre vermell va deixar de fragmentar la silueta en estelles ansioses per comportar-se com lent neta d’alta precisió. Res no havia estat esborrat ni maquillat per decret: la història sencera seguia legible sota la volta, ordenada per fi sota la seva pròpia llei interna.',
    },
  },
  'act3-s4': {
    openingProse: {
      pt: 'No ponto de equilíbrio perfeito entre ouro líquido e ciano polar, a música já não precisava de explicar a própria origem em notas longas de programa. Cada harmónico a 432 Hz falava diretamente com a geometria do espaço, confirmando sem alarde que aquilo que sobreviveu à travessia entre cidades e silêncios aprendeu a permanecer inteiro.',
      es: 'En el punto de equilibrio entre oro fundido y cian polar, la música prescindía por completo de largas notas explicativas al margen. Cada armónico afinado a 432 Hz dialogaba directo con la geometría de la sala, confirmando sin estrépito que aquello que sobrevivió al cruce entre ciudades aprendió por fin a permanecer entero.',
      en: 'At true poise between molten gold and polar cyan, the music no longer needed lengthy program notes to defend its existence. Every overtone tuned at 432 Hz spoke straight into chamber geometry, proving quietly that what endured the crossing between cities and silences had finally learned how to stay whole.',
      ca: 'Al punt d’equilibri entre or fos i cian polar, la música prescindia per complet de llargues notes explicatives al marge. Cada harmònic afinat a 432 Hz dialogava directe amb la geometria de la sala, confirmant sense estrèpit que allò que va sobreviure al creuament entre ciutats va aprendre per fi a romandre sencer.',
    },
  },
  'act3-s5': {
    openingProse: {
      pt: 'E mesmo quando a última página do arquivo alcança a borda do ecrã, nenhuma luz é desligada nos bastidores nem nenhuma porta é trancada por fora. O núcleo continua em rotação lenta para que cada novo ouvido possa reabrir o sinal em qualquer estação e continuar a escrever a parte da travessia que só começa depois do final aparente.',
      es: 'Y aunque la última página del archivo alcance el borde inferior de la pantalla, nadie apaga los motores ni echa el cerrojo por fuera. El núcleo permanece girando despacio para que cada nuevo oído reabra la transmisión desde cualquier estación y continúe la travesía allí donde solo empieza después del presunto cierre.',
      en: 'Even as the final archival page touches the bottom margin of the viewport, nobody kills power backstage or bolts the outer doors. The core keeps turning unhurried so each new listener may reopen transmission from any orbital station and carry forward the crossing that only truly begins past the apparent close.',
      ca: 'I encara que l’última pàgina de l’arxiu assoleixi la vora inferior de la pantalla, ningú apaga els motors ni tira el forrellat per fora. El nucli roman girant a poc a poc perquè cada nova oïda reobri la transmissió des de qualsevol estació i continuï la travessia allà on només comença després del presumpte tancament.',
    },
  },
}
