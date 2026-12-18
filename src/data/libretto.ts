import type { LocalizedText, TrackData } from './belentani'

export interface LibrettoStanza {
  label: string
  stanza: LocalizedText
  harmonicAnalysis: LocalizedText
  intervalFormula: string
}

export interface LibrettoEntry {
  trackId: string
  motif: TrackData['motif']
  title: string
  keyCenter: string
  tuningNote: string
  mixingArchitecture: LocalizedText
  stanzas: LibrettoStanza[]
}

export const MUSIC_LIBRETTO: LibrettoEntry[] = [
  {
    trackId: 'judas-batidao',
    motif: 'judas',
    title: 'JUDAS (Batidão do Jay-jay)',
    keyCenter: 'F# Minor · 132 BPM',
    tuningNote: '54.00 Hz Sub-Kick · 432/440 Reference',
    mixingArchitecture: {
      pt: 'Canal 1 (Sub): senoidal pura em 54.00 Hz comprimida pelo bumbo 132 BPM. Canal 2 (Caixas): ruído branco filtrado em 1.8 kHz com cauda curta de sala metálica. Canal 3 (Voz & Lead): Motivo Firma dobrado em oitava no segundo compasso com saturação a válvulas.',
      es: 'Bus Sub: senoidal pura a 54.00 Hz anclada al bombo de 132 BPM. Bus Percusión: caja industrial de São Paulo cortada con filtro paso banda a 1.8 kHz. Bus Voz: Motivo Firma doblado +12 semitonos en el estribillo con saturación valvular.',
      en: 'Sub Bus: pure 54.00 Hz sine ducked tightly under the 132 BPM kick transient. Drum Bus: São Paulo street batidão snare band-passed around 1.8 kHz. Lead Bus: Signature Motif doubled +12 semitones at the chorus with warm tube saturation.',
      ca: 'Bus Sub: sinusoïdal pura a 54.00 Hz ancorada al bombo de 132 BPM. Bus Percussió: caixa industrial de São Paulo retallada amb filtre passa-banda a 1.8 kHz. Bus Veu: Motiu Signatura doblat +12 semitons a la tornada amb saturació valvular.',
    },
    stanzas: [
      {
        label: 'ESTROFA I · EL ROBO',
        intervalFormula: '5(C#4) → ♭6(D4) → 5(C#4) → 4(B3)',
        stanza: {
          pt: 'A porta cedeu antes das quatro da manhã.\nLevaste o ferro frio na palma da mão,\ncomo quem rouba fogo sem saber que queima o chão.',
          es: 'La puerta cedió antes del primer claror.\nTe llevaste el hierro frío en la palma,\ncreyendo desarmar la casa sin saber que ardía el suelo.',
          en: 'The latch yielded before the first pale light.\nYou pocketed cold brass inside your palm,\nsupposing you disarmed a house whose floor already burned.',
          ca: 'La porta va cedir abans de la primera claror.\nEt vas endur el ferro fred al palmell,\ncreient desarmar la casa sense saber que cremava el terra.',
        },
        harmonicAnalysis: {
          pt: 'Tensão frígia entre o quinto grau e a sexta menor descendente: cria o choque de traição imediata sobre o bumbo de 54 Hz.',
          es: 'Fricción inmediata entre el quinto grado y la sexta menor descendente: instala la sospecha dramática sobre el subgrave de 54 Hz.',
          en: 'Immediate Phrygian tension between 5 and flat-6 locks dramatic suspicion right over the 54 Hz sub kick.',
          ca: 'Fricció immediata entre el cinquè grau i la sisena menor descendent: instal·la la sospita dramàtica sobre el subgreu de 54 Hz.',
        },
      },
      {
        label: 'PRE-CORO · EL PULSO EN LA PIEDRA',
        intervalFormula: '♭3(A3) → 2(G#3) → ♭2(G3) → 1(F#3)',
        stanza: {
          pt: 'Contaste os passos pelo eco do corredor,\nmas a pedra guardava a frequência inteira\ne cada batida tua acendia o meu motor.',
          es: 'Contaste pasos sobre el mármol hueco del portal,\nsin advertir que la piedra retenía cada latido\nconvirtiendo tu huida en combustible de ignición.',
          en: 'You counted footsteps down the hollow marble hall,\nblind to how the stone saved every heartbeat\nand turned your getaway into ignition fuel.',
          ca: 'Vas comptar passos sobre el marbre buit del portal,\nsense advertir que la pedra retenia cada batec\nconvertint la teva fugida en combustible d’ignició.',
        },
        harmonicAnalysis: {
          pt: 'Passagem cromática discreta em Sol natural antes da tónica F#m prepara a explosão cinética do refrão.',
          es: 'Giro cromático fugaz sobre Sol natural antes de caer a F#m, tensando la cuerda justo antes del impacto.',
          en: 'Fleeting chromatic rub on natural G right before dropping to F#m tightens dramatic tension prior to impact.',
          ca: 'Gir cromàtic fugaç sobre Sol natural abans de caure a F#m, tibant la corda just abans de l’impacte.',
        },
      },
      {
        label: 'ESTRIBILLO · REGLA DE LA OCTAVA',
        intervalFormula: '♭3(A3) → 2(G#3) → 1(F#3) · +12st LIFT',
        stanza: {
          pt: 'A chave nunca importou, era só o teu teste.\nGiras na órbita vermelha quando a noite investe,\ne o ouro líquido nasce onde a ferida veste.',
          es: 'La llave nunca importó, era solo tu test.\nGiras en la órbita roja cuando rompe el compás,\ny el oro líquido brota donde aprendiste a arder.',
          en: 'The key never mattered, it was only your test.\nYou spin inside crimson orbit when the rhythm breaks,\nand molten gold pours straight out of the fracture.',
          ca: 'La clau mai va importar, era només la teva prova.\nGires en l’òrbita vermella quan trenca el compàs,\ni l’or líquid brolla on vas aprendre a cremar.',
        },
        harmonicAnalysis: {
          pt: 'No segundo compasso toda a voz principal sobe uma oitava inteira, convertendo o impacto emocional em hino cinético.',
          es: 'En el segundo compás la voz principal salta una octava exacta sobre el bajo, transformando la herida en himno kinético.',
          en: 'On bar two the lead leaps an exact octave above bass, turning injury into kinetic anthem.',
          ca: 'Al segon compàs la veu principal salta una octava exacta sobre el baix, transformant la ferida en himne cinètic.',
        },
      },
      {
        label: 'OUTRO · 0xJUDAS PROTOCOL',
        intervalFormula: 'F#5 Pedal · Sub Drop → 54.00 Hz',
        stanza: {
          pt: 'Não apago o teu nome do registo central:\ntorna-te a prova viva de que o metal suporta o sal\ne regressa ao eixo quando cai o temporal.',
          es: 'No borro tu rastro de la memoria central:\nquedas compilado en el cristal rojo como prueba fiel\nde que el oro sobrevive entero al temporal.',
          en: 'I strike no line of you from central memory:\nyou stay compiled inside red glass as standing proof\nthat gold survives the gale intact.',
          ca: 'No esborro el teu rastre de la memòria central:\nquedes compilat al vidre vermell com a prova fidel\nque l’or sobreviu sencer al temporal.',
        },
        harmonicAnalysis: {
          pt: 'A bateria cai repentinamente deixando apenas a tónica aguda e o subgrave de 54 Hz em respiração calma.',
          es: 'La percusión se corta de raíz dejando suspendidos el agudo en F#5 y el subgrave limpio en 54 Hz.',
          en: 'Percussion drops out cleanly, leaving only high F#5 and calm 54 Hz sub-bass breathing together.',
          ca: 'La percussió es talla d’arrel deixant suspesos l’agut en F#5 i el subgreu net a 54 Hz.',
        },
      },
    ],
  },
  {
    trackId: 'la-deuda',
    motif: 'deuda',
    title: 'La Deuda',
    keyCenter: 'F#m → Dm9 · 96 BPM',
    tuningNote: 'Chromatic Gravity Drop · 432 Hz',
    mixingArchitecture: {
      pt: 'Camas de cordas analógicas filtradas a 950 Hz para deixar ar ao redor da respiração vocal. O baixo elétrico e o subgrave dobram a queda F#m → Dm9 com portamento de 65 ms criando atração física palpável.',
      es: 'Cuerdas sintéticas filtradas a 950 Hz preservando aire íntimo alrededor de la voz. El bajo ejecuta la caída F#m → Dm9 con deslizamiento de 65 ms para provocar descenso físico en el pecho.',
      en: 'Warm low-passed synth strings at 950 Hz carving space around naked breath. Bass executes the F#m → Dm9 drop with a 65 ms glide producing real gravitational pull.',
      ca: 'Cordes sintètiques filtrades a 950 Hz preservant aire íntim al voltant de la veu. El baix executa la caiguda F#m → Dm9 amb lliscament de 65 ms provocant descens físic al pit.',
    },
    stanzas: [
      {
        label: 'ESTROFA I · EL BESO',
        intervalFormula: 'F#3 → C#4 → D4 (F#m to Dm9 Pivot)',
        stanza: {
          pt: 'Ficou um beijo suspenso no vidro da janela,\numa dívida antiga que o tempo não cancela,\nporque amar sem forças ainda é forma de vela.',
          es: 'Quedó un beso suspendido sobre el cristal oscuro,\nuna deuda invisible que el calendario no borra:\namar sin sostén también deja quemadura pura.',
          en: 'A kiss remained suspended across darkened glass,\nan invisible debt no calendar erases:\nloving past your strength still leaves a clean burn.',
          ca: 'Va quedar un petó suspès sobre el vidre fosc,\nun deute invisible que el calendari no esborra:\nestimar sense sostenir també deixa cremada pura.',
        },
        harmonicAnalysis: {
          pt: 'A passagem de F#m para Dm9 mantém a nota Fá# em comum enquanto o baixo desce duas terças menores — sensação de gravidade súbita.',
          es: 'El giro armónico hacia Dm9 conserva la nota común mientras el bajo cae: gravedad física en forma de acorde.',
          en: 'Pivoting into Dm9 keeps a shared upper tone as bass drops—physical gravity rendered as harmony.',
          ca: 'El gir harmònic cap a Dm9 conserva la nota comuna mentre el baix cau: gravetat física en forma d’acord.',
        },
      },
      {
        label: 'ESTROFA II · INVIERNO EN BARCELONA',
        intervalFormula: 'Dm9 → E6 → F#m(add11)',
        stanza: {
          pt: 'Caminhava com a chuva contra os óculos frios\nprometendo casas cheias de luz nos invernos vazios,\nmas os braços tremiam sob o peso dos rios.',
          es: 'Caminaba con lluvia fría frente al puerto gris\nprometiendo tejados firmes en invierno cerrado\nsin saber aún medir el peso de lo prometido.',
          en: 'I walked through cold harbor rain\npromising warm roofs across closed winters\nbefore knowing how to weigh what vows demand.',
          ca: 'Caminava amb pluja freda davant el port gris\nprometent teulades fermes en hivern tancat\nsense saber encara mesurar el pes del que prometia.',
        },
        harmonicAnalysis: {
          pt: 'O acorde E6 funciona como degrau luminoso frágil antes de voltar para a gravidade menor.',
          es: 'El acorde E6 actúa como destello pasajero de tregua antes de regresar a la gravedad menor.',
          en: 'The brief E6 chord casts a fleeting truce of light right before dropping back into minor gravity.',
          ca: 'L’acord E6 actua com a centelleig passatger de treva abans de tornar a la gravetat menor.',
        },
      },
      {
        label: 'PUENTE · CONFESIÓN',
        intervalFormula: 'Bm11 → C#7(#9) → F#m(432)',
        stanza: {
          pt: 'Não pago em esquecimento nem em flores de papel;\npago mantendo a verdade acesa neste anel.',
          es: 'No saldo la cuenta con olvido ni flores de cartón;\nla pago dejando limpia la música en el corazón.',
          en: 'I settle no ledger with amnesia or paper flowers;\nI pay by keeping every measure honest at the core.',
          ca: 'No saldo el compte amb oblit ni flors de cartró;\nel pago deixant neta la música al cor.',
        },
        harmonicAnalysis: {
          pt: 'Dominante alterada C#7(#9) prepara o regresso sem apagar a cicatriz harmónica da nona menor.',
          es: 'Dominante alterada C#7(#9) prepara el regreso sin disolver la cicatriz melancólica de la frase.',
          en: 'Altered dominant C#7(#9) prepares return without smoothing away the melancholic tension.',
          ca: 'Dominant alterada C#7(#9) prepara el retorn sense dissoldre la cicatriu melancòlica de la frase.',
        },
      },
      {
        label: 'FINAL · ORO EN EL VIDRIO',
        intervalFormula: 'F#m(9) Sustain · Tuning 432 Hz',
        stanza: {
          pt: 'Se algum dia perguntares onde foi parar o meu chão:\nfica nesta nota grave que não conhece perdão falso nem ilusão.',
          es: 'Si preguntas alguna noche dónde quedó el valor entero:\nvive en este grave honesto que no pide olvido fácil.',
          en: 'If ever on some quiet night you ask where the whole pledge went:\nit lives in this honest low tone that never begs easy amnesia.',
          ca: 'Si preguntes alguna nit on va quedar el valor sencer:\nviu en aquest greu honest que no demana oblit fàcil.',
        },
        harmonicAnalysis: {
          pt: 'Resolução em nona maior suspensa — dor transfigurada em nobreza sonora sem doçura artificial.',
          es: 'Cierre sobre novena añadida abierta: melancolía limpia elevada a arquitectura sin dulzor falso.',
          en: 'Closing on an open added ninth: stripped melancholy elevated into form free of false sweetness.',
          ca: 'Tancament sobre novena afegida oberta: malenconia neta elevada a arquitectura sense dolçor falsa.',
        },
      },
    ],
  },
  {
    trackId: 'apaga-a-luz',
    motif: 'apaga',
    title: 'Apaga a Luz',
    keyCenter: 'C Minor · 108 BPM',
    tuningNote: 'Nocturnal R&B Pocket · 432 Hz',
    mixingArchitecture: {
      pt: 'Estéreo estreito no baixo e largo nos sintetizadores de veludo Cm9. A reverberação tem pré-atraso de 45 ms para manter cada consoante próxima do ouvido no escuro.',
      es: 'Centro mono compacto en bajo y percusión; colchones Cm9 abiertos en estéreo amplio. El pre-delay de 45 ms deja cada sílaba vocal pegada al oído en la penumbra.',
      en: 'Tight mono focus across bass and pocket kick; lush wide stereo across Cm9 velvet pads. A 45 ms pre-delay holds every vocal syllable whisper-close.',
      ca: 'Centre mono compacte en baix i percussió; coixins Cm9 oberts en estèreo ampli. El pre-delay de 45 ms deixa cada síl·laba vocal enganxada a l’oïda en la penombra.',
    },
    stanzas: [
      {
        label: 'VERSO I · SÓDIO NO QUARTO',
        intervalFormula: 'Cm9 (C3-E♭3-G3-B♭3-D4)',
        stanza: {
          pt: 'A lâmpada fria do teto apaga qualquer verdade inteira,\ndesenha sombras de plástico onde a pele é verdadeira.\nToca o interruptor e deixa a madrugada ser fronteira.',
          es: 'El fluorescente blanco miente sobre la piel entera,\nfabrica ángulos muertos donde la noche es verdadera.\nBaja el interruptor y deja el neón en la frontera.',
          en: 'Overhead cold lamps lie across bare skin,\nforging dead angles where midnight runs true.\nKill the switch and leave neon at the border.',
          ca: 'El fluorescent blanc menteix sobre la pell sencera,\nfabrica angles morts on la nit és veritable.\nBaixa l’interruptor i deixa el neó a la frontera.',
        },
        harmonicAnalysis: {
          pt: 'Nona de Dó menor suspensa sobre pedal de tónica imóvel instala atmosfera R&B noturna e densa.',
          es: 'Novena de Do menor suspendida sobre pedal estable fija la gravedad sensual nocturna.',
          en: 'C minor ninth suspended above a steady tonic pedal sets dense nocturnal R&B gravity.',
          ca: 'Novena de Do menor suspesa sobre pedal estable fixa la gravetat sensual nocturna.',
        },
      },
      {
        label: 'ESTRIBILLO · BREU',
        intervalFormula: 'Cm9 → Fm9 → A♭maj7 → G7alt',
        stanza: {
          pt: 'Apaga a luz branca que inventa distância,\ndeixa o néon vermelho medir a constância.\nNa frequência certa o corpo não cansa.',
          es: 'Apaga la luz blanca que fabrica distancia,\ndeja que el neón rojo mida nuestra constancia.\nEn 432 Hz la noche no cansa.',
          en: 'Kill the white glare that breeds distance,\nlet crimson neon measure our endurance.\nTuned to 432 Hz, midnight never tires.',
          ca: 'Apaga la llum blanca que fabrica distància,\ndeixa que el neó vermell mesuri la nostra constància.\nA 432 Hz la nit no cansa.',
        },
        harmonicAnalysis: {
          pt: 'Acordes de nona menor em Dó menor com filtro passa-baixo aberto apenas até 1.4 kHz para intimidade vocal direta.',
          es: 'Acordes de novena en Do menor filtrados a 1.4 kHz para preservar cercanía vocal sin brillo artificial.',
          en: 'Warm Cm9 voicings low-passed around 1.4 kHz preserving close vocal presence without sterile sheen.',
          ca: 'Acords de novena en Do menor filtrats a 1.4 kHz per preservar proximitat vocal sense brillantor artificial.',
        },
      },
      {
        label: 'PUENTE · PULSO LENTO',
        intervalFormula: 'Fm11 → B♭13 → E♭maj9',
        stanza: {
          pt: 'Sem pressa de amanhecer nem medo de respirar devagar,\no grave segura o quarto enquanto a órbita gira sem parar.',
          es: 'Sin prisa de alba ni miedo a sostener el pulso lento,\nel subgrave abraza el cuarto mientras gira el firmamento.',
          en: 'No rush toward sunrise, no fear of slow breath:\nsub-bass cradles the room while stars turn overhead.',
          ca: 'Sense pressa d’alba ni por de sostenir el pols lent,\nel subgreu abraça la cambra mentre gira el firmament.',
        },
        harmonicAnalysis: {
          pt: 'Ciclo de quartas descendentes enriquece a cor harmónica sem quebrar o andamento constante de 108 BPM.',
          es: 'Ciclo suave de cuartas descendentes ilumina el puente sin alterar el bolsillo rítmico de 108 BPM.',
          en: 'Warm descending circle-of-fourths colors the bridge while preserving the hypnotic 108 BPM pocket.',
          ca: 'Cicle suau de quartes descendents il·lumina el pont sense alterar la butxaca rítmica de 108 BPM.',
        },
      },
    ],
  },
  {
    trackId: 'therapist',
    motif: 'therapist',
    title: 'Therapist',
    keyCenter: 'A Minor · 88 BPM',
    tuningNote: 'Sine Overtones · 216 / 432 Hz',
    mixingArchitecture: {
      pt: 'Senoides puras em 216 Hz e 432 Hz praticamente sem distorção harmónica garantem lucidez cirúrgica. A percussão entra só com estalos metálicos finos em 88 BPM como relógio clínico.',
      es: 'Senoides limpias a 216 Hz y 432 Hz prácticamente libres de saturación dibujan lucidez clínica. La percusión entra como tic de acero fino a 88 BPM marcando el diagnóstico.',
      en: 'Ultra-clean 216 Hz and 432 Hz sine waves draw clinical precision. Percussion sits back as crisp steel ticks at 88 BPM pacing the monologue.',
      ca: 'Sinusoïdals netes a 216 Hz i 432 Hz pràcticament lliures de saturació dibuixen lucidesa clínica. La percussió entra com a tic d’acer fi a 88 BPM marcant el diagnòstic.',
    },
    stanzas: [
      {
        label: 'SESIÓN I · DIAGNÓSTICO',
        intervalFormula: 'Am(add9) → Em/G → Fmaj7',
        stanza: {
          pt: 'Anotaste o meu caos numa folha pautada,\nprocurando o atalho para a cura domesticada.\nMas esta frequência não pede paz comprada.',
          es: 'Anotaste mi tormenta sobre ficha ordenada\nbuscando la ruta limpia hacia una calma prestada.\nPero mi pulso no cabe en tu receta cerrada.',
          en: 'You logged my turbulence onto neat lined paper\nsearching for clean shortcuts toward borrowed calm.\nYet my pulse refuses your tidy prescription.',
          ca: 'Vas anotar la meva tempesta sobre fitxa ordenada\ncercant la ruta neta cap a una calma prestada.\nPerò el meu pols no cap a la teva recepta tancada.',
        },
        harmonicAnalysis: {
          pt: 'Baixo descendente por grau conjunto (A → G → F) traduz um raciocínio implacável passo a passo.',
          es: 'Bajo descendente por grados conjuntos (A → G → F) articula un argumento implacable paso tras paso.',
          en: 'Stepwise descending bass (A → G → F) steps through an unyielding thesis line by line.',
          ca: 'Baix descendent per graus conjunts (A → G → F) articula un argument implacable pas rere pas.',
        },
      },
      {
        label: 'MONÓLOGO · EFEITO BELENTANI',
        intervalFormula: 'Am(add9) → Fmaj7 · Clean Sine Arpeggio',
        stanza: {
          pt: 'Dizes-me que a pressão parte os ossos por dentro;\neu respondo que o diamante só nasce no centro\ndonde ninguém aguenta ficar nem um momento.',
          es: 'Me adviertes que la presión quiebra el vidrio por dentro;\nyo respondo que el diamante solo cuaja en el centro\ndonde pocos soportan quedarse ni un momento.',
          en: 'You warn extreme pressure shatters glass from within;\nI answer diamond only crystallizes at the core\nwhere few endure standing for a single beat.',
          ca: 'M’adverteixes que la pressió trenca el vidre per dins;\njo responc que el diamant només qualla al centre\non pocs suporten quedar-s’hi ni un moment.',
        },
        harmonicAnalysis: {
          pt: 'A nona adicionada em Lá menor cria clareza clínica antes de o acorde Fmaj7 abrir espaço emocional amplo.',
          es: 'La novena añadida en La menor dibuja lucidez clínica antes de que Fmaj7 expanda el horizonte armónico.',
          en: 'Added 9th in A minor casts clinical clarity right before Fmaj7 widens the harmonic horizon.',
          ca: 'La novena afegida en La menor dibuixa lucidesa clínica abans que Fmaj7 expandeixi l’horitzó harmònic.',
        },
      },
      {
        label: 'CIERRE · LUCIDEZ',
        intervalFormula: 'Dm9 → E7sus4 → Am(432)',
        stanza: {
          pt: 'Não preciso de anestesia para esquecer o nome da dor:\npreciso da lupa limpa para transformá-la em motor.',
          es: 'No busco anestesia tibia para olvidar la herida:\nquiero el cristal claro que la convierta en salida.',
          en: 'I want no lukewarm sedative to numb the wound away:\nI want sharp glass clear enough to forge it into motion.',
          ca: 'No vull anestèsia tèbia per oblidar la ferida:\nvull el vidre clar que la converteixi en sortida.',
        },
        harmonicAnalysis: {
          pt: 'Suspensão de quarta em Mi resolve sem peso, deixando a senoidal pura em 216 Hz vibrar sozinha.',
          es: 'Suspensión limpia sobre E7sus4 desembocando en una única senoidal pura a 216 Hz.',
          en: 'Clean E7sus4 suspension clearing directly into a single pure 216 Hz sine wave.',
          ca: 'Suspensió neta sobre E7sus4 desembocant en una única sinusoïdal pura a 216 Hz.',
        },
      },
    ],
  },
  {
    trackId: 'mon-amour',
    motif: 'monamour',
    title: 'Mon Amour & Lento (with HeyDuck)',
    keyCenter: 'G Major 7 · 92 BPM',
    tuningNote: '4m01s Tape Session · HeyDuck',
    mixingArchitecture: {
      pt: 'Mistura em fita de duas pistas junto com HeyDuck na DUCK STUDIOS: calor analógico natural, transientes redondos nos médios e voz principal sem correção mecânica para conservar a vibração real da noite.',
      es: 'Sesión abierta junto a HeyDuck en DUCK STUDIOS: textura cálida de cinta, medios redondos y voz cruda sin cuantización artificial para respetar los 4m01s íntegros de toma real.',
      en: 'Open tape session alongside HeyDuck at DUCK STUDIOS: analog ribbon warmth, rounded mid-range, and unquantized vocal breath honoring the raw 4m01s take.',
      ca: 'Sessió oberta amb HeyDuck a DUCK STUDIOS: textura càlida de cinta, mitjans rodons i veu crua sense quantització artificial per respectar els 4m01s íntegres de presa real.',
    },
    stanzas: [
      {
        label: 'CARTA I · 92 BPM',
        intervalFormula: 'Gmaj7 → Em9 → Cmaj7 → D6',
        stanza: {
          pt: 'Quatro minutos e um segundo de pele exposta,\nsem filtro elegante para esconder a resposta:\nquem sangra em néon vermelho não vira as costas.',
          es: 'Cuatro minutos y un segundo sin defensa armada,\nsin barniz tibio para suavizar la mirada:\nquien sangra neón rojo jamás da media vuelta.',
          en: 'Four minutes and one second unarmored,\nno lukewarm varnish softening the gaze:\nwhoever bleeds crimson neon never turns away.',
          ca: 'Quatre minuts i un segon sense defensa armada,\nsense vernís tèbi per suavitzar la mirada:\nqui sagna neó vermell mai no gira cua.',
        },
        harmonicAnalysis: {
          pt: 'Sétima maior cálida em Sol com movimento analógico triangular que evoca memória real sem cinismo.',
          es: 'Séptima mayor cálida en Sol sobre ondas triangulares orgánicas que sostienen la honestidad sin cinismo.',
          en: 'Warm Gmaj7 voicings on organic triangle waves holding unguarded honesty without cynicism.',
          ca: 'Setena major càlida en Sol sobre ones triangulars orgàniques que sostenen l’honestedat sense cinisme.',
        },
      },
      {
        label: 'CARTA II · LENTO NO PORTAL',
        intervalFormula: 'Cmaj7 → Am11 → D13sus4',
        stanza: {
          pt: 'Deixa o tempo cair devagar como ouro em fio fino,\nninguém apressa o mar entre o Brasil e o teu destino.',
          es: 'Deja que el tiempo caiga despacio en hilo de oro,\nnadie apresura el mar cuando guarda nuestro tesoro.',
          en: 'Let time pour slowly in a thread of liquid gold;\nno one hurries the sea when both shores speak the truth.',
          ca: 'Deixa que el temps caigui a poc a poc en fil d’or,\nningú no apressa el mar quan guarda el nostre tresor.',
        },
        harmonicAnalysis: {
          pt: 'A décima terceira suspensa em Ré atrasa a resolução de propósito para alargar a respiração da frase.',
          es: 'La decimotercera suspendida en Re retrasa el reposo a propósito para ensanchar el aliento.',
          en: 'A suspended D13 delays resolution on purpose to widen the phrasing breath.',
          ca: 'La tretzena suspesa en Re retarda el repòs expressament per eixamplar l’alè.',
        },
      },
      {
        label: 'CODA · HEYDUCK SESSION',
        intervalFormula: 'Gmaj9 Fade · Analog Tape Floor',
        stanza: {
          pt: 'Quando o gravador estala aos quatro minutos e um,\nresta a verdade inteira sem disfarce nenhum.',
          es: 'Cuando la cinta marca el último segundo cuatro cero uno,\nqueda la verdad limpia sin disfraz oportuno.',
          en: 'When the tape clicks off at four minutes and one,\nonly plain truth remains without a spare disguise.',
          ca: 'Quan la cinta marca l’últim segon quatre zero u,\nresta la veritat neta sense cap disfressa oportuna.',
        },
        harmonicAnalysis: {
          pt: 'Decaimento natural da fita analógica mantendo a nona maior brilhante até desaparecer no ruído estelar.',
          es: 'Caída orgánica de cinta conservando la novena mayor abierta hasta fundirse con el cielo.',
          en: 'Organic tape decay holding the open major ninth as sound melts into starlight.',
          ca: 'Caiguda orgànica de cinta conservant la novena major oberta fins a fondre’s amb el cel.',
        },
      },
    ],
  },
  {
    trackId: 'i-wrote-a-song',
    motif: 'song',
    title: 'I Wrote a Song',
    keyCenter: 'E Minor · 100 BPM',
    tuningNote: 'Origin Carrier · First Seed',
    mixingArchitecture: {
      pt: 'Voz nua próxima ao microfone condensador com baixo descendente contínuo (E → D → C → B). Serve de semente harmónica de onde brota todo o resto do catálogo sónico.',
      es: 'Voz cercana de condensador sobre bajo descendente continuo (E → D → C → B). Semilla armónica primaria de la que germina toda la discografía posterior.',
      en: 'Close condenser vocal balanced against a stepwise descending bass (E → D → C → B). Primary harmonic seed from which the entire catalog grew.',
      ca: 'Veu propera de condensador sobre baix descendent continu (E → D → C → B). Llavor harmònica primària de la qual germina tota la discografia posterior.',
    },
    stanzas: [
      {
        label: 'PRIMERA SEÑAL',
        intervalFormula: 'Em9 → Cmaj7 → G → D/F#',
        stanza: {
          pt: 'Antes dos shaders, antes do ouro e do nome Judas,\nescrevi uma canção com duas mãos nuas\npara que a noite não fosse apenas tua nem minha: fosse nossa.',
          es: 'Antes del oro, antes del código y del nombre Judas,\nescribí una canción con las manos desnudas\npara que ninguna frontera nos dejara mudos.',
          en: 'Before shaders, before molten gold and the name Judas,\nI wrote a song bare-handed in the dark\nso no border could ever strike us mute.',
          ca: 'Abans dels shaders, abans de l’or i del nom Judes,\nvaig escriure una cançó amb les mans nues\nperquè cap frontera no ens deixés muts.',
        },
        harmonicAnalysis: {
          pt: 'Baixo descendente por grau conjunto (G → F#) que inaugura toda a arquitetura melódica do projeto.',
          es: 'Bajo descendente por grado conjunto que funda la arquitectura melódica completa de Belentani.',
          en: 'Stepwise descending bass line establishing Belentani’s entire melodic foundation.',
          ca: 'Baix descendent per grau conjunt que funda l’arquitectura melòdica completa de Belentani.',
        },
      },
      {
        label: 'ESTRIBILLO DE ORIGEN',
        intervalFormula: 'Em → D6 → Cmaj9 → Bsus4 → B',
        stanza: {
          pt: 'Aos dezasseis anos sem mapa nem catedral,\ncantava para o vidro tentando vencer o temporal.\nHoje a mesma semente sustenta o portal.',
          es: 'Con dieciséis años sin mapa ni estudio mayor,\ncantaba al cristal buscando salida al dolor.\nHoy esa misma nota enciende todo el reactor.',
          en: 'At sixteen without star chart or grand studio,\nI sang to the window fighting down the gale.\nToday that same note lights the entire reactor.',
          ca: 'Amb setze anys sense mapa ni estudi major,\ncantava al vidre cercant sortida al dolor.\nAvui aquesta mateixa nota encén tot el reactor.',
        },
        harmonicAnalysis: {
          pt: 'Dominante suspensa Bsus4 abrindo a porta cíclica de regresso ao primeiro acorde de todo o universo.',
          es: 'Cadencia clásica Bsus4 → B que reabre perpetuamente el ciclo sin cerrar la historia.',
          en: 'Classic Bsus4 → B lift eternally reopening the cycle without closing the story.',
          ca: 'Cadència clàssica Bsus4 → B que reobre perpètuament el cicle sense tancar la història.',
        },
      },
      {
        label: 'CIERRE · SEMILLA OMEGA',
        intervalFormula: 'Em9 → 432 Hz Harmonic Halo',
        stanza: {
          pt: '«The final track may be shorter. The universe never is.»\nCada nota que cantaste vive acesa nesta matriz.',
          es: '«The final track may be shorter. The universe never is.»\nCada compás sincero sigue vivo en esta matriz.',
          en: '“The final track may be shorter. The universe never is.”\nEvery honest measure burns alive inside this matrix.',
          ca: '«The final track may be shorter. The universe never is.»\nCada compàs sincer segueix viu dins aquesta matriu.',
        },
        harmonicAnalysis: {
          pt: 'A última nota liga harmonicamente a primeira canção à décima estação OMEGA através da quinta comum.',
          es: 'La nota conclusiva enlaza por quinta justa con la décima estación OMEGA cerrando la órbita.',
          en: 'Closing tone connects by open fifth straight into OMEGA station ten, completing the orbit.',
          ca: 'La nota conclusiva enllaça per quinta justa amb la desena estació OMEGA tancant l’òrbita.',
        },
      },
    ],
  },
]
