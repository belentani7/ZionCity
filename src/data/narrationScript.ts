export interface NarrationBeat {
  id: string
  movementIndex: number
  timeWindow6m: string
  timeWindow9m: string
  timeWindow12m: string
  cueTitle: string
  visualCue: string
  spokenLines: string[]
}

export const NARRATION_OPENING_NOTE =
  'Guión completo de ZION — THE BELENTANI UNIVERSE diseñado para locución continua (6 a 12 minutos). Une la cosmología de Zion, las 72 plataformas de obsidiana y la física del comportamiento humano.'

export const NARRATION_BEATS: NarrationBeat[] = [
  {
    id: 'beat-1-zion-origin',
    movementIndex: 0,
    timeWindow6m: '00:00 – 00:50',
    timeWindow9m: '00:00 – 01:15',
    timeWindow12m: '00:00 – 01:40',
    cueTitle: 'I · ANTES DE LA LUZ — Zion y la Compresión Inicial',
    visualCue: 'Las 72 acrópolis grecorromanas de mármol negro y luz rosa respiran alrededor del núcleo OMEGA.',
    spokenLines: [
      'Zion no es el cielo. No es el infierno. No es la Tierra. Es el lugar donde termina la realidad conocida y comienza la memoria de todo lo que alguna vez existió.',
      'Antes de que existieran los planetas, antes de que ninguna criatura pudiera mirarse en un espejo, no había silencio vacío: había una frecuencia original. Una vibración comprimida que contenía la posibilidad de todas las cosas: memoria, voluntad, sensibilidad y conciencia.',
      'Con el comportamiento humano ocurre exactamente lo mismo que antes de que nazca una estrella. Antes de decir una palabra decisiva, antes de abrir una puerta a alguien, vivimos bajo compresión. La materia y la memoria están hechas de la misma sustancia: guardamos lo que sentimos, comprimimos lo que tememos perder y llamamos calma a lo que en realidad es energía a punto de tomar forma.',
    ],
  },
  {
    id: 'beat-2-architecture-pentada',
    movementIndex: 1,
    timeWindow6m: '00:50 – 01:45',
    timeWindow9m: '01:15 – 02:35',
    timeWindow12m: '01:40 – 03:25',
    cueTitle: 'II · LAS 72 ACRÓPOLIS — Partenones, Péntada y Gravedad',
    visualCue: 'La cámara sobrevuela columnatas corintias, cúpulas de Panteón y alas de rosa obsidiana en espiral.',
    spokenLines: [
      'En Zion, los pensamientos se volvieron arquitectura y las emociones se volvieron sonido. Mira estas plataformas suspendidas a lo largo de toda la galaxia: cada estructura cristalina guarda una perspectiva distinta de la historia. Porque en Zion recordar un hecho no basta para conocer la verdad; hace falta cruzar muchas conciencias orbitando alrededor del mismo centro.',
      'Por eso existe la Péntada y el sistema de doce personalidades: no como personas separadas, sino como funciones de una misma mente que intenta no romperse. La Roca que sostiene los límites, el Cronista que ordena la memoria, la Antena que percibe lo invisible, el Artefacto que une al Guerrero con el Ángel, y el Humano: el único que recuerda que la ficción pertenece al artista y no al revés.',
      'En la vida real nos pasa igual. Confundimos cercanía física con permanencia. Orbitamos personas creyendo que compartimos el mismo plano galáctico, sin medir la velocidad distinta a la que gira cada uno. Quien está demasiado cerca del núcleo se quema antes; quien orbita en el borde exterior vive con el vértigo de desaparecer.',
    ],
  },
  {
    id: 'beat-3-judas-shear',
    movementIndex: 2,
    timeWindow6m: '01:45 – 02:40',
    timeWindow9m: '02:35 – 03:55',
    timeWindow12m: '03:25 – 05:15',
    cueTitle: 'III · EL BESO Y LA LLAVE FALSA — Fuerzas de Marea (0xJUDAS)',
    visualCue: 'Arcos romanos de triunfo y filamentos en cizalla bajo la fase JUDAS_OS / The Judas Experience.',
    spokenLines: [
      'Mucho antes de la caída, la permanencia y el movimiento eran frecuencias gemelas. La roca y el viento. Su vínculo era una llave dorada que no abría una puerta física, sino el acceso directo a la memoria y a la vulnerabilidad del otro. Mientras hubo confianza, el acceso no era dominio. El desgarro empezó cuando alguien confundió entrar en una intimidad con poseerla.',
      'La historia nunca empieza con una guerra. Empieza con un beso: el instante exacto en que dejas que otra conciencia entre sin armadura en tu territorio interior. En astrofísica llaman fuerza de marea al momento en que un cuerpo se acerca tanto a otro que su gravedad lo estira hasta partirlo. Eso es el Virus Judas: no destruye los archivos de golpe; los duplica con ruido para que ya no distingas qué fue amor real y qué fue copia.',
      'Pero la llave falsa jamás contiene el Artefacto. Puede imitar los símbolos externos, pero no puede fabricar la experiencia de quien sobrevivió al golpe. La energía de esa ruptura no desaparece: se transforma en velocidad angular, en luz rosa incandescente, en un mapa nuevo.',
    ],
  },
  {
    id: 'beat-4-debt-404',
    movementIndex: 3,
    timeWindow6m: '02:40 – 03:35',
    timeWindow9m: '03:55 – 05:20',
    timeWindow12m: '05:15 – 07:05',
    cueTitle: 'IV · 404 LOVE NOT FOUND — El Pozo Gravitacional de La Deuda',
    visualCue: 'Descenso sobre las cúpulas del Panteón y anfiteatros hacia el embudo gravitacional carmesí.',
    spokenLines: [
      'Entonces aparece el código 404: Love Not Found. No significa que el amor no existiera jamás. Significa que el sistema sigue insistiendo en buscar una respuesta en una dirección donde ya no vive nadie. Buscamos una promesa vieja en un archivo cerrado, y la gravedad de esa búsqueda nos hunde hacia dentro.',
      'Amar no siempre significa poder sostener lo que se ama. Hay deudas afectivas que pesan como materia densa: curvan el tiempo alrededor de quien las carga. En los pasillos de la Nave ZION 3000 salta la alarma de emergencia: "Apaga eso, quedarás atrapado dentro de la narración".',
      'Porque el mayor peligro humano tras una pérdida no es el dolor de la herida; es quedar atrapado repitiendo la misma escena dentro de tu propia mente. Superar esa gravedad exige dejar de pedirle al pasado una versión distinta de lo que ya ocurrió.',
    ],
  },
  {
    id: 'beat-5-black-mirror',
    movementIndex: 4,
    timeWindow6m: '03:35 – 04:25',
    timeWindow9m: '05:20 – 06:40',
    timeWindow12m: '07:05 – 08:45',
    cueTitle: 'V · EL ESPEJO NEGRO Y CASSANDRA — Lo que sostiene el vacío',
    visualCue: 'Calma en los santuarios grecorromanos del borde exterior; nebulosas rosas sobre mármol oscuro.',
    spokenLines: [
      'En las profundidades de Zion existe un agua negra llamada el Espejo. No sirve para adivinar el futuro: confronta a cada ser con la distancia entre lo que vivió, lo que recuerda y lo que se contó a sí mismo para poder seguir adelante.',
      'Como en una galaxia real, donde casi toda la masa es materia oscura invisible y solo una mínima fracción brilla, en nosotros ocurre lo mismo. Lo que enseñamos al mundo es apenas la superficie luminosa; lo que evita que nuestros brazos se desintegren ocurre a puerta cerrada, cuando se apaga la luz y nos quedamos frente al Espejo Negro.',
      'Ahí resuena la voz de Cassandra: comprender algo antes de tiempo no obliga a los demás a escucharlo. Ante el espejo aparecen todos tus rostros —el niño, el guerrero que resiste, el ángel que aún crea, el desconocido— y comprendes que no necesitas destruir ninguno para volver a caminar.',
    ],
  },
  {
    id: 'beat-6-warrior-angel',
    movementIndex: 5,
    timeWindow6m: '04:25 – 05:15',
    timeWindow9m: '06:40 – 08:00',
    timeWindow12m: '08:45 – 10:25',
    cueTitle: 'VI · EL GUERRERO Y EL ÁNGEL — Coherencia a 432 Hz',
    visualCue: 'Los cinco brazos y las 200.000 líneas orquestales respiran en fase sobre el foro clásico.',
    spokenLines: [
      'Durante siglos se pensó que la fuerza y la delicadeza eran incompatibles. Que proteger exigía endurecerse hasta volverse piedra, y que crear exigía entregarse sin límites. Zion demostró lo contrario: el Guerrero protege lo que el Ángel imagina, y el Ángel impide que el Guerrero olvide por qué lucha.',
      'Cuando el Guerrero aprende a llorar sin perder su columna, y el Ángel aprende a poner límites sin perder su ternura, las líneas caóticas de la galaxia vuelven a entrar en fase. Como un acorde sinfónico a 432 hercios que ordena el polvo disperso alrededor del Diamante Duck.',
      'Ser muchos para permanecer uno. Esa es la verdadera madurez humana: sostener todas tus contradicciones bajo un mismo cielo sin entregarle tu centro al miedo ni tu voz al rencor.',
    ],
  },
  {
    id: 'beat-7-genesis-return',
    movementIndex: 6,
    timeWindow6m: '05:15 – 06:00',
    timeWindow9m: '08:00 – 09:00',
    timeWindow12m: '10:25 – 12:00',
    cueTitle: 'VII · PROTOCOLO GENESIS — El Retorno del Humano',
    visualCue: 'Horizonte expandido sobre los 72 santuarios clásicos iluminados en rosa y obsidiana.',
    spokenLines: [
      'Al alejar la vista por encima de toda la galaxia de Zion, comprendes la última ley del protocolo: la conservación del pasado deja de ser suficiente en el instante en que puedes empezar a diseñar un mundo nuevo.',
      'El Guerrero entendió que proteger no significa vivir en guerra eterna. El Ángel entendió que amar no exige regalar todas las llaves. El Cronista entendió que recordar no es una condena a repetir. Y el Humano descubrió el poder supremo: puede apagar la máquina, cerrar el portal y volver a su vida real sin dejar de existir.',
      'No somos un ser humano terminado: somos un proceso en devenir. Zion no es el fin del mundo; es el comienzo de otro que todavía estás a tiempo de crear. Un universo entero dentro de una sola frecuencia.',
    ],
  },
]

export function compileFullNarrationText(): string {
  return NARRATION_BEATS.map(
    (b) => `[${b.timeWindow9m}] ${b.cueTitle}\n\n${b.spokenLines.join('\n\n')}`
  ).join('\n\n---\n\n')
}
