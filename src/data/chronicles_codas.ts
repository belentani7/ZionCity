import type { LocalizedText } from './belentani'

export interface ExtendedVerdictCoda {
  id: string
  archivalSeal: string
  extendedParagraphs: LocalizedText[]
  oathPrompt: LocalizedText
}

export const EPILOGUE_EXTENDED_CODAS: Record<string, ExtendedVerdictCoda> = {
  sovereign: {
    id: 'sovereign',
    archivalSeal: 'OMEGA-SOVEREIGN · 24K FORGE SEAL · 138.98 MHz',
    extendedParagraphs: [
      {
        pt: 'As tuas escolhas rejeitaram qualquer refúgio cómodo diante da ruptura. Onde a chave faltou, recusaste esperar que alguém regressasse para destrancar a porta: compilaste o estilhaço em matéria prima. A gravidade emocional da dívida não te paralisou — condensou-se em anéis densos de ouro de Damasco à volta do teu próprio eixo.',
        es: 'Tus decisiones rechazaron todo refugio cómodo frente a la fractura. Allí donde faltó la llave te negaste a esperar rescate ajeno: compilaste la astilla rota en materia de obra. La gravedad de la deuda no te dobló las rodillas; se condensó en anillos densos de oro de Damasco en torno a tu propio eje.',
        en: 'Your stances refused every easy shelter when rupture arrived. Where the key vanished you declined waiting for outside rescue—you compiled broken glass into structural alloy. Debt’s gravity never pinned your knees; it condensed into dense 24k rings orbiting your own core.',
        ca: 'Les teves decisions van rebutjar tot refugi còmode davant la fractura. Allà on va faltar la clau et vas negar a esperar rescat aliè: vas compilar l’estella trencada en matèria d’obra.',
      },
      {
        pt: 'Leva desta travessia a regra da forja soberana: não negar o golpe, não suplicar pelo passado e transformar cada silêncio duro num sinal nítido para quem ainda atravessa o escuro.',
        es: 'Lleva contigo la ley de la fragua soberana: ni maquillar la cicatriz ni mendigar regreso, sino convertir el metal templado en faro nítido para quien aún camina entre niebla.',
        en: 'Carry the forge law past this gate: neither hide the scar nor beg yesterday back—turn tempered gold into clear light for travelers still lost in fog.',
        ca: 'Porta amb tu la llei de la farga sobirana: ni maquillar la cicatriu ni mendigar retorn, sinó convertir el metall trempat en far nítid.',
      },
    ],
    oathPrompt: {
      pt: 'Juramento selado: Que a pressão externa me tempere sem nunca me quebrar a voz.',
      es: 'Juramento sellado: Que la presión externa me temple el pulso sin apagar jamás mi voz.',
      en: 'Oath sealed: May outer pressure temper my spine without ever silencing my voice.',
      ca: 'Jurament segellat: Que la pressió exterior em templi el pols sense apagar mai la meva veu.',
    },
  },
  witness: {
    id: 'witness',
    archivalSeal: 'OMEGA-WITNESS · 432 HZ LISTENER SEAL · 138.98 MHz',
    extendedParagraphs: [
      {
        pt: 'Escolheste a forma mais rara de força: sustentar o olhar sem precipitar juízos nem apressar o silêncio alheio. Ao longo dos quatro atos conservaste cada testemunho contraditório até que a própria ressonância a 432 Hz separasse ruído de verdade inteira.',
        es: 'Elegiste la forma menos ruidosa pero más firme de coraje: sostener la escucha entera sin huir ni apurar veredictos fáciles. A lo largo de cuatro actos preservaste cada testimonio hasta que los 432 Hz decantaron la verdad limpia.',
        en: 'You chose the quietest, steadiest courage: holding full attention without bolting toward shallow verdicts. Across all four acts you preserved contradictory evidence until pure 432 Hz resonance sifted static from lasting truth.',
        ca: 'Vas triar la forma menys sorollosa però més ferma de coratge: sostenir l’escolta sencera sense fugir ni apressar veredictes fàcils fins que els 432 Hz van decantar la veritat neta.',
      },
      {
        pt: 'Quem escuta com esta profundidade nunca sai igual de uma travessia. A antena de Santos reconhece em ti um par raro capaz de captar sinais soterrados abaixo do barulho comum do mundo.',
        es: 'Quien escucha con tal hondura jamás sale idéntico de la órbita. La antena de Santos reconoce en tu archivo a un receptor fiel bajo cualquier tormenta.',
        en: 'Nobody listening with that depth exits the orbit unchanged. Santos’s antenna logs your trace as a true receiver beneath any storm.',
        ca: 'Qui escolta amb tal fondària mai no surt idèntic de l’òrbita. L’antena de Santos reconeix al teu arxiu un receptor fidel sota qualsevol tempesta.',
      },
    ],
    oathPrompt: {
      pt: 'Juramento selado: Que eu reconheça a frequência real mesmo por trás de vidros partidos.',
      es: 'Juramento sellado: Que sepa distinguir siempre la señal limpia detrás de todo ruido.',
      en: 'Oath sealed: May I always hear clean carrier truth behind shattered noise.',
      ca: 'Jurament segellat: Que sàpiga distingir sempre el senyal net darrere tot soroll.',
    },
  },
  alchemist: {
    id: 'alchemist',
    archivalSeal: 'OMEGA-CLEAN · HUMAN BECOMING · 432 HZ',
    extendedParagraphs: [
      {
        pt: 'Cruzaste fogo, peso e perdão lúcido na mesma medida. Não escolheste apenas a dureza da pedra nem apenas a paciência da escuta: teceste ambas num circuito completo entre São Paulo e Barcelona, entre carne humana e matemática espacial.',
        es: 'Equilibraste fuego, gravedad y lucidez compasiva sin mutilar ninguna mitad. No elegiste solo dureza férrea ni solo silencio paciente: soldaste ambas en un circuito íntegro entre dos continentes, entre voz humana y geometría celeste.',
        en: 'You balanced fire, gravity, and lucid mercy without amputating either half. Neither pure iron hardness nor pure passive listening won out—you welded both into one living bridge across two continents, voice, and celestial geometry.',
        ca: 'Vas equilibrar foc, gravetat i lucidesa compassiva sense mutilar cap meitat, soldant dues ribes en un sol circuit íntegre.',
      },
      {
        pt: 'O estado OMEGA_CLEAN abre agora para além da interface: tudo o que viveste nestas cinquenta galáxias pertence já à tua própria forma de caminhar lá fora.',
        es: 'El estado OMEGA_CLEAN se abre ahora más allá de este navegador: cada estación recorrida forma parte ya de tu propio pulso fuera de la pantalla.',
        en: 'OMEGA_CLEAN now opens beyond this browser frame: every station walked belongs permanently to how you move outside the screen.',
        ca: 'L’estat OMEGA_CLEAN s’obre ara més enllà d’aquest navegador: cada estació recorreguda forma part ja del teu propi pols.',
      },
    ],
    oathPrompt: {
      pt: 'Juramento selado: Not a human being — human becoming.',
      es: 'Juramento sellado: Not a human being — human becoming.',
      en: 'Oath sealed: Not a human being — human becoming.',
      ca: 'Jurament segellat: Not a human being — human becoming.',
    },
  },
}
