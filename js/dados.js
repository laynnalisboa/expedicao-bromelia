/* Expedição Bromélia · conteúdo do site
   Todos os textos e dados das seções interativas, copiados do protótipo.
   Para mudar um texto, edite aqui; o app.js só lê estes valores. */
const PINS = {"usa": [257, 152], "mex": [205, 250], "pina": [390, 498], "andes": [276, 413], "atacama": [317, 478], "mata": [466, 491], "caatinga": [483, 400], "africa": [635, 279]};
const ESPECIES = [
  { id: "usa", fotos: [{ src: "img/20-mapa-eua-barba-de-velho-paisagem.jpg", legenda: "Bayou no sul dos EUA, lar da barba-de-velho" }, { src: "img/21-mapa-eua-barba-de-velho.jpg", legenda: "Fios prateados da barba-de-velho (Tillandsia usneoides)" }], regiao: "Sul dos EUA", nome: "Tillandsia usneoides", apelido: "Barba-de-velho", cor: "#059669", texto_cor: "#047857", soft: "#D1FAE5", photoBg: "linear-gradient(160deg,#D1FAE5,#F1F5F9)", foto: "barba-de-velho pendurada em carvalhos", superpoder: "vive sem raízes", habitat: "Galhos de carvalhos e ciprestes, do sul dos EUA até a Argentina", texto: "Apesar da aparência de musgo ou líquen, é uma bromélia da subfamília Tillandsioideae. Adulta, não tem raízes: absorve água e nutrientes da chuva e da neblina pelos tricomas que deixam a planta prateada. Reproduz-se principalmente por fragmentação: pedaços levados pelo vento e por aves, que a usam nos ninhos, originam novas plantas.", ficha: [{ k: "Raízes", v: "Nenhuma (adulta)" }, { k: "Truque", v: "Absorve água do ar" }] },
  { id: "mex", fotos: [{ src: "img/22-mapa-america-central-guzmania.jpg", legenda: "Brácteas vermelhas da Guzmania lingulata" }, { src: "img/23-mapa-america-central-ra-morango.jpg", legenda: "Rãzinha-morango (Oophaga pumilio)" }], regiao: "América Central", nome: "Guzmania lingulata", apelido: "Guzmânia-estrela", cor: "#DC2626", texto_cor: "#B91C1C", soft: "#FEE2E2", photoBg: "linear-gradient(160deg,#FEE2E2,#FCE7F3)", foto: "Guzmania com brácteas vermelhas", superpoder: "berçário de anfíbios", habitat: "Florestas úmidas da América Central até o Brasil", texto: "As folhas em roseta formam um tanque, e as brácteas vermelhas atraem beija-flores, seus principais polinizadores. Nessas florestas vive a rã-morango (Oophaga pumilio), que mostra um cuidado parental raro: a fêmea transporta cada girino até um tanque diferente e volta para alimentá-lo com ovos não fertilizados.", ficha: [{ k: "Polinizador", v: "Beija-flores" }, { k: "Moradores", v: "Girinos, larvas, aranhas" }] },
  { id: "andes", fotos: [{ src: "img/24-mapa-andes-puya-flor.jpg", legenda: "Puya raimondii com sua enorme haste florida" }, { src: "img/25-mapa-andes-puya-illimani.jpg", legenda: "Haste da Puya raimondii diante do Illimani, Bolívia" }], regiao: "Cordilheira dos Andes", nome: "Puya raimondii", apelido: "Rainha-dos-Andes", cor: "#EA580C", texto_cor: "#C2410C", soft: "#FFEDD5", photoBg: "linear-gradient(160deg,#FFEDD5,#E0F2FE)", foto: "Puya raimondii florida nos Andes", superpoder: "a maior bromélia do mundo", habitat: "Encostas geladas do Peru e da Bolívia, entre 3.200 e 4.800 m de altitude", texto: "É uma planta monocárpica: cresce de 40 a 100 anos, floresce uma única vez e morre depois de frutificar. Florida, a planta chega a cerca de 10 m de altura, dos quais a inflorescência ocupa de 4 a 8 m, com milhares de flores e milhões de sementes. As folhas secas e espinhosas que permanecem presas ao tronco funcionam como isolante térmico contra as geadas noturnas acima de 4.000 m.", ficha: [{ k: "Altura com flor", v: "Cerca de 10 m" }, { k: "Status", v: "Em perigo (IUCN)" }] },
  { id: "atacama", fotos: [{ src: "img/26-mapa-atacama-paisagem.jpg", legenda: "Paisagem do Deserto do Atacama" }, { src: "img/12-card-tricomas-tillandsia.jpg", legenda: "Tillandsias parentes agarradas aos galhos" }], regiao: "Deserto do Atacama", nome: "Tillandsia landbeckii", apelido: "Bromélia-da-neblina", cor: "#CA8A04", texto_cor: "#A16207", soft: "#FEF9C3", photoBg: "linear-gradient(160deg,#FEF9C3,#FFEDD5)", foto: "Tillandsias sobre as dunas do Atacama", superpoder: "capta água da neblina", habitat: "Dunas costeiras do Peru e do Chile, num dos desertos mais secos da Terra", texto: "Num dos desertos mais secos do planeta, vive solta sobre a areia, sem raízes fixadas ao solo. Sua fonte de água é a camanchaca, neblina vinda do Oceano Pacífico, captada pelos tricomas das folhas. As plantas se organizam em faixas nas dunas, perpendiculares à direção da neblina, o que aumenta a captação.", ficha: [{ k: "Água", v: "Quase só neblina" }, { k: "Solo", v: "Areia solta" }] },
  { id: "pina", fotos: [{ src: "img/27-mapa-abacaxi-no-pe.jpg", legenda: "Abacaxi crescendo no pé" }, { src: "img/28-mapa-abacaxi-em-flor.jpg", legenda: "Abacaxi em formação: cada “gomo” vem de uma flor" }], regiao: "Coração da América do Sul", nome: "Ananas comosus", apelido: "Abacaxi", cor: "#CA8A04", texto_cor: "#A16207", soft: "#FEF9C3", photoBg: "linear-gradient(160deg,#FEF9C3,#D1FAE5)", foto: "abacaxi crescendo no pé", superpoder: "importância econômica", habitat: "Parentes silvestres vão da bacia do Paraná-Paraguai ao norte da Amazônia; o local exato da domesticação ainda é debatido", texto: "O abacaxi pertence à subfamília Bromelioideae. Seu fruto é uma infrutescência formada a partir de 100 a 200 flores. Foi domesticado por povos indígenas da América do Sul muito antes da chegada dos europeus e hoje é uma das frutas tropicais de maior importância econômica. A coroa pode ser usada para propagar a planta.", ficha: [{ k: "Flores por fruta", v: "100 a 200" }, { k: "Até a fruta", v: "Cerca de 1,5 a 2 anos" }] },
  { id: "caatinga", fotos: [{ src: "img/29-mapa-caatinga-paisagem.jpg", legenda: "A Caatinga vista do espaço (área destacada)" }], regiao: "Caatinga (Brasil)", nome: "Neoglaziovia variegata", apelido: "Caroá", cor: "#EA580C", texto_cor: "#C2410C", soft: "#FFEDD5", photoBg: "linear-gradient(160deg,#FFEDD5,#FEF9C3)", foto: "caroá no chão pedregoso do sertão", superpoder: "tolerância à seca", habitat: "Chão seco e pedregoso do sertão nordestino", texto: "Adaptado ao semiárido, o caroá realiza metabolismo CAM: abre os estômatos à noite, quando a temperatura é menor, e reduz a perda de água. Suas folhas fornecem fibras resistentes, usadas tradicionalmente no Nordeste em tecelagem, cordoaria e artesanato.", ficha: [{ k: "Fotossíntese", v: "CAM (noturna)" }, { k: "Uso humano", v: "Fibras e artesanato" }] },
  { id: "mata", fotos: [{ src: "img/30-mapa-mata-atlantica-alcantarea.jpg", legenda: "Bromélias-imperiais (Alcantarea imperialis)" }, { src: "img/31-mapa-mata-atlantica-perereca.jpg", legenda: "Perereca-de-bromélia (Phyllodytes maculosus)" }], regiao: "Mata Atlântica (Brasil)", nome: "Alcantarea imperialis", apelido: "Bromélia-imperial", cor: "#DB2777", texto_cor: "#BE185D", soft: "#FCE7F3", photoBg: "linear-gradient(160deg,#FCE7F3,#D1FAE5)", foto: "bromélia-imperial num paredão de granito", superpoder: "vida sobre a rocha", habitat: "Paredões de granito das serras do Rio de Janeiro", texto: "É uma espécie rupícola: cresce sobre paredões de granito quase verticais, onde poucas plantas conseguem se fixar. Seu tanque acumula litros de água e abriga uma comunidade de anfíbios e invertebrados. Pelo valor ornamental, sofreu com a extração ilegal; por isso, só devem ser comercializadas mudas de viveiros legalizados.", ficha: [{ k: "Roseta", v: "Mais de 1 m de largura" }, { k: "Mora em", v: "Rochas (rupícola)" }] },
  { id: "africa", fotos: [{ src: "img/32-mapa-africa-futa-jalom.jpg", legenda: "Rochedos do Futa Jalom, na Guiné: o lar da Pitcairnia feliciana" }, { src: "img/33-mapa-africa-pitcairnia-parente.jpg", legenda: "Uma prima americana do gênero Pitcairnia" }], regiao: "África Ocidental (Guiné)", nome: "Pitcairnia feliciana", apelido: "A exceção africana", cor: "#DB2777", texto_cor: "#BE185D", soft: "#FCE7F3", photoBg: "linear-gradient(160deg,#FCE7F3,#FFEDD5)", foto: "Pitcairnia feliciana nos rochedos de Futa Jalom", superpoder: "dispersão transatlântica", habitat: "Rochedos de arenito nas montanhas de Futa Jalom, na Guiné", texto: "É a única bromélia nativa fora das Américas. Estudos moleculares indicam que se separou das espécies americanas há cerca de 10 milhões de anos, muito depois da separação entre África e América do Sul. Por isso, a hipótese mais aceita é a de dispersão a longa distância: sementes teriam cruzado o Atlântico, possivelmente levadas por aves migratórias. Coletada pela primeira vez em 1937, hoje está classificada como Em perigo (IUCN).", ficha: [{ k: "Descoberta", v: "1937" }, { k: "Status", v: "Em perigo (IUCN)" }], especial: true }
];
const CARDS = [
  { tag: "Na sua cozinha", img: "img/10-card-abacaxi.jpg", titulo: "O abacaxi é uma bromélia", frente: "Qual bromélia de grande importância econômica está no seu dia a dia?", verso: "O abacaxi (Ananas comosus) é uma infrutescência: os frutos de mais de cem flores da mesma inflorescência se fundem e formam um fruto múltiplo. Cada “gomo” da casca corresponde a uma flor. Do plantio à colheita, o pé leva cerca de 18 meses, ou uns 12 quando o produtor induz a floração (Embrapa, 2020).", bg: "#FEF08A", fg: "#422006", photoBg: "linear-gradient(160deg,#FEF9C3,#FFEDD5)", foto: "abacaxis em que cada “gomo” da casca corresponde a uma flor" },
  { tag: "Ecologia", img: "img/uefs-u2.jpg", titulo: "Fitotelmata: o lago dentro da planta", frente: "Como uma planta pode ter um lago dentro dela?", verso: "Fitotelmata vem do grego: phyton (planta) + telma (poça). As folhas em roseta formam um copo que junta chuva e folhas caídas. Ali vivem girinos, larvas de insetos, pequenos crustáceos e algas, e a decomposição da matéria orgânica libera nutrientes que a própria planta absorve. Uma só bromélia pode abrigar dezenas de espécies.", bg: "#BAE6FD", fg: "#082F49", photoBg: "linear-gradient(160deg,#E0F2FE,#D1FAE5)", foto: "água acumulada no centro de uma bromélia" },
  { tag: "Hábito", img: "img/uefs-u11.jpg", titulo: "Epífitas: hóspedes, não parasitas", frente: "Epífita é o mesmo que parasita?", verso: "Não. Epífitas usam outras plantas apenas como suporte, para alcançar a luz do dossel. Diferente das parasitas, não retiram seiva: água e nutrientes vêm da chuva, da neblina e da matéria orgânica acumulada. A relação com a árvore é de comensalismo.", bg: "#A7F3D0", fg: "#022C22", photoBg: "linear-gradient(160deg,#D1FAE5,#FEF9C3)", foto: "bromélias epífitas no alto de uma árvore, campus da UEFS" },
  { tag: "Fisiologia", img: "img/12-card-tricomas-tillandsia.jpg", titulo: "Folhas que bebem água", frente: "Se as bromélias epífitas têm raízes pequenas, como elas conseguem água?", verso: "As bromélias têm raízes, mas nas epífitas elas costumam ser pequenas e servem mais para prender a planta ao galho do que para absorver água. Esse papel fica com os tricomas escamiformes das folhas, que absorvem água e nutrientes e deixam algumas Tillandsias prateadas. Muitas também fazem metabolismo CAM, abrindo os estômatos à noite para perder menos água.", bg: "#FBCFE8", fg: "#500724", photoBg: "linear-gradient(160deg,#FCE7F3,#F1F5F9)", foto: "Tillandsias agarradas aos galhos" }
];
const PARTES = [{"n": 1, "t": "Bráctea floral", "d": "Pequena folha modificada que envolve e protege cada flor. Em muitas espécies é colorida e dura bem mais do que a própria flor, mantendo a inflorescência vistosa por semanas.", "left": "76.32%", "top": "2.89%", "tr": "translate(0, -50%)"}, {"n": 2, "t": "Bráctea primária", "d": "Bráctea maior, situada na base de cada espiga. Delimita os ramos da inflorescência e muitas vezes tem cor diferente das brácteas florais.", "left": "23.68%", "top": "7.89%", "tr": "translate(-100%, -50%)"}, {"n": 3, "t": "Espiga", "d": "Ramo da inflorescência em que as flores se prendem diretamente ao eixo, sem pedicelo. Em gêneros como Tillandsia e Vriesea costuma ser achatada, com as brácteas em duas fileiras opostas (disposição dística).", "left": "76.32%", "top": "13.16%", "tr": "translate(0, -50%)"}, {"n": 4, "t": "Inflorescência", "d": "Conjunto de flores e brácteas no alto do pedúnculo. Pode ser simples, com uma única espiga, ou composta, com várias espigas, como nesta ilustração.", "left": "23.68%", "top": "17.76%", "tr": "translate(-100%, -50%)"}, {"n": 5, "t": "Flores", "d": "Trímeras: 3 sépalas, 3 pétalas e 6 estames. Ficam abertas por pouco tempo; aqui aparecem como as pétalas tubulares amarelas que saem de entre as brácteas.", "left": "76.32%", "top": "27.63%", "tr": "translate(0, -50%)"}, {"n": 6, "t": "Pedúnculo (escapo)", "d": "Haste que eleva a inflorescência acima da roseta. Deixa as flores mais expostas aos polinizadores e as sementes mais expostas ao vento.", "left": "76.32%", "top": "39.47%", "tr": "translate(0, -50%)"}, {"n": 7, "t": "Bráctea do pedúnculo", "d": "Folhas reduzidas que envolvem o pedúnculo. Protegem a haste durante o crescimento e marcam a transição entre as folhas comuns e as brácteas da inflorescência.", "left": "23.68%", "top": "57.89%", "tr": "translate(-100%, -50%)"}, {"n": 8, "t": "Lâmina foliar", "d": "Parte alongada da folha, onde ocorre a maior parte da fotossíntese. A margem pode ser lisa ou espinhosa, e a superfície costuma ser coberta de tricomas.", "left": "23.68%", "top": "71.05%", "tr": "translate(-100%, -50%)"}, {"n": 9, "t": "Roseta", "d": "Arranjo das folhas em espiral, todas partindo de um caule muito curto. Nas bromélias-tanque, as bases sobrepostas das folhas acumulam água e matéria orgânica.", "left": "23.68%", "top": "80.53%", "tr": "translate(-100%, -50%)"}, {"n": 10, "t": "Bainha foliar", "d": "Base alargada da folha, mais clara que a lâmina, que abraça o caule e as folhas vizinhas. É a sobreposição das bainhas que forma o tanque.", "left": "76.32%", "top": "85.53%", "tr": "translate(0, -50%)"}, {"n": 11, "t": "Rebentos", "d": "Brotos laterais que nascem na base da planta-mãe. São clones dela e garantem a reprodução assexuada, principalmente depois da floração.", "left": "23.68%", "top": "91.84%", "tr": "translate(-100%, -50%)"}, {"n": 12, "t": "Raízes", "d": "Fixam a planta ao solo, à rocha ou ao galho. Nas terrestres absorvem água e sais minerais; nas epífitas a função principal é a fixação.", "left": "76.32%", "top": "97.11%", "tr": "translate(0, -50%)"}];
const ETAPAS = [{"n": 1, "t": "Semente", "d": "Formada no fruto depois da fecundação dos óvulos. Nas cápsulas, as sementes têm plumas (Tillandsioideae) ou asas (Pitcairnioideae) e são levadas pelo vento; nas bagas, são levadas por animais. Só uma fração muito pequena encontra um lugar adequado para germinar.", "tag": "Sexuada", "fato": "Cada fruto pode produzir centenas de sementes, mas só uma pequena fração chega a um lugar com luz, umidade e apoio para germinar."}, {"n": 2, "t": "Plântula", "d": "Com umidade, luz e temperatura adequadas, a semente germina sobre um galho, uma rocha ou o solo. As primeiras folhas são pequenas e as raízes logo prendem a plântula ao suporte.", "tag": "Sexuada", "fato": "Plântulas epífitas costumam germinar em fendas de cascas e em tufos de musgo, que seguram umidade como uma esponja."}, {"n": 3, "t": "Juvenil", "d": "A planta cresce devagar, acrescentando folhas à roseta. Em muitas espécies-tanque, os jovens ainda dependem mais dos tricomas do que de um tanque, que só se forma quando a roseta fica grande.", "tag": "Crescimento", "fato": "Nas bromélias-tanque, o copo central só se forma quando a roseta já tem várias folhas sobrepostas."}, {"n": 4, "t": "Adulta", "d": "Depois de 2 a 30 anos, conforme a espécie, a roseta atinge o tamanho máximo e acumula reservas para florescer. Na Puya raimondii essa espera pode passar de 40 anos.", "tag": "Maturidade", "fato": "A Puya raimondii pode esperar mais de 40 anos para florescer; muitas bromélias de jardim levam de 2 a 5."}, {"n": 5, "t": "Floração", "d": "O pedúnculo se alonga e a inflorescência se abre. Na maioria das bromélias, cada roseta é monocárpica (do grego monos, “um”, e karpos, “fruto”): floresce e frutifica uma única vez e depois morre, mas a planta continua pelos rebentos. Algumas, como Dyckia e Hechtia, têm inflorescências que nascem nas laterais da roseta e florescem várias vezes ao longo da vida.", "tag": "Reprodução", "fato": "As brácteas coloridas podem durar semanas, muito mais do que cada flor, que muitas vezes abre por um único dia."}, {"n": 6, "t": "Frutos e dispersão", "d": "Após a polinização, formam-se cápsulas ou bagas com muitas sementes. Elas são liberadas e dispersas, fechando o ciclo sexual.", "tag": "Dispersão", "fato": "Sementes com plumas viajam com o vento como paraquedas; sementes de bagas passam pelo intestino de aves e morcegos e germinam longe da mãe."}, {"n": 7, "t": "Rebentos", "d": "Durante ou depois da floração surgem brotos laterais na base. A planta-mãe envelhece e morre, enquanto os rebentos, clones dela, crescem até a fase adulta: é o ciclo assexuado.", "tag": "Assexuada", "fato": "Viveiros produzem mudas separando rebentos: é a forma legal de multiplicar bromélias sem retirar plantas da natureza."}];
const GALERIA = [
  { t: "Bromélia-zebra (Aechmea chantinii)", span: "span 2", img: "img/40-galeria-bromelia-zebra.jpg" },
  { t: "Riacho com bromélias na Mata Atlântica", span: "span 1", img: "img/41-galeria-riacho-mata-atlantica.jpg" },
  { t: "Guzmania musaica e suas listras", span: "span 1", img: "img/42-galeria-guzmania-musaica.jpg" },
  { t: "Aechmea fasciata var. purpurea", span: "span 2", img: "img/43-galeria-aechmea-purpurea.jpg" },
  { t: "Bromélia epífita na Costa Rica", span: "span 1", img: "img/44-galeria-tillandsia-costa-rica.jpg" },
  { t: "Flores de Tillandsia duratii", span: "span 1", img: "img/45-galeria-tillandsia-duratii.jpg" },
  { t: "Acanthostachys strobilacea", span: "span 2", img: "img/46-galeria-acanthostachys.jpg" },
  { t: "Espiga florida de bromélia", span: "span 1", img: "img/47-galeria-espiga-florida.jpg" },
  { t: "Tillandsia agarrada a uma cicadácea", span: "span 1", img: "img/48-galeria-tillandsia-na-cicadacea.jpg" },
  { t: "Caroá (Neoglaziovia variegata) florido", span: "span 1", img: "img/54-galeria-caroa-flor.jpg" },
  { t: "Roseta com água no centro: uma fitotelmata", span: "span 1", img: "img/49-galeria-roseta-com-agua.jpg" },
  { t: "Inflorescência de abacaxi (gênero Ananas) com flores lilás", span: "span 1", img: "img/82-galeria-ananas-flor.jpg" }
];
const QUIZ = [
  { p: "Qual combinação de características identifica a subfamília Bromelioideae?", o: ["Ovário ínfero e fruto baga", "Ovário súpero e sementes plumosas", "Sementes aladas e hábito xerófito"], c: 0, e: "Bromelioideae tem ovário ínfero e fruto carnoso (baga), como o abacaxi. As outras duas opções descrevem Tillandsioideae e Pitcairnioideae." },
  { p: "Que relação ecológica existe entre uma bromélia epífita e a árvore que a sustenta?", o: ["Parasitismo", "Comensalismo", "Predação"], c: 1, e: "A bromélia se beneficia do suporte e do acesso à luz, e a árvore não é prejudicada: é comensalismo." },
  { p: "Qual hipótese explica melhor a presença de Pitcairnia feliciana na África?", o: ["Dispersão de sementes a longa distância", "Separação dos continentes (deriva continental)", "Introdução recente por humanos"], c: 0, e: "A espécie se separou das parentes americanas há cerca de 10 milhões de anos, bem depois da separação dos continentes. Por isso a hipótese mais aceita é a dispersão a longa distância." },
  { p: "O que é uma fitotelmata?", o: ["Um tipo de raiz adventícia", "Um tecido que armazena água no caule", "Água acumulada em uma planta que funciona como habitat"], c: 2, e: "É o reservatório formado pelas folhas, onde vivem girinos, larvas de insetos, crustáceos e algas." }
];
const REGRAS = [
  { t: "Deixe na natureza", d: "Retirar bromélias da mata elimina o microhabitat de anfíbios e invertebrados e reduz populações já ameaçadas. No Brasil, coletar plantas nativas sem autorização pode configurar crime ambiental.", dot: "#EF4444" },
  { t: "Cultive com responsabilidade", d: "Quer uma bromélia em casa? Compre de viveiros legalizados, que produzem mudas a partir de sementes ou de outras plantas cultivadas.", dot: "#10B981" },
  { t: "Cuide do tanque", d: "Em casa, renove a água do tanque com frequência, lavando o centro da planta com água limpa. Isso mantém a planta saudável e evita a proliferação de mosquitos.", dot: "#0EA5E9" },
  { t: "Compartilhe o que aprendeu", d: "Informação de qualidade reduz a procura por plantas retiradas da natureza e valoriza o cultivo legal.", dot: "#EC4899" }
];

const ECO = [
  { nome: "Polinização", titulo: "Polinização: cores, tubos e néctar", fotos: [{ img: "img/75-eco-beija-flor-aechmea-multiflora.jpg", legenda: "Beija-flor-de-fronte-violeta (Thalurania glaucopis) visitando Aechmea multiflora, na Bahia" }, { img: "img/76-eco-beija-flor-ocreatus.jpg", legenda: "Beija-flor (Ocreatus underwoodii) junto a uma inflorescência vermelha de bromélia, na Colômbia" }, { img: "img/22-mapa-america-central-guzmania.jpg", legenda: "Brácteas vermelhas de uma Guzmania: cores quentes que chamam a atenção dos beija-flores" }],
    texto: "Brácteas em cores quentes, flores em forma de tubo e néctar abundante formam o conjunto de traços típico de plantas polinizadas por aves. Os beija-flores são os principais polinizadores da família: ao enfiar o bico na flor para beber néctar, saem com a cabeça cheia de pólen e o levam até a próxima flor. Morcegos e insetos também polinizam algumas espécies.",
    itens: [{ t: "Ornitofilia (aves)", d: "Flores tubulares, vermelhas, rosadas ou alaranjadas, abertas de dia e sem perfume. É o padrão mais comum na família." },
            { t: "Quiropterofilia (morcegos)", d: "Flores claras que abrem à noite, com odor forte e muito néctar. Ocorre em espécies de Vriesea e já foi registrada em Tillandsia." },
            { t: "Entomofilia (insetos)", d: "Abelhas e borboletas visitam flores menores e mais abertas, encontradas em vários gêneros." }] },
  { nome: "Dispersão", titulo: "Dispersão: vento, bichos e clones", fotos: [{ img: "img/77-eco-sementes-plumosas-tillandsia.jpg", legenda: "Sementes plumosas de Tillandsia: cada pluma funciona como um paraquedas" }, { img: "img/78-eco-frutos-aechmea-mexicana.jpg", legenda: "Bagas de Aechmea mexicana, comidas e espalhadas por aves" }, { img: "img/21-mapa-eua-barba-de-velho.jpg", legenda: "Barba-de-velho: pedaços levados pelo vento ou por aves formam novas plantas" }],
    texto: "O tipo de fruto e de semente define quem leva a próxima geração adiante. Essa diferença acompanha a divisão em subfamílias e explica como muitas bromélias chegam ao alto das árvores.",
    itens: [{ t: "Anemocoria (vento)", d: "Sementes plumosas (Tillandsioideae) ou aladas (Pitcairnioideae) saem de cápsulas secas e são levadas pelo vento até galhos e rochas." },
            { t: "Zoocoria (animais)", d: "As bagas carnosas de Bromelioideae são comidas por aves, morcegos e outros mamíferos, que eliminam as sementes longe da planta-mãe." },
            { t: "Reprodução vegetativa", d: "Rebentos laterais e fragmentos, como os fios da barba-de-velho, formam novas plantas geneticamente idênticas." }] },
  { nome: "Interações", titulo: "O tanque como ecossistema", fotos: [{ img: "img/79-eco-perereca-phyllodytes-tanque.jpg", legenda: "Perereca-de-bromélia (Phyllodytes melanomystax) dentro do tanque: ela passa a vida toda em bromélias" }, { img: "img/49-galeria-roseta-com-agua.jpg", legenda: "Tanque cheio de água no centro da roseta: um pequeno lago suspenso" }, { img: "img/81-eco-sapo-dourado-kaieteur.jpg", legenda: "Sapinho-dourado (Anomaloglossus beebei), que vive nos tanques da bromélia gigante Brocchinia micrantha, na Guiana" }],
    texto: "O tanque é um ambiente lêntico, ou seja, de água parada, como um pequeno lago suspenso. Ele reúne água, folhas mortas e restos de animais; essa mistura sustenta uma comunidade inteira, e a planta aproveita os nutrientes liberados pela decomposição.",
    itens: [{ t: "Moradores", d: "Girinos, larvas de libélulas e mosquitos, aranhas, crustáceos e algas. Na Jamaica, um caranguejo (Metopaulias depressus) passa a vida inteira dentro de bromélias." },
            { t: "Troca de favores", d: "Fezes e restos dos animais viram nitrogênio e outros nutrientes absorvidos pelas folhas: abrigo em troca de adubo." },
            { t: "Bromélia armadilha", d: "Brocchinia reducta, dos tepuis do Escudo das Guianas, atrai insetos para o tanque, onde eles se afogam. É considerada uma das poucas monocotiledôneas carnívoras." }] }
];
const MARCOS = [
  { n: "100", quando: "~100 milhões de anos", curto: "Origem nos tepuis", titulo: "Origem no Escudo das Guianas", texto: "O ancestral das bromélias surgiu nos planaltos de arenito do norte da América do Sul, região úmida e pobre em nutrientes. As primeiras bromélias eram terrestres, sem tanque e com fotossíntese C3, parecidas com as Brocchinia e Lindmania que ainda vivem nos tepuis.", ma: 100, periodo: "Cretáceo", relogio: "00h00", curiosidade: "Quando as primeiras bromélias surgiram, os dinossauros ainda viviam: eles só desapareceriam cerca de 34 milhões de anos depois, há uns 66 milhões de anos." },
  { n: "19", quando: "~19 milhões de anos", curto: "Grande diversificação", titulo: "As subfamílias atuais se separam", texto: "Depois de dezenas de milhões de anos com poucas linhagens, a família começa a se ramificar nos grupos que hoje chamamos de subfamílias.", ma: 19, periodo: "Neógeno (Mioceno)", relogio: "19h26", curiosidade: "Durante mais de 80% da sua história, a família teve poucas linhagens. No relógio de um dia, as subfamílias atuais só começam a se separar às 19h26." },
  { n: "16", quando: "~16 a 13 milhões de anos", curto: "Saída das Guianas", titulo: "Expansão pelas Américas", texto: "As bromélias se espalham para os Andes, a América Central e o leste do Brasil. O soerguimento dos Andes abriu novos ambientes, e características como tanque, epifitismo, metabolismo CAM, tricomas absorventes e polinização por beija-flores surgiram mais de uma vez, de forma independente, acelerando a formação de novas espécies.", ma: 16, periodo: "Neógeno (Mioceno)", relogio: "20h10", curiosidade: "Quase toda a variedade de formas que vemos hoje, de bromélias-tanque a epífitas prateadas, surgiu no último sexto da história da família." },
  { n: "9", quando: "~9,3 milhões de anos", curto: "Chegada à África", titulo: "A travessia do Atlântico", texto: "Sementes de uma Pitcairnia cruzam o oceano numa dispersão a longa distância (como exatamente, ninguém sabe) e originam a Pitcairnia feliciana na Guiné, até hoje a única bromélia nativa fora das Américas.", ma: 9.3, periodo: "Neógeno (Mioceno)", relogio: "21h46", curiosidade: "A travessia aconteceu muito depois de a África e a América do Sul se separarem: o oceano Atlântico já existia havia mais de 90 milhões de anos." },
  { n: "Hoje", quando: "Hoje", curto: "3.848 espécies", titulo: "Uma família em plena expansão", texto: "São 3.848 espécies em 81 gêneros (Gouda et al., 2025). O Brasil é o país mais diverso, com cerca de 1.417 espécies e 55 gêneros, das quais cerca de 85% só existem aqui (Flora e Funga do Brasil, 2025).", ma: 0, periodo: "Quaternário", relogio: "24h00", curiosidade: "Mais de 1 em cada 3 espécies de bromélia do mundo ocorre no Brasil: são cerca de 1.417 das 3.848 conhecidas." }
];

const IMG = {
  aechmea: "img/01-hero-aechmea-flor.jpg", puya: "img/24-mapa-andes-puya-flor.jpg", barba: "img/21-mapa-eua-barba-de-velho.jpg",
  alcantarea: "img/30-mapa-mata-atlantica-alcantarea.jpg", espiga: "img/47-galeria-espiga-florida.jpg", acantho: "img/46-galeria-acanthostachys.jpg",
  epifitas: "img/11-card-epifitas-tronco.jpg"
};
const NIVEIS = [
  { rank: "Reino", nome: "Plantae", d: "Seres vivos que fazem fotossíntese: usam a luz do sol, a água e o gás carbônico para produzir o próprio alimento.", dica: "Organismos eucariontes, multicelulares e autotróficos, com parede celular de celulose." },
  { rank: "Grupo", nome: "Angiospermas", d: "As plantas com flores e frutos. As sementes ficam protegidas dentro do fruto, que vem do ovário da flor.", dica: "Flor e fruto são as duas novidades evolutivas que definem o grupo." },
  { rank: "Classe", nome: "Monocotiledôneas", d: "Plantas cuja semente tem um só cotilédone. Costumam ter folhas com nervuras paralelas, raízes em cabeleira e flores com peças em múltiplos de 3.", dica: "Milho, capim, orquídeas e palmeiras são primos das bromélias neste grupo." },
  { rank: "Ordem", nome: "Poales", d: "Uma ordem com 14 famílias segundo a classificação APG IV (2016); classificações mais antigas, como a da apostila, listavam até 18. Entre elas estão as gramíneas, como o arroz e o milho, as ciperáceas e as tifáceas. As bromélias estão entre os ramos mais antigos dela.", dica: "O abacaxi e o arroz pertencem à mesma ordem: são parentes evolutivos distantes." },
  { rank: "Família", nome: "Bromeliaceae", d: "Ervas, raramente arbustos, quase sempre com folhas em roseta e flores trímeras. Quase todas vivem nas Américas; só a Pitcairnia feliciana é nativa da África.", dica: "Nomes de família de plantas sempre terminam em -aceae. Dentro da família, as bromélias se dividem em subfamílias: conheça as três clássicas logo abaixo." }
];
const SUBS = [
  { nome: "Pitcairnioideae", apelido: "Terrestres e xerófitas", selo: "Era vista como a mais antiga", cor: "#EA580C", corTexto: "#C2410C", soft: "#FFEDD5", img: "img/33-mapa-africa-pitcairnia-parente.jpg", alt: "Pitcairnia punicea, bromélia da subfamília Pitcairnioideae (Wikimedia Commons)", altOld: "Bromélia terrestre entre rochas, representante de Pitcairnioideae", credito: "Foto: Wikimedia Commons",
    traits: [{ k: "Hábito", v: "Terrestre, rupícola" }, { k: "Ovário", v: "Súpero a semi-ínfero" }, { k: "Fruto", v: "Cápsula seca" }, { k: "Sementes", v: "Aladas" }],
    texto: "Plantas principalmente terrestres e xerófitas, adaptadas a lugares secos e pedregosos. Muitas têm folhas com espinhos na margem. Reunia cerca de 1/3 das espécies e era vista como a subfamília mais basal (mais antiga).",
    generos: ["Pitcairnia", "Puya", "Dyckia", "Encholirium"] },
  { nome: "Bromelioideae", apelido: "Ovário ínfero e fruto carnoso", selo: "Tem o abacaxi", cor: "#DB2777", corTexto: "#BE185D", soft: "#FCE7F3", img: "img/uefs-u8.jpg", alt: "Abacaxis ornamentais com infrutescências, exemplo de Bromelioideae (foto autoral, UEFS)", altOld: "Bromélia com folhas em roseta formando tanque, representante de Bromelioideae", credito: "Foto autoral · UEFS",
    traits: [{ k: "Hábito", v: "Terrestre ou epífita" }, { k: "Ovário", v: "Ínfero" }, { k: "Fruto", v: "Baga carnosa" }, { k: "Sementes", v: "Sem apêndices" }],
    texto: "Muitas formam tanques que guardam água, e as folhas costumam ter margem serrilhada. Os frutos carnosos são consumidos por animais, que dispersam as sementes (zoocoria). Considerada um grupo mais derivado (mais recente).",
    generos: ["Ananas", "Bromelia", "Aechmea", "Billbergia", "Neoregelia", "Nidularium"] },
  { nome: "Tillandsioideae", apelido: "Epífitas por excelência", selo: "A maior", cor: "#0284C7", corTexto: "#0369A1", soft: "#E0F2FE", img: "img/21-mapa-eua-barba-de-velho.jpg", alt: "Barba-de-velho (Tillandsia usneoides), exemplo de Tillandsioideae (Wikimedia Commons)", altOld: "Barba-de-velho pendurada nas árvores, representante de Tillandsioideae", credito: "Foto: Wikimedia Commons",
    traits: [{ k: "Hábito", v: "Quase só epífitas" }, { k: "Ovário", v: "Súpero" }, { k: "Fruto", v: "Cápsula seca" }, { k: "Sementes", v: "Plumosas" }],
    texto: "A maior das subfamílias. Folhas de margem inteira, sem espinhos, e cheias de tricomas que absorvem água. As sementes têm apêndices plumosos que favorecem a dispersão pelo vento (anemocoria).",
    generos: ["Tillandsia", "Vriesea", "Alcantarea", "Guzmania", "Catopsis"] }
];
const LINHAS = [
  { k: "Onde vive", a: "No chão e nas rochas, lugares secos", b: "No chão ou sobre árvores", c: "Quase sempre sobre árvores" },
  { k: "Folhas", a: "Muitas vezes com espinhos", b: "Geralmente serrilhadas, formam tanque", c: "Margem inteira, sem espinhos" },
  { k: "Posição do ovário", a: "Súpero a semi-ínfero", b: "Ínfero (abaixo das sépalas)", c: "Súpero" },
  { k: "Fruto", a: "Cápsula seca que se abre", b: "Baga carnosa", c: "Cápsula seca que se abre" },
  { k: "Sementes", a: "Aladas (com asinhas)", b: "Sem apêndices", c: "Plumosas (com pelos)" },
  { k: "Dispersão", a: "Vento (anemocoria)", b: "Animais (zoocoria)", c: "Vento (anemocoria)" }
];
const OITO = ["Brocchinioideae", "Lindmanioideae", "Tillandsioideae", "Hechtioideae", "Navioideae", "Pitcairnioideae", "Puyoideae", "Bromelioideae"];
const CLASSICAS = ["Tillandsioideae", "Pitcairnioideae", "Bromelioideae"];
const ORGAOS = [
  { nome: "Hábito", img: IMG.puya, alt: "Puya raimondii, a gigante dos Andes", texto: "Hábito é o “jeitão” geral da planta. As bromélias são ervas perenes, raramente arbustos, e variam de poucos centímetros (algumas Tillandsias) a cerca de 10 metros (Puya).",
    pontos: ["Terrestres: crescem no solo", "Epífitas: crescem sobre outras plantas, sem parasitá-las", "Rupícolas: crescem sobre rochas"], curiosidade: "A amplitude de tamanho dentro da família vai de poucos centímetros a cerca de 10 metros." },
  { nome: "Raízes", img: IMG.epifitas, alt: "Bromélias epífitas presas ao tronco", texto: "Nas espécies terrestres, as raízes absorvem água e sais minerais. Nas epífitas, servem principalmente para fixar a planta no galho.",
    pontos: ["Terrestres: raízes absorventes", "Epífitas: raízes fixadoras (âncoras)", "Tillandsia usneoides: não tem raízes quando adulta"], curiosidade: "A apostila destaca que algumas bromélias têm raízes “extremamente reduzidas” e se viram muito bem sem elas." },
  { nome: "Caule", img: IMG.alcantarea, alt: "Rosetas de Alcantarea imperialis", texto: "O caule costuma ser bem curto e fica escondido no meio das folhas, que nascem todas juntinhas formando uma roseta.",
    pontos: ["Geralmente curto e coberto pelas folhas", "Às vezes mais desenvolvido", "Algumas espécies formam estolões, que geram novas plantas"], curiosidade: "Muitas bromélias produzem brotos laterais (rebentos) na base, uma forma de reprodução assexuada muito usada no cultivo." },
  { nome: "Folhas e tanque", img: "img/uefs-u2.jpg", alt: "Roseta vista de cima: folhas de margem serrilhada e água no tanque (foto autoral, UEFS)", texto: "As folhas são alternas e dispostas em espiral, sobrepostas umas às outras. Em muitas espécies a base das folhas forma um tanque (ou cisterna) que acumula água e húmus.",
    pontos: ["Margem inteira, serrilhada ou com espinhos", "Bainha aberta na base", "O tanque vira abrigo para vários animais: a fitotelmata"], curiosidade: "A água e os restos que caem no tanque ajudam a planta a captar umidade e nutrientes. É um microambiente com fauna e flora próprias." },
  { nome: "Tricomas", img: "img/tricoma-esquema.jpg", fit: "contain", alt: "Esquema em três quadros: escamas microscópicas na folha de Tillandsia; na folha seca, o escudo do tricoma fica levantado e cheio de ar, refletindo a luz; na folha molhada, o escudo se deita e a água passa pelo pé do tricoma até as células da folha (ilustração original)", texto: "Tricomas são escamas microscópicas em forma de guarda-chuva (peltadas) que cobrem as folhas. Eles absorvem água e nutrientes direto pela folha.",
    pontos: ["Chamados de tricomas escamiformes peltados", "Funcionam como esponjas", "Deixam algumas espécies com cor prateada"], curiosidade: "Com tempo seco, os tricomas refletem a luz e protegem a folha; molhados, ficam transparentes e puxam a água para dentro." },
  { nome: "Inflorescência", img: IMG.aechmea, alt: "Inflorescência rosa de Aechmea", texto: "As flores ficam reunidas em inflorescências terminais, geralmente vistosas por causa das brácteas coloridas.",
    pontos: ["Pode ser espiga, racemo ou panícula", "Brácteas coloridas atraem polinizadores", "Polinizadas por aves, morcegos e insetos"], curiosidade: "Aquela parte vermelha ou rosa que parece a “flor” de muitas bromélias são, na verdade, as brácteas. As flores verdadeiras costumam ser pequenas." },
  { nome: "Flores", img: "img/72-flor-pitcairnia-grafii.jpg", alt: "Flores vermelhas e tubulares de Pitcairnia grafii vistas de perto, com estames amarelos saindo das pétalas", galeriaTitulo: "Flores de perto", sementes: [{ img: "img/70-flor-billbergia-pyramidalis.jpg", legenda: "Billbergia pyramidalis: flores de pétalas com ponta roxa entre brácteas vermelhas" }, { img: "img/71-flor-dyckia-maritima.jpg", legenda: "Dyckia maritima: flores amarelas, abertas e sem tubo, visitadas por abelhas" }, { img: "img/73-flor-dyckia-remotiflora.jpg", legenda: "Dyckia remotiflora: flores alaranjadas ao longo da haste" }, { img: "img/47-galeria-espiga-florida.jpg", legenda: "Billbergia: pétalas verdes de ponta azul e estames saindo de cada flor" }], texto: "As flores são trímeras e geralmente bissexuadas. Em algumas espécies são protândricas: o pólen amadurece antes de o estigma ficar receptivo, o que reduz a autopolinização.",
    pontos: ["3 sépalas e 3 pétalas", "6 estames em dois ciclos", "Ovário com 3 carpelos e 3 lóculos"], curiosidade: "Muitas pétalas têm pequenas escamas (apêndices) na base. Os botânicos usam a presença ou ausência delas para identificar os gêneros." },
  { nome: "Fruto e sementes", galeriaTitulo: "Sementes", sementes: [{ img: "img/55-morf-sementes-tillandsia.jpg", legenda: "Sementes plumosas de Tillandsia, levadas pelo vento (Tillandsioideae)" }, { img: "img/56-morf-sementes-pitcairnia.jpg", legenda: "Sementes de Pitcairnia, com apêndices finos nas pontas (Pitcairnioideae)" }], img: "img/uefs-u8.jpg", alt: "Abacaxis ornamentais: cada um é uma infrutescência (foto autoral, UEFS)", texto: "O fruto é uma cápsula seca ou uma baga carnosa. No abacaxi, os frutos de muitas flores se juntam e formam um fruto múltiplo.",
    pontos: ["Cápsula: sementes aladas ou plumosas, levadas pelo vento", "Baga: sementes espalhadas pelos animais", "Ananas: fruto múltiplo (infrutescência)"], curiosidade: "Nas Tillandsia, cada semente tem um tufo de pelos finos (coma) que funciona como um paraquedas: o vento leva a semente até galhos altos, onde ela germina." }
];
// Fotos autorais (Laynna Lisboa Alves), agrupadas por tema.
const UEFS_GRUPOS = [
 {
  "titulo": "Epífitas: hóspedes das árvores",
  "local": "Campus da UEFS",
  "fotos": [
   {
    "img": "img/uefs-u4.jpg",
    "legenda": "Bromélia epífita no tronco de uma árvore, com inflorescência avermelhada"
   },
   {
    "img": "img/uefs-u11.jpg",
    "legenda": "Bromélias epífitas no alto de uma árvore, com inflorescências alaranjadas"
   },
   {
    "img": "img/uefs-u13.jpg",
    "legenda": "Bromélias no tronco de uma árvore e no chão logo abaixo dela"
   }
  ],
  "texto": "Estas bromélias usam troncos e galhos só como apoio para ficar mais perto da luz: as raízes prendem a planta, mas não retiram seiva da árvore. Com os rebentos, uma única planta vira uma touceira que cobre o galho. Na mesma árvore aparecem também bromélias terrestres, no chão: a família ocupa os dois ambientes."
 },
 {
  "titulo": "Roseta e tanque",
  "local": "Campus da UEFS",
  "fotos": [
   {
    "img": "img/uefs-u2.jpg",
    "legenda": "Roseta vista de cima: margens serrilhadas e água no tanque"
   },
   {
    "img": "img/uefs-u3.jpg",
    "legenda": "Detalhe do tanque: a água acumulada forma a fitotelmata"
   }
  ],
  "texto": "As folhas saem em espiral de um caule curto e se encaixam na base, levando a chuva para o centro. Ali a água pode durar semanas e vira um pequeno ambiente de água parada, com larvas, microcrustáceos e algas. A margem serrilhada é uma pista para a classificação: é comum em Bromelioideae e Pitcairnioideae e não aparece em Tillandsioideae."
 },
 {
  "titulo": "Cores ao sol",
  "local": "Campus da UEFS",
  "fotos": [
   {
    "img": "img/uefs-u6.jpg",
    "legenda": "Roseta amarelo-alaranjada, com folhas mais velhas avermelhadas na base"
   },
   {
    "img": "img/uefs-u12.jpg",
    "legenda": "Rosetas avermelhadas e amarelo-esverdeadas lado a lado, perto de um cacto"
   },
   {
    "img": "img/uefs-u15.jpg",
    "legenda": "Bromélia de folhas listradas de verde e creme à sombra de uma árvore"
   }
  ],
  "texto": "A pleno sol, muitas bromélias acumulam pigmentos amarelos e avermelhados, como carotenoides e antocianinas, que protegem as folhas do excesso de luz; à sombra, ficam mais verdes. Já as listras creme de algumas plantas são variegação: partes da folha com pouca clorofila, o que faz a planta crescer mais devagar."
 },
 {
  "titulo": "Dois jeitos de se reproduzir",
  "local": "Campus da UEFS",
  "fotos": [
   {
    "img": "img/uefs-u7.jpg",
    "legenda": "Bromélia com um rebento (filhote) nascendo na base"
   },
   {
    "img": "img/uefs-u5.jpg",
    "legenda": "Abacaxi ornamental (Ananas) com frutos em formação"
   },
   {
    "img": "img/uefs-u8.jpg",
    "legenda": "Abacaxis ornamentais: infrutescências no alto do pedúnculo"
   }
  ],
  "texto": "O rebento que nasce na base é um clone da planta-mãe, que envelhece depois de florescer: é a reprodução assexuada. O abacaxi é fruto da reprodução sexuada: cada “gomo” vem de uma flor, e o conjunto forma uma infrutescência. A coroa de folhas no topo também pode ser plantada para originar uma nova planta."
 },
 {
  "titulo": "Paisagismo com pouca água",
  "local": "Campus da UEFS",
  "fotos": [
   {
    "img": "img/uefs-u1.jpg",
    "legenda": "Bromélia-tanque de folhas amarelas em canteiro, ao lado de uma palma (cacto)"
   },
   {
    "img": "img/uefs-u9.jpg",
    "legenda": "Bromélia-tanque usada no paisagismo, à beira da via"
   },
   {
    "img": "img/uefs-u10.jpg",
    "legenda": "Canteiro com bromélias, abacaxi ornamental e outras plantas ornamentais"
   }
  ],
  "texto": "Bromélias aguentam sol forte e pouca rega, por isso são comuns nos canteiros urbanos da Bahia, ao lado de cactos e de plantas de outras famílias, como cróton e cordiline. A vizinhança com o cacto tem explicação: muitas bromélias, assim como os cactos, fazem metabolismo CAM e economizam água abrindo os estômatos à noite."
 },
 {
  "titulo": "Fora do campus",
  "local": "Amélia Rodrigues (BA)",
  "fotos": [
   {
    "img": "img/uefs-u14.jpg",
    "legenda": "Roseta de folhas longas e estreitas crescendo no chão, entre a vegetação rasteira"
   },
   {
    "img": "img/uefs-u16.jpg",
    "legenda": "Bromélias crescendo sobre as telhas de um portão"
   }
  ],
  "texto": "As bromélias também aparecem no chão, entre a vegetação rasteira, e até sobre as telhas de um portão. Sem solo, elas se fixam nas telhas do mesmo jeito que as espécies rupícolas se fixam nas rochas, e o tanque guarda a água e os restos orgânicos de que a planta precisa."
 }
];
const DESAFIOS = [{"n": 1, "titulo": "Bromélias à venda na estrada", "p": "Na beira da estrada, alguém vende bromélias floridas recém-arrancadas da mata. O que você faz?", "ops": ["Compro uma para “salvar” a planta", "Não compro e procuro um viveiro legalizado"], "c": 1, "e": "Comprar alimenta a extração: cada venda incentiva a retirada de mais plantas. Mudas de viveiro vêm de sementes ou rebentos e não desfalcam a floresta."}, {"n": 2, "titulo": "O vizinho e a dengue", "p": "O vizinho quer arrancar a bromélia do jardim porque ouviu que ela causa dengue. O que você responde?", "ops": ["Concordo, é melhor arrancar", "Explico que basta lavar o tanque toda semana"], "c": 1, "e": "Bromélias podem acumular larvas do Aedes, mas não é preciso arrancá-las: o Ministério da Saúde recomenda retirar a água e limpar o tanque periodicamente, além de eliminar água parada em vasos e pratinhos."}, {"n": 3, "titulo": "A planta-mãe está secando", "p": "Sua bromélia floresceu e agora a planta-mãe está ficando seca. O que fazer?", "ops": ["Separar os rebentos e replantar", "Jogar a planta toda fora"], "c": 0, "e": "É o ciclo normal: a maioria das bromélias floresce uma vez e morre, mas deixa rebentos. Separados, eles viram plantas novas sem custo nenhum para a natureza."}, {"n": 4, "titulo": "Bromélia caída na trilha", "p": "Numa trilha, você encontra uma bromélia caída no chão. Qual a melhor atitude?", "ops": ["Levar para casa, já que caiu", "Deixar na mata, apoiada num tronco próximo"], "c": 1, "e": "Mesmo caída, ela ainda faz parte do ecossistema e pode se fixar de novo. Retirar plantas de áreas naturais sem autorização pode ser crime ambiental."}];
const TUPI = [{"t": "abacaxi", "d": "Costuma ser explicado como a união de ibá (fruta) e cati (cheiro forte): a “fruta que cheira”, ou fruta recendente."}, {"t": "ananás", "d": "Do tupi-guarani naná, nome do abacaxi entre povos indígenas. Foi essa palavra que deu origem ao nome científico do gênero, Ananas."}, {"t": "gravatá", "d": "Do tupi karawatá, nome dado a várias bromélias de folhas espinhosas. Ainda é usado no Nordeste e batiza a cidade de Gravatá, em Pernambuco."}, {"t": "caraguatá", "d": "Variante do mesmo termo tupi, usada no Sul do Brasil e em países vizinhos para bromélias terrestres e de fibra."}];
const TIPOS = [{"n": 1, "nome": "Tipo I · Terrestre com raiz", "curto": "Raízes absorvem do solo", "ex": "Abacaxi, Dyckia, Puya", "d": "As raízes funcionam como em outras plantas: absorvem água e sais do solo. As folhas não acumulam água e quase não têm tricomas absorventes. É o tipo mais parecido com o ancestral da família.", "pos": "8%"}, {"n": 2, "nome": "Tipo II · Tanque com raiz", "curto": "Tanque + raízes ativas", "ex": "Muitas Aechmea e Neoregelia", "d": "As folhas formam um tanque, mas as raízes ainda ajudam na absorção. Muitas vivem no chão da floresta, em rochas ou em galhos baixos.", "pos": "36%"}, {"n": 3, "nome": "Tipo III · Tanque com tricomas", "curto": "Tanque absorve pelos tricomas", "ex": "Vriesea, Guzmania", "d": "Água e nutrientes entram principalmente pelos tricomas da base das folhas, dentro do tanque. As raízes servem quase só para fixar a planta no galho.", "pos": "64%"}, {"n": 4, "nome": "Tipo IV · Atmosférica", "curto": "Tudo vem do ar", "ex": "Barba-de-velho, Tillandsia landbeckii", "d": "Sem tanque e com poucas ou nenhuma raiz. A folha inteira é coberta de tricomas, que deixam a planta prateada e capturam chuva, neblina e poeira.", "pos": "92%"}];
const REGIOES = [{"id": "litoral", "fotos": [{"img": "img/83-bahia-hohenbergia-stellata.jpg", "legenda": "Hohenbergia stellata fotografada na Bahia: um gênero com muitas espécies endêmicas do estado"}, {"img": "img/30-mapa-mata-atlantica-alcantarea.jpg", "legenda": "Alcantarea, bromélia de grande porte que cresce sobre rochas na Mata Atlântica"}, {"img": "img/41-galeria-riacho-mata-atlantica.jpg", "legenda": "Riacho com bromélias na Mata Atlântica"}], "nome": "Mata Atlântica", "cor": "#059669", "num": "266 táxons", "pct": "61%", "d": "A maior parte das bromélias da Bahia vive na faixa úmida do litoral, em florestas, restingas e afloramentos. Gêneros como Hohenbergia, Aechmea, Wittmackia e Lymania têm muitas espécies que só existem no estado.", "ex": "Hohenbergia, Aechmea, Wittmackia, Lymania"}, {"id": "caatinga", "fotos": [{"img": "img/29-mapa-caatinga-paisagem.jpg", "legenda": "Paisagem da Caatinga na estação seca"}, {"img": "img/53-econ-macambira.jpg", "legenda": "Macambira (Bromelia laciniosa), comum no sertão"}, {"img": "img/54-galeria-caroa-flor.jpg", "legenda": "Caroá (Neoglaziovia variegata) florido"}], "nome": "Caatinga", "cor": "#C2410C", "num": "86 táxons", "pct": "20%", "d": "No semiárido, as bromélias são terrestres ou crescem em rochas, com folhas duras e espinhosas e metabolismo CAM. A macambira e o caroá são usados por comunidades do sertão, e espécies de Encholirium dominam lajedos rochosos.", "ex": "macambira, caroá, Encholirium, Tillandsia"}, {"id": "chapada", "fotos": [{"img": "img/84-bahia-chapada-diamantina.jpg", "legenda": "Campo rupestre no Parque Nacional da Chapada Diamantina"}, {"img": "img/85-bahia-orthophytum-amoenum.jpg", "legenda": "Orthophytum amoenum no Parque Nacional da Chapada Diamantina (Palmeiras, BA)"}, {"img": "img/86-bahia-cottendorfia-herbario.jpg", "legenda": "Exsicata (planta prensada de herbário) de Cottendorfia florida, coletada na Serra do Sincorá, Chapada Diamantina"}], "nome": "Chapada Diamantina", "cor": "#7C3AED", "num": "campos rupestres", "pct": "endemismos", "d": "Nos campos rupestres das serras, muitas espécies vivem só em alguns morros. É lá que ocorre Cottendorfia florida, a única Navioideae da Bahia, endêmica do estado.", "ex": "Orthophytum, Vriesea, Cottendorfia"}, {"id": "cerrado", "fotos": [{"img": "img/89-bahia-cerrado-jalapao.jpg", "legenda": "Cerrado logo após uma queimada, no Jalapão (TO): o fogo faz parte da dinâmica desse ambiente"}, {"img": "img/87-bahia-dyckia-braunii.jpg", "legenda": "Dyckia braunii entre pedras no Cerrado da Chapada dos Veadeiros (GO)"}, {"img": "img/88-bahia-ananas-ananassoides.jpg", "legenda": "Abacaxi silvestre (Ananas ananassoides) no Cerrado do Distrito Federal"}], "nome": "Cerrado", "cor": "#CA8A04", "num": "14 táxons", "pct": "3%", "d": "No oeste baiano, o Cerrado tem poucas bromélias, geralmente terrestres e adaptadas ao fogo e à seca, como espécies de Dyckia e abacaxis silvestres.", "ex": "Dyckia, Ananas"}];
const MEM = [{"id": "tricoma", "termo": "Tricoma", "dica": "escama que absorve água pela folha", "img": "img/tricoma-esquema.jpg", "alt": "Esquema de um tricoma peltado: seco, reflete a luz; molhado, deixa a água entrar"}, {"id": "fito", "termo": "Fitotelmata", "dica": "água acumulada que vira habitat", "img": "img/uefs-u3.jpg", "alt": "Tanque de bromélia com água"}, {"id": "rebento", "termo": "Rebento", "dica": "broto lateral, clone da planta-mãe", "img": "img/uefs-u7.jpg", "alt": "Bromélia com rebento na base"}, {"id": "epifita", "termo": "Epífita", "dica": "vive sobre outra planta sem parasitá-la", "img": "img/uefs-u13.jpg", "alt": "Bromélias no tronco de uma árvore"}, {"id": "infrut", "termo": "Infrutescência", "dica": "fruto formado por muitas flores", "img": "img/27-mapa-abacaxi-no-pe.jpg", "alt": "Abacaxi crescendo no pé"}, {"id": "bractea", "termo": "Bráctea", "dica": "folha modificada e colorida da inflorescência", "img": "img/22-mapa-america-central-guzmania.jpg", "alt": "Guzmania com brácteas vermelhas em volta das pequenas flores"}];
const FALSAS = [{"nome": "Agave (piteira)", "cient": "Agave sp.", "aparencia": "Roseta enorme de folhas grossas, suculentas e com um espinho forte na ponta. Vive em lugares secos.", "resp": false, "explica": "Não é bromélia: agave é da família Asparagaceae. As folhas são suculentas e fibrosas, sem tricomas peltados, e as flores têm 6 tépalas iguais."}, {"nome": "Abacaxi", "cient": "Ananas comosus", "aparencia": "Roseta de folhas duras e serrilhadas, com um fruto carnoso no alto de uma haste.", "resp": true, "explica": "É bromélia! O abacaxi é da subfamília Bromelioideae, com fruto múltiplo carnoso."}, {"nome": "Babosa", "cient": "Aloe vera", "aparencia": "Roseta de folhas grossas e carnudas, cheias de gel, com dentinhos na margem.", "resp": false, "explica": "Não é bromélia: babosa é da família Asphodelaceae. O gel é tecido de reserva de água, e as flores são tubulares com 6 tépalas."}, {"nome": "Barba-de-velho", "cient": "Tillandsia usneoides", "aparencia": "Fios prateados pendurados nas árvores, parecidos com musgo ou líquen. Não tem raízes quando adulta.", "resp": true, "explica": "É bromélia! Uma Tillandsioideae atmosférica, coberta de tricomas, mesmo sem parecer com uma."}, {"nome": "Planta-aranha", "cient": "Chlorophytum comosum", "aparencia": "Tufo de folhas finas e moles, verdes com faixas brancas, que solta filhotes pendurados em hastes.", "resp": false, "explica": "Não é bromélia: é da família Asparagaceae. As folhas não têm tricomas peltados e os filhotes nascem em estolões, não na base da roseta."}, {"nome": "Guzmânia", "cient": "Guzmania lingulata", "aparencia": "Roseta de folhas lisas e brilhantes com um centro vermelho vivo, vendida em floriculturas.", "resp": true, "explica": "É bromélia! Uma Tillandsioideae de tanque: o “centro vermelho” são brácteas, e as flores verdadeiras são pequenas."}, {"nome": "Cordiline", "cient": "Cordyline fruticosa", "aparencia": "Folhas largas e avermelhadas no alto de um caule fino e alto, muito usada em jardins.", "resp": false, "explica": "Não é bromélia: é da família Asparagaceae. Tem caule alongado e folhas com pecíolo; não forma roseta com tanque."}, {"nome": "Pândano", "cient": "Pandanus sp.", "aparencia": "Arbusto ou árvore com folhas longas e serrilhadas em espiral e raízes aéreas que sustentam o tronco.", "resp": false, "explica": "Não é bromélia: é da família Pandanaceae. As folhas saem em três fileiras espiraladas de um tronco ramificado, com raízes-escora."}];
// Questões de vestibular: recortes das provas originais em img/, com gabarito oficial.
const VESTIBULAR = [
 {
  "prova": "ENEM 2017",
  "detalhe": "2º dia · Caderno 7 (azul) · Questão 123",
  "tema": "Ecologia e fisiologia vegetal",
  "img": "img/vestibular-enem-2017-q123.png",
  "larga": true,
  "alt": "ENEM 2017, questão 123. A Mata Atlântica caracteriza-se por uma grande diversidade de epífitas, como as bromélias. Essas plantas estão adaptadas a esse ecossistema e conseguem captar luz, água e nutrientes mesmo vivendo sobre as árvores. Essas espécies captam água do(a): A) organismo das plantas vizinhas. B) solo através de suas longas raízes. C) chuva acumulada entre suas folhas. D) seiva bruta das plantas hospedeiras. E) comunidade que vive em seu interior.",
  "gabarito": "C",
  "explicacao": [
   "Epífitas vivem sobre outras plantas sem tocar o solo e sem retirar seiva delas: por isso não são parasitas, e a alternativa D está errada. Nas bromélias-tanque, as bases das folhas sobrepostas formam um reservatório que guarda a água da chuva, absorvida pelos tricomas das folhas.",
   "As raízes das epífitas servem principalmente para fixar a planta no galho (B), e os animais do tanque fornecem nutrientes, não água (E)."
  ],
  "revise": [
   [
    "Conceitos-chave",
    "#curiosidades"
   ],
   [
    "Tipos ecológicos",
    "#tipos"
   ]
  ],
  "fonte": "Inep",
  "rotuloGab": "Gabarito oficial: ",
  "dissertativa": false
 },
 {
  "prova": "ENEM 2025",
  "detalhe": "2º dia · Caderno 11 (laranja) · Questão 103",
  "tema": "Fisiologia vegetal",
  "fonte": "Inep",
  "img": "img/vestibular-enem-2025-q103.png",
  "larga": false,
  "dissertativa": false,
  "alt": "ENEM 2025, questão 103. Várias plantas, como as bromélias, orquídeas e cactos, possuem uma adaptação metabólica que envolve o fechamento diurno de seus estômatos, levando à produção de ácidos orgânicos e à descarboxilação que permite a fixação do carbono à noite. Esse processo constitui uma adaptação fisiológica a condições de: A) alteração de pH. B) falta de oxigênio. C) escassez de água. D) variação de temperatura. E) mudança de luminosidade.",
  "rotuloGab": "Gabarito: ",
  "gabarito": "C",
  "explicacao": [
   "O texto descreve o metabolismo CAM. Os estômatos ficam fechados durante o dia, quando faz mais calor, e se abrem à noite, quando o ar está mais fresco e úmido. Assim a planta perde muito menos água por transpiração, uma vantagem em ambientes secos ou muito expostos, como o alto das árvores onde vivem as bromélias epífitas.",
   "Detalhe para não confundir: no CAM, o gás carbônico é fixado à noite em ácidos orgânicos (ácido málico); a descarboxilação acontece de dia e libera esse CO₂ para a fotossíntese."
  ],
  "revise": [
   [
    "Fotossíntese CAM",
    "#cam"
   ],
   [
    "Tipos ecológicos",
    "#tipos"
   ]
  ]
 },
 {
  "prova": "UNIFESP 2025",
  "detalhe": "2º dia · Conhecimentos específicos · Questão 01",
  "tema": "Ecologia, metabolismo e excreção",
  "fonte": "Vunesp/UNIFESP",
  "img": "img/vestibular-unifesp-2025-q01.png",
  "larga": true,
  "dissertativa": true,
  "alt": "UNIFESP 2025, questão 01. As bromélias Vriesea gigantea acumulam água entre suas folhas, por isso são chamadas de epífitas com tanque. Até onde se tem notícia, as plantas desse tipo são as únicas que, de preferência, extraem nitrogênio diretamente da ureia, abundante na urina das pererecas que usam a água empoçada entre as folhas para se abrigar e depositar seus ovos. a) Por que a V. gigantea é classificada como uma epífita? Cite um composto orgânico nitrogenado que a V. gigantea poderá sintetizar a partir da ureia absorvida. b) Compare as formas como o embrião de uma perereca e o embrião em um ovo amniótico realizam a excreção.",
  "rotuloGab": "Questão dissertativa: resposta proposta por este site",
  "gabarito": "",
  "explicacao": [
   "a) É epífita porque vive apoiada sobre outra planta, no tronco ou nos galhos das árvores, sem retirar dela água ou nutrientes; assim fica mais perto da luz. Com o nitrogênio da ureia, ela pode sintetizar, por exemplo, aminoácidos (e, a partir deles, proteínas), nucleotídeos dos ácidos nucleicos ou clorofila.",
   "b) O embrião da perereca se desenvolve num ovo sem casca, dentro da água, e elimina amônia por difusão direto para o meio: ela é tóxica, mas muito solúvel e logo se dilui. No ovo amniótico, como o de répteis e aves, o embrião fica isolado do ambiente; ele excreta principalmente ácido úrico, pouco tóxico e insolúvel, que fica armazenado no alantoide sem gastar água."
  ],
  "revise": [
   [
    "Ecologia: o tanque",
    "#ecologia"
   ],
   [
    "Conceitos-chave",
    "#curiosidades"
   ]
  ]
 },
 {
  "prova": "ENEM 2026",
  "detalhe": "2º dia · Caderno 7 (azul) · Questão 130",
  "tema": "Saúde e ecologia",
  "img": "img/vestibular-enem-2026-q130.png",
  "larga": false,
  "alt": "ENEM 2026, questão 130. Em 2012, durante várias campanhas de combate à dengue, uma das ações de prevenção foi a eliminação de espécimes de plantas epífitas conhecidas como bromélias, por facilitarem o acúmulo de água parada em suas folhas sobrepostas. A eliminação dessas plantas foi justificada para o combate à dengue porque: A) os mosquitos adultos das espécies vetoras se abrigam entre as suas folhas sobrepostas. B) a disposição de suas folhas propicia o ambiente ideal para o acasalamento do Aedes aegypti. C) o tipo de ambiente que se forma com a água acumulada é favorável ao desenvolvimento das larvas do Aedes aegypti. D) os mosquitos transmissores da doença se alimentam dos nutrientes solubilizados na água acumulada em suas folhas. E) a água acumulada é o ambiente propício para que o vírus da dengue se espalhe entre os mosquitos transmissores da doença.",
  "gabarito": "C",
  "explicacao": [
   "A fêmea do Aedes aegypti põe os ovos perto de água parada, e é na água que as larvas e as pupas se desenvolvem. Os adultos não dependem da água do tanque para se abrigar, acasalar ou se alimentar (A, B e D), e o vírus passa para as pessoas pela picada do mosquito, não pela água (E).",
   "Atenção ao detalhe: as bromélias podem, sim, servir de criadouro (já foram encontradas larvas do Aedes em bromélias de Vitória e de Potim), mas o mosquito prefere recipientes artificiais. Por isso a orientação atual é cuidar do tanque, e não eliminar as plantas."
  ],
  "revise": [
   [
    "Sociedade: bromélias e dengue",
    "#social"
   ],
   [
    "Ecologia: o tanque",
    "#ecologia"
   ]
  ],
  "fonte": "Inep",
  "rotuloGab": "Gabarito oficial: ",
  "dissertativa": false
 }
];
const NAVG = [{"nome": "Conheça", "links": [["Você Sabia?", "#curiosidades"], ["Classificação", "#classificacao"], ["Origem do nome", "#nome"], ["Descrição da família", "#descricao"], ["Subfamílias", "#subfamilias"], ["Anatomia", "#anatomia"], ["Estruturas", "#morfologia"], ["A flor", "#flor"], ["Fotossíntese CAM", "#cam"]]}, {"nome": "Vida", "links": [["Ciclo de vida", "#ciclo"], ["Tipos ecológicos", "#tipos"], ["Mapa", "#mapa"], ["Ecologia", "#ecologia"], ["Evolução", "#evolucao"]]}, {"nome": "Nós e as bromélias", "links": [["Economia", "#economia"], ["Sociedade", "#social"], ["História", "#historia"], ["Bahia", "#bahia"], ["Fotos UEFS", "#uefs"], ["Galeria", "#galeria"], ["Conservação", "#conservacao"], ["Como cultivar", "#cultivo"]]}, {"nome": "Pratique", "links": [["Vestibulares", "#vestibular"], ["Laboratório de jogos", "#jogos"], ["Quiz", "#quiz"], ["Glossário", "#glossario"], ["Referências", "#referencias"]]}];
const PECAS = [
  { id: "k", cod: "K3", nome: "Cálice: 3 sépalas", cor: "#86EFAC", d: "Verticilo mais externo, representado no diagrama pelos três arcos verdes. As sépalas protegem o botão floral e, nas bromélias, costumam ser livres ou levemente unidas na base. Na fórmula, K representa o cálice." },
  { id: "c", cod: "C3", nome: "Corola: 3 pétalas", cor: "#F0ABFC", d: "Verticilo logo por dentro do cálice, representado pelos três arcos roxos. As pétalas ficam alternadas às sépalas, ou seja, cada pétala ocupa o espaço entre duas sépalas. Podem ser livres ou unidas (conatas) e muitas vezes têm apêndices na base. Na fórmula, C representa a corola." },
  { id: "a", cod: "A3+3", nome: "Androceu: 6 estames", cor: "#FDBA74", d: "A parte masculina da flor, com 6 estames em dois ciclos de 3. As anteras produzem o pólen." },
  { id: "g", cod: "G(3)", nome: "Gineceu: 3 carpelos unidos", cor: "#FDE68A", d: "A parte feminina. O ovário tem 3 lóculos com muitos óvulos. Na fórmula, o traço abaixo do número indica ovário súpero (típico de Tillandsioideae; em Pitcairnioideae vai de súpero a semi-ínfero); um traço acima indicaria ovário ínfero (Bromelioideae). O fruto pode ser cápsula ou baga." }
];
const GLOSSARIO = [
  ["Epífita", "Planta que vive sobre outra planta sem tirar nutrientes dela."],
  ["Rupícola", "Planta que cresce sobre rochas."],
  ["Roseta", "Folhas que nascem bem juntinhas, em círculo, a partir de um caule curto."],
  ["Tanque (cisterna)", "Reservatório de água e detritos formado pela base das folhas."],
  ["Fitotelmata", "Água acumulada numa planta que vira habitat para outros seres vivos."],
  ["Lêntico", "Ambiente de água parada, como lagos, poças e o tanque das bromélias. O oposto é lótico, de água corrente."],
  ["Tricoma", "Pelo ou escama na superfície da planta. Nas bromélias, absorve água."],
  ["Bráctea", "Folha modificada, muitas vezes colorida, ligada à inflorescência."],
  ["Inflorescência", "Conjunto de flores reunidas num mesmo eixo."],
  ["Trímera", "Flor com peças organizadas em grupos de 3."],
  ["Protândrica", "Flor em que o pólen amadurece antes de o estigma ficar receptivo."],
  ["Ovário súpero / ínfero", "Súpero: fica acima da inserção das sépalas. Ínfero: fica abaixo, “afundado” na flor."],
  ["Monocárpica", "Planta (ou roseta) que floresce e frutifica uma única vez e depois morre, como a maioria das bromélias."],
  ["Infrutescência", "Fruto múltiplo formado pela união dos frutos de várias flores, como o abacaxi."],
  ["Xerófita", "Planta adaptada a ambientes secos."],
  ["Parafilético", "Grupo que inclui o ancestral comum, mas só parte dos seus descendentes, como a antiga Pitcairnioideae."]
];
const GLOSS_BG = ["#ECFDF5", "#FCE7F3", "#FFF7ED", "#E0F2FE", "#FEFCE8"];

const CLADO = { a: {"e0": "#1F66A8", "e1": "#1F66A8", "e2": "#1F66A8", "e3": "#1F66A8", "e4": "#1F66A8", "e5": "#1F66A8", "e6": "#1F66A8", "e7": "#1F66A8", "e8": "#1F66A8", "e9": "#1F66A8", "e10": "#1F66A8", "e11": "#1F66A8", "e12": "#C8661A", "e13": "#C8661A", "e14": "#C8661A", "e15": "#C8661A", "e16": "#C8661A", "e17": "#C8661A", "e18": "#C8661A", "e19": "#C8661A", "e20": "#C8661A", "e21": "#C8661A", "e22": "#C8661A", "e23": "#C8661A", "e24": "#B5245F", "e25": "#B5245F", "e26": "#B5245F", "e27": "#B5245F", "e28": "#B5245F", "e29": "#B5245F", "e30": "#B5245F", "e31": "#B5245F", "e32": "#B5245F", "e33": "#B5245F", "e34": "#B5245F", "e35": "#B5245F", "e36": "#7A3E9D", "e37": "#7A3E9D", "e38": "#B5245F", "e39": "#B5245F", "e40": "#C8661A", "e41": "#C8661A", "e42": "#2B2F36", "e43": "#2B2F36", "e44": "#2A8C82", "e45": "#2A8C82", "e46": "#2B2F36", "e47": "#2B2F36", "e48": "#8A6A4F", "e49": "#8A6A4F", "e50": "#2B2F36", "e51": "#2B2F36", "e52": "#1F66A8", "e53": "#1F66A8", "e54": "#2B2F36", "e55": "#2B2F36", "e56": "#5E7F1F", "e57": "#5E7F1F", "e58": "#2B2F36", "e59": "#2B2F36", "e60": "#2F7D4A", "e61": "#2F7D4A", "e62": "#2B2F36", "e63": "#2B2F36", "e64": "#8B95A1", "e65": "#8B95A1", "e66": "#2B2F36", "e67": "#2B2F36", "e68": "#2B2F36", "t0": "#B5245F", "t1": "#B5245F", "t2": "#B5245F", "t3": "#B5245F", "t4": "#7A3E9D", "t5": "#C8661A", "t6": "#C8661A", "t7": "#C8661A", "t8": "#C8661A", "t9": "#2A8C82", "t10": "#8A6A4F", "t11": "#1F66A8", "t12": "#1F66A8", "t13": "#1F66A8", "t14": "#1F66A8", "t15": "#5E7F1F", "t16": "#2F7D4A", "t17": "#8B95A1", "b0": "#B5245F", "n0": "Bromelioideae", "b1": "#7A3E9D", "n1": "Puyoideae", "b2": "#C8661A", "n2": "Pitcairnioideae", "b3": "#2A8C82", "n3": "Navioideae", "b4": "#8A6A4F", "n4": "Hechtioideae", "b5": "#1F66A8", "n5": "Tillandsioideae", "b6": "#5E7F1F", "n6": "Lindmanioideae", "b7": "#2F7D4A", "n7": "Brocchinioideae", "b8": "#8B95A1", "n8": "Grupo externo"}, c: {"e0": "#1F66A8", "e1": "#1F66A8", "e2": "#1F66A8", "e3": "#1F66A8", "e4": "#1F66A8", "e5": "#1F66A8", "e6": "#1F66A8", "e7": "#1F66A8", "e8": "#1F66A8", "e9": "#1F66A8", "e10": "#1F66A8", "e11": "#1F66A8", "e12": "#C8661A", "e13": "#C8661A", "e14": "#C8661A", "e15": "#C8661A", "e16": "#C8661A", "e17": "#C8661A", "e18": "#C8661A", "e19": "#C8661A", "e20": "#C8661A", "e21": "#C8661A", "e22": "#C8661A", "e23": "#C8661A", "e24": "#B5245F", "e25": "#B5245F", "e26": "#B5245F", "e27": "#B5245F", "e28": "#B5245F", "e29": "#B5245F", "e30": "#B5245F", "e31": "#B5245F", "e32": "#B5245F", "e33": "#B5245F", "e34": "#B5245F", "e35": "#B5245F", "e36": "#C8661A", "e37": "#C8661A", "e38": "#B5245F", "e39": "#B5245F", "e40": "#C8661A", "e41": "#C8661A", "e42": "#2B2F36", "e43": "#2B2F36", "e44": "#C8661A", "e45": "#C8661A", "e46": "#2B2F36", "e47": "#2B2F36", "e48": "#C8661A", "e49": "#C8661A", "e50": "#2B2F36", "e51": "#2B2F36", "e52": "#1F66A8", "e53": "#1F66A8", "e54": "#2B2F36", "e55": "#2B2F36", "e56": "#C8661A", "e57": "#C8661A", "e58": "#2B2F36", "e59": "#2B2F36", "e60": "#C8661A", "e61": "#C8661A", "e62": "#2B2F36", "e63": "#2B2F36", "e64": "#8B95A1", "e65": "#8B95A1", "e66": "#2B2F36", "e67": "#2B2F36", "e68": "#2B2F36", "t0": "#B5245F", "t1": "#B5245F", "t2": "#B5245F", "t3": "#B5245F", "t4": "#C8661A", "t5": "#C8661A", "t6": "#C8661A", "t7": "#C8661A", "t8": "#C8661A", "t9": "#C8661A", "t10": "#C8661A", "t11": "#1F66A8", "t12": "#1F66A8", "t13": "#1F66A8", "t14": "#1F66A8", "t15": "#C8661A", "t16": "#C8661A", "t17": "#8B95A1", "b0": "#B5245F", "n0": "Bromelioideae", "b1": "#C8661A", "n1": "Pitcairnioideae", "b2": "#C8661A", "n2": "", "b3": "#C8661A", "n3": "", "b4": "#C8661A", "n4": "", "b5": "#1F66A8", "n5": "Tillandsioideae", "b6": "#C8661A", "n6": "Pitcairnioideae", "b7": "#C8661A", "n7": "", "b8": "#8B95A1", "n8": "Grupo externo"} };
const LEAVES = [
  { gen: "Ananas, Aechmea, Billbergia, Bromelia", cl: "Bromelioideae", at: "Bromelioideae", cc: "#FBCFE8", ca: "#FBCFE8", bc: "#DB2777", ba: "#DB2777" },
  { gen: "Puya", cl: "Pitcairnioideae", at: "Puyoideae", cc: "#FED7AA", ca: "#E9D5FF", bc: "#EA580C", ba: "#9333EA" },
  { gen: "Pitcairnia, Pepinia, Dyckia, Encholirium, Fosterella", cl: "Pitcairnioideae", at: "Pitcairnioideae", cc: "#FED7AA", ca: "#FED7AA", bc: "#EA580C", ba: "#EA580C" },
  { gen: "Navia", cl: "Pitcairnioideae", at: "Navioideae", cc: "#FED7AA", ca: "#99F6E4", bc: "#EA580C", ba: "#0D9488" },
  { gen: "Tillandsia, Vriesea, Guzmania, Catopsis", cl: "Tillandsioideae", at: "Tillandsioideae", cc: "#BAE6FD", ca: "#BAE6FD", bc: "#0284C7", ba: "#0284C7" },
  { gen: "Brocchinia", cl: "Pitcairnioideae", at: "Brocchinioideae", cc: "#FED7AA", ca: "#BBF7D0", bc: "#EA580C", ba: "#16A34A" },
  { gen: "Stegolepis (Rapateaceae)", cl: "Grupo externo", at: "Grupo externo", cc: "#F1F5F9", ca: "#F1F5F9", bc: "#94A3B8", ba: "#94A3B8" }
];

// Fonte de cada imagem (autor, licença e origem), mostrada junto da foto.
const CREDITOS = {
 "img/82-galeria-ananas-flor.jpg": "Foto: @amendoim, Instagram. Reproduzida com fins educacionais, com crédito ao autor",
 "img/83-bahia-hohenbergia-stellata.jpg": "Foto: Alex Popovkin, CC BY 2.0, via Wikimedia Commons",
 "img/84-bahia-chapada-diamantina.jpg": "Foto: Lianet Hernández Pardo, CC BY-SA 4.0, via Wikimedia Commons",
 "img/85-bahia-orthophytum-amoenum.jpg": "Foto: João Medeiros, CC BY 2.0, via Wikimedia Commons",
 "img/86-bahia-cottendorfia-herbario.jpg": "Imagem: Royal Botanic Gardens, Kew, CC BY 4.0, via Wikimedia Commons",
 "img/87-bahia-dyckia-braunii.jpg": "Foto: João Medeiros, CC BY 2.0, via Wikimedia Commons",
 "img/88-bahia-ananas-ananassoides.jpg": "Foto: João Medeiros, CC BY 2.0, via Wikimedia Commons",
 "img/89-bahia-cerrado-jalapao.jpg": "Foto: Elis Frota, CC BY-SA 4.0, via Wikimedia Commons",
 "img/70-flor-billbergia-pyramidalis.jpg": "Foto: Wilfredo Rodríguez (Wilfredor), CC0, via Wikimedia Commons",
 "img/71-flor-dyckia-maritima.jpg": "Foto: Márcia Stefani, CC BY 2.0, via Wikimedia Commons",
 "img/72-flor-pitcairnia-grafii.jpg": "Foto: Timm Stolten, CC BY-SA 3.0, via Wikimedia Commons",
 "img/73-flor-dyckia-remotiflora.jpg": "Foto: Cillas, CC BY-SA 4.0, via Wikimedia Commons",
 "img/75-eco-beija-flor-aechmea-multiflora.jpg": "Foto: Alex Popovkin, CC BY 2.0, via Wikimedia Commons",
 "img/76-eco-beija-flor-ocreatus.jpg": "Foto: Félix Uribe, CC BY-SA 2.0, via Wikimedia Commons",
 "img/77-eco-sementes-plumosas-tillandsia.jpg": "Foto: Forest e Kim Starr, CC BY 3.0, via Wikimedia Commons",
 "img/78-eco-frutos-aechmea-mexicana.jpg": "Foto: David J. Stang, CC BY-SA 4.0, via Wikimedia Commons",
 "img/79-eco-perereca-phyllodytes-tanque.jpg": "Foto: Amanda Santiago F. L. Silva, CC BY 4.0, via Wikimedia Commons",
 "img/81-eco-sapo-dourado-kaieteur.jpg": "Foto: Bill Cameron, domínio público, via Wikimedia Commons",
 "img/01-hero-aechmea-flor.jpg": "Foto: Eurico Zimbres, CC BY-SA 2.5, via Wikimedia Commons",
 "img/10-card-abacaxi.jpg": "Foto: David Adam Kess, CC BY-SA 4.0, via Wikimedia Commons",
 "img/11-card-epifitas-tronco.jpg": "Foto: Hans Hillewaert, CC BY-SA 3.0, via Wikimedia Commons",
 "img/12-card-tricomas-tillandsia.jpg": "Foto: Timm Stolten, CC BY-SA 3.0, via Wikimedia Commons",
 "img/20-mapa-eua-barba-de-velho-paisagem.jpg": "Foto: Chris Light, CC BY-SA 4.0, via Wikimedia Commons",
 "img/21-mapa-eua-barba-de-velho.jpg": "Foto: Kalathalan, CC BY-SA 3.0, via Wikimedia Commons",
 "img/22-mapa-america-central-guzmania.jpg": "Foto: Cliff, de Arlington (EUA), CC BY 2.0, via Wikimedia Commons",
 "img/23-mapa-america-central-ra-morango.jpg": "Foto: Pavel Kirillov, CC BY-SA 2.0, via Wikimedia Commons",
 "img/24-mapa-andes-puya-flor.jpg": "Foto: Akos Kokai, CC BY 2.0, via Wikimedia Commons",
 "img/25-mapa-andes-puya-illimani.jpg": "Foto: Dick Culbert, CC BY 2.0, via Wikimedia Commons",
 "img/26-mapa-atacama-paisagem.jpg": "Foto: Leon Petrosyan, CC BY-SA 3.0, via Wikimedia Commons",
 "img/27-mapa-abacaxi-no-pe.jpg": "Foto: Markus Leupold-Löwenthal, CC BY-SA 3.0, via Wikimedia Commons",
 "img/28-mapa-abacaxi-em-flor.jpg": "Foto: Ramesh NG, CC BY-SA 2.0, via Wikimedia Commons",
 "img/29-mapa-caatinga-paisagem.jpg": "Foto: NASA e Miguelrangeljr, domínio público, via Wikimedia Commons",
 "img/30-mapa-mata-atlantica-alcantarea.jpg": "Foto: David J. Stang, CC BY-SA 4.0, via Wikimedia Commons",
 "img/31-mapa-mata-atlantica-perereca.jpg": "Foto: Renato Augusto Martins, CC BY-SA 4.0, via Wikimedia Commons",
 "img/32-mapa-africa-futa-jalom.jpg": "Foto: Amadou Tidiane98, CC0, via Wikimedia Commons",
 "img/33-mapa-africa-pitcairnia-parente.jpg": "Foto: Daderot, CC0, via Wikimedia Commons",
 "img/40-galeria-bromelia-zebra.jpg": "Foto: Dick Culbert, CC BY 2.0, via Wikimedia Commons",
 "img/41-galeria-riacho-mata-atlantica.jpg": "Foto: Renato Gaiga, CC BY-SA 3.0, via Wikimedia Commons",
 "img/42-galeria-guzmania-musaica.jpg": "Foto: Dick Culbert, CC BY 2.0, via Wikimedia Commons",
 "img/43-galeria-aechmea-purpurea.jpg": "Foto: David J. Stang, CC BY-SA 4.0, via Wikimedia Commons",
 "img/44-galeria-tillandsia-costa-rica.jpg": "Foto: DirkvdM, CC BY-SA 3.0, via Wikimedia Commons",
 "img/45-galeria-tillandsia-duratii.jpg": "Foto: Bocabroms, CC BY-SA 3.0, via Wikimedia Commons",
 "img/46-galeria-acanthostachys.jpg": "Foto: H. Zell, CC BY-SA 3.0, via Wikimedia Commons",
 "img/47-galeria-espiga-florida.jpg": "Foto: Moriori (en.wikipedia), domínio público, via Wikimedia Commons",
 "img/48-galeria-tillandsia-na-cicadacea.jpg": "Foto: Prashanthns, CC BY-SA 3.0, via Wikimedia Commons",
 "img/49-galeria-roseta-com-agua.jpg": "Foto: Überraschungsbilder, CC BY-SA 3.0, via Wikimedia Commons",
 "img/uefs-u1.jpg": "Foto: Laynna Lisboa Alves",
 "img/uefs-u2.jpg": "Foto: Laynna Lisboa Alves",
 "img/uefs-u3.jpg": "Foto: Laynna Lisboa Alves",
 "img/uefs-u4.jpg": "Foto: Laynna Lisboa Alves",
 "img/uefs-u5.jpg": "Foto: Laynna Lisboa Alves",
 "img/uefs-u6.jpg": "Foto: Laynna Lisboa Alves",
 "img/uefs-u7.jpg": "Foto: Laynna Lisboa Alves",
 "img/uefs-u8.jpg": "Foto: Laynna Lisboa Alves",
 "img/uefs-u9.jpg": "Foto: Laynna Lisboa Alves",
 "img/uefs-u10.jpg": "Foto: Laynna Lisboa Alves",
 "img/uefs-u11.jpg": "Foto: Laynna Lisboa Alves",
 "img/uefs-u12.jpg": "Foto: Laynna Lisboa Alves",
 "img/uefs-u13.jpg": "Foto: Laynna Lisboa Alves",
 "img/uefs-u14.jpg": "Foto: Laynna Lisboa Alves",
 "img/uefs-u15.jpg": "Foto: Laynna Lisboa Alves",
 "img/uefs-u16.jpg": "Foto: Laynna Lisboa Alves",
 "img/tricoma-esquema.jpg": "Ilustração original do site",
 "img/50-econ-abacaxi-corte.jpg": "Foto: Sajetpa (ml.wikipedia), CC BY-SA 3.0, via Wikimedia Commons",
 "img/51-econ-curaua.jpg": "Foto: LeRoc, CC BY-SA 3.0, via Wikimedia Commons",
 "img/52-econ-caroa.jpg": "Foto: Rapper Ouriço, CC BY-SA 3.0, via Wikimedia Commons",
 "img/53-econ-macambira.jpg": "Foto: Júnior Miranda, CC BY-SA 3.0, via Wikimedia Commons",
 "img/54-galeria-caroa-flor.jpg": "Foto: C T Johansson, CC BY-SA 3.0, via Wikimedia Commons",
 "img/55-morf-sementes-tillandsia.jpg": "Foto: Roger Culos, CC BY-SA 3.0, via Wikimedia Commons",
 "img/56-morf-sementes-pitcairnia.jpg": "Foto: Timm Stolten, CC BY-SA 3.0, via Wikimedia Commons",
 "img/60-hist-carlos-ii-abacaxi.jpg": "Pintura atribuída a Hendrick Danckerts, c. 1675, domínio público, via Wikimedia Commons",
 "img/61-hist-prancha-tillandsia-1861.jpg": "Ilustração: Walter Hood Fitch, 1861, domínio público, via Wikimedia Commons",
 "img/62-hist-sitio-burle-marx.jpg": "Foto: xiquinhosilva, CC BY 4.0, via Wikimedia Commons"
};

// Largura e altura (px) de cada foto, usadas no width/height das imagens.
const IMG_DIMS = {"img/82-galeria-ananas-flor.jpg":[738,1222],"img/83-bahia-hohenbergia-stellata.jpg":[1280,720],"img/84-bahia-chapada-diamantina.jpg":[934,1400],"img/85-bahia-orthophytum-amoenum.jpg":[1024,768],"img/86-bahia-cottendorfia-herbario.jpg":[1040,1400],"img/87-bahia-dyckia-braunii.jpg":[1024,768],"img/88-bahia-ananas-ananassoides.jpg":[768,1024],"img/89-bahia-cerrado-jalapao.jpg":[1280,853],"img/70-flor-billbergia-pyramidalis.jpg":[1600,911],"img/71-flor-dyckia-maritima.jpg":[1600,1200],"img/72-flor-pitcairnia-grafii.jpg":[1600,1174],"img/73-flor-dyckia-remotiflora.jpg":[1200,1600],"img/75-eco-beija-flor-aechmea-multiflora.jpg":[1600,900],"img/76-eco-beija-flor-ocreatus.jpg":[1324,1600],"img/77-eco-sementes-plumosas-tillandsia.jpg":[1600,1200],"img/78-eco-frutos-aechmea-mexicana.jpg":[1066,1600],"img/79-eco-perereca-phyllodytes-tanque.jpg":[1600,1062],"img/81-eco-sapo-dourado-kaieteur.jpg":[1600,1135],"img/01-hero-aechmea-flor.jpg":[799,1200],"img/10-card-abacaxi.jpg":[1200,675],"img/11-card-epifitas-tronco.jpg":[900,1200],"img/12-card-tricomas-tillandsia.jpg":[1024,768],"img/20-mapa-eua-barba-de-velho-paisagem.jpg":[971,683],"img/21-mapa-eua-barba-de-velho.jpg":[1200,900],"img/22-mapa-america-central-guzmania.jpg":[1200,800],"img/23-mapa-america-central-ra-morango.jpg":[1200,808],"img/24-mapa-andes-puya-flor.jpg":[900,1200],"img/25-mapa-andes-puya-illimani.jpg":[900,556],"img/26-mapa-atacama-paisagem.jpg":[648,486],"img/27-mapa-abacaxi-no-pe.jpg":[1200,799],"img/28-mapa-abacaxi-em-flor.jpg":[1200,900],"img/29-mapa-caatinga-paisagem.jpg":[1193,1200],"img/30-mapa-mata-atlantica-alcantarea.jpg":[1000,719],"img/31-mapa-mata-atlantica-perereca.jpg":[1200,797],"img/32-mapa-africa-futa-jalom.jpg":[879,1200],"img/33-mapa-africa-pitcairnia-parente.jpg":[1200,900],"img/40-galeria-bromelia-zebra.jpg":[356,480],"img/41-galeria-riacho-mata-atlantica.jpg":[1200,797],"img/42-galeria-guzmania-musaica.jpg":[900,865],"img/43-galeria-aechmea-purpurea.jpg":[1000,667],"img/44-galeria-tillandsia-costa-rica.jpg":[852,1136],"img/45-galeria-tillandsia-duratii.jpg":[1200,799],"img/46-galeria-acanthostachys.jpg":[900,1200],"img/47-galeria-espiga-florida.jpg":[716,710],"img/48-galeria-tillandsia-na-cicadacea.jpg":[1024,768],"img/49-galeria-roseta-com-agua.jpg":[1024,768],"img/tricoma-esquema.jpg":[1200,900],"img/uefs-u1.jpg":[1280,574],"img/uefs-u10.jpg":[1280,574],"img/uefs-u2.jpg":[1280,574],"img/uefs-u3.jpg":[1280,574],"img/uefs-u4.jpg":[1280,574],"img/uefs-u5.jpg":[1280,574],"img/uefs-u6.jpg":[574,1280],"img/uefs-u7.jpg":[1280,574],"img/uefs-u8.jpg":[1280,574],"img/uefs-u9.jpg":[1280,574],"img/uefs-u11.jpg":[1280,574],"img/uefs-u12.jpg":[1280,574],"img/uefs-u13.jpg":[1280,574],"img/uefs-u14.jpg":[1280,574],"img/uefs-u15.jpg":[1280,574],"img/uefs-u16.jpg":[1280,653],"img/vestibular-enem-2017-q123.png":[2229,575],"img/vestibular-enem-2026-q130.png":[1205,1092],"img/vestibular-unifesp-2025-q01.png":[2140,592],"img/vestibular-enem-2025-q103.png":[890,450],"img/50-econ-abacaxi-corte.jpg":[1000,750],"img/51-econ-curaua.jpg":[1050,1400],"img/52-econ-caroa.jpg":[960,720],"img/53-econ-macambira.jpg":[1200,900],"img/54-galeria-caroa-flor.jpg":[1200,1200],"img/55-morf-sementes-tillandsia.jpg":[1200,900],"img/56-morf-sementes-pitcairnia.jpg":[768,1024],"img/60-hist-carlos-ii-abacaxi.jpg":[746,600],"img/61-hist-prancha-tillandsia-1861.jpg":[960,1634],"img/62-hist-sitio-burle-marx.jpg":[960,640]};
