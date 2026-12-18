import type { LocalizedText } from './belentani'

export interface LetterMarginalia {
  letterId: string
  frequencyStampHz: string
  sealAlloy: string
  envelopeMaterial: LocalizedText
  postscriptReply: LocalizedText
}

export const LETTER_MARGINALIA_MAP: Record<string, LetterMarginalia> = {
  'letter-01': {
    letterId: 'letter-01',
    frequencyStampHz: '54.00 Hz · Raw Tape',
    sealAlloy: 'Oxidized Zinc · SP-01',
    envelopeMaterial: {
      pt: 'Papel pardo reciclado humedecido pela garoa da Zona Sul.',
      es: 'Sobre manila grueso humedecido por la garúa de la Zona Sur.',
      en: 'Coarse brown Manila sleeve dampened by Zona Sul drizzle.',
      ca: 'Sobre manila gruixut humitejat per la garúa de la Zona Sud.',
    },
    postscriptReply: {
      pt: 'Nota escrita anos depois em Barcelona: o cabo com fita isoladora preta ainda funciona sem ruído.',
      es: 'Anotación añadida años después en Barcelona: aquel cable envuelto en cinta negra sigue sonando limpio.',
      en: 'Margin note inked years later in Barcelona: that taped-up cable still passes clean signal today.',
      ca: 'Anotació afegida anys després a Barcelona: aquell cable embolicat en cinta negra continua sonant net.',
    },
  },
  'letter-02': {
    letterId: 'letter-02',
    frequencyStampHz: '181.63 Hz · F#3 Anchor',
    sealAlloy: 'Brushed Steel · ATL-02',
    envelopeMaterial: {
      pt: 'Cartolina azul de companhia aérea dobrada nos quatro cantos.',
      es: 'Cartulina azul de línea aérea doblada con pliegue limpio.',
      en: 'Airline slate-blue cardstock creased sharply at all four corners.',
      ca: 'Cartolina blava de línia aèria doblegada amb plec net.',
    },
    postscriptReply: {
      pt: 'O fuso horário mudou cinco vezes; a tónica em fá sustenido menor continuou imóvel.',
      es: 'El huso horario cambió cinco veces; la tónica en fa sostenido menor permaneció intacta.',
      en: 'Time zones shifted five hours forward; F-sharp minor held still.',
      ca: 'El fus horari va canviar cinc vegades; la tònica en fa sostingut menor va romandre intacta.',
    },
  },
  'letter-03': {
    letterId: 'letter-03',
    frequencyStampHz: '138.98 MHz · Handshake',
    sealAlloy: 'Red Lacquer & Brass',
    envelopeMaterial: {
      pt: 'Envelope preto mate sem janela endereçado apenas por coordenadas.',
      es: 'Sobre negro mate sin ventanilla rotulado solo con coordenadas.',
      en: 'Matte black windowless mailer labeled solely with latitude decimals.',
      ca: 'Sobre negre mat sense finestra retolat només amb coordenades.',
    },
    postscriptReply: {
      pt: 'Primeiro registo que confirmou resposta do lado europeu antes da alba.',
      es: 'Primer paquete que devolvió eco claro desde el extremo europeo antes del alba.',
      en: 'First carrier packet to return clear European echo ahead of dawn.',
      ca: 'Primer paquet que va retornar eco clar des de l’extrem europeu abans de l’alba.',
    },
  },
  'letter-04': {
    letterId: 'letter-04',
    frequencyStampHz: '216.00 Hz · A3 Pure',
    sealAlloy: 'Raw Copper Wire',
    envelopeMaterial: {
      pt: 'Folha dobrada de caderno pautado com manchas leves de grafite.',
      es: 'Hoja arrancada de libreta pautada con huellas de grafito blando.',
      en: 'Ruled composition leaf dusted gently with soft pencil smudge.',
      ca: 'Full arrencat de llibreta pautada amb empremtes de grafit tou.',
    },
    postscriptReply: {
      pt: 'Nenhum dicionário explicou o que o silêncio da sala ensinou naquela madrugada.',
      es: 'Ningún diccionario enseñó lo que aquel cuarto silencioso reveló en una sola madrugada.',
      en: 'No lexicon matched what that quiet chamber taught across a single midnight.',
      ca: 'Cap diccionari va ensenyar allò que aquella cambra silenciosa va revelar en una sola matinada.',
    },
  },
  'letter-05': {
    letterId: 'letter-05',
    frequencyStampHz: '272.14 Hz · C#4 Snap',
    sealAlloy: 'Cracked Ruby Glass',
    envelopeMaterial: {
      pt: 'Pasta rígida carmesim com fecho partido e marcado às 04:42.',
      es: 'Carpeta rígida carmesí con cierre marcado a las 04:42.',
      en: 'Stiff crimson folio folder notched permanently at 04:42.',
      ca: 'Carpeta rígida carmesí amb tancament marcat a les 04:42.',
    },
    postscriptReply: {
      pt: 'Quem levou a peça nunca soube ler o código gravado no verso.',
      es: 'Quien se llevó el molde nunca supo descifrar el reverso de la placa.',
      en: 'Whoever took the cast key never could read the cipher etched across its reverse.',
      ca: 'Qui es va endur el motlle mai va saber desxifrar el revers de la placa.',
    },
  },
  'letter-06': {
    letterId: 'letter-06',
    frequencyStampHz: '132.00 BPM · Pulse',
    sealAlloy: 'Chrome & Scorched Iron',
    envelopeMaterial: {
      pt: 'Cartão cinzento industrial com borda tostada a ferro quente.',
      es: 'Cartón gris industrial con borde sellado a hierro caliente.',
      en: 'Heavy industrial gray board edge-branded with hot iron.',
      ca: 'Cartró gris industrial amb vora segellada amb ferro calent.',
    },
    postscriptReply: {
      pt: 'A batida nasceu exatamente do estrondo seco daquela porta fechada.',
      es: 'El pulso exacto del álbum nació del portazo seco de aquella noche.',
      en: 'The record’s entire percussive spine grew straight out of that slammed door.',
      ca: 'El pols exacte de l’àlbum va néixer del cop de porta sec d’aquella nit.',
    },
  },
  'letter-07': {
    letterId: 'letter-07',
    frequencyStampHz: '432.00 Hz · Sovereign A4',
    sealAlloy: '24K Soldered Seam',
    envelopeMaterial: {
      pt: 'Papel algodão espesso sem cola sintética nas abas.',
      es: 'Papel algodón grueso plegado sin goma sintética.',
      en: 'Heavy cotton rag stock folded without synthetic adhesive.',
      ca: 'Paper cotó gruixut plegat sense goma sintètica.',
    },
    postscriptReply: {
      pt: 'Aqui começou a sutura dourada: nem esquecer nem repetir a queda.',
      es: 'Aquí nació la costura dorada: ni borrar la grieta ni repetir la caída.',
      en: 'Here the gold seam started: neither erasing the crack nor repeating the fall.',
      ca: 'Aquí va néixer la costura daurada: ni esborrar l’esquerda ni repetir la caiguda.',
    },
  },
  'letter-08': {
    letterId: 'letter-08',
    frequencyStampHz: '288.32 Hz · ♭6 Apex',
    sealAlloy: 'Obsidian Wax Coin',
    envelopeMaterial: {
      pt: 'Cartão fosco grafite com carimbo circular de São Paulo e Barcelona.',
      es: 'Cartulina grafito mate con doble matasellos de São Paulo y Barcelona.',
      en: 'Matte graphite card bearing dual postmarks from São Paulo and Barcelona.',
      ca: 'Cartolina grafit mat amb doble segell de São Paulo i Barcelona.',
    },
    postscriptReply: {
      pt: 'O meio-tom trágico entrou definitivo nesta carta antes do voo de outono.',
      es: 'El semitono trágico quedó fijado en esta hoja antes del vuelo de otoño.',
      en: 'The tragic half-step locked permanently onto paper ahead of the autumn flight.',
      ca: 'El semitò tràgic va quedar fixat en aquest full abans del vol de tardor.',
    },
  },
  'letter-09': {
    letterId: 'letter-09',
    frequencyStampHz: '192.00 Hz · Cm9 Night',
    sealAlloy: 'Harbor Salt & Brass',
    envelopeMaterial: {
      pt: 'Envelope fino creme dobrado junto a um recibo de luz do Raval.',
      es: 'Sobre fino color crema doblado junto a un recibo nocturno del Raval.',
      en: 'Thin cream mailer tucked beside a late Raval utility slip.',
      ca: 'Sobre fi color crema doblegat al costat d’un rebut nocturn del Raval.',
    },
    postscriptReply: {
      pt: 'Apagar o fluorescente branco salvou três músicas inteiras naquele inverno.',
      es: 'Apagar el tubo blanco rescató tres canciones enteras aquel noviembre frío.',
      en: 'Shutting off overhead glare rescued three full tracks that cold November.',
      ca: 'Apagar el tub blanc va rescatar tres cançons senceres aquell novembre fred.',
    },
  },
  'letter-10': {
    letterId: 'letter-10',
    frequencyStampHz: '220 → 216 Hz Shift',
    sealAlloy: 'Clinical Aluminum',
    envelopeMaterial: {
      pt: 'Papel clínico dobrado em três partes iguais sob silêncio absoluto.',
      es: 'Pliego clínico doblado en tres tercios exactos sin ruido urbano.',
      en: 'Crisp matte sheet tri-folded evenly during citywide street silence.',
      ca: 'Plec clínic doblegat en tres terços exactes sense soroll urbà.',
    },
    postscriptReply: {
      pt: 'Quando as ruas pararam, percebeu-se qual batimento vinha mesmo de dentro.',
      es: 'Cuando las avenidas callaron, quedó claro qué latido venía de verdad desde dentro.',
      en: 'Once avenues fell silent, one could finally tell which heartbeat came purely from within.',
      ca: 'Quan les avingudes van callar, va quedar clar quin batec venia de veritat des de dins.',
    },
  },
  'letter-11': {
    letterId: 'letter-11',
    frequencyStampHz: '242.45 Hz · B3 Sus',
    sealAlloy: 'Molten Gold Foil',
    envelopeMaterial: {
      pt: 'Pasta bege texturada selada com fita metálica fina de estúdio.',
      es: 'Carpeta crema texturada precintada con tira fina de estudio.',
      en: 'Textured bone folder sealed with narrow metallic splicing tape.',
      ca: 'Carpeta crema texturada precintada amb tira fina d’estudi.',
    },
    postscriptReply: {
      pt: 'A dívida nunca foi paga com discursos; foi resolvida compasso por compasso.',
      es: 'La deuda jamás se saldó con excusas; se atravesó compás tras compás.',
      en: 'Emotional debt never settled with excuses; it balanced bar by measured bar.',
      ca: 'El deute mai es va saldar amb excuses; es va travessar compàs rere compàs.',
    },
  },
  'letter-12': {
    letterId: 'letter-12',
    frequencyStampHz: '196.00 Hz · Mon Amour',
    sealAlloy: 'Amber Glass Bead',
    envelopeMaterial: {
      pt: 'Cartão acetinado quente com marca de dobra no canto inferior direito.',
      es: 'Cartulina cálida satinada con doblez suave en el vértice inferior.',
      en: 'Warm satin stock creased softly along its bottom right corner.',
      ca: 'Cartolina càlida setinada amb plec suau al vèrtex inferior.',
    },
    postscriptReply: {
      pt: 'Mesmo quem partiu deixou intacta a melodia mais terna do arquivo.',
      es: 'Incluso lo que se marchó dejó intacta la melodía más limpia del archivo.',
      en: 'Even departures left the tenderest melody in the vault unscathed.',
      ca: 'Fins i tot allò que va marxar va deixar intacta la melodia més neta de l’arxiu.',
    },
  },
  'letter-13': {
    letterId: 'letter-13',
    frequencyStampHz: '60 FPS · GLSL Core',
    sealAlloy: 'Spec-Grade Chrome',
    envelopeMaterial: {
      pt: 'Folha técnica preta impressa a prata com diagramas de órbita.',
      es: 'Lámina técnica negra impresa en plata con vectores orbitales.',
      en: 'Black technical card silver-printed with orbital vector diagrams.',
      ca: 'Làmina tècnica negra impresa en plata amb vectors orbitals.',
    },
    postscriptReply: {
      pt: 'Aqui a música pediu espaço tridimensional real e recusou ficar numa capa plana.',
      es: 'Aquí la música exigió volumen espacial real y rechazó caber en portada plana.',
      en: 'Here sound demanded true spatial volume and refused flat square cover art.',
      ca: 'Aquí la música va exigir volum espacial real i va rebutjar cabre en portada plana.',
    },
  },
  'letter-14': {
    letterId: 'letter-14',
    frequencyStampHz: '363.26 Hz · F#4 Lift',
    sealAlloy: 'Liquid Gold 24k',
    envelopeMaterial: {
      pt: 'Pergaminho negro pesado com selo inciso em ouro líquido.',
      es: 'Papel negro pesado sellado con cuño de oro líquido.',
      en: 'Heavy black cotton folio blind-stamped in molten gold.',
      ca: 'Paper negre pesant segellat amb encuny d’or líquid.',
    },
    postscriptReply: {
      pt: 'As cinco gemas alinharam pela primeira vez sem perda de sinal entre eles.',
      es: 'Las cinco firmas enlazaron por primera vez sin fricción ni ruido residual.',
      en: 'All five signatures linked for the first time with zero cross-talk noise.',
      ca: 'Les cinc signatures van enllaçar per primera vegada sense fricció ni soroll residual.',
    },
  },
  'letter-15': {
    letterId: 'letter-15',
    frequencyStampHz: '138.98 MHz · Kepler',
    sealAlloy: 'Polar Cyan Anode',
    envelopeMaterial: {
      pt: 'Pasta transparente fumada contendo mapas de 200 mil trajetórias.',
      es: 'Funda ahumada translúcida con trazos de doscientas mil órbitas.',
      en: 'Smoked translucent sleeve cradling plots of two hundred thousand orbits.',
      ca: 'Funda fumada translúcida amb traços de dues-centes mil òrbites.',
    },
    postscriptReply: {
      pt: 'A fluxos retrógrados ninguém volta atrás: descreve-se a curva inteira da verdade.',
      es: 'En órbita retrógrada nadie retrocede: completa el arco entero de la verdad.',
      en: 'Along retrograde flow nobody retreats: the full arc of truth finishes cleanly.',
      ca: 'En òrbita retrògrada ningú retrocedeix: completa l’arc sencer de la veritat.',
    },
  },
  'letter-16': {
    letterId: 'letter-16',
    frequencyStampHz: '432.00 Hz · OMEGA',
    sealAlloy: 'Open Crown 24k',
    envelopeMaterial: {
      pt: 'Lacre aberto em ouro e ciano sem destinatário fechado.',
      es: 'Sobre abierto en oro y cian sin destinatario único.',
      en: 'Unsealed gold-and-cyan folio addressed to whoever arrives next.',
      ca: 'Sobre obert en or i cian sense destinatari únic.',
    },
    postscriptReply: {
      pt: 'Se chegaste à Carta XVI, esta resposta já não me pertence — agora é tua.',
      es: 'Si alcanzaste la Carta XVI, esta última respuesta ya no me pertenece: queda en tus manos.',
      en: 'If you reached Letter XVI, this final answer is no longer mine—it stays in your hands.',
      ca: 'Si vas arribar a la Carta XVI, aquesta darrera resposta ja no em pertany: queda a les teves mans.',
    },
  },
}
