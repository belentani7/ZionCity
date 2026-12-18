import type { LocalizedText } from './belentani'

export interface TrackSectionCue {
  section: string
  timecode: string
  harmonicDetail: LocalizedText
}

export interface TrackEssayDossier {
  trackId: string
  studioLocation: string
  originContext: LocalizedText
  emotionalThesis: LocalizedText
  acousticLegend: LocalizedText
  cues: TrackSectionCue[]
}

export const DISCOGRAPHY_LINER_NOTES: Record<string, TrackEssayDossier> = {
  'judas-batidao': {
    trackId: 'judas-batidao',
    studioLocation: 'São Paulo ↔ DUCK STUDIOS · 132 BPM · F#m',
    originContext: {
      pt: '«JUDAS (Batidão do Jay-jay)» nasce da fricção impossível de suavizar entre o peso rítmico da rua brasileira e a arquitetura fria do dark pop europeu. Em vez de transformar uma traição em lamento acústico resignado, Belentani injeta o choque direto numa caixa seca a 1.8 kHz e num bumbo subgrave sintonizado a 54.00 Hz.',
      es: '«JUDAS (Batidão do Jay-jay)» surge de una fricción imposible de domesticar entre el pulso callejero brasileño y el dark pop industrial europeo. Lejos de convertir una traición en balada pasiva, Belentani compila el impacto directamente sobre una caja seca a 1.8 kHz y un subgrave de 54.00 Hz.',
      en: '“JUDAS (Batidão do Jay-jay)” rises from an untamable collision between Brazilian street batidão and icy European dark pop. Rather than retreating into passive acoustic lament, Belentani compiles betrayal straight into a dry 1.8 kHz snare and 54.00 Hz sub-kick.',
      ca: '«JUDAS (Batidão do Jay-jay)» sorgeix d’una fricció impossible de domesticar entre el pols urbà brasiler i el dark pop industrial europeu. Lluny de convertir una traïció en balada passiva, Belentani compila l’impacte sobre una caixa seca a 1.8 kHz i un subgreu de 54.00 Hz.',
    },
    emotionalThesis: {
      pt: 'A peça demonstra que a chave simbólica roubada antes da aurora nunca protegeu o sistema: apenas revelou que a soberania morava no interior da própria voz.',
      es: 'La pieza demuestra que la llave robada antes del alba jamás protegía el reactor: únicamente reveló que la soberanía habitaba dentro de la propia voz.',
      en: 'The track proves the stolen dawn key never guarded the reactor: it simply revealed sovereignty already lived inside the voice.',
      ca: 'La peça demostra que la clau robada abans de l’alba mai no protegia el reactor: únicament va revelar que la sobirania habitava dins la pròpia veu.',
    },
    acousticLegend: {
      pt: 'Gravada com microfone de condensador próximo para preservar o grão vocal grave antes de o Motivo Firma saltar uma oitava inteira no segundo compasso.',
      es: 'Grabada a milímetros del condensador para conservar el grano grave del pecho antes del salto exacto de +12 semitonos en el estribillo.',
      en: 'Tracked millimeters from the condenser grille to preserve dark chest grit prior to the strict +12 semitone chorus octave vault.',
      ca: 'Gravada a mil·límetres del condensador per conservar el gra greu del pit abans del salt exacte de +12 semitons a la tornada.',
    },
    cues: [
      {
        section: '01 · 0xJUDAS IGNITION',
        timecode: '0:00 – 0:24',
        harmonicDetail: {
          pt: 'Pedal F#1 em 54.00 Hz abre o espaço de obsidiana antes da entrada rítmica.',
          es: 'Pedal F#1 en 54.00 Hz talla el silencio inicial antes del golpe rítmico.',
          en: '54.00 Hz F#1 pedal carves dark space ahead of percussion entry.',
          ca: 'Pedal F#1 a 54.00 Hz talla el silenci inicial abans del cop rítmic.',
        },
      },
      {
        section: '02 · REGLA DE LA OCTAVA',
        timecode: '0:48 – 1:22',
        harmonicDetail: {
          pt: 'Voz principal sobe +12 semitons sem mover uma nota do baixo fundamental.',
          es: 'La voz principal salta +12 semitonos limpios mientras el bajo permanece inmóvil.',
          en: 'Lead vaults +12 semitones clean while the low foundation stays bolted down.',
          ca: 'La veu principal salta +12 semitons nets mentre el baix roman immòbil.',
        },
      },
      {
        section: '03 · CORO DE VIDRO ROJO',
        timecode: '1:54 – 2:38',
        harmonicDetail: {
          pt: 'Todas as quatro pistas convergem com saturação de válvula sobre estilhaços carmesim.',
          es: 'Las cuatro pistas convergen con saturación cálida sobre la órbita carmesí.',
          en: 'All four stems converge in warm tube saturation across the crimson orbit.',
          ca: 'Les quatre pistes convergeixen amb saturació càlida sobre l’òrbita carmesí.',
        },
      },
    ],
  },
  'la-deuda': {
    trackId: 'la-deuda',
    studioLocation: 'Barcelona · 96 BPM · F#m → Dm9',
    originContext: {
      pt: '«La Deuda» ocupa o coração silencioso do Ato III. Depois da explosão elétrica do conflito, chega a lucidez fria de saber que amar profundamente não garante braços fortes o bastante para sustentar o outro no inverno catalão.',
      es: '«La Deuda» constituye el centro gravitacional del Acto III. Tras el estruendo eléctrico de la ruptura aparece la lucidez amarga de descubrir que amar sinceramente no garantiza brazos capaces de sostener lo amado en pleno invierno.',
      en: '“La Deuda” forms the gravitational core of Act III. After electric rupture fades comes bitter clarity: sincere love does not always supply arms strong enough to shelter another through winter.',
      ca: '«La Deuda» constitueix el centre gravitacional de l’Acte III. Després de l’esclat elèctric de la ruptura apareix la lucidesa amarga de descobrir que estimar sincerament no garanteix sostenir allò estimat.',
    },
    emotionalThesis: {
      pt: 'A dívida afetiva não admite amnésia nem conforto barato: cada compasso olha nos olhos do que falhou e paga em verdade pura.',
      es: 'La deuda afectiva rechaza el olvido fácil: cada compás sostiene la mirada sobre lo perdido y lo convierte en arquitectura honesta.',
      en: 'Emotional debt rejects painless amnesia: every measure holds eye contact with failure and casts it into honest architecture.',
      ca: 'El deute afectiu rebutja l’oblit fàcil: cada compàs sosté la mirada sobre allò perdut i ho converteix en arquitectura honesta.',
    },
    acousticLegend: {
      pt: 'A queda modulatória de F#m para Dm9 conserva a nota comum Fá# na voz superior enquanto o baixo despenca duas terças menores.',
      es: 'El giro armónico F#m → Dm9 conserva la nota común arriba mientras el bajo desciende provocando sensación física de caída.',
      en: 'The F#m → Dm9 pivot holds a shared top note while the bass floor drops two minor thirds below.',
      ca: 'El gir harmònic F#m → Dm9 conserva la nota comuna a dalt mentre el baix cau provocant sensació física de vertigen.',
    },
    cues: [
      {
        section: '01 · VIDRO EMBACIADO',
        timecode: '0:00 – 0:34',
        harmonicDetail: {
          pt: 'Arpejo F#m9 aberto filtrado em 950 Hz com respiração íntima de estúdio.',
          es: 'Arpegio F#m9 filtrado en 950 Hz preservando respiración íntima cercana.',
          en: 'Low-passed 950 Hz F#m9 arpeggio framing close midnight studio breath.',
          ca: 'Arpegi F#m9 filtrat a 950 Hz preservant respiració íntima propera.',
        },
      },
      {
        section: '02 · GIRO A Dm9',
        timecode: '0:35 – 1:18',
        harmonicDetail: {
          pt: 'Portamento de baixo de 65 ms puxa toda a cena para baixo sem perder clareza.',
          es: 'Deslizamiento de bajo de 65 ms que hunde el centro tonal sin enturbiar la voz.',
          en: '65 ms bass glide sinks the harmonic center cleanly beneath the voice.',
          ca: 'Lliscament de baix de 65 ms que enfonsa el centre tonal sense enterbolir la veu.',
        },
      },
      {
        section: '03 · C#7(#9) RESOLUCIÓN',
        timecode: '2:10 – 3:02',
        harmonicDetail: {
          pt: 'Dominante alterada regressa ao anel de ouro deixando o silêncio final intacto.',
          es: 'Dominante alterada cierra el ciclo sobre novena abierta sin dulzor artificial.',
          en: 'Altered dominant closes the loop onto an open ninth free of false sweetness.',
          ca: 'Dominant alterada tanca el cicle sobre novena oberta sense dolçor artificial.',
        },
      },
    ],
  },
  'apaga-a-luz': {
    trackId: 'apaga-a-luz',
    studioLocation: 'Raval · 108 BPM · C Minor',
    originContext: {
      pt: 'Escrita numa noite de inverno em Barcelona após desligar toda a luz fluorescente branca da sala, deixando apenas o piloto vermelho de néon. É o ponto de encontro entre a intimidade noturna do R&B contemporâneo e a pulsação sónica a 432 Hz.',
      es: 'Escrita una noche cerrada en Barcelona tras apagar la luz blanca del techo y quedarse únicamente con el piloto rojo de la interfaz. Aquí se cruzan el R&B nocturno visceral y la calma profunda de 432 Hz.',
      en: 'Written late one winter night in Barcelona after killing overhead white glare in favor of a lone crimson studio lamp. Here visceral nocturnal R&B locks with 432 Hz warmth.',
      ca: 'Escrita una nit tancada a Barcelona després d’apagar la llum blanca del sostre i quedar-se únicament amb el pilot vermell. Aquí es creuen l’R&B nocturn visceral i la calma de 432 Hz.',
    },
    emotionalThesis: {
      pt: 'Desligar a iluminação artificial obriga o corpo a habitar o tempo real sem escudos nem distância elegante.',
      es: 'Apagar el foco frío desnuda la distancia inventada y permite medir el pulso auténtico en penumbra.',
      en: 'Cutting white floodlights strips away manufactured distance and measures true rhythm inside the dark.',
      ca: 'Apagar el focus fred despulla la distància inventada i permet mesurar el pols autèntic en penombra.',
    },
    acousticLegend: {
      pt: 'O baixo em Dó menor trabalha em mono rigoroso enquanto os acordes Cm9 se estendem de ponta a ponta no espectro estéreo.',
      es: 'El bajo en Do menor permanece estrictamente en mono mientras los acordes Cm9 abrazan el campo estéreo entero.',
      en: 'Strict mono focus anchors the C minor bass while Cm9 velvet chords wrap wide across stereo edges.',
      ca: 'El baix en Do menor roman estrictament en mono mentre els acords Cm9 abracen tot el camp estèreo.',
    },
    cues: [
      {
        section: '01 · BREU MONO',
        timecode: '0:00 – 0:28',
        harmonicDetail: {
          pt: 'Pedal de Dó grave com estalo suave de aro marcando 108 BPM exatos.',
          es: 'Pedal de Do grave marcado por golpe seco de aro a 108 BPM exactos.',
          en: 'Low C pedal paced by dry rim clicks locked tightly to 108 BPM.',
          ca: 'Pedal de Do greu marcat per cop sec de cèrcol a 108 BPM exactes.',
        },
      },
      {
        section: '02 · CORO Cm9',
        timecode: '0:52 – 1:40',
        harmonicDetail: {
          pt: 'Abertura suave do filtro até 1.4 kHz aquece as harmonias sem brilho áspero.',
          es: 'Apertura gradual del filtro hasta 1.4 kHz iluminando el cuarto en rojo.',
          en: 'Warm filter lift to 1.4 kHz fills the dark room with crimson sheen.',
          ca: 'Obertura gradual del filtre fins a 1.4 kHz il·luminant la cambra en vermell.',
        },
      },
    ],
  },
  therapist: {
    trackId: 'therapist',
    studioLocation: 'El Prat · 88 BPM · A Minor',
    originContext: {
      pt: 'Forjada no silêncio estranho da primavera de 2020 quando o céu sem aviões transformou a sala num laboratório acústico. A faixa responde diretamente à clínica convencional: o diamante não pede anestesia, pede pressão consciente.',
      es: 'Forjada durante el silencio inmóvil de 2020, cuando los cielos vacíos volvieron el cuarto entero un laboratorio de ondas puras. Responde frontalmente a la calma domesticada: el diamante exige presión lúcida.',
      en: 'Forged inside the eerie spring quiet of 2020 when grounded skies turned an apartment into an acoustic lab. It confronts tidy clinical formulas head-on: diamonds require lucid pressure.',
      ca: 'Forjada durant el silenci immòbil de 2020, quan els cels buits van tornar la cambra un laboratori d’ones pures. Respon frontalment a la calma domesticada: el diamant exigeix pressió lúcida.',
    },
    emotionalThesis: {
      pt: 'O Efeito Belentani em forma de monólogo: aquilo que parte estruturas ocas apenas cristaliza a matéria verdadeira.',
      es: 'El Efecto Belentani en forma de diálogo clínico: lo que rompe cáscaras huecas templa el núcleo.',
      en: 'The Belentani Effect staged as clinical dialogue: forces shattering hollow shells temper the true core.',
      ca: 'L’Efecte Belentani en forma de diàleg clínic: allò que trenca closques buides templa el nucli.',
    },
    acousticLegend: {
      pt: 'Construída sobre senoides puras de 216 Hz e 432 Hz sem compressão agressiva para que cada intervalo respire nu.',
      es: 'Articulada sobre senoides limpias de 216 Hz y 432 Hz sin distorsión añadida para conservar frialdad lúcida.',
      en: 'Sculpted on pure 216 Hz and 432 Hz sine waves stripped of grit to project surgical lucidity.',
      ca: 'Articulada sobre sinusoïdals netes de 216 Hz i 432 Hz sense distorsió afegida per conservar fredor lúcida.',
    },
    cues: [
      {
        section: '01 · DIAGNÓSTICO',
        timecode: '0:00 – 0:42',
        harmonicDetail: {
          pt: 'Baixo descendente A → G → F com arpejo limpo Am(add9).',
          es: 'Bajo descendente A → G → F sosteniendo arpegio cristalino Am(add9).',
          en: 'Stepwise A → G → F bass supporting crystal-clear Am(add9) arpeggio.',
          ca: 'Baix descendent A → G → F sostenint arpegi cristal·lí Am(add9).',
        },
      },
      {
        section: '02 · NÚCLEO 216 HZ',
        timecode: '1:05 – 2:14',
        harmonicDetail: {
          pt: 'Abertura súbita em Fmaj7 devolve fôlego amplo sem perder precisão rítmica.',
          es: 'Despliegue sobre Fmaj7 amplía el espacio sonoro sin perder filo rítmico.',
          en: 'Sudden Fmaj7 horizon widens space while maintaining razor 88 BPM focus.',
          ca: 'Desplegament sobre Fmaj7 amplia l’espai sonor sense perdre tall rítmic.',
        },
      },
    ],
  },
  'mon-amour': {
    trackId: 'mon-amour',
    studioLocation: 'DUCK STUDIOS · 92 BPM · Gmaj7 · with HeyDuck',
    originContext: {
      pt: 'Quatro minutos e um segundo gravados com HeyDuck sem cortes nem maquiagem cirúrgica. É o ponto de equilíbrio caloroso do catálogo — prova de que a armadura de cromo e vidro vermelho esconde um coração capaz de ternura direta.',
      es: 'Cuatro minutos y un segundo junto a HeyDuck grabados sin tijera ni maquillaje digital. Marca el contrapunto humano del catálogo: bajo el acero cromado late una ternura directa sin cinismo.',
      en: 'Four minutes and one second recorded alongside HeyDuck with zero splice edits or glossy disguise. It anchors the tender counterweight of the catalog: chrome armor protecting unguarded warmth.',
      ca: 'Quatre minuts i un segon amb HeyDuck gravats sense tisores ni maquillatge digital. Marca el contrapunt humà del catàleg: sota l’acer cromat batega tendresa directa.',
    },
    emotionalThesis: {
      pt: 'Não há contradição entre rigor industrial e vulnerabilidade inteira numa tomada única.',
      es: 'No existe contradicción alguna entre el rigor industrial y la entrega limpia en toma única.',
      en: 'There is no contradiction between industrial rigor and single-take emotional openness.',
      ca: 'No existeix cap contradicció entre el rigor industrial i el lliurament net en presa única.',
    },
    acousticLegend: {
      pt: 'Ondas triangulares quentes e saturação leve de rolo mantêm o brilho de Sol maior 7 sem dureza digital.',
      es: 'Ondas triangulares orgánicas y color de cinta analógica sostienen Gmaj7 con calidez natural.',
      en: 'Organic triangle waveforms and ribbon tape patina carry Gmaj7 warmth without sterile sheen.',
      ca: 'Ones triangulars orgàniques i color de cinta analògica sostenen Gmaj7 amb calidesa natural.',
    },
    cues: [
      {
        section: '01 · TOMA DE FITA',
        timecode: '0:00 – 1:24',
        harmonicDetail: {
          pt: 'Gmaj7 → Em9 em andamento lento de 92 BPM respirando com a sala.',
          es: 'Gmaj7 → Em9 a 92 BPM dejando audible el aire vivo del estudio.',
          en: 'Gmaj7 → Em9 at 92 BPM leaving studio room breath intact.',
          ca: 'Gmaj7 → Em9 a 92 BPM deixant audible l’aire viu de l’estudi.',
        },
      },
      {
        section: '02 · LENTO FINAL',
        timecode: '2:40 – 4:01',
        harmonicDetail: {
          pt: 'Acorde D13 suspenso atrasa o fecho até ao último segundo 4m01s.',
          es: 'D13 suspendido retarda la cadencia hasta el último segundo 4m01s.',
          en: 'Suspended D13 delays home cadence until the final 4m01s click.',
          ca: 'D13 suspès retarda la cadència fins a l’últim segon 4m01s.',
        },
      },
    ],
  },
  'i-wrote-a-song': {
    trackId: 'i-wrote-a-song',
    studioLocation: 'Origen SP → OMEGA · 100 BPM · E Minor',
    originContext: {
      pt: 'A semente inicial de todo o universo Belentani: composta antes de existir qualquer interface WebGL, câmara espacial ou protocolo 0xJUDAS. Lembra ao viajante que por trás de duzentas mil estrelas há sempre duas mãos humanas a escrever uma canção no escuro.',
      es: 'La semilla original de toda la obra: escrita mucho antes de programar shaders WebGL o mapas de cincuenta galaxias. Recuerda al visitante que detrás de doscientas mil partículas siempre hubo dos manos escribiendo una canción a oscuras.',
      en: 'The original seed of the entire work: written long before WebGL shaders or fifty-galaxy matrices existed. It reminds the visitor that behind two hundred thousand stars stand human hands writing a song in the dark.',
      ca: 'La llavor original de tota l’obra: escrita molt abans de programar shaders WebGL o mapes de cinquanta galàxies. Recorda al visitant que darrere dues-centes mil partícules sempre hi va haver dues mans escrivint a les fosques.',
    },
    emotionalThesis: {
      pt: 'A última pista pode durar menos, mas reabre sempre a primeira estrada de volta ao sentido.',
      es: 'La última pista dura menos que el viaje, pero reabre intacta la razón del principio.',
      en: 'The closing track may be shorter than the voyage, yet reopens every reason behind the beginning.',
      ca: 'L’última pista dura menys que el viatge, però reobre intacta la raó del principi.',
    },
    acousticLegend: {
      pt: 'Progresão clássica em Mi menor com baixo descendente por grau conjunto (E → D → C → B) que regressa em círculo infinito.',
      es: 'Progresión limpia en Mi menor con bajo descendente por grado conjunto reabriendo eternamente el ciclo.',
      en: 'Clean E minor progression with stepwise descending bass reopening the cycle infinitely.',
      ca: 'Progressió neta en Mi menor amb baix descendent per grau conjunt reobrint eternament el cicle.',
    },
    cues: [
      {
        section: '01 · SEMILLA ACÚSTICA',
        timecode: '0:00 – 0:44',
        harmonicDetail: {
          pt: 'Em9 → Cmaj7 tocados sem ornamentação eletrónica excessiva.',
          es: 'Em9 → Cmaj7 desnudos en la entrada como confesión directa.',
          en: 'Em9 → Cmaj7 stripped bare on entry like an unguarded pledge.',
          ca: 'Em9 → Cmaj7 nus a l’entrada com a confessió directa.',
        },
      },
      {
        section: '02 · HALO OMEGA',
        timecode: '1:28 – 2:30',
        harmonicDetail: {
          pt: 'Cadência Bsus4 → B resolve diretamente na harmonia aberta do Ato IV.',
          es: 'Bsus4 → B enlaza armónicamente con la constelación final.',
          en: 'Bsus4 → B cadence links harmonically into the closing constellation.',
          ca: 'Bsus4 → B enllaça harmònicament amb la constel·lació final.',
        },
      },
    ],
  },
}
