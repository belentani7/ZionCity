import type { LocalizedText } from './belentani'

export interface DirectorSceneNote {
  sceneId: string
  sensoryDetail: LocalizedText
  directorReflection: LocalizedText
  crossRefCode: string
}

export const DIRECTOR_SCENE_MARGINALIA: Record<string, DirectorSceneNote> = {
  'act0-s1': {
    sceneId: 'act0-s1',
    crossRefCode: 'GLX-01-PED',
    sensoryDetail: {
      pt: 'Cheiro de ozono quente, névoa amarela de sódio no viaduto e zumbido elétrico de 54 Hz nos cabos de cobre.',
      es: 'Olor a ozono tras la lluvia, halo ámbar de farolas de sodio sobre el viaducto y zumbido de 54 Hz en el cobre frío.',
      en: 'Hot post-rain ozone, amber sodium halo hovering above the viaduct, and 54 Hz copper hum.',
      ca: 'Olor d’ozó després de la pluja, halo ambre de fanals de sodi sobre el viaducte i brunzit de 54 Hz al coure fred.',
    },
    directorReflection: {
      pt: 'O sinal não começa quando carregas no botão de gravar; começa anos antes, quando recusas engolir a própria voz.',
      es: 'La señal nunca nace el día que pulsas grabar; arranca años antes, la noche en que te niegas a callar.',
      en: 'The signal never begins the day you press record; it starts years earlier, the night you refuse silence.',
      ca: 'El senyal mai no neix el dia que prems gravar; arrenca anys abans, la nit en què et negues a callar.',
    },
  },
  'act0-s2': {
    sceneId: 'act0-s2',
    crossRefCode: 'GLX-01-MAR',
    sensoryDetail: {
      pt: 'Papel húmido de bilhete de embarque, luz azulada do terminal às quatro da manhã e metal frio no bolso.',
      es: 'Cartón húmedo de tarjeta de embarque, fluorescente azulado en la terminal vacía y moneda de cobre en la palma.',
      en: 'Damp boarding-pass stock, cold cyan terminal light before sunrise, and worn brass inside the palm.',
      ca: 'Cartró humit de targeta d’embarcament, fluorescent blavós a la terminal buida i moneda de coure al palmell.',
    },
    directorReflection: {
      pt: 'Atravessar o oceano transforma a memória numa bússola dupla: metade respira em português, metade aprende a cortar em catalão.',
      es: 'Cruzar el Atlántico desdobla la brújula: la raíz late en portugués mientras el filo aprende catalán y español.',
      en: 'Crossing the Atlantic splits the compass in two: roots beat in Portuguese while the blade learns Catalan and Spanish.',
      ca: 'Creuar l’Atlàntic desdobla la brúixola: l’arrel batega en portuguès mentre el tall aprèn català i castellà.',
    },
  },
  'act0-s3': {
    sceneId: 'act0-s3',
    crossRefCode: 'GLX-08-SAN',
    sensoryDetail: {
      pt: 'Crepitação de estática antes da onda limpa 138.98 MHz abrir um túnel dourado no ecrã.',
      es: 'Chasquido de estática nocturna justo antes de que la portadora 138.98 MHz perfore el silencio.',
      en: 'Crackling night static a split-second before the 138.98 MHz carrier slices cleanly through.',
      ca: 'Crepitació d’estàtica nocturna just abans que la portadora 138.98 MHz perfori el silenci.',
    },
    directorReflection: {
      pt: 'Quem entra em Port 0xJUDAS deixa de ser espectador passivo — o cursor já grava rastro na órbita.',
      es: 'Quien atraviesa Port 0xJUDAS deja atrás el papel de público: su propia lectura altera la órbita.',
      en: 'Stepping inside Port 0xJUDAS retires the bystander role: your own reading bends the orbit.',
      ca: 'Qui travessa Port 0xJUDAS deixa enrere el paper de públic: la seva pròpia lectura altera l’òrbita.',
    },
  },
  'act0-s4': {
    sceneId: 'act0-s4',
    crossRefCode: 'GLX-04-BEL',
    sensoryDetail: {
      pt: 'Calor seco de válvulas acesas em estúdio fechado e poeira de giz sobre as teclas do sintetizador.',
      es: 'Calor seco de válvulas encendidas en estudio cerrado y brillo apagado de cromo nocturno.',
      en: 'Dry tube warmth inside a shuttered studio and matte sheen across dark chrome knobs.',
      ca: 'Calor seca de vàlvules enceses en estudi tancat i brillantor apagada de crom nocturn.',
    },
    directorReflection: {
      pt: 'Entre os dezasseis anos e hoje não houve atalho mágico — apenas trabalho paciente até a cicatriz soar como instrumento afinado.',
      es: 'Entre los dieciséis años y este instante no hubo milagro repentino: solo oficio obstinado hasta afinar la herida.',
      en: 'Between sixteen and tonight there was no sudden shortcut—only stubborn craft until the wound played in tune.',
      ca: 'Entre els setze anys i aquest instant no hi va haver miracle sobtat: només ofici obstinat fins a afinar la ferida.',
    },
  },
  'act0-s5': {
    sceneId: 'act0-s5',
    crossRefCode: 'GLX-01-HUM',
    sensoryDetail: {
      pt: 'Silêncio de vidro limpo esperando a primeira sílaba do visitante.',
      es: 'Quietud de cristal frío aguardando el primer pulso de quien abre la puerta.',
      en: 'Stillness of cool glass awaiting the first touch of whoever walks through.',
      ca: 'Quietud de vidre fred esperant el primer pols de qui obre la porta.',
    },
    directorReflection: {
      pt: 'Tu também trouxeste as tuas frequências não resolvidas para dentro desta sala.',
      es: 'Tú también has traído tus propias deudas sin nombre hasta el umbral.',
      en: 'You carried your own unresolved frequencies into this chamber too.',
      ca: 'Tu també has portat els teus propis deutes sense nom fins al llindar.',
    },
  },
  'act1-s1': {
    sceneId: 'act1-s1',
    crossRefCode: 'GLX-03-PED',
    sensoryDetail: {
      pt: 'Relógio cravado às 04:42, marca limpa na madeira escura onde repousava a chave de latão.',
      es: 'Manecillas clavadas en las 04:42 y surco limpio en la madera donde descansaba la llave de latón.',
      en: 'Hands frozen at 04:42 and a clean dust-free rectangle where brass once rested.',
      ca: 'Busques clavades a les 04:42 i solc net a la fusta on reposava la clau de llautó.',
    },
    directorReflection: {
      pt: 'O golpe parece fatal durante cinco segundos — depois revela que só o que era falso caiu da mesa.',
      es: 'El robo parece mortal cinco segundos; al sexto comprendes que la cerradura miraba hacia adentro.',
      en: 'The theft looks fatal for five seconds—by the sixth you see the lock always faced inward.',
      ca: 'El robatori sembla mortal cinc segons; al sisè comprens que el pany mirava endins.',
    },
  },
  'act1-s2': {
    sceneId: 'act1-s2',
    crossRefCode: 'GLX-06-BEL',
    sensoryDetail: {
      pt: 'Estilhaços carmesim suspensos em câmara lenta sob luz de néon vermelho e ouro líquido nas bordas.',
      es: 'Esquirlas rojas suspendidas en cámara lenta con hilillos de oro brotando por cada fractura.',
      en: 'Crimson shards suspended in slow motion with hairline molten gold beading along every edge.',
      ca: 'Esquirles vermelles suspeses a càmera lenta amb filets d’or brollant per cada fractura.',
    },
    directorReflection: {
      pt: 'Partir o espelho evita morrer dentro da imagem que os outros pintaram de ti.',
      es: 'Quebrar el espejo impide asfixiarse dentro de una caricatura ajena.',
      en: 'Shattering the mirror keeps you from suffocating inside someone else’s caricature.',
      ca: 'Trencar el mirall impedeix ofegar-se dins una caricatura aliena.',
    },
  },
  'act1-s3': {
    sceneId: 'act1-s3',
    crossRefCode: 'GLX-03-SAN',
    sensoryDetail: {
      pt: 'Onda de choque de 132 BPM batendo nas costelas enquanto a espiral inverte a direção.',
      es: 'Golpe seco de 132 BPM vibrando en el esternón mientras el remolino invierte su sentido.',
      en: '132 BPM shockwave rattling the ribs as the spiral reverses direction.',
      ca: 'Cop sec de 132 BPM vibrant a l’estèrnum mentre el remolí inverteix el seu sentit.',
    },
    directorReflection: {
      pt: 'Quando o batidão entra depois da traição, a raiva ganha disciplina matemática.',
      es: 'Cuando estalla el batidão tras la ruptura, el vértigo adquiere geometría exacta.',
      en: 'Once batidão drops after betrayal, vertigo gains razor geometry.',
      ca: 'Quan esclata el batidão després de la ruptura, el vertigen adquireix geometria exacta.',
    },
  },
  'act1-s4': {
    sceneId: 'act1-s4',
    crossRefCode: 'GLX-06-MAR',
    sensoryDetail: {
      pt: 'Folha rasurada com dois horários incompatíveis da mesma noite.',
      es: 'Hoja rayada donde dos testimonios imposibles chocan letra contra letra.',
      en: 'Scored page where two irreconcilable accounts collide line by line.',
      ca: 'Full ratllat on dos testimonis impossibles xoquen lletra contra lletra.',
    },
    directorReflection: {
      pt: 'Marcos não apaga contradições: mostra-as lado a lado até o artifício cair sozinho.',
      es: 'Marcos jamás borra las contradicciones: las enfrenta hasta que la farsa cede.',
      en: 'Marcos never scrubs contradictions: he sets them face to face until artifice drops.',
      ca: 'En Marcos mai no esborra les contradiccions: les enfronta fins que la farsa cedeix.',
    },
  },
  'act1-s5': {
    sceneId: 'act1-s5',
    crossRefCode: 'GLX-03-HUM',
    sensoryDetail: {
      pt: 'Glifo 𓆃 piscando discretamente atrás dos estilhaços de vidro vermelho.',
      es: 'Glifo 𓆃 latiendo tenue detrás de la lluvia de vidrio rojo.',
      en: 'Glyph 𓆃 pulsing quietly behind raining crimson glass.',
      ca: 'Glif 𓆃 bategant tènue darrere la pluja de vidre vermell.',
    },
    directorReflection: {
      pt: 'Repara na sequência de glifos gravada aqui: é a chave muda do Ghost Signal.',
      es: 'Guarda el orden de estos glifos: abren la transmisión enterrada del Ghost Signal.',
      en: 'Note the glyph sequence carved here: it unlocks the buried Ghost Signal.',
      ca: 'Guarda l’ordre d’aquests glifs: obren la transmissió enterrada del Ghost Signal.',
    },
  },
  'act2-s1': {
    sceneId: 'act2-s1',
    crossRefCode: 'GLX-02-BEL',
    sensoryDetail: {
      pt: 'Vidro embaciado pelo frio noturno e uma moeda partida de bronze sobre o peitoril.',
      es: 'Cristal empañado por la madrugada fría y una moneda partida de bronce sobre el alféizar.',
      en: 'Cold dawn frost on window glass and a split bronze coin along the sill.',
      ca: 'Vidre entelat per la matinada freda i una moneda partida de bronze sobre l’ampit.',
    },
    directorReflection: {
      pt: 'Admitir que não chegaste a sustentar quem amavas dói mais do que apontar culpados lá fora.',
      es: 'Reconocer que no pudiste sostener lo amado exige más temple que señalar traidores.',
      en: 'Admitting you could not hold up who you loved asks steeper courage than blaming traitors.',
      ca: 'Reconèixer que no vas poder sostenir allò estimat exigeix més tremp que assenyalar traïdors.',
    },
  },
  'act2-s2': {
    sceneId: 'act2-s2',
    crossRefCode: 'GLX-02-SAN',
    sensoryDetail: {
      pt: 'O acorde desce de F#m para Dm9 como um elevador que corta dois andares sem travão.',
      es: 'El acorde desciende de F#m hacia Dm9 como un ascensor que cae dos plantas limpias.',
      en: 'Harmony drops from F#m into Dm9 like an elevator plummeting two clean floors.',
      ca: 'L’acord descendeix de F#m cap a Dm9 com un ascensor que cau dues plantes netes.',
    },
    directorReflection: {
      pt: 'É aqui que a música física traduz peso emocional sem usar uma única palavra exagerada.',
      es: 'Aquí la armonía ejecuta físicamente la gravedad sin necesidad de melodrama verbal.',
      en: 'Here harmony performs physical gravity without a shred of cheap melodrama.',
      ca: 'Aquí l’harmonia executa físicament la gravetat sense necessitat de melodrama verbal.',
    },
  },
  'act2-s3': {
    sceneId: 'act2-s3',
    crossRefCode: 'GLX-05-BEL',
    sensoryDetail: {
      pt: 'Arcos pendulares de bronze e ouro a 432 Hz oscilando com lentidão litúrgica.',
      es: 'Arcos pendulares de bronce y oro oscilando con cadencia litúrgica a 432 Hz.',
      en: 'Pendular bronze and gold arches swinging in liturgical 432 Hz slow time.',
      ca: 'Arcs pendulars de bronze i or oscil·lant amb cadència litúrgica a 432 Hz.',
    },
    directorReflection: {
      pt: 'A dívida atravessa-se de frente — compasso após compasso, até o peso virar ouro firme.',
      es: 'La deuda se cruza de frente, compás a compás, hasta convertir el lastre en metal noble.',
      en: 'Debt is walked through head-on, measure by measure, until dead ballast turns to noble gold.',
      ca: 'El deute es travessa de cara, compàs a compàs, fins a convertir el llast en metall noble.',
    },
  },
  'act2-s4': {
    sceneId: 'act2-s4',
    crossRefCode: 'GLX-05-PED',
    sensoryDetail: {
      pt: 'Anel de ouro golpeado num lado, liso no outro, brilhando em luz baixa.',
      es: 'Anillo de oro marcado en una cara por el impacto y bruñido como espejo en la opuesta.',
      en: 'Gold band dented on one flank by impact and mirror-burnished on the other.',
      ca: 'Anell d’or marcat en una cara per l’impacte i brunyit com a mirall a l’oposada.',
    },
    directorReflection: {
      pt: 'Vencedor ferido não finge invulnerabilidade: exibe a mossa como prova de travessia real.',
      es: 'Quien sobrevive lúcido no finge inocencia: muestra la muesca como carta de navegación.',
      en: 'A lucid survivor never fakes invulnerability: the dent serves as navigation chart.',
      ca: 'Qui sobreviu lúcid no fingeix innocència: mostra l’osca com a carta de navegació.',
    },
  },
  'act2-s5': {
    sceneId: 'act2-s5',
    crossRefCode: 'GLX-05-HUM',
    sensoryDetail: {
      pt: 'Veios de ouro quente correndo pelas junturas da pedra escura.',
      es: 'Filamentos de oro caliente sellando las junturas abiertas sobre la piedra negra.',
      en: 'Warm threads of liquid gold sealing open joints across black stone.',
      ca: 'Filaments d’or calent segellant les juntures obertes sobre la pedra negra.',
    },
    directorReflection: {
      pt: 'O teu silêncio nesta estação pesa tanto quanto os acordes do órgão.',
      es: 'Tu propio silencio en esta sala pesa tanto como las cuerdas graves.',
      en: 'Your silence inside this chamber weighs every bit as much as the low strings.',
      ca: 'El teu propi silenci en aquesta sala pesa tant com les cordes greus.',
    },
  },
  'act3-s1': {
    sceneId: 'act3-s1',
    crossRefCode: 'GLX-09-BEL',
    sensoryDetail: {
      pt: 'Ar transparente de madrugada após tempestade, raios dourados varrendo o chão cáustico.',
      es: 'Aire limpio tras la tormenta eléctrica y rayos áureos barriendo el suelo líquido.',
      en: 'Crisp post-storm dawn air and golden shafts sweeping across the liquid floor.',
      ca: 'Aire net després de la tempesta elèctrica i raigs auris escombrant el terra líquid.',
    },
    directorReflection: {
      pt: 'A redenção aqui não apaga a história — alinha todas as camadas numa só respiração coerente.',
      es: 'Aquí redención jamás significa amnesia: significa alinear todas las cicatrices en luz coherente.',
      en: 'Redemption here never means amnesia: it means aligning every scar inside coherent light.',
      ca: 'Aquí redempció mai no vol dir amnèsia: vol dir alinear totes les cicatrius en llum coherent.',
    },
  },
  'act3-s2': {
    sceneId: 'act3-s2',
    crossRefCode: 'GLX-10-PED',
    sensoryDetail: {
      pt: 'Os cinco artefactos alinhados em pentágono fechado à volta da coroa de 24k.',
      es: 'Cinco reliquias cerrando el pentágono eléctrico en torno a la corona de 24 quilates.',
      en: 'Five chrome relics locking a pentagonal circuit around the 24k gyro-crown.',
      ca: 'Cinc relíquies tancant el pentàgon elèctric entorn de la corona de 24 quirats.',
    },
    directorReflection: {
      pt: 'Nenhuma voz sozinha completa o circuito: Pedro, Marcos, Santos, Belentani e Tu fecham a estrela.',
      es: 'Ninguna voz solitaria completa el círculo: los cinco arquetipos cierran la bóveda.',
      en: 'No voice completes the circuit alone: all five archetypes seal the dome.',
      ca: 'Cap veu solitària completa el cercle: tots cinc arquetips tanquen la volta.',
    },
  },
  'act3-s3': {
    sceneId: 'act3-s3',
    crossRefCode: 'GLX-10-SAN',
    sensoryDetail: {
      pt: 'Astrolábio radial dourado girando em compasso lento 432 Hz sem estática.',
      es: 'Astrolabio radial girando sin fricción mientras el coro en 432 Hz envuelve la bóveda.',
      en: 'Radial golden astrolabe turning smoothly as the 432 Hz harmonic choir fills the dome.',
      ca: 'Astrolabi radial girant sense fricció mentre el cor a 432 Hz embolcalla la volta.',
    },
    directorReflection: {
      pt: 'Quando 432 Hz substituem a urgência ansiosa, o universo inteiro ganha tempo para respirar.',
      es: 'Al sustituir la prisa ansiosa por 432 Hz puros, la constelación entera recupera respiro.',
      en: 'Replacing anxious urgency with pure 432 Hz gives the whole constellation room to breathe.',
      ca: 'En substituir la pressa ansiosa per 432 Hz purs, la constel·lació sencera recupera alè.',
    },
  },
  'act3-s4': {
    sceneId: 'act3-s4',
    crossRefCode: 'GLX-10-MAR',
    sensoryDetail: {
      pt: 'Pergaminho digital gravado em ciano polar e letras douradas incorruptíveis.',
      es: 'Registro sellado en cian polar y tipografía áurea libre de error.',
      en: 'Record sealed cleanly in polar cyan and sharp liquid-gold type.',
      ca: 'Registre segellat en cian polar i tipografia àuria lliure d’error.',
    },
    directorReflection: {
      pt: 'Toda a crónica anterior ganha agora sentido retroativo como mapa de voo.',
      es: 'Toda la travesía previa adquiere ahora sentido retroactivo como carta estelar.',
      en: 'Every earlier rupture now makes retroactive sense as flight telemetry.',
      ca: 'Tota la travessia prèvia adquireix ara sentit retroactiu com a carta estel·lar.',
    },
  },
  'act3-s5': {
    sceneId: 'act3-s5',
    crossRefCode: 'GLX-10-HUM',
    sensoryDetail: {
      pt: 'Céu infinito aberto além do último acorde de «I Wrote a Song».',
      es: 'Horizonte abierto más allá de la última nota sostenida de la obra.',
      en: 'Open horizon stretching past the closing chord into the real night.',
      ca: 'Horitzó obert més enllà de l’última nota sostinguda de l’obra.',
    },
    directorReflection: {
      pt: 'Não um monumento parado — um ser humano em movimento constante. Obrigado por atravessar.',
      es: 'No una estatua acabada, sino un ser en devenir. Gracias por recorrer la galaxia hasta aquí.',
      en: 'Not a finished statue, but a human continually becoming. Thank you for walking the orbit.',
      ca: 'No una estàtua acabada, sinó un ésser en esdevenir. Gràcies per recórrer la galàxia fins aquí.',
    },
  },
}
