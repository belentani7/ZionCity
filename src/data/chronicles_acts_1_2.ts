import type { ChronicleAct } from './chronicles'

export const CHRONICLE_ACTS_1_2: ChronicleAct[] = [
  {
    actIndex: 0,
    id: 'act-0',
    code: 'ACT I · 01',
    tone: 'signal',
    kicker: {
      pt: 'Port 0xJUDAS · 138.98 MHz · São Paulo ↔ Barcelona',
      es: 'Port 0xJUDAS · 138.98 MHz · São Paulo ↔ Barcelona',
      en: 'Port 0xJUDAS · 138.98 MHz · São Paulo ↔ Barcelona',
      ca: 'Port 0xJUDAS · 138.98 MHz · São Paulo ↔ Barcelona',
    },
    title: {
      pt: 'O Sinal',
      es: 'La Señal',
      en: 'The Signal',
      ca: 'El Senyal',
    },
    subtitle: {
      pt: 'Antes do sistema, a voz · Dezasseis anos de frequência não dobrada',
      es: 'Antes del sistema, la voz · Dieciséis años de frecuencia sin domesticar',
      en: 'Before the system, the voice · Sixteen years of untamed frequency',
      ca: 'Abans del sistema, la veu · Setze anys de freqüència indòmita',
    },
    coordinates: '23°33′01″S 46°38′02″W → 41°23′15″N 02°10′07″E',
    frequencyHz: '54.00 Hz · 138.98 MHz',
    epigraph: {
      pt: '«Não começámos num palco iluminado; começámos numa divisão onde o único ouro era o reflexo da chuva na janela de vidro.»',
      es: '«No empezamos sobre un escenario iluminado; empezamos en una habitación donde el único oro era el reflejo de la lluvia sobre el cristal rojo.»',
      en: '«We did not begin under stage lights; we began in a room where the only gold was rain refracted across crimson glass.»',
      ca: '«No vam començar sota focus il·luminats; vam començar en una cambra on l’únic or era la pluja reflectida sobre el vidre vermell.»',
    },
    epigraphCite: 'Archivo DUCK STUDIOS · Cuaderno 01 (2010–2026)',
    scenes: [
      {
        id: 'act0-s1',
        indexLabel: 'Escena 01 · São Paulo / Asfalto Húmedo',
        timestamp: '02:14 BRT',
        location: 'Zona Sul, São Paulo',
        title: {
          pt: 'A Primeira Garganta no Trovão',
          es: 'La Primera Garganta bajo la Lluvia de Sodio',
          en: 'The First Throat Under Sodium Rain',
          ca: 'La Primera Gola sota la Pluja de Sodi',
        },
        paragraphs: [
          {
            pt: 'Em São Paulo, a chuva de fevereiro nunca cai limpa: desce carregando o vapor laranja dos candeeiros de sódio, o cheiro de ozono dos transformadores antigos e o pulsar distante de uma percussão que atravessa paredes de betão. Pedro tinha apenas dezasseis anos quando percebeu que a sua voz não servia para entreter salas mornas; servia para rasgar a humidade da noite quando tudo à volta insistia em permanecer mudo.',
            es: 'En São Paulo, la lluvia de febrero jamás cae neutra: desciende cargada con el vapor ámbar de las farolas de sodio, el olor eléctrico de transformadores viejos y el pulso remoto de un batidão que atraviesa muros de hormigón. Pedro comprendió a los dieciséis años que su voz no había nacido para agradar en salones tibios, sino para rajar la densidad de la noche cuando todo alrededor insistía en permanecer mudo.',
            en: 'In São Paulo, February rain never falls neutral: it descends heavy with sodium-vapor amber, the ozone sting of aging transformers, and a distant sub-bass pulse vibrating through concrete walls. At sixteen, Pedro understood his voice was never meant to flatter polite rooms—it existed to slice open the thick night when everything around him demanded silence.',
            ca: 'A São Paulo, la pluja de febrer mai no cau neutra: davalla carregada del vapor ambre dels fanals de sodi, l’olor elèctrica de transformadors vells i el pols remot d’un batidão que travessa murs de formigó. En Pedro va comprendre als setze anys que la seva veu no havia nascut per complaure sales tèbies, sinó per esquinçar la nit espessa quan tot al voltant insistia a callar.',
          },
          {
            pt: 'Um microfone condensador preso com fita isoladora e um pré-amplificador gasto foram os primeiros altares. Quando a cápsula aqueceu, o som devolveu algo que nenhum professor de canto sabia classificar: metade prece de MPB partida pela saudade, metade trovão industrial que se recusava a pedir licença ao futuro.',
            es: 'Un micrófono de condensador sujeto con cinta negra y un previo gastado fueron los primeros altares. Al calentarse la cápsula, el retorno devolvió una materia que ningún manual académico podía catalogar: mitad plegaria de MPB herida por la distancia, mitad trueno industrial que se negaba a pedir permiso al porvenir.',
            en: 'A condenser microphone wrapped in black tape and a worn preamp formed the first altar. As the capsule warmed, the monitor returned something no conservatory manual could classify: half Brazilian prayer torn by longing, half industrial thunder refusing to ask permission from the future.',
            ca: 'Un micròfon de condensador subjectat amb cinta negra i un previ gastat van ser els primers altars. Quan la càpsula es va escalfar, el retorn va tornar una matèria que cap manual acadèmic podia catalogar: meitat pregària de MPB ferida per la distància, meitat tro industrial que es negava a demanar permís al futur.',
          },
        ],
        dialogue: [
          {
            speaker: 'PEDRO · LA ROCA',
            color: '#FFD700',
            line: {
              pt: 'Não abaixes o ganho. Se o vidro vibrar até estalar, é porque finalmente afinámos na frequência certa.',
              es: 'No bajes la ganancia. Si el cristal vibra hasta agrietarse, es porque por fin dimos con la frecuencia real.',
              en: 'Do not pull the gain down. If the glass shakes until it cracks, it means we finally struck the true frequency.',
              ca: 'No baixis el guany. Si el vidre vibra fins a esquerdar-se, és perquè per fi hem trobat la freqüència real.',
            },
          },
          {
            speaker: 'MARCOS · CRONISTA',
            color: '#4DE8E0',
            line: {
              pt: 'Não é uma canção solta. É uma coordenada de sobrevivência que alguém vai abrir noutra latitude.',
              es: 'No es una canción suelta. Es una coordenada de supervivencia que alguien abrirá en otra latitud.',
              en: 'This is not a stray song. It is a survival coordinate someone will open in another latitude.',
              ca: 'No és una cançó solta. És una coordenada de supervivència que algú obrirà en una altra latitud.',
            },
          },
        ],
        marginNote: {
          pt: 'Nota Curatorial 01.A — As gravações originais desta fase conservam um zumbido residual de rede elétrica a 60 Hz convertido em bordão harmónico.',
          es: 'Nota Curatorial 01.A — Las tomas tempranas conservan un zumbido de red eléctrica de 60 Hz transmutado deliberadamente en bordón armónico.',
          en: 'Curatorial Note 01.A — Early reels preserve a 60 Hz power-grid hum intentionally transmuted into an architectural drone.',
          ca: 'Nota Curatorial 01.A — Les preses inicials conserven un brunzit de xarxa elèctrica de 60 Hz transmutat en bordó harmònic.',
        },
        sonicCue: 'F#3 · 185 Hz (432/440) · Tape Saturation +0.4 dB',
      },
      {
        id: 'act0-s2',
        indexLabel: 'Escena 02 · El Salto Atlántico',
        timestamp: '04:08 UTC',
        location: 'Atlántico Medio · Tránsito',
        title: {
          pt: 'A Mala de Cabos entre Dois Hemisférios',
          es: 'La Maleta de Cables entre Dos Hemisferios',
          en: 'A Suitcase of Cables Across Two Hemispheres',
          ca: 'La Maleta de Cables entre Dos Hemisferis',
        },
        paragraphs: [
          {
            pt: 'Atravessar o Atlântico com duas mochilas e um disco rígido cifrado não muda a cor do sangue, mas altera a densidade do eco. Entre o voo noturno e o primeiro inverno em Barcelona, Belentani descobriu o que significa traduzir uma língua de calor húmido para uma cidade de pedra fria, néon cortante e madrugadas que não perdoam hesitações.',
            es: 'Cruzar el Atlántico con dos mochilas y un disco cifrado no cambia el color de la sangre, pero sí transforma la densidad del eco. Entre el vuelo nocturno y el primer invierno catalán, Belentani descubrió lo que exige traducir una lengua de lluvia cálida a una ciudad de piedra seca, neón afilado y madrugadas que no conceden tregua.',
            en: 'Crossing the Atlantic with two backpacks and an encrypted drive never alters the color of blood, yet it reshapes the density of echo. Between the red-eye flight and his first Catalan winter, Belentani learned what it costs to translate a tongue of warm rain into a city of cold stone, razor neon, and unforgiving dawns.',
            ca: 'Travessar l’Atlàntic amb dues motxilles i un disc xifrat no canvia el color de la sang, però transforma la densitat de l’eco. Entre el vol nocturn i el primer hivern català, Belentani va descobrir què exigeix traduir una llengua de pluja càlida a una ciutat de pedra seca, neó esmolat i matinades sense treva.',
          },
          {
            pt: 'Nos auscultadores fechados do estúdio, a saudade deixou de ser retrato nostálgico para virar engenharia: o sub-baixo baixou dos 440 Hz convencionais para o patamar orgânico de 432 Hz, como quem ajusta o relógio biológico antes do impacto.',
            es: 'Dentro de los auriculares cerrados, la nostalgia dejó de ser postal sentimental para convertirse en arquitectura acústica: toda la afinación descendió del estándar de 440 Hz hasta el umbral orgánico de 432 Hz, calibrando el pulso antes del impacto.',
            en: 'Inside sealed studio headphones, longing stopped behaving like a sentimental postcard and became acoustic engineering: master pitch stepped down from sterile 440 Hz to the organic threshold of 432 Hz, calibrating the pulse before impact.',
            ca: 'Dins els auriculars tancats, la nostàlgia va deixar de ser postal sentimental per esdevenir arquitectura acústica: tota l’afinació va baixar de l’estàndard de 440 Hz fins al llindar orgànic de 432 Hz, calibrant el pols abans del xoc.',
          },
        ],
        dialogue: [
          {
            speaker: 'SANTOS · LA ANTENA',
            color: '#B026FF',
            line: {
              pt: 'Em 440 Hz a mistura brilha por fora mas fere o osso. A 432 Hz o peito abre espaço para a verdade.',
              es: 'En 440 Hz la mezcla brilla por fuera pero hiere el hueso. A 432 Hz el pecho abre espacio para decir la verdad.',
              en: 'At 440 Hz the mix glitters outside yet cuts the bone. At 432 Hz the chest opens space for the truth.',
              ca: 'A 440 Hz la mescla brilla per fora però fereix l’os. A 432 Hz el pit obre espai per dir la veritat.',
            },
          },
          {
            speaker: 'BELENTANI · NÚCLEO',
            color: '#FF003C',
            line: {
              pt: 'Então afina tudo por baixo da pele. Não queremos aplauso fácil; queremos ressonância inevitável.',
              es: 'Entonces afina todo por debajo de la piel. No buscamos aplauso fácil; buscamos resonancia inevitable.',
              en: 'Then tune everything beneath the skin. We are not chasing polite applause; we are building inevitable resonance.',
              ca: 'Doncs afina-ho tot per sota la pell. No busquem aplaudiment fàcil; busquem ressonància inevitable.',
            },
          },
        ],
        marginNote: {
          pt: 'Nota Curatorial 01.B — A proporção matemática 432/440 (0.981818…) governa cada oscilador e acorde do arquivo sonoro.',
          es: 'Nota Curatorial 01.B — La razón exacta 432/440 (0.981818…) rige cada oscilador y acorde de todo el archivo vivo.',
          en: 'Curatorial Note 01.B — The exact 432/440 scalar (0.981818…) governs every oscillator and harmonic triad in the archive.',
          ca: 'Nota Curatorial 01.B — La raó exacta 432/440 (0.981818…) regeix cada oscil·lador i acord de tot l’arxiu viu.',
        },
        sonicCue: 'Sub-Drone 54.00 Hz + 108.00 Hz · Phase Lock',
      },
      {
        id: 'act0-s3',
        indexLabel: 'Escena 03 · Barcelona / Port 0xJUDAS',
        timestamp: '03:17 CET',
        location: "L'Hospitalet / Barcelona",
        title: {
          pt: 'A Portadora 138.98 Acende no Escuro',
          es: 'La Portadora 138.98 Enciende en lo Oscuro',
          en: 'Carrier 138.98 Ignites in the Dark',
          ca: 'La Portadora 138.98 S’Encén en la Foscor',
        },
        paragraphs: [
          {
            pt: 'Às três e dezassete da manhã, com o monitor OLED a banhar a mesa de cromo e vidro em reflexos carmesim, o projeto deixou de ser apenas música. Cada ficheiro de áudio pediu geometria, cada cicatriz pediu uma órbita própria, e assim nasceu o Port 0xJUDAS: cinquenta galáxias ligadas por cinco assinaturas humanas.',
            es: 'A las tres y diecisiete de la madrugada, con el monitor bañando la mesa de obsidiana en reflejos carmesí, la obra dejó de caber en una pista estéreo. Cada archivo de audio exigió geometría, cada cicatriz reclamó su propia órbita, y así se abrió el Puerto 0xJUDAS: cincuenta galaxias entrelazadas por cinco firmas vivas.',
            en: 'At 3:17 AM, with the monitor bathing the obsidian desk in crimson reflections, the work outgrew a stereo track. Every audio stem demanded geometry, every scar claimed an orbit of its own, opening Port 0xJUDAS: fifty galaxies braided by five living signatures.',
            ca: 'A les tres i disset de la matinada, amb el monitor banyant la taula d’obsidiana en reflexos carmesí, l’obra va deixar de cabre en una pista estèreo. Cada arxiu d’àudio va exigir geometria, cada cicatriu va reclamar una òrbita, obrint el Port 0xJUDAS: cinquanta galàxies relligades per cinc signatures.',
          },
          {
            pt: 'Quem entra nesta sala já traz a sua própria frequência na manga. Não existe espectador neutro diante de um espelho de ouro líquido: ou atravessas o sinal, ou o ruído fecha a porta atrás de ti.',
            es: 'Quien entra en esta sala ya trae su propia frecuencia bajo la piel. No existe espectador neutral frente a un espejo de oro líquido: o atraviesas la señal, o el ruido vuelve a cerrar el umbral detrás de ti.',
            en: 'Anyone stepping into this room already carries their own frequency beneath the skin. There is no neutral spectator standing before a liquid-gold mirror: either you cross the signal, or static seals the threshold behind you.',
            ca: 'Qui entra en aquesta sala ja porta la seva pròpia freqüència sota la pell. No existeix espectador neutral davant un mirall d’or líquid: o travesses el senyal, o el soroll torna a tancar el llindar darrere teu.',
          },
        ],
        dialogue: [
          {
            speaker: 'HUMAN · INTERFAZ',
            color: '#F5F5F5',
            line: {
              pt: 'Estou a ver a órbita acender. Qual é o código para entrar sem queimar as mãos?',
              es: 'Veo la órbita encenderse frente a mí. ¿Cuál es la clave para cruzar sin quemarse?',
              en: 'I can see the orbit igniting ahead. What is the passkey to enter without burning?',
              ca: 'Veig l’òrbita encendre’s davant meu. Quina és la clau per travessar sense cremar-se?',
            },
          },
          {
            speaker: 'BELENTANI · NÚCLEO',
            color: '#FF003C',
            line: {
              pt: 'Não há senha secreta. O teu próprio arquivo já faz parte do sinal.',
              es: 'No hay contraseña oculta. Tu propio archivo ya forma parte de la señal.',
              en: 'There is no secret password. Your own file is already part of the signal.',
              ca: 'No hi ha contrasenya oculta. El teu propi arxiu ja forma part del senyal.',
            },
          },
        ],
        marginNote: {
          pt: 'Nota Curatorial 01.C — A frequência 138.98 MHz simboliza o canal não mapeado onde o arquivo pessoal do ouvinte passa a modular a constelação.',
          es: 'Nota Curatorial 01.C — La frecuencia 138.98 MHz designa el canal oculto donde la memoria del visitante entra en resonancia con la obra.',
          en: 'Curatorial Note 01.C — Frequency 138.98 MHz designates the unlisted channel where the visitor’s memory enters harmonic resonance with the work.',
          ca: 'Nota Curatorial 01.C — La freqüència 138.98 MHz designa el canal ocult on la memòria del visitant entra en ressonància amb l’obra.',
        },
        sonicCue: '138.98 MHz Beacon Harmonic · Glass Shimmer',
      },
    ],
    choicePrompt: {
      pt: 'Encruzilhada do Ato I — Ao receber a primeira portadora a 138.98 MHz, como respondes ao sinal?',
      es: 'Encrucijada del Acto I — Al recibir la primera portadora en 138.98 MHz, ¿cómo respondes a la señal?',
      en: 'Act I Crossroads — Receiving the first 138.98 MHz carrier wave, how do you answer the signal?',
      ca: 'Cruïlla de l’Acte I — En rebre la primera portadora a 138.98 MHz, com respons al senyal?',
    },
    choices: [
      {
        id: 'act0-listen',
        title: {
          pt: 'Custodiar o Silêncio Inicial',
          es: 'Custodiar el Silencio Inicial',
          en: 'Hold Custody of the Silence',
          ca: 'Custodiar el Silenci Inicial',
        },
        stance: {
          pt: 'Manténs a escuta em 432 Hz antes de tocar qualquer interruptor, deixando a memória assentar no vidro.',
          es: 'Sostienes la escucha en 432 Hz antes de mover nada, permitiendo que la memoria se pose sobre el cristal.',
          en: 'You hold listening steady at 432 Hz before touching a switch, letting memory settle on the glass.',
          ca: 'Sostens l’escolta a 432 Hz abans de moure res, deixant que la memòria reposi sobre el vidre.',
        },
        resonance: {
          pt: 'Afinidade registrada: Testemunha da Portadora (+Clareza Ciano).',
          es: 'Afinidad registrada: Testigo de la Portadora (+Claridad Cian).',
          en: 'Affinity logged: Witness of the Carrier (+Cyan Clarity).',
          ca: 'Afinitat registrada: Testimoni de la Portadora (+Claredat Cian).',
        },
        warpPalette: 'signal',
      },
      {
        id: 'act0-compile',
        title: {
          pt: 'Compilar a Frequência em Ouro',
          es: 'Compilar la Frecuencia en Oro',
          en: 'Compile the Frequency into Gold',
          ca: 'Compilar la Freqüència en Or',
        },
        stance: {
          pt: 'Abres o canal 0xJUDAS sem filtro, convertendo a tensão bruta da travessia em impulso luminoso.',
          es: 'Abres el canal 0xJUDAS sin filtro, convirtiendo la tensión bruta de la travesía en pulso luminoso.',
          en: 'You open channel 0xJUDAS unfiltered, forging raw crossing tension into luminous pulse.',
          ca: 'Obres el canal 0xJUDAS sense filtre, convertint la tensió bruta de la travessia en pols lluminós.',
        },
        resonance: {
          pt: 'Afinidade registrada: Arquitecto do Sinal (+Pulso Carmesim).',
          es: 'Afinidad registrada: Arquitecto de la Señal (+Pulso Carmesí).',
          en: 'Affinity logged: Architect of the Signal (+Crimson Pulse).',
          ca: 'Afinitat registrada: Arquitecte del Senyal (+Pols Carmesí).',
        },
        warpPalette: 'judas',
      },
    ],
  },
  {
    actIndex: 1,
    id: 'act-1',
    code: 'ACT II · 02',
    tone: 'judas',
    kicker: {
      pt: 'O Beijo, A Chave & O Espelho Partido',
      es: 'El Beso, La Llave y El Espejo Roto',
      en: 'The Kiss, The Key & The Broken Mirror',
      ca: 'El Petó, La Clau i El Mirall Trencat',
    },
    title: {
      pt: 'Traição',
      es: 'Traición',
      en: 'Betrayal',
      ca: 'Traïció',
    },
    subtitle: {
      pt: 'O roubo ritual antes da aurora · A chave nunca importou: era teste',
      es: 'El robo ritual antes del alba · La llave nunca importó: era test',
      en: 'The ritual theft before dawn · The key never mattered: it was a test',
      ca: 'El robatori ritual abans de l’alba · La clau mai va importar: era prova',
    },
    coordinates: '41°22′06″N 02°06′58″E · Sector 0xJUDAS',
    frequencyHz: '132 BPM · F#m · 432 Hz',
    epigraph: {
      pt: '«O traidor nunca entra pela janela partida; entra pela porta que tu mesmo deixaste encostada porque acreditavas na promessa.»',
      es: '«El traidor jamás entra por una ventana forzada; entra por la puerta que tú mismo dejaste entornada creyendo en la promesa.»',
      en: '«The betrayer never climbs through a smashed window; they walk through the door you left unlatched out of faith in a promise.»',
      ca: '«El traïdor mai no entra per una finestra forçada; entra per la porta que tu mateix vas deixar aclucada creient en la promesa.»',
    },
    epigraphCite: 'Códice 0xJUDAS · Estación 03 (El Robo)',
    scenes: [
      {
        id: 'act1-s1',
        indexLabel: 'Escena 01 · A Mesa de Madeira & O Ferro Frio',
        timestamp: '04:42 CET',
        location: 'Estudio Nocturno · Habitación Sur',
        title: {
          pt: 'Onde Estava a Chave às Quatro da Manhã',
          es: 'Donde Estaba la Llave a las Cuatro de la Mañana',
          en: 'Where the Key Lay at Four in the Morning',
          ca: 'On Era la Clau a les Quatre de la Matinada',
        },
        paragraphs: [
          {
            pt: 'Durante semanas a chave de latão repousou ao lado da chávena fria e do bloco de letras riscadas a grafite. Toda a gente supunha que guardava o acesso a um cofre ou a um contrato; na verdade guardava apenas o limite de confiança entre dois rostos exaustos.',
            es: 'Durante semanas la llave de latón reposó junto a una taza fría y al cuaderno de letras tachadas con grafito. Todos suponían que custodiaba una caja fuerte o un contrato secreto; en realidad solo medía el límite de confianza entre dos rostros extenuados bajo la lámpara ámbar.',
            en: 'For weeks the brass key rested beside a cold mug and a notebook of graphite-crossed verses. Everyone assumed it locked a safe or a hidden contract; in truth it measured only the fragile border of trust between two exhausted faces under the amber lamp.',
            ca: 'Durant setmanes la clau de llautó va reposar al costat d’una tassa freda i del quadern de lletres ratllades amb grafit. Tothom suposava que custodiava una caixa forta o un contracte secret; en realitat només mesurava el límit de confiança entre dos rostres extenuats.',
          },
          {
            pt: 'Quando Pedro regressou ao estúdio antes de clarear o céu, o ferro já não estava lá. Sobre a mesa ficara apenas um risco oblíquo na poeira dourada e o silêncio suspenso de quem sabe que o verdadeiro roubo nunca foi o metal, mas o pacto partido.',
            es: 'Cuando Pedro regresó antes de que rompiera el alba, el metal ya no estaba allí. Sobre la madera permanecía apenas una raya oblicua en el polvo dorado y esa quietud eléctrica de quien descubre que el verdadero robo jamás fue el objeto, sino la lealtad quebrada.',
            en: 'When Pedro returned before first light, the brass was gone. Nothing remained on the table except a diagonal scar in the golden dust and the electric stillness of realizing the true theft was never an object, but a broken oath.',
            ca: 'Quan en Pedro va tornar abans que claregés l’alba, el metall ja no hi era. Sobre la fusta restava només una ratlla obliqua a la pols daurada i aquella quietud elèctrica de qui descobreix que el veritable robatori mai va ser l’objecte, sinó la lleialtat trencada.',
          },
        ],
        dialogue: [
          {
            speaker: 'ECO DE JUDAS',
            color: '#E01E37',
            line: {
              pt: 'Levaste demasiado tempo a vigiar a fechadura. Eu só queria provar se eras capaz de sobreviver sem ela.',
              es: 'Tardaste demasiado vigilando la cerradura. Solo quise comprobar si eras capaz de seguir cantando sin ella.',
              en: 'You spent too long guarding the lock. I only wanted to test whether you could still sing without it.',
              ca: 'Vas trigar massa vigilant el pany. Només volia comprovar si eres capaç de continuar cantant sense ella.',
            },
          },
          {
            speaker: 'PEDRO · LA ROCA',
            color: '#FFD700',
            line: {
              pt: 'Podes ficar com o ferro. A chave nunca importou: a porta já estava dentro da minha voz.',
              es: 'Quédate con el hierro. La llave nunca importó: la puerta ya vivía dentro de mi propia voz.',
              en: 'Keep the brass. The key never mattered: the door already lived inside my own voice.',
              ca: 'Queda’t el ferro. La clau mai va importar: la porta ja vivia dins la meva pròpia veu.',
            },
          },
        ],
        marginNote: {
          pt: 'Nota Curatorial 02.A — Axioma central de belentani.base44.app: «A chave nunca importou. Era teste.»',
          es: 'Nota Curatorial 02.A — Axioma nuclear del canon: «La llave nunca importó. Era test.»',
          en: 'Curatorial Note 02.A — Core canon axiom: «The key never mattered. It was a test.»',
          ca: 'Nota Curatorial 02.A — Axioma nuclear del cànon: «La clau mai va importar. Era una prova.»',
        },
        sonicCue: 'JUDAS · 132 BPM Batidão Kick + Synth Horn',
      },
      {
        id: 'act1-s2',
        indexLabel: 'Escena 02 · O Beijo & A Marca Elétrica',
        timestamp: '05:09 CET',
        location: 'Corredor de Vidro Carmesim',
        title: {
          pt: 'A Fratura como Liturgia de Metal Líquido',
          es: 'La Fractura como Liturgia de Metal Líquido',
          en: 'Fracture as Liquid-Metal Liturgy',
          ca: 'La Fractura com a Litúrgia de Metall Líquid',
        },
        paragraphs: [
          {
            pt: 'Nenhum tratado explica o paradoxo do beijo que entrega: um gesto nascido para selar intimidade transforma-se no instante exato em que a luz branca se torna néon vermelho. Marcos recolheu as provas dessa madrugada como quem junta vidro partido sem calçar luvas.',
            es: 'Ningún tratado explica la paradoja del beso que entrega: un gesto nacido para sellar cercanía se vuelve el instante preciso en que la luz neutra estalla en neón carmesí. Marcos recogió los testimonios de aquella madrugada como quien recoge cristal roto sin guantes.',
            en: 'No treatise resolves the paradox of the kiss that hands you over: a gesture born for closeness becomes the exact second white light shatters into crimson neon. Marcos gathered the fragments of that night like someone picking up broken glass bare-handed.',
            ca: 'Cap tractat explica la paradoxa del petó que lliura: un gest nascut per segellar proximitat esdevé l’instant precís en què la llum neutra esclata en neó carmesí. En Marcos va recollir els testimonis d’aquella matinada com qui recull vidre trencat sense guants.',
          },
          {
            pt: 'Em vez de ocultar a fissura com cimento opaco, Belentani fundiu ouro de vinte e quatro quilates dentro das rachaduras — kintsugi industrial onde cada estilhaço devolve um ângulo novo do núcleo em chamas.',
            es: 'En lugar de tapar la fisura con yeso opaco, Belentani vertió oro líquido dentro de cada grieta: un kintsugi industrial donde cada esquirla refracta un ángulo nuevo del reactor.',
            en: 'Instead of plastering over the fissure, Belentani poured liquid gold into every seam: an industrial kintsugi where each shard refracts a sharper angle of the burning core.',
            ca: 'En lloc de tapar la fissura amb guix opac, Belentani va abocar or líquid dins cada esquerda: un kintsugi industrial on cada fragment refracta un angle nou del reactor.',
          },
        ],
        dialogue: [
          {
            speaker: 'MARCOS · CRONISTA',
            color: '#4DE8E0',
            line: {
              pt: 'Se eu escrever o que aconteceu sem suavizar o golpe, ninguém nos vai poder acusar de fingir paz.',
              es: 'Si escribo lo ocurrido sin suavizar el golpe, nadie podrá acusarnos jamás de fingir una paz falsa.',
              en: 'If I chronicle what happened without softening the blow, no one can ever accuse us of faking peace.',
              ca: 'Si escric el que va passar sense suavitzar el cop, ningú no ens podrà acusar mai de fingir una pau falsa.',
            },
          },
          {
            speaker: 'SANTOS · LA ANTENA',
            color: '#B026FF',
            line: {
              pt: 'Coloca o batidão atrás da confissão. Quando o sub-baixo golpeia, a dor transforma-se em arma de dança.',
              es: 'Pon el batidão detrás de la confesión. Cuando el subgrave golpea, el dolor se vuelve pista de combate y baile.',
              en: 'Drop the batidão behind the confession. When the sub-bass strikes, grief turns into kinetic ritual.',
              ca: 'Posa el batidão darrere la confessió. Quan el subgreu colpeja, el dolor esdevé pista de combat i dansa.',
            },
          },
        ],
        marginNote: {
          pt: 'Nota Curatorial 02.B — Os 10 monolitos espelhados que orbitam a cena 3D neste ato representam as estações da Mentira Partilhada.',
          es: 'Nota Curatorial 02.B — Los diez monolitos especulares que orbitan el reactor 3D en este acto encarnan los fragmentos del Espejo Roto.',
          en: 'Curatorial Note 02.B — The ten mirrored monoliths orbiting the 3D core in this act embody the shards of the Broken Mirror.',
          ca: 'Nota Curatorial 02.B — Els deu monòlits especulars que orbiten el reactor 3D en aquest acte encarnen els fragments del Mirall Trencat.',
        },
        sonicCue: 'Motivo Firma · 5 · ♭6 · 5 · 4 · ♭3 · 2 · 1',
      },
      {
        id: 'act1-s3',
        indexLabel: 'Escena 03 · A Ordem dos Glifos',
        timestamp: '05:33 CET',
        location: 'Órbita Ghost Signal · Núcleo Carmesim',
        title: {
          pt: 'A Sequência Gravada para Quem Sabe Olhar',
          es: 'La Secuencia Grabada para Quien Sabe Mirar',
          en: 'The Sequence Carved for Those Who Watch',
          ca: 'La Seqüència Gravada per a Qui Sap Mirar',
        },
        paragraphs: [
          {
            pt: 'No reverso do espelho estilhaçado ficaram cinco marcas de metal incandescente: a Asa da Antena, o Olho da Rocha, a Coluna Humana, a Chave da Vida do Cronista e o Sol Negro do Núcleo. Só quem lê a ordem oculta entende que a traição também deixou um mapa de regresso.',
            es: 'En el reverso del espejo quebrado quedaron cinco sellos incandescentes: el Ala de la Antena, el Ojo de la Roca, la Columna de la Interfaz, el Ankh del Cronista y el Sol del Núcleo. Quien descifra el orden comprende que incluso el caos dejó un mapa de retorno.',
            en: 'On the reverse of the shattered mirror remained five incandescent seals: the Wing of the Antenna, the Eye of the Rock, the Pillar of the Witness, the Ankh of the Chronicler, and the Sun of the Core. Whoever decodes the order learns even chaos left a return map.',
            ca: 'Al revers del mirall trencat van quedar cinc segells incandescents: l’Ala de l’Antena, l’Ull de la Roca, la Columna de la Interfície, l’Ankh del Cronista i el Sol del Nucli. Qui desxifra l’ordre comprèn que fins i tot el caos va deixar un mapa de retorn.',
          },
          {
            pt: 'Os três faróis fantasma nos confins do ecrã continuam a piscar para os teimosos: cada clique numa relíquia aproxima o colapso luminoso que nenhum algoritmo comum ousa calcular.',
            es: 'Las tres balizas fantasma en lo alto de la órbita siguen destellando para los obstinados: cada pulso sobre una reliquia acerca la convergencia que ningún algoritmo ordinario se atreve a calcular.',
            en: 'The three ghost beacons high in orbit keep pulsing for the relentless: every touch upon a relic draws closer the convergence no ordinary algorithm dares calculate.',
            ca: 'Les tres balises fantasma al cim de l’òrbita continuen llampegant per als obstinats: cada pols sobre una relíquia acosta la convergència que cap algoritme ordinari s’atreveix a calcular.',
          },
        ],
        dialogue: [
          {
            speaker: 'BELENTANI · NÚCLEO',
            color: '#FF003C',
            line: {
              pt: 'Não apagues as marcas de traição da parede. Grava-as como coordenadas para que não voltem a enganar ninguém.',
              es: 'No borres las marcas de la traición de la pared. Grábalas como coordenadas para que jamás vuelvan a engañar a ciegas.',
              en: 'Do not scrub the betrayal marks off the wall. Engrave them as coordinates so they never blind anyone again.',
              ca: 'No esborris les marques de la traïció de la paret. Grava-les com a coordenades perquè mai més tornin a enganyar a cegues.',
            },
          },
        ],
        marginNote: {
          pt: 'Nota Curatorial 02.C — Sequência canónica do Ghost Signal: 𓆃 → 𓂀 → 𓊽 → 𓋹 → 𓇳.',
          es: 'Nota Curatorial 02.C — Secuencia canónica de Ghost Signal grabada en memoria: 𓆃 → 𓂀 → 𓊽 → 𓋹 → 𓇳.',
          en: 'Curatorial Note 02.C — Canonical Ghost Signal sequence carved into memory: 𓆃 → 𓂀 → 𓊽 → 𓋹 → 𓇳.',
          ca: 'Nota Curatorial 02.C — Seqüència canònica de Ghost Signal gravada en memòria: 𓆃 → 𓂀 → 𓊽 → 𓋹 → 𓇳.',
        },
        sonicCue: 'Regla de la Octava · +12 Semitones Ignition',
      },
    ],
    choicePrompt: {
      pt: 'Encrucijada do Ato II — Perante o espelho estilhaçado pela traição, que uso dás aos fragmentos?',
      es: 'Encrucijada del Acto II — Frente al espejo roto por la traición, ¿qué destino das a las esquirlas?',
      en: 'Act II Crossroads — Standing before the mirror shattered by betrayal, what do you forge from the shards?',
      ca: 'Cruïlla de l’Acte II — Davant el mirall trencat per la traïció, quin destí dones als fragments?',
    },
    choices: [
      {
        id: 'act1-custody',
        title: {
          pt: 'Devolver a Chave ao Altar como Prova',
          es: 'Dejar la Llave sobre el Altar como Prueba',
          en: 'Leave the Key Upon the Altar as Witness',
          ca: 'Deixar la Clau sobre l’Altar com a Prova',
        },
        stance: {
          pt: 'Reconheces que o teste cumpriu o seu propósito e preservas cada estilhaço para compreender o espelho inteiro.',
          es: 'Reconoces que el test cumplió su función y preservas cada esquirla sin odiar el reflejo que devuelve.',
          en: 'You recognize the test served its purpose and preserve every shard without hating the reflection it returns.',
          ca: 'Reconeixes que la prova va complir la seva funció i conserves cada fragment sense odiar el reflex que torna.',
        },
        resonance: {
          pt: 'Afinidade registrada: Lucidez do Cronista.',
          es: 'Afinidad registrada: Lucidez del Cronista.',
          en: 'Affinity logged: Chronicler’s Lucidity.',
          ca: 'Afinitat registrada: Lucidesa del Cronista.',
        },
        warpPalette: 'judas',
      },
      {
        id: 'act1-transmute',
        title: {
          pt: 'Fundir os Estilhaços em Armadura Líquida',
          es: 'Fundir las Esquirlas en Armadura Líquida',
          en: 'Melt the Shards into Liquid Armor',
          ca: 'Fondre els Fragments en Armadura Líquida',
        },
        stance: {
          pt: 'Transformas o choque elétrico de Judas em combustível cinético para acelerar a rotação da coroa.',
          es: 'Conviertes el choque eléctrico de Judas en combustible cinético para acelerar el giro de la corona.',
          en: 'You convert the electric shock of Judas into kinetic fuel accelerating the molten crown.',
          ca: 'Converteixes el xoc elèctric de Judes en combustible cinètic per accelerar el gir de la corona.',
        },
        resonance: {
          pt: 'Afinidade registrada: Força de Combate 0xJUDAS.',
          es: 'Afinidad registrada: Voltaje 0xJUDAS.',
          en: 'Affinity logged: 0xJUDAS Voltage.',
          ca: 'Afinitat registrada: Voltatge 0xJUDAS.',
        },
        warpPalette: 'divida',
      },
    ],
  },
]
