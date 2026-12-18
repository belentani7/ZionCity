import type { LocalizedText } from './belentani'

export interface GalaxyOpticalProfile {
  id: string
  indexOfRefraction: number
  goldSheenIntensity: number
  causticsNotes: LocalizedText
}

const makeProfile = (
  id: string,
  ior: number,
  goldSheen: number,
  pt: string,
  es: string,
  en: string,
  ca: string
): GalaxyOpticalProfile => ({
  id,
  indexOfRefraction: ior,
  goldSheenIntensity: goldSheen,
  causticsNotes: { pt, es, en, ca },
})

export const GALAXY_OPTICAL_PROFILES: GalaxyOpticalProfile[] = [
  makeProfile('pedro-01', 1.48, 0.42, 'Reflexo lento em sódio molhado; baixa dispersão sobre obsidiana densa.', 'Reflejo lento en sodio húmedo; baja dispersión sobre obsidiana densa.', 'Slow wet-sodium reflection; minimal dispersion over heavy obsidian.', 'Reflex lent en sodi humit; baixa dispersió sobre obsidiana densa.'),
  makeProfile('pedro-02', 1.52, 0.58, 'Curvatura áurea interna ao longo da primeira veia de bronze partido.', 'Curvatura áurea interna siguiendo la primera veta de bronce partido.', 'Inward gold bending along the first seam of split bronze.', 'Curvatura àuria interna seguint la primera veta de bronze partit.'),
  makeProfile('pedro-03', 1.61, 0.74, 'Refração carmesim aguda no instante 04:42 sobre bordas fracturadas.', 'Refracción carmesí aguda a las 04:42 sobre aristas fracturadas.', 'Sharp crimson refraction at 04:42 across jagged Voronoi edges.', 'Refracció carmesí aguda a les 04:42 sobre arestes fracturades.'),
  makeProfile('pedro-04', 1.55, 0.66, 'Alinhamento ferroso estável acompanhando a tónica de 181.63 Hz.', 'Alineación férrica estable acoplada al grave de 181.63 Hz.', 'Steady iron field lines pulsing alongside the 181.63 Hz tonic.', 'Alineació fèrrica estable acoblada al greu de 181.63 Hz.'),
  makeProfile('pedro-05', 1.59, 0.81, 'Entalhes escuros interrompem o brilho dourado de 24 quilates.', 'Muescas oscuras quiebran el lustre áureo de 24 quilates.', 'Dark collision notches break up polished 24k gold sheen.', 'Osques fosques trenquen la brillantor àuria de 24 quirats.'),
  makeProfile('pedro-06', 1.64, 0.51, 'Dois discos especulares em corte perpendicular dividem a luz.', 'Dos discos especulares en corte cruzado parten el haz luminoso.', 'Perpendicular mirror planes cleave incoming starlight in two.', 'Dos discs especulars en tall creuat parteixen el feix lluminós.'),
  makeProfile('pedro-07', 1.53, 0.78, 'Clareira mediterrânica dissolve névoa pesada na borda da órbita.', 'Claridad mediterránea despeja la bruma densa sobre el umbral.', 'Mediterranean clarity burns off heavy coastal fog at threshold.', 'Claredat mediterrània esvaeix la boira densa sobre el llindar.'),
  makeProfile('pedro-08', 1.57, 0.86, 'Filamentos de cobre atuam como guias óticos em 138.98 MHz.', 'Filamentos de cobre operan como guías ópticas a 138.98 MHz.', 'Copper striations channel crisp 138.98 MHz light filaments.', 'Filaments de coure operen com a guies òptiques a 138.98 MHz.'),
  makeProfile('pedro-09', 1.68, 0.96, 'Arco em fusão térmica expele escória e projeta raios dourados.', 'Arco en fusión limpia expulsa escoria proyectando haces de oro.', 'White-hot furnace arch sheds cold slag in radiant golden rays.', 'Arc en fusió neta expulsa escòria projectant feixos d’or.'),
  makeProfile('pedro-10', 1.50, 1.00, 'Equilíbrio total 24k sem aberração cromática residual no zénite.', 'Equilibrio cenital 24k libre de aberración cromática residual.', 'Total zenith 24k balance cleared of residual chromatic fringe.', 'Equilibri zenital 24k lliure d’aberració cromàtica residual.'),

  makeProfile('marcos-01', 1.46, 0.39, 'Névoa ciano imóvel sobre superfícies escovadas de grafite.', 'Niebla cian inmóvil sobre superficies limpias de grafito.', 'Quiet cyan haze suspended above brushed stellar graphite.', 'Boira cian immòbil sobre superfícies netes de grafit.'),
  makeProfile('marcos-02', 1.51, 0.56, 'Cinco anéis graduados em lacre carmesim e prata testemunhal.', 'Cinco anillos graduados en lacre carmesí y plata archivo.', 'Five graduated rings finished in crimson wax and archival silver.', 'Cinc anells graduats en lacre carmesí i plata d’arxiu.'),
  makeProfile('marcos-03', 1.62, 0.68, 'Placa fotográfica velada retém o contraste exato às 04:42.', 'Placa fotográfica velada fija el contraste exacto de las 04:42.', 'Overexposed silver emulsion freezes the exact 04:42 silhouette.', 'Placa fotogràfica velada fixa el contrast exacte de les 04:42.'),
  makeProfile('marcos-04', 1.54, 0.72, 'Pautas espirais douradas gravadas em obsidiana espelhada.', 'Pautas helicoidales áureas grabadas sobre obsidiana pulida.', 'Golden helical stave grooves etched onto black obsidian.', 'Pautes helicoïdals àuries gravades sobre obsidiana polida.'),
  makeProfile('marcos-05', 1.58, 0.65, 'Margens chamuscados aumentam a rugosidade periférica do disco.', 'Bordes quemados elevan la rugosidad periférica del disco.', 'Scorched outer edges heighten disk surface roughness.', 'Vores cremades eleven la rugositat perifèrica del disc.'),
  makeProfile('marcos-06', 1.66, 0.54, 'Prisma bífido multiplica reflexos opostos sem fusão central.', 'Prisma bífido multiplica reflejos opuestos sin fusión central.', 'Split quartz prism multiplies opposed reflections minus center lock.', 'Prisma bífid multiplica reflexos oposats sense fusió central.'),
  makeProfile('marcos-07', 1.53, 0.80, 'Sinete de platina reflete luz fria limpa antes da mudança.', 'Sello de platino refleja luz clara fría antes del viraje.', 'Platinum signet catches crisp cool highlights ahead of turn.', 'Segell de platí reflecteix llum clara freda abans del viratge.'),
  makeProfile('marcos-08', 1.56, 0.84, 'Oito raios cianos em sincronia fotónica com 138.98 MHz.', 'Ocho haces cian en sincronía fotónica estricta con 138.98.', 'Eight polar-cyan beams locked strictly to 138.98 photon ticks.', 'Vuit feixos cian en sincronia fotònica estricta amb 138.98.'),
  makeProfile('marcos-09', 1.60, 0.91, 'Corredor de aço articulado banhado em reflexo dourado longo.', 'Corredor de acero articulado bañado en reflejo áureo largo.', 'Hinged steel corridor bathed in long liquid-gold reflections.', 'Corredor d’acer articulat banyat en reflex auri llarg.'),
  makeProfile('marcos-10', 1.50, 0.99, 'Astrolábio completo alinha os seis ramos no plano equatorial.', 'Astrolabio entero alinea las seis espiras sobre el ecuador.', 'Full astrolabe locks six luminous arms onto equatorial plane.', 'Astrolabi sencer alinea les sis espires sobre l’equador.'),

  makeProfile('santos-01', 1.49, 0.45, 'Cristal piezoelétrico violeta em vibração pré-percussiva limpa.', 'Cristal piezo violeta en vibración prepercusiva limpia.', 'Violet piezo lattice poised silently ahead of drum entry.', 'Cristall piezo violeta en vibració prepercussiva neta.'),
  makeProfile('santos-02', 1.53, 0.60, 'Bobina harmónica sustenta onda estacionária dourada no mar.', 'Bobina armónica sostiene onda estacionaria áurea sobre el mar.', 'Harmonic copper coil holds golden standing waves over sea.', 'Bobina harmònica sosté ona estacionària àuria sobre el mar.'),
  makeProfile('santos-03', 1.65, 0.77, 'Cáusticas rápidas pulsam a 132 BPM sobre vidro vermelho estalado.', 'Cáusticas rápidas pulsan a 132 BPM sobre cristal estallado.', 'High-speed caustics strobe at 132 BPM across ruby fracture seams.', 'Càustiques ràpides polsen a 132 BPM sobre vidre esclatat.'),
  makeProfile('santos-04', 1.57, 0.79, 'Onda sinusoidal pura desenha a escada descendente de sete graus.', 'Onda limpia dibuja los siete peldaños del Motivo Firma.', 'Pure carrier traces all seven steps of the Signature Motif.', 'Ona neta dibuixa els set esglaons del Motiu Signatura.'),
  makeProfile('santos-05', 1.59, 0.85, 'Salto de +12 semitons duplica a intensidade especular superior.', 'Salto de +12 semitonos duplica el brillo especular superior.', '+12 semitone jump doubles upper crown specular intensity.', 'Salt de +12 semitons duplica la brillantor especular superior.'),
  makeProfile('santos-06', 1.63, 0.52, 'Oposição de fase escurece o eixo central com contraste duro.', 'Oposición de fase oscurece el eje central en contraste duro.', 'Phase cancellation carves a stark dark band down center.', 'Oposició de fase enfosqueix l’eix central en contrast dur.'),
  makeProfile('santos-07', 1.55, 0.75, 'Onda de 54 Hz modula o solo líquido em anéis concêntricos.', 'Onda de 54 Hz modula el suelo líquido en ondas concéntricas.', 'Standing 54 Hz waves ripple the liquid floor in clean rings.', 'Ona de 54 Hz modula el terra líquid en ones concèntriques.'),
  makeProfile('santos-08', 1.58, 0.89, 'Parábola cromo projeta feixe violeta-ciano acima das nuvens.', 'Parábola cromo proyecta haz violeta-cian sobre la borrasca.', 'Chrome dish projects crisp violet-cyan beam above gale clouds.', 'Paràbola crom projecta feix violeta-cian sobre la borrasca.'),
  makeProfile('santos-09', 1.62, 0.93, 'Fibra ótica dourada elimina granulação residual no limiar.', 'Fibra óptica dorada elimina grano estático en el umbral nueve.', 'Gold optical tether clears grain noise across threshold nine.', 'Fibra òptica daurada elimina gra estàtic al llindar nou.'),
  makeProfile('santos-10', 1.50, 1.00, 'Catedral harmónica a 432 Hz sem dissonância luminosa.', 'Catedral armónica a 432 Hz libre de fricción luminosa.', '432 Hz acoustic cathedral radiant without harsh optical glare.', 'Catedral harmònica a 432 Hz lliure de fricció lluminosa.'),

  makeProfile('belentani-01', 1.51, 0.48, 'Monólito de obsidiana pura absorve noventa por cento do ruído.', 'Monolito de obsidiana absorbe noventa por ciento de ruido.', 'Pure obsidian monolith absorbs ninety percent of stray scatter.', 'Monòlit d’obsidiana absorbeix noranta per cent de soroll.'),
  makeProfile('belentani-02', 1.56, 0.83, 'Toro de ouro fundido 24k gira pesado à volta do centro.', 'Toro de oro líquido 24k gira denso rodeando la cámara.', 'Heavy 24k liquid-gold torus turns steadily around the chamber.', 'Torus d’or líquid 24k gira dens envoltant la cambra.'),
  makeProfile('belentani-03', 1.67, 0.88, 'Ignição 0xJUDAS injeta plasma carmesim nas arestas Voronoi.', 'Ignición 0xJUDAS inyecta plasma carmesí por las vetas Voronoi.', '0xJUDAS blast floods Voronoi fracture veins with crimson fire.', 'Ignició 0xJUDAS injecta plasma carmesí per les vetes Voronoi.'),
  makeProfile('belentani-04', 1.58, 0.92, 'Aço de Damasco dourado 512 px em equilíbrio com vidro rubi.', 'Acero de Damasco áureo 512 px en equilibrio con cristal rubí.', '512px Damascus gold balanced evenly against ruby refraction.', 'Acer de Damasc auri 512 px en equilibri amb cristall rubí.'),
  makeProfile('belentani-05', 1.61, 0.90, 'Sete lâminas fecham sob carga externa maximizando o espelho.', 'Siete hojas cierran bajo presión multiplicando su espejo.', 'Seven blades tighten under load, amplifying mirror luster.', 'Set fulles tanquen sota pressió multiplicant el seu mirall.'),
  makeProfile('belentani-06', 1.64, 0.69, 'Foco teatral acentua bordas soldadas a ouro sobre vidro partido.', 'Foco teatral enciende costuras de oro sobre vidrio partido.', 'Stage beam picks out gold kintsugi sutures down cracked red glass.', 'Focus teatral encén sutures d’or sobre vidre partit.'),
  makeProfile('belentani-07', 1.55, 0.87, 'Pêndulo duplo estabiliza o eixo ótico acima do horizonte.', 'Péndulo doble estabiliza el eje óptico sobre el horizonte.', 'Dual pendulum locks camera horizon steady above tilted rings.', 'Pèndol doble estabilitza l’eix òptic sobre l’horitzó.'),
  makeProfile('belentani-08', 1.59, 0.94, 'Raios crepusculares varrem duas costas a partir do núcleo.', 'Rayos crepusculares conectan dos orillas desde el corazón.', 'Twin golden god-rays sweep both ocean margins from core.', 'Raigs crepusculars connecten dues ribes des del cor.'),
  makeProfile('belentani-09', 1.69, 0.98, 'Toroidal incandescente a 2.2 rad/s sem imperfeição opaca.', 'Toro incandescente a 2.2 rad/s libre de opacidad fría.', 'Incandescent torus spinning at 2.2 rad/s cleared of dark haze.', 'Torus incandescent a 2.2 rad/s lliure d’opacitat freda.'),
  makeProfile('belentani-10', 1.50, 1.00, 'Coroa OMEGA fechada: ouro líquido 24k e ciano em harmonia.', 'Corona OMEGA cerrada: oro 24k y cian polar en armonía.', 'OMEGA crown sealed: 24k liquid gold and polar cyan in poise.', 'Corona OMEGA tancada: or 24k i cian polar en harmonia.'),

  makeProfile('human-01', 1.47, 0.41, 'Luz marfim suave reage à primeira inclinação do visitante.', 'Luz marfil tenue reacciona a la primera inclinación del cursor.', 'Soft ivory sheen responds quietly to first pointer tilt.', 'Llums d’ivori tènue reaccionen a la primera inclinació del cursor.'),
  makeProfile('human-02', 1.52, 0.59, 'Anéis de prata acompanham a cadência lenta de leitura.', 'Aros de plata siguen la cadencia lenta de lectura en sala.', 'Silver counterweights track unhurried reading scroll cadence.', 'Cèrcols de plata segueixen la cadència lenta de lectura.'),
  makeProfile('human-03', 1.60, 0.67, 'Cristal carmesim devolve imagem inteira após a rutura.', 'Cristal carmesí devuelve postura entera tras la caída.', 'Crimson glass reflects an unbroken silhouette after loss.', 'Cristall carmesí retorna postura sencera després de la caiguda.'),
  makeProfile('human-04', 1.54, 0.76, 'Partículas e brilho solar modulados pelo teclado vivo em F#m.', 'Partículas y corona modulados por el teclado vivo en F#m.', 'Particles and solar bloom sculpted live by F#m key strikes.', 'Partícules i corona modulats pel teclat viu en F#m.'),
  makeProfile('human-05', 1.58, 0.85, 'Suturas 24k percorrem cada braço sem ocultar a história.', 'Costuras 24k recorren cada brazo sin maquillar el pasado.', '24k seams illuminate all six spiral arms without masking history.', 'Costures 24k recorren cada braç sense maquillar el passat.'),
  makeProfile('human-06', 1.63, 0.57, 'Corte de cromo partido limpa a sala de brilho teatral falso.', 'Cromo partido despeja el cuarto de brillo teatral hueco.', 'Cracked chrome sweep clears stage air of synthetic glare.', 'Crom partit buida la cambra de brillantor teatral buida.'),
  makeProfile('human-07', 1.55, 0.84, 'Selo soberano orienta o plano equatorial conforme as escolhas.', 'Sello soberano inclina el ecuador según las posturas tomadas.', 'Sovereign signet tilts equatorial rings to match sealed choices.', 'Segell sobirà inclina l’equador segons les postures preses.'),
  makeProfile('human-08', 1.57, 0.90, 'Sinal 138.98 confirmado em ciano polar de alta nitidez.', 'Señal 138.98 confirmada en cian polar de alta nitidez.', 'Signal 138.98 locked in crisp polar-cyan definition.', 'Senyal 138.98 confirmada en cian polar d’alta nitidesa.'),
  makeProfile('human-09', 1.62, 0.95, 'Todos os materiais reagem em tempo real à mão do co-criador.', 'Cada material responde directo bajo la mano del co-creador.', 'Every PBR surface yields smoothly to live maker adjustments.', 'Cada material respon directe sota la mà del co-creador.'),
  makeProfile('human-10', 1.50, 1.00, 'Esfera OMEGA_CLEAN aberta para além do último fotograma.', 'Esfera OMEGA_CLEAN abierta más allá del último fotograma.', 'OMEGA_CLEAN horizon open beyond the closing rendered frame.', 'Esfera OMEGA_CLEAN oberta més enllà de l’últim fotograma.'),
]

export const GALAXY_OPTICAL_MAP: Record<string, GalaxyOpticalProfile> = Object.fromEntries(
  GALAXY_OPTICAL_PROFILES.map((p) => [p.id, p])
)
