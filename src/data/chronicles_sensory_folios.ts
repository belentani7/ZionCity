import type { LocalizedText } from './belentani'

export interface SceneSensoryFolio {
  sceneId: string
  ambientKelvin: string
  acousticFloorDb: string
  memoryArtifact: LocalizedText
  chamberEssay: LocalizedText
}

export const SCENE_SENSORY_FOLIOS: Record<string, SceneSensoryFolio> = {
  'act0-s1': {
    sceneId: 'act0-s1',
    ambientKelvin: '2100K Sodium Amber',
    acousticFloorDb: '-46 dBFS Street Hum',
    memoryArtifact: {
      pt: 'Cabo XLR enrolado com fita isoladora preta e recibo rasgado de metro.',
      es: 'Cable XLR envuelto en cinta aislante negra y billete arrugado de metro.',
      en: 'XLR lead wrapped in black friction tape beside a crumpled transit ticket.',
      ca: 'Cable XLR embolicat amb cinta aïllant negra i bitllet arrugat de metro.',
    },
    chamberEssay: {
      pt: 'Nenhuma sala profissional ensina o que se aprende quando o primeiro microfone capta a chuva contra uma persiana metálica. A imperfeição da espuma fina obrigou a voz a projetar peso sem esperar por equipamentos caros, transformando o pequeno apartamento paulistano numa nave acústica improvisada.',
      es: 'Ningún recinto de lujo enseña lo que se aprende cuando tu primer condensador recoge la lluvia golpeando una persiana metálica. Aquella espuma delgada obligó a la garganta a proyectar peso sin esperar presupuestos ajenos, volviendo el cuarto pequeño de São Paulo una cápsula acústica irrepetible.',
      en: 'No commercial studio teaches what a cracked condenser hears when rain strikes aluminum shutters outside a rented flat. Thin wall foam forced the voice to carve weight without waiting for outside patrons, turning a small São Paulo room into an unrepeatable launch chamber.',
      ca: 'Cap recinte de luxe ensenya el que s’aprèn quan el teu primer condensador recull la pluja colpejant una persiana metàl·lica. Aquella escuma prima va obligar la gola a projectar pes sense esperar pressupostos aliens, tornant la cambra petita de São Paulo una càpsula acústica irrepetible.',
    },
  },
  'act0-s2': {
    sceneId: 'act0-s2',
    ambientKelvin: '3800K Cabin Aluminum',
    acousticFloorDb: '-38 dBFS Turbine Drone',
    memoryArtifact: {
      pt: 'Cartão de embarque dobrado com três escalas manuscritas em F#m.',
      es: 'Tarjeta de embarque doblada con tres cifrados manuscritos en Fa#m.',
      en: 'Folded boarding pass bearing three handwritten F-sharp minor progressions.',
      ca: 'Targeta d’embarcament doblegada amb tres xifrats manuscrits en Fa#m.',
    },
    chamberEssay: {
      pt: 'Atravessar o Atlântico com pouca bagagem significa deixar para trás o chão onde cada palavra parecia óbvia. A dez quilómetros de altura o ronco contínuo das turbinas funcionou como um pedal grave permanente sobre o qual três idiomas começaram a misturar-se sem pedir autorização alfandegária.',
      es: 'Cruzar el Atlántico ligero de equipaje supone abandonar el suelo donde cada palabra parecía sobreentendida. A diez mil metros el zumbido continuo de las turbinas actuó como un pedal grave sostenido sobre el que tres idiomas empezaron a trenzarse sin pedir permiso fronterizo.',
      en: 'Crossing the Atlantic light on luggage means leaving ground where every syllable once felt automatic. Ten kilometers aloft the steady turbine drone served as a sustained pedal tone upon which three languages began braiding together without border clearance.',
      ca: 'Creuar l’Atlàntic lleuger d’equipatge suposa abandonar el sòl on cada paraula semblava sobreentesa. A deu mil metres el brunzit continu de les turbines va actuar com un pedal greu sostingut sobre el qual tres idiomes van començar a trenar-se sense demanar permís fronterer.',
    },
  },
  'act0-s3': {
    sceneId: 'act0-s3',
    ambientKelvin: '6100K Terminal Cyan',
    acousticFloorDb: '-58 dBFS Server Rack',
    memoryArtifact: {
      pt: 'Chave USB anodizada a carmesim marcada à mão com 138.98.',
      es: 'Llave USB anodizada en carmesí grabada a punzón con 138.98.',
      en: 'Crimson-anodized flash drive hand-scribed with 138.98.',
      ca: 'Clau USB anoditzada en carmesí gravada a punxó amb 138.98.',
    },
    chamberEssay: {
      pt: 'Abrir uma frequência pública em Barcelona não foi gesto tecnológico vaidoso: foi necessidade de fixar coordenadas para quem vivia dividido entre dois hemisférios. A luz fria do monitor no quarto junto ao porto transformou poemas avulsos numa arquitetura de rede viva.',
      es: 'Abrir una portadora pública en Barcelona no fue alarde técnico vanidoso: nació de la urgencia de fijar coordenadas para quien vivía partido entre dos hemisferios. La luz cian del monitor junto al puerto convirtió cuadernos sueltos en arquitectura de red viva.',
      en: 'Opening a carrier port in Barcelona had nothing to do with tech vanity: it sprang from urgent need to stake clean coordinates between split hemispheres. Monitor cyan beside the harbor turned loose spiral notebooks into living network architecture.',
      ca: 'Obrir una portadora pública a Barcelona no va ser ostentació tècnica vanitosa: va néixer de la urgència de fixar coordenades per a qui vivia partit entre dos hemisferis. La llum cian del monitor prop del port va convertir quaderns solts en arquitectura de xarxa viva.',
    },
  },
  'act0-s4': {
    sceneId: 'act0-s4',
    ambientKelvin: '2900K Tungsten Filament',
    acousticFloorDb: '-52 dBFS Wood Studio',
    memoryArtifact: {
      pt: 'Metrónomo mecânico partido nos 132 golpes por minuto.',
      es: 'Metrónomo de cuerda detenido justo a 132 golpes por minuto.',
      en: 'Mechanical wind-up metronome frozen at 132 beats per minute.',
      ca: 'Metrònom de corda aturat just a 132 cops per minut.',
    },
    chamberEssay: {
      pt: 'Dez anos de ensaios solitários raramente deixam troféus visíveis na estante; deixam antes calos nos dedos e ouvido clínico para detetar falsidade em três compassos. A parede coberta de notas vermelhas provava que o estilo nasceu por insistência e não por acaso.',
      es: 'Diez años de oficio en penumbra casi nunca dejan trofeos en la vitrina; dejan callos discretos y un oído implacable para detectar falsedad al tercer compás. El muro cubierto de trazos rojos probaba que el lenguaje había madurado por terquedad pura.',
      en: 'Ten quiet years of rehearsal seldom stock shelf trophies; they forge finger calluses and merciless ears able to spot hollow posture inside three bars. That red-scored studio wall proved the voice grew through iron stubbornness rather than luck.',
      ca: 'Deu anys d’ofici en penombra gairebé mai deixen trofeus a la vitrina; deixen durícies discretes i una oïda implacable per detectar falsedat al tercer compàs. El mur cobert de traços vermells provava que el llenguatge havia madurat per tossuderia pura.',
    },
  },
  'act0-s5': {
    sceneId: 'act0-s5',
    ambientKelvin: '1850K Crimson Strobe',
    acousticFloorDb: '-44 dBFS Sub Pressure',
    memoryArtifact: {
      pt: 'Aro de obsidiana polida com primeira fissura hairline a sul.',
      es: 'Aro de obsidiana negra con su primera grieta capilar al sur.',
      en: 'Turned obsidian collar marked by its first hairline south fracture.',
      ca: 'Cèrcol d’obsidiana negra amb la seva primera esquerda capil·lar al sud.',
    },
    chamberEssay: {
      pt: 'Nenhum prefácio prepara inteiramente o visitante para o corte que inaugura o Ato II. No instante em que a agulha passa do sinal ao roubo, a temperatura da sala cai e a luz dourada cede lugar ao brilho duro do vidro cortado.',
      es: 'Ningún prólogo blinda por completo al testigo frente al corte que abre el Acto II. En el segundo exacto en que la narración cruza de la señal al hurto, la sala pierde tibieza y el oro cede el paso al filo frío del cristal rojo.',
      en: 'No gentle preface shields a listener from the severance opening Act II. The moment narrative steps out of signal calibration into daylight theft, chamber warmth evaporates and gold gives way to cold razor edges of ruby glass.',
      ca: 'Cap pròleg blinda del tot el testimoni davant el tall que obre l’Acte II. En el segon exacte en què la narració creua del senyal al furt, la sala perd tèbia i l’or cedeix el pas al tall fred del cristall vermell.',
    },
  },
  'act1-s1': {
    sceneId: 'act1-s1',
    ambientKelvin: '4200K Pale Mercury',
    acousticFloorDb: '-51 dBFS Empty Room',
    memoryArtifact: {
      pt: 'Gancho de latão vazio onde pendia a chave da sala norte.',
      es: 'Clavo de latón desnudo donde colgaba la llave del cuarto norte.',
      en: 'Bare brass wall hook where the north studio key used to hang.',
      ca: 'Clau de llautó nu on penjava la clau de la cambra nord.',
    },
    chamberEssay: {
      pt: 'A traição quase nunca entra com ruído de vidro partido: chega silenciosa dentro do hábito partilhado. Às 04:42 da manhã o vazio deixado sobre a mesa falava mais alto do que qualquer grito possível.',
      es: 'La traición casi nunca entra estallando cerraduras a plena luz: camina descalza sobre la confianza cotidiana. A las 04:42 de la madrugada aquel hueco limpio sobre el tablero hablaba con más dureza que cualquier insulto.',
      en: 'Betrayal seldom crashes through windows at noon; it walks barefoot inside daily habit. At 04:42 AM that clean silhouette of absence across the workbench spoke harsher than any shouting match.',
      ca: 'La traïció gairebé mai entra esclatant panys a plena llum: camina descalça sobre la confiança quotidiana. A les 04:42 de la matinada aquell buit net sobre el tauler parlava amb més duresa que cap insult.',
    },
  },
  'act1-s2': {
    sceneId: 'act1-s2',
    ambientKelvin: '3100K Tarnished Brass',
    acousticFloorDb: '-49 dBFS Spring Reverb',
    memoryArtifact: {
      pt: 'Molde de cera carmesim partido em duas metades desiguais.',
      es: 'Molde de lacre carmesí quebrado en dos mitades desiguales.',
      en: 'Crimson sealing-wax cast snapped across two uneven halves.',
      ca: 'Motlle de lacre carmesí trencat en dues meitats desiguals.',
    },
    chamberEssay: {
      pt: 'Quem rouba o símbolo confunde o mapa com o território inteiro. Demorou apenas uma hora de trabalho calmo a comprovar que a chave levada abria só o armário exterior, nunca a fonte onde nascia a música.',
      es: 'Quien hurta el símbolo confunde el plano con la tierra firme entera. Bastó apenas una hora de revisión serena para probar que la pieza sustraída abría solo la antesala, jamás la fuente del sonido.',
      en: 'Whoever steals an emblem mistakes paper maps for the land itself. One quiet hour at the console proved the missing bit opened only the coatroom—never the foundry where the music lived.',
      ca: 'Qui furta el símbol confon el plànol amb la terra ferma sencera. En va haver prou amb una hora de revisió serena per provar que la peça sostreta obria només l’avantcambra, mai la font del so.',
    },
  },
  'act1-s3': {
    sceneId: 'act1-s3',
    ambientKelvin: '5400K Sharp Specular',
    acousticFloorDb: '-42 dBFS Metallic Plate',
    memoryArtifact: {
      pt: 'Sete lascas de vidro rubi dispostas em semicírculo sobre feltro.',
      es: 'Siete esquirlas de vidrio rubí dispuestas en arco sobre fieltro negro.',
      en: 'Seven shards of ruby glass arrayed in a crescent over black felt.',
      ca: 'Set estelles de vidre rubí disposades en arc sobre feltre negre.',
    },
    chamberEssay: {
      pt: 'Olhar para um espelho estalado obriga a decidir depressa entre nostalgia e engenharia. Cada uma das sete lascas devolvia uma faceta incómoda da mesma verdade, preparando os planos fracturados que hoje vestem as esculturas 3D do portal.',
      es: 'Sostener la mirada frente a un espejo estallado exige elegir pronto entre lamento o ingeniería. Cada una de las siete lascas devolvía un ángulo distinto de la misma lección, origen directo de las facetas Voronoi que hoy giran en el espacio 3D.',
      en: 'Staring into a cracked mirror leaves scant room between self-pity and engineering. All seven shards caught an awkward truth from separate planes—becoming the exact geometric ancestor of the Voronoi glass sculptures spinning in 3D.',
      ca: 'Sostenir la mirada davant d’un mirall esclatat exigeix triar aviat entre lament o enginyeria. Cadascuna de les set estelles retornava un angle diferent de la mateixa lliçó, origen directe de les facetes Voronoi que avui giren a l’espai 3D.',
    },
  },
  'act1-s4': {
    sceneId: 'act1-s4',
    ambientKelvin: '1600K Furnace Ember',
    acousticFloorDb: '-34 dBFS 132 BPM Impact',
    memoryArtifact: {
      pt: 'Cone de altifalante rasgado reparado com folha fina de cobre.',
      es: 'Cono de altavoz rasgado reforzado con lámina delgada de cobre.',
      en: 'Torn woofer cone patched cleanly with thin hammered copper leaf.',
      ca: 'Con d’altaveu esquinçat reforçat amb làmina prima de coure.',
    },
    chamberEssay: {
      pt: 'Quando o ritmo sobe para 132 BPM em modo carmesim, a mágoa perde o direito de se sentar à mesa. A percussão seca martelou a ferida até convertê-la em motor rítmico da era inteira.',
      es: 'Cuando el pulso trepa a 132 BPM en cámara carmesí, la melancolía pierde licencia para detener la marcha. Cada golpe seco batió el hierro en caliente hasta transformar la ofensa en propulsor puro.',
      en: 'Once tempo hits 132 BPM inside the crimson hall, grief loses permission to stall the engine. Dry percussive cracks hammered hot ore into forward drive for the entire era.',
      ca: 'Quan el pols puja a 132 BPM en cambra carmesí, la malenconia perd llicència per aturar la marxa. Cada cop eixut va batre el ferro en calent fins transformar l’ofensa en propulsor pur.',
    },
  },
  'act1-s5': {
    sceneId: 'act1-s5',
    ambientKelvin: '2400K Burnished Bronze',
    acousticFloorDb: '-47 dBFS Room Tail',
    memoryArtifact: {
      pt: 'Cinco folhas negras numeradas e seladas sem correção a tinta branca.',
      es: 'Cinco pliegos negros numerados y sellados sin tachaduras blancas.',
      en: 'Five black ledger folios numbered and sealed free of whiteout.',
      ca: 'Cinc plecs negres numerats i segellats sense ratllades blanques.',
    },
    chamberEssay: {
      pt: 'No inventário final da traição nenhuma dívida externa foi escondida nem floreada. O que ardeu ficou em cinza legível; o resto passou inteiro pelo crivo para entrar na balança pesada de La Deuda.',
      es: 'En el inventario final del segundo acto no quedó ningún cargo oculto ni disculpa cómoda. Lo que ardió se volvió ceniza legible; lo firme pasó íntegro hacia la balanza honda de La Deuda.',
      en: 'Nothing was smudged out in Act II’s closing audit. What could burn cooled into crisp ash; everything durable rolled intact straight onto the heavy scales of La Deuda.',
      ca: 'En l’inventari final del segon acte no va quedar cap càrrec ocult ni disculpa còmoda. El que va cremar va esdevenir cendra llegible; allò ferm va passar íntegre cap a la balança fonda de La Deuda.',
    },
  },
  'act2-s1': {
    sceneId: 'act2-s1',
    ambientKelvin: '2250K Deep Amber',
    acousticFloorDb: '-36 dBFS 54Hz Standing Wave',
    memoryArtifact: {
      pt: 'Diapasão de aço gravado a 216 Hz com desgaste polido no punho.',
      es: 'Diapasón de acero calibrado a 216 Hz con huella pulida en la base.',
      en: 'Steel tuning fork milled to 216 Hz polished smooth along its stem.',
      ca: 'Diapasó d’acer calibrat a 216 Hz amb empremta polida a la base.',
    },
    chamberEssay: {
      pt: 'A cinquenta e quatro hertz a sala inteira comportava-se como caixa de ressonância de contrabaixo. Ninguém precisa de discursos grandiosos quando a própria gravidade das frequências graves lembra quanto custou manter o compromisso.',
      es: 'A cincuenta y cuatro hercios la habitación entera respiraba como caja de contrabajo. Sobran discursos solemnes cuando el peso físico del grave recuerda en el pecho cuánto costó sostener la palabra.',
      en: 'At fifty-four hertz the entire studio behaved like the soundbox of a concert double bass. Grand speeches turn redundant the instant chest-level sub pressure reminds you what keeping a promise actually weighs.',
      ca: 'A cinquanta-quatre hertzs l’habitació sencera respirava com caixa de contrabaix. Sobren discursos solemnes quan el pes físic del greu recorda al pit quant va costar sostenir la paraula.',
    },
  },
  'act2-s2': {
    sceneId: 'act2-s2',
    ambientKelvin: '2600K Warm Brass',
    acousticFloorDb: '-53 dBFS Velvet Mute',
    memoryArtifact: {
      pt: 'Partitura de F#m manchada de café frio nas margens da quarta compassada.',
      es: 'Partitura en Fa#m marcada con cerco de café en el cuarto compás.',
      en: 'F-sharp minor manuscript stained with an espresso ring over bar four.',
      ca: 'Partitura en Fa#m marcada amb cercle de cafè al quart compàs.',
    },
    chamberEssay: {
      pt: 'Descer a afinação de 440 Hz para 432 Hz aliviou a corda vocal e estendeu o decaimento dos harmónicos graves. Foi nessa margem de oito hertz que o timbre do Soberano Melancólico abandonou a pressa e ganhou respiração própria.',
      es: 'Bajar la referencia de 440 Hz a 432 Hz aflojó la crispación del registro agudo y alargó el sostén grave. En esos ocho hercios exactos nació el aire pausado del Soberano Melancólico.',
      en: 'Lowering concert reference from 440 Hz to 432 Hz relaxed treble glare and lengthened low harmonic bloom. Within those exact eight hertz the Sovereign’s signature breath took shape.',
      ca: 'Baixar la referència de 440 Hz a 432 Hz va afluixar la crispació del registre agut i va allargar el sosteniment greu. En aquells vuit hertzs exactes va néixer l’aire pausat del Sobirà Melancòlic.',
    },
  },
  'act2-s3': {
    sceneId: 'act2-s3',
    ambientKelvin: '2050K Night Candle',
    acousticFloorDb: '-56 dBFS Midnight Street',
    memoryArtifact: {
      pt: 'Recibo antigo de estúdio com hora de saída rasurada às 03:18.',
      es: 'Recibo antiguo de sesión nocturna tachado a las 03:18.',
      en: 'Old late-session studio voucher crossed out at 03:18 AM.',
      ca: 'Rebut antic de sessió nocturna ratllat a les 03:18.',
    },
    chamberEssay: {
      pt: 'Aguardar sem perder dignidade exige tanta técnica quanto compor um refrão forte. Enquanto a quarta justa hesitava em descer para a terça menor, a harmonia ensinou o coração a suportar perguntas sem resposta imediata.',
      es: 'Esperar sin rebajar el porte requiere tanto rigor técnico como escribir un buen estribillo. Mientras la cuarta suspendida tardaba en resolver hacia la tercera menor, el acorde enseñó a sostener preguntas largas sin pánico.',
      en: 'Waiting with poise takes as much craft as writing a towering hook. While the suspended fourth delayed dropping onto its minor third, harmony taught endurance for questions with no quick reply.',
      ca: 'Esperar sense rebaixar el port requereix tant rigor tècnic com escriure una bona tornada. Mentre la quarta suspesa trigava a resoldre cap a la tercera menor, l’acord va ensenyar a sostenir preguntes llargues sense pànic.',
    },
  },
  'act2-s4': {
    sceneId: 'act2-s4',
    ambientKelvin: '1400K Deep Filament',
    acousticFloorDb: '-59 dBFS Quiet Room',
    memoryArtifact: {
      pt: 'Interruptor rotativo de baquelite desligado na posição zero.',
      es: 'Interruptor antiguo de baquelita detenido en posición cero.',
      en: 'Vintage Bakelite dimmer switch clicked dead to zero.',
      ca: 'Interruptor antic de baquelita aturat en posició zero.',
    },
    chamberEssay: {
      pt: 'No escuro real descobre-se depressa o que era apenas iluminação barata de cenário. Apagar as luzes da cozinha no Raval devolveu ao vidro vermelho a profundidade que nenhum holofote branco conseguira revelar.',
      es: 'En la oscuridad honesta se separa al instante lo esencial de la utilería brillante. Apagar el tubo frío de la cocina en el Raval devolvió al cristal rojo una hondura imposible bajo luz comercial.',
      en: 'True darkness exposes cheap stage polish in seconds. Killing flat ceiling light inside that Raval kitchen restored a crimson depth white bulbs had flattened all week.',
      ca: 'En la foscor honesta se separa a l’instant allò essencial de l’attrezzo brillant. Apagar el tub fred de la cuina al Raval va retornar al cristall vermell una fondària impossible sota llum comercial.',
    },
  },
  'act2-s5': {
    sceneId: 'act2-s5',
    ambientKelvin: '2950K Crucible Gold',
    acousticFloorDb: '-44 dBFS Molten Harmonics',
    memoryArtifact: {
      pt: 'Lingote pequeno de bronze dourado marcado com o selo 24K.',
      es: 'Pequeño lingote de bronce dorado acuñado con marca 24K.',
      en: 'Pocket ingot of gilded bronze stamped cleanly 24K.',
      ca: 'Petit lingot de bronze daurat encunyat amb marca 24K.',
    },
    chamberEssay: {
      pt: 'Quando a Dívida termina de arder, o metal fundido no fundo do cadinho pesa o dobro e brilha sem estridência. Nada do que parecia frágil ficou inútil; cada cicatriz entrou como junta de ouro líquido para a subida final.',
      es: 'Cuando La Deuda termina de depurarse, el oro decantado en el fondo pesa el doble y refleja sin chillar. Nada de lo roto resultó estéril: cada grieta sirvió de sutura dorada para iniciar el ascenso.',
      en: 'Once The Debt finishes refining, pooled gold at crucible bottom weighs twice as heavy and gleams without clamor. Nothing fractured went to waste: every crack became a 24k solder seam for the ascent.',
      ca: 'Quan El Deute acaba de depurar-se, l’or decantat al fons pesa el doble i reflecteix sense cridar. Res d’allò trencat va resultar estèril: cada esquerda va servir de sutura daurada per iniciar l’ascens.',
    },
  },
  'act3-s1': {
    sceneId: 'act3-s1',
    ambientKelvin: '4800K Polar Dawn',
    acousticFloorDb: '-54 dBFS Wide Air',
    memoryArtifact: {
      pt: 'Cinco moedas de cobre e prata alinhadas sobre um disco de vidro.',
      es: 'Cinco discos de cobre y plata alineados sobre cristal claro.',
      en: 'Five brushed copper and silver tokens aligned over clear optical glass.',
      ca: 'Cinc discs de coure i plata alineats sobre cristall clar.',
    },
    chamberEssay: {
      pt: 'Pela primeira vez na crónica as cinco vozes da Pentada deixam de puxar em direções opostas. Pedro, Marcos, Santos, Belentani e Human ocupam o mesmo plano equatorial e deixam o ouro líquido fluir sem fricção.',
      es: 'Por primera vez en toda la crónica las cinco voces de la Pentada dejan de tirar en ángulos opuestos. Pedro, Marcos, Santos, Belentani y Human ocupan un mismo plano ecuatorial dejando fluir el oro líquido sin estorbo.',
      en: 'For the first time across the chronicle all five voices of the Pentada cease pulling apart. Pedro, Marcos, Santos, Belentani, and Human lock onto one equatorial horizon, letting molten gold circle unchecked.',
      ca: 'Per primera vegada en tota la crònica les cinc veus de la Pentada deixen d’estirar en angles oposats. Pedro, Marcos, Santos, Belentani i Human ocupen un mateix pla equatorial deixant fluir l’or líquid sense destorb.',
    },
  },
  'act3-s2': {
    sceneId: 'act3-s2',
    ambientKelvin: '5800K Starlight Cyan',
    acousticFloorDb: '-57 dBFS Orbital Wash',
    memoryArtifact: {
      pt: 'Carta celeste dupla com vetores retrógrados gravados em folha prateada.',
      es: 'Carta celeste doble con vectores retrógrados grabados en plata.',
      en: 'Twin celestial star chart incised with retrograde vectors on silver foil.',
      ca: 'Carta celeste doble amb vectors retrògrads gravats en plata.',
    },
    chamberEssay: {
      pt: 'Do ponto mais alto do sistema kepleriano entende-se enfim que a órbita retrógrada não anda para trás: apenas recusa copiar a corrente banal para guardar a rota própria até o centro.',
      es: 'Desde lo alto del mirador kepleriano se comprende al fin que el giro retrógrado no retrocede: sencillamente rehúsa imitar el flujo gregario para sostener órbita limpia hasta el centro.',
      en: 'From the crest of the Keplerian gallery retrograde spin stops looking backward: it simply refuses herd currents to defend an honest trajectory home.',
      ca: 'Des de dalt del mirador keplerià es comprèn per fi que el gir retrògrad no retrocedeix: senzillament refusa imitar el flux gregari per sostenir òrbita neta fins al centre.',
    },
  },
  'act3-s3': {
    sceneId: 'act3-s3',
    ambientKelvin: '3500K Crown Halo',
    acousticFloorDb: '-48 dBFS Harmonic Lock',
    memoryArtifact: {
      pt: 'Anel giratório de latão 24k unido a prisma vermelho sem cola.',
      es: 'Anillo giratorio en bronce 24k ensamblado a prisma rojo sin resina.',
      en: 'Rotating 24k bronze collar press-fitted cleanly around a ruby prism.',
      ca: 'Anell giratori en bronze 24k assemblat a prisma vermell sense resina.',
    },
    chamberEssay: {
      pt: 'Quando o anel OMEGA encaixa sem força bruta sobre o núcleo vermelho, cessa o conflito antigo entre memória dolorosa e futuro criativo. A cicatriz torna-se óptica pura.',
      es: 'Cuando la corona OMEGA encaja sin violencia sobre el corazón carmesí, termina la guerra vieja entre herida pasada y futuro creativo. La cicatriz opera al fin como lente pura.',
      en: 'Once the OMEGA crown seats smoothly around the crimson heart, that long trench war between scarred memory and creative future ends. Scars operate at last as precision optics.',
      ca: 'Quan la corona OMEGA encaixa sense violència sobre el cor carmesí, s’acaba la guerra vella entre ferida passada i futur creatiu. La cicatriu opera per fi com a lent pura.',
    },
  },
  'act3-s4': {
    sceneId: 'act3-s4',
    ambientKelvin: '5200K Clean Equilibrium',
    acousticFloorDb: '-60 dBFS Crystal Quiet',
    memoryArtifact: {
      pt: 'Duas teclas de piano polidas em ébano e latão ligadas em F# e C#.',
      es: 'Dos teclas hermanas en ébano y latón fijadas en Fa# y Do#.',
      en: 'Twin ebony-and-brass keys pegged cleanly to F-sharp and C-sharp.',
      ca: 'Dues tecles germanes en banús i llautó fixades en Fa# i Do#.',
    },
    chamberEssay: {
      pt: 'Entre o ouro vivo e o ciano limpo resta apenas a quinta justa a vibrar sem peso de culpa. O som não implora licença para existir; ocupa o espaço com a naturalidade de uma maré estável.',
      es: 'Entre el oro vivo y el cian limpio queda únicamente la quinta justa vibrando libre de culpa. El sonido ya no pide permiso para ocupar aire: respira con la calma exacta de una marea alta.',
      en: 'Suspended between molten gold and clear cyan stands only a clean fifth singing free of guilt. Sound stops asking leave to exist; it fills chamber air with high-tide calm.',
      ca: 'Entre l’or viu i el cian net queda únicament la quinta justa vibrant lliure de culpa. El so ja no demana permís per ocupar aire: respira amb la calma exacta d’una marea alta.',
    },
  },
  'act3-s5': {
    sceneId: 'act3-s5',
    ambientKelvin: '6500K Horizon White-Gold',
    acousticFloorDb: '-62 dBFS Infinite Tail',
    memoryArtifact: {
      pt: 'Chave mestra aberta deixada sobre o centro da mesa para quem vier.',
      es: 'Llave maestra dejada abierta sobre la mesa para quien llegue luego.',
      en: 'Open master key resting squarely across the bench for whoever enters next.',
      ca: 'Clau mestra deixada oberta sobre la taula per a qui arribi després.',
    },
    chamberEssay: {
      pt: 'Nenhum arquivo de verdade termina num ponto final morto. A última página apenas entrega a batuta luminosa a quem atravessou os quatro atos — lembrando em silêncio dourado que se tornar humano nunca é um substantivo acabado.',
      es: 'Ningún archivo vivo se clausura tras un punto muerto. La última lámina entrega limpia la antorcha a quien atravesó los cuatro actos, recordando en silencio áureo que llegar a ser nunca es verbo terminado.',
      en: 'No living archive locks itself behind a dead full stop. The closing plate passes clear flame onward to anyone who walked all four acts—quietly reminding in molten gold that becoming is never a finished noun.',
      ca: 'Cap arxiu viu no es clausura rere un punt mort. L’última làmina lliura neta la torxa a qui va travessar els quatre actes, recordant en silenci auri que arribar a ser mai no és verb acabat.',
    },
  },
}
