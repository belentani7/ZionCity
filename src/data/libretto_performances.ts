import type { LocalizedText } from './belentani'

export interface TrackPerformanceDossier {
  trackId: string
  stageVenue: string
  lightingCueSpec: string
  vocalMicrophoneRig: string
  stageArchitecture: LocalizedText
  crowdResonance: LocalizedText
  liveArrangementVariation: LocalizedText
  closingStageLine: LocalizedText
}

export const LIBRETTO_PERFORMANCE_DOSSIERS: Record<string, TrackPerformanceDossier> = {
  'judas-batidao': {
    trackId: 'judas-batidao',
    stageVenue: 'SALÓN APOLO · BARCELONA ↔ SUBTERRÂNEO PAULISTA',
    lightingCueSpec: '1650K Crimson Strobe · Dual Mirror Scan · 04:42 Freeze',
    vocalMicrophoneRig: 'Dynamic Supercardioid + Hardware Saturation Loop',
    stageArchitecture: {
      pt: 'No palco, «JUDAS (O Batidão)» começa com todas as luzes frontais apagadas por dezassete segundos inteiros. Apenas duas linhas de laser carmesim cortam a fumaça na altura dos olhos enquanto o sub-baixo de 54 Hz prepara o chão para o primeiro impacto seco da caixa.',
      es: 'En directo, «JUDAS (O Batidão)» abre con toda la iluminación frontal muerta durante diecisiete segundos exactos. Solo dos haces carmesí rebanan el humo a la altura de la mirada mientras el subgrave de 54 Hz hace vibrar la tarima antes del primer golpe seco.',
      en: 'Live onstage, “JUDAS (O Batidão)” opens with every front fixture killed for seventeen exact seconds. Two razor crimson beams cut through stage haze at eye height while 54 Hz sub energy primes the wooden deck ahead of the first dry snare snap.',
      ca: 'En directe, «JUDAS (O Batidão)» obre amb tota la il·luminació frontal morta durant disset segons exactes. Només dos feixos carmesí llesquen el fum a l’alçada de la mirada mentre el subgreu de 54 Hz fa vibrar l’entarimat abans del primer cop eixut.',
    },
    crowdResonance: {
      pt: 'No refrão final a pista responde em coro sobre a quinta descendente antes mesmo da letra entrar em Português ou Espanhol, transformando um ajuste de contas privado numa cerimónia coletiva de aço.',
      es: 'En el estribillo de cierre la sala entera canta la caída de quinta antes incluso de que entre la letra bilingüe, mudando un ajuste íntimo de cuentas en ceremonia colectiva de hierro.',
      en: 'By the closing chorus the floor sings the descending fifth back before a bilingual syllable drops, flipping a private reckoning into an iron communal rite.',
      ca: 'A la tornada de tancament la sala sencera canta la caiguda de quinta abans fins i tot que entri la lletra bilingüe, mudant un ajust íntim de comptes en cerimònia col·lectiva de ferro.',
    },
    liveArrangementVariation: {
      pt: 'Ao vivo a ponte ganha dezasseis compassos extras apenas com baixo distorcido e respiração amplificada no microfone de mão.',
      es: 'En gira el puente gana dieciséis compases adicionales sostenidos solo por subgrave saturado y respiración seca frente al micrófono.',
      en: 'On tour the bridge gains sixteen naked bars driven purely by clipped sub-bass and breath close against the grille.',
      ca: 'En gira el pont guanya setze compassos addicionals sostinguts només per subgreu saturat i respiració eixuta davant del micròfon.',
    },
    closingStageLine: {
      pt: '«Se levaste a chave às 04:42, hoje vais ouvir a fechadura cantar inteira.»',
      es: '«Si te llevaste la llave a las 04:42, esta noche escuchas cantar toda la cerradura.»',
      en: '“If you walked out with the key at 04:42, tonight you listen to the whole vault lock sing.”',
      ca: '«Si et vas emportar la clau a les 04:42, aquesta nit escoltes cantar tot el pany.»',
    },
  },
  'la-deuda': {
    trackId: 'la-deuda',
    stageVenue: 'TEATRO MARSANO / SALA LUZ DE GAS · 432 HZ',
    lightingCueSpec: '2300K Molten Amber Followspot · Slow Gold Shutter Fade',
    vocalMicrophoneRig: 'Large-Diaphragm Tube Condenser + Plate Hall 3.8s',
    stageArchitecture: {
      pt: 'Quando entra «La Deuda», toda a bateria eletrónica sai de cena durante o primeiro verso. Fica apenas um piano vertical levemente desafinado para 432 Hz e um único foco âmbar sobre a cadeira de ferro ao centro do tablado.',
      es: 'Cuando arranca «La Deuda», toda percusión industrial abandona la sala durante el primer verso. Quedan únicamente las teclas calibradas a 432 Hz y un foco ámbar estrecho sobre la silla metálica en mitad del escenario.',
      en: 'As “La Deuda” enters, electronic drums cut completely through verse one. Only weighted keys tuned to 432 Hz remain beneath one narrow amber spot over an iron chair dead center.',
      ca: 'Quan arrenca «La Deuda», tota percussió industrial abandona la sala durant el primer vers. Resten únicament les tecles calibrades a 432 Hz i un focus ambre estret sobre la cadira metàl·lica al bell mig de l’escenari.',
    },
    crowdResonance: {
      pt: 'O silêncio da plateia nesta faixa costuma ser tão espesso que se ouve o roçar da sola no chão antes de cada respiro vocal antes do refrão.',
      es: 'El silencio del público en este tema suele espesarse tanto que el murmullo de los vasos se apaga por completo antes del primer suspiro del estribillo.',
      en: 'Audience hush across this ballad thickens to the point bar glass noise vanishes ahead of each chorus inhale.',
      ca: 'El silenci del públic en aquest tema acostuma a espessir-se tant que el murmuri dels gots s’apaga del tot abans del primer sospir de la tornada.',
    },
    liveArrangementVariation: {
      pt: 'No final do último refrão um violoncelo gravado ao vivo dobra a nota pedal de fá sustenido três oitavas abaixo da voz.',
      es: 'Al cierre del último estribillo un chelo en directo duplica el pedal de fa sostenido tres octavas bajo la voz.',
      en: 'Through the ending refrain a live cello doubles the F-sharp drone three octaves under vocal line.',
      ca: 'Al tancament de l’última tornada un violoncel en directe duplica el pedal de fa sostingut tres octaves sota la veu.',
    },
    closingStageLine: {
      pt: '«Amar nunca prometeu saldo positivo — apenas verdade inteira na hora de fechar o livro.»',
      es: '«Querer jamás prometió saldo fácil; solo exige verdad limpia al cerrar la cuenta.»',
      en: '“Loving never promised an easy balance sheet—only clean truth at closing ledger.”',
      ca: '«Estimar mai va prometre saldo fàcil; només exigeix veritat neta en tancar el compte.»',
    },
  },
  'apaga-a-luz': {
    trackId: 'apaga-a-luz',
    stageVenue: 'RAVAL BLACKOUT ROOM · BARCELONA',
    lightingCueSpec: '1400K Tungsten Filament Only · Zero LED Wash',
    vocalMicrophoneRig: 'Ribbon Mic + Spring Echo Tank + Close Proximity',
    stageArchitecture: {
      pt: 'Em «Apaga a Luz», os refletores principais desligam por completo para honrar a noite em que a faixa foi escrita no Raval. Duas lâmpadas de filamento baixo iluminam apenas os contornos das mãos sobre o sintetizador.',
      es: 'Durante «Apaga a Luz», todo foco LED general queda apagado en tributo fiel a la noche en que nació en el Raval. Dos bombillas bajas de filamento dibujan solo el perfil de las manos sobre el sintetizador.',
      en: 'During “Apaga a Luz”, house LED rigs drop black in homage to the Raval night of its writing. Two bare tungsten bulbs pick out knuckles over black keys alone.',
      ca: 'Durant «Apaga a Luz», tot focus LED general resta apagat en tribut fidel a la nit en què va néixer al Raval. Dues bombetes baixes de filament dibuixen només el perfil de les mans sobre el sintetitzador.',
    },
    crowdResonance: {
      pt: 'As pessoas param de filmar com telemóveis assim que o primeiro Cm9 entra: ninguém quer luz azul falsa num quarto feito para escutar no escuro.',
      es: 'La gente baja los teléfonos en cuanto suena el primer Cm9: nadie soporta pantallas frías dentro de un cuarto diseñado para oír a oscuras.',
      en: 'Phones drop into pockets on the opening Cm9 voicing: nobody tolerates cold blue glass in a dark listening room.',
      ca: 'La gent abaixa els telèfons tan bon punt sona el primer Cm9: ningú suporta pantalles fredes dins d’una cambra pensada per sentir a les fosques.',
    },
    liveArrangementVariation: {
      pt: 'O ritmo de batidão entra apenas no último minuto como maré lenta atrás de uma voz sussurrada sem eco artificial.',
      es: 'El pulso entra únicamente en el tramo final como marea honda tras una voz dicha casi al oído.',
      en: 'Low pulse percussion joins only across the final minute like deep tide behind dry whispered close vocals.',
      ca: 'El pols entra únicament al tram final com marea fonda rere una veu dita gairebé a l’orella.',
    },
    closingStageLine: {
      pt: '«Só quem apaga a vitrina descobre o que ainda arde no próprio peito.»',
      es: '«Solo quien apaga el escaparate descubre qué sigue ardiendo dentro por luz propia.»',
      en: '“Only whoever kills shop-window bulbs finds what still burns inside under its own flame.”',
      ca: '«Només qui apaga l’aparador descobreix què segueix cremant dins per llum pròpia.»',
    },
  },
  therapist: {
    trackId: 'therapist',
    stageVenue: 'EL PRAT / CLINICAL TOWER · ISOLATION STAGE',
    lightingCueSpec: '5400K Surgical Steel Sweep · Polar Cyan Grid Pulse',
    vocalMicrophoneRig: 'Dual Matched Condensers · Hard Split-Side Double Track',
    stageArchitecture: {
      pt: 'Nesta apresentação o cenário divide-se ao meio por um espelho semi-transparente que reflete o público enquanto a luz ciana varre a silhueta em tempo real com os batimentos graves.',
      es: 'En escena la tarima se divide con un cristal semirreflectante que devuelve al público su propia sombra mientras un barrido cian clínico acompaña cada pulsación grave.',
      en: 'Stage architecture bifurcates down middle across half-silvered mirror glass reflecting the crowd whenever polar-cyan sweeps track bass hits.',
      ca: 'En escena l’entarimat es divideix amb un vidre semireflectant que retorna al públic la seva pròpia ombra mentre un escombrat cian clínic acompanya cada pulsació greu.',
    },
    crowdResonance: {
      pt: 'Funciona como espelho clínico coletivo: o riso seco e a confissão amarga acontecem no mesmo verso sem pedir permissão moral.',
      es: 'Opera como consulta abierta a toda la sala: la ironía seca y la herida abierta conviven en la misma estrofa sin pedir absolución.',
      en: 'Works like an open consultation chamber across the floor: dry sarcasm and raw confession share the same stanza unvarnished.',
      ca: 'Opera com a consulta oberta a tota la sala: la ironia eixuta i la ferida oberta conviuen a la mateixa estrofa sense demanar absolució.',
    },
    liveArrangementVariation: {
      pt: 'As vozes dobram em uníssono rígido nos versos clínicos e abrem em terça menor quente apenas na frase final.',
      es: 'Las voces doblan frías al unísono en los diagnósticos y abren en armonía tibia justo al último verso.',
      en: 'Doubled vocals stay cold unison across clinical verses and split into warm minor-third harmony on closing line.',
      ca: 'Les veus doblen fredes a l’uníson en els diagnòstics i obren en harmonia tèbia just a l’últim vers.',
    },
    closingStageLine: {
      pt: '«Não me receites calma sintética quando a cura está dentro do próprio ruído.»',
      es: '«No me recetes calma de plástico cuando la verdad vibra en medio de la tormenta.»',
      en: '“Do not write synthetic calm when truth lives right inside the squall.”',
      ca: '«No em receptis calma de plàstic quan la veritat vibra enmig de la tempesta.»',
    },
  },
  'mon-amour': {
    trackId: 'mon-amour',
    stageVenue: 'MEDITERRANEAN PIER · OPEN NIGHT AMPHITHEATER',
    lightingCueSpec: '3200K Horizon Gold Fade · Caustic Water Shimmer on Backdrop',
    vocalMicrophoneRig: 'Vintage Brass Condenser · Tape Chorus + Analog Brass Reverb',
    stageArchitecture: {
      pt: 'Em «Mon Amour», projeções cáusticas de água mediterrânica banham o fundo de obsidiana enquanto a iluminação amacia de rubi duro para ouro quente de fim de tarde.',
      es: 'Durante «Mon Amour», cáusticas lentas de agua mediterránea bañan el fondo oscuro mientras el escenario pasa de rubí denso a oro tibio de muelle.',
      en: 'During “Mon Amour”, shimmering sea caustics wash obsidian drapes as lights warm slowly from hard ruby toward harbor sunset gold.',
      ca: 'Durant «Mon Amour», càustiques lentes d’aigua mediterrània banyen el fons fosc mentre l’escenari passa de rubí dens a or tebi de moll.',
    },
    crowdResonance: {
      pt: 'Marca o ponto de respiração serena do espetáculo — onde até quem chegou armado com ironia reconhece a beleza sem medo do ridículo.',
      es: 'Marca el respiro sereno del repertorio: incluso el espectador más hermético baja la guardia frente a la ternura sin disfraz.',
      en: 'Marks the exhale center of the set—even guarded spectators soften beside melody completely free of armor.',
      ca: 'Marca el respir serè del repertori: fins i tot l’espectador més hermètic abaixa la guàrdia davant la tendresa sense disfressa.',
    },
    liveArrangementVariation: {
      pt: 'Inclui uma cadência de transição em três línguas falada antes de o refrão abrir para a coda de ouro.',
      es: 'Suma una cadencia hablada en tres idiomas antes de abrir el estribillo hacia el cierre dorado.',
      en: 'Includes a spoken trilingual cadence just before chorus chords lift into closing gold.',
      ca: 'Suma una cadència parlada en tres idiomes abans d’obrir la tornada cap al tancament daurat.',
    },
    closingStageLine: {
      pt: '«Amar sem posse é aprender a guardar o brilho do mar nas mãos abertas.»',
      es: '«Querer sin poseer es aprender a sostener la luz del puerto entre palmas abiertas.»',
      en: '“To love without cage is learning to hold harbor sheen inside open palms.”',
      ca: '«Estimar sense posseir és aprendre a sostenir la llum del port entre palmells oberts.»',
    },
  },
  'i-wrote-a-song': {
    trackId: 'i-wrote-a-song',
    stageVenue: 'OMEGA CROWN CONVERGENCE · FULL SYSTEM FINALE',
    lightingCueSpec: 'White-Gold 6000K Overhead Halo + Polar Cyan Horizon Beam',
    vocalMicrophoneRig: 'Full Dynamic Range Open Studio Bus · Zero Limiter Squeeze',
    stageArchitecture: {
      pt: 'No encerramento com «I Wrote a Song», os cinco módulos luminosos da Pentada acendem em sincronia por trás do artista formando a coroa OMEGA em suspensão completa.',
      es: 'En el cierre con «I Wrote a Song», los cinco pilares de luz de la Pentada se encienden al unísono detrás del escenario trazando la corona OMEGA entera.',
      en: 'For the closing finale “I Wrote a Song”, all five Pentada light columns fire in unison behind center rig forming the hovering OMEGA crown.',
      ca: 'Al tancament amb «I Wrote a Song», els cinc pilars de llum de la Pentada s’encenen a l’uníson darrere l’escenari traçant la corona OMEGA sencera.',
    },
    crowdResonance: {
      pt: 'Ninguém aplaude por obrigação protocolar no último acorde; a sala permanece suspensa durante alguns segundos inteiros enquanto o som a 432 Hz se desfaz no teto.',
      es: 'Nadie aplaude por inercia cuando muere el último acorde: la sala entera aguanta el aliento unos segundos viendo disolverse los 432 Hz en la bóveda.',
      en: 'Nobody claps out of habit when final sustain fades: the room holds breath for clean seconds watching 432 Hz ring out into ceiling girders.',
      ca: 'Ningú aplaudeix per inèrcia quan mor l’últim acord: la sala sencera aguanta l’alè uns segons veient dissoldre’s els 432 Hz a la volta.',
    },
    liveArrangementVariation: {
      pt: 'O salto de oitava final para F#4 toca-se sem acompanhamento algum exceto a nota grave contínua que abriu todo o concerto.',
      es: 'La octava ascendente final hasta Fa#4 suena desnuda únicamente acompañada por el mismo bordón grave de apertura.',
      en: 'Closing octave leap up to F#4 stands bare except for the identical low tonic drone that launched track one.',
      ca: 'L’octava ascendent final fins a Fa#4 sona nua únicament acompanyada pel mateix bordó greu d’obertura.',
    },
    closingStageLine: {
      pt: '«Not a human being — human becoming. A próxima música começa quando saíres daqui.»',
      es: '«Not a human being — human becoming. La siguiente canción empieza al cruzar la puerta.»',
      en: '“Not a human being — human becoming. Next track starts the instant you cross the door.”',
      ca: '«Not a human being — human becoming. La següent cançó comença en creuar la porta.»',
    },
  },
}
