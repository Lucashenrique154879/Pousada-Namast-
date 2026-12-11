export type PostBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'img'; src: string; alt: string; caption?: string };

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  alt: string;
  blocks: PostBlock[];
}

export const blogCategories = ['Todos', 'Guia', 'História', 'Cultura', 'Dicas', 'Sabores'];

export const blogPosts: BlogPost[] = [
  {
    slug: 'primeira-visita-a-sao-thome-das-letras',
    title: 'Primeira visita a São Thomé das Letras: por onde começar',
    category: 'Guia',
    date: '2026-11-18',
    readTime: '6 min de leitura',
    excerpt: 'Chegar sem pressa, deixar o carro e caminhar. Um roteiro tranquilo para quem vem à serra pela primeira vez.',
    image: 'https://readdy.ai/api/search-image?query=Quiet%20stone%20street%20in%20a%20Brazilian%20highland%20village%20at%20golden%20hour%2C%20main%20subject%20on%20the%20right%20third%2C%20left%20side%20calm%20shadowed%20wall%2C%20warm%20cinematic%20travel%20photography&width=2000&height=1200&seq=nm-blog-01&orientation=landscape',
    alt: 'Rua de pedra em São Thomé das Letras ao fim da tarde',
    blocks: [
      { type: 'p', text: 'São Thomé das Letras é uma cidade pequena, de ruas inclinadas e casas de pedra. A melhor forma de conhecê-la é a mais simples: estacionar e caminhar. As distâncias no centro são curtas e o caminho, muitas vezes, é o próprio passeio.' },
      { type: 'h2', text: 'Chegue com luz do dia' },
      { type: 'p', text: 'As estradas de acesso à serra têm curvas e trechos de subida. Chegar antes do anoitecer deixa a viagem mais tranquila e ainda sobra tempo para ver o sol baixar sobre as pedras.' },
      { type: 'p', text: 'Se você vem de carro, vale combinar o horário de chegada com a pousada. Guardamos as orientações de acesso e o melhor ponto para estacionar. Detalhes de trajeto: [a confirmar com os anfitriões].' },
      { type: 'h2', text: 'O centro, a pé' },
      { type: 'p', text: 'A praça, a igreja e as ruas de pedra ficam próximas umas das outras. Vá sem roteiro rígido: entre nas lojas de artesanato, sente num banco, converse com quem mora aqui. A cidade funciona nesse ritmo.' },
      { type: 'quote', text: 'Aqui, o programa mais bonito costuma ser não ter programa.' },
      { type: 'h2', text: 'A noite pede um casaco' },
      { type: 'p', text: 'Por estar na serra, a cidade esfria depois que o sol se põe. Leve uma peça de manga longa mesmo em dias quentes. E aproveite a noite: o céu daqui é um espetáculo à parte.' },
      { type: 'img', src: 'https://readdy.ai/api/search-image?query=Night%20sky%20full%20of%20stars%20above%20a%20small%20stone%20village%20in%20the%20Brazilian%20highlands%2C%20warm%20window%20lights%20below%2C%20quiet%20cinematic%20landscape&width=1600&height=1000&seq=nm-blog-01b&orientation=landscape', alt: 'Céu estrelado sobre as casas de pedra da cidade' },
      { type: 'h2', text: 'Volte para descansar' },
      { type: 'p', text: 'Depois de um dia caminhando, o pátio da pousada é o lugar de sentar, tomar algo e ouvir o silêncio. É por isso que gostamos tanto daqui.' },
    ],
  },
  {
    slug: 'a-cidade-que-nasceu-da-pedra',
    title: 'A cidade que nasceu da pedra',
    category: 'História',
    date: '2026-10-30',
    readTime: '7 min de leitura',
    excerpt: 'O quartzito está nas casas, nas calçadas e no chão de terra. Entender a pedra é entender São Thomé.',
    image: 'https://readdy.ai/api/search-image?query=Old%20quartzite%20stone%20house%20facade%20with%20thick%20walls%20in%20a%20Brazilian%20mountain%20village%2C%20warm%20late%20light%2C%20subject%20on%20the%20left%20third%2C%20right%20side%20quiet%20dark%20street%2C%20cinematic%20heritage%20photography&width=2000&height=1200&seq=nm-blog-02&orientation=landscape',
    alt: 'Fachada de casa antiga construída em blocos de quartzito',
    blocks: [
      { type: 'p', text: 'Quem chega a São Thomé das Letras percebe primeiro a cor das casas. Não é pintura: são blocos de quartzito, a mesma pedra que forma a serra ao redor. As paredes grossas, o chão e as escadas contam a história do lugar antes de qualquer placa.' },
      { type: 'h2', text: 'Uma economia de pedra' },
      { type: 'p', text: 'A ocupação da região está ligada à extração e ao trabalho com a pedra. As construções foram feitas com o material disponível, retirado dali mesmo, e por isso a cidade tem essa unidade tão característica: tudo parece ter saído do mesmo lugar.' },
      { type: 'p', text: 'Os blocos são assentados com juntas largas e irregulares. É uma arquitetura prática, feita para durar e para proteger do frio da serra.' },
      { type: 'quote', text: 'A pedra não é cenário. É matéria de construção, memória e trabalho.' },
      { type: 'h2', text: 'O nome e as lendas' },
      { type: 'p', text: 'O nome da cidade carrega devoção e mistério, e a história oral local mistura as duas coisas. Há relatos de imagens encontradas, de promessas e de um imaginário que atravessa gerações.' },
      { type: 'p', text: 'Com o tempo, a cidade passou a atrair também quem busca silêncio, espiritualidade e contato com a natureza. Esse encontro entre fé, misticismo e paisagem é parte do que faz São Thomé ser tão particular.' },
      { type: 'img', src: 'https://readdy.ai/api/search-image?query=Close%20texture%20of%20irregular%20quartzite%20stone%20blocks%20in%20a%20wall%20with%20warm%20side%20light%2C%20minimal%20quiet%20composition%2C%20cinematic%20detail%20photography&width=1600&height=1000&seq=nm-blog-02b&orientation=landscape', alt: 'Detalhe dos blocos irregulares de quartzito de uma parede' },
      { type: 'h2', text: 'Um lugar que se preserva caminhando' },
      { type: 'p', text: 'As ruas são de terra e pedra, e as calçadas nem sempre são regulares. Sapatos confortáveis não são um detalhe: fazem parte da visita. Caminhe devagar, olhe as fachadas, repare nos detalhes das portas.' },
      { type: 'p', text: 'Preservar essa cidade é também uma escolha de quem visita: respeitar o ritmo de quem mora aqui, o silêncio das ruas e a arquitetura que atravessou o tempo.' },
    ],
  },
  {
    slug: 'lendas-e-misticismo-na-serra',
    title: 'Lendas, misticismo e o silêncio da serra',
    category: 'Cultura',
    date: '2026-10-12',
    readTime: '5 min de leitura',
    excerpt: 'Histórias que se contam na cidade — e o cuidado de escutá-las sem transformá-las em espetáculo.',
    image: 'https://readdy.ai/api/search-image?query=Moonlit%20rocky%20highland%20landscape%20with%20stones%20and%20mist%2C%20main%20subject%20on%20the%20right%20third%2C%20left%20side%20calm%20deep%20blue%20night%20sky%2C%20quiet%20mysterious%20cinematic%20atmosphere&width=2000&height=1200&seq=nm-blog-03&orientation=landscape',
    alt: 'Pedras da serra sob a luz da lua com neblina',
    blocks: [
      { type: 'p', text: 'São Thomé das Letras tem fama de lugar místico, e não é por acaso. A paisagem de pedra, o céu aberto e o silêncio criam uma atmosfera que convida à introspecção. Muita gente chega em busca disso.' },
      { type: 'h2', text: 'O que se conta' },
      { type: 'p', text: 'As histórias locais falam de aparições, de passagens subterrâneas e de um imaginário que mistura fé popular e mistério. São relatos contados de geração em geração, e cada morador tem a sua versão.' },
      { type: 'p', text: 'Vale escutar com respeito. Misticismo, aqui, não é atração de parque temático: faz parte da vida religiosa e cultural de muita gente da cidade.' },
      { type: 'quote', text: 'O mistério daqui não precisa de trilha sonora. Ele mora no silêncio entre uma pedra e outra.' },
      { type: 'h2', text: 'Como visitar com respeito' },
      { type: 'p', text: 'Evite entrar em locais privados achando que são pontos turísticos. Pergunte antes de fotografar pessoas. Se alguém estiver em oração, espere ou siga adiante. São gestos simples que mudam a forma como a cidade recebe você.' },
      { type: 'p', text: 'E se quiser conversar sobre essas histórias, pergunte na pousada. É uma conversa que rende mais com um café na mão e sem pressa.' },
    ],
  },
  {
    slug: 'o-que-levar-na-mala',
    title: 'O que levar na mala para a serra',
    category: 'Dicas',
    date: '2026-09-28',
    readTime: '4 min de leitura',
    excerpt: 'Roupas em camadas, sapato firme e espaço para trazer artesanato. Uma lista curta e honesta.',
    image: 'https://readdy.ai/api/search-image?query=Packed%20canvas%20weekend%20bag%20with%20a%20knit%20sweater%20and%20walking%20shoes%20on%20a%20wooden%20bench%2C%20subject%20on%20the%20right%20third%2C%20left%20side%20calm%20empty%20warm%20wall%2C%20soft%20morning%20light%2C%20editorial%20photography&width=2000&height=1200&seq=nm-blog-04&orientation=landscape',
    alt: 'Bolsa de viagem com casaco de tricô e tênis sobre banco de madeira',
    blocks: [
      { type: 'p', text: 'A serra tem variações de temperatura ao longo do dia. O sol é forte ao meio-dia e o frio aparece depois do pôr do sol. A regra é uma só: camadas.' },
      { type: 'h2', text: 'Para o dia' },
      { type: 'p', text: 'Camiseta leve, uma camisa de manga longa, protetor solar e chapéu. O sol daqui é intenso, mesmo com a brisa fria.' },
      { type: 'h2', text: 'Para a noite' },
      { type: 'p', text: 'Um casaco de tricô ou jaqueta, meia grossa e um agasalho para dormir. Se sua ideia é ficar no pátio depois do jantar, leve mais uma peça do que você acha que precisa.' },
      { type: 'h2', text: 'Para caminhar' },
      { type: 'p', text: 'Calçado fechado com boa aderência. As ruas de terra, as pedras e as escadas pedem atenção. Deixe o salto em casa.' },
      { type: 'quote', text: 'Se a dúvida for entre duas roupas, traga as duas. A serra decide o resto.' },
      { type: 'h2', text: 'Não precisa trazer' },
      { type: 'p', text: 'Ferramentas, pranchas, malas enormes. O centro se faz a pé e as ladeiras não ajudam com muito peso. Trouxe pouco do que é essencial e sobrou espaço na volta: artesanato e produtos locais costumam ocupar espaço.' },
    ],
  },
  {
    slug: 'sabores-mineiros-de-sao-thome',
    title: 'Sabores mineiros: o que experimentar na cidade',
    category: 'Sabores',
    date: '2026-09-10',
    readTime: '5 min de leitura',
    excerpt: 'Do queijo às quitandas, uma passada pela cozinha simples que se come na serra.',
    image: 'https://readdy.ai/api/search-image?query=Rustic%20wooden%20table%20with%20Brazilian%20cheese%20bread%2C%20jam%20and%20a%20small%20coffee%20pot%2C%20warm%20morning%20light%2C%20subject%20on%20the%20left%20third%2C%20right%20side%20calm%20empty%20wall%2C%20editorial%20food%20photography&width=2000&height=1200&seq=nm-blog-05&orientation=landscape',
    alt: 'Mesa de madeira com pão de queijo, doce e bule de café',
    blocks: [
      { type: 'p', text: 'Comer em Minas é um exercício de paciência: as coisas demoram o tempo que precisam e vêm à mesa em quantidade generosa. São Thomé segue essa tradição, com uma cozinha simples e honesta.' },
      { type: 'h2', text: 'De manhã' },
      { type: 'p', text: 'Pão de queijo quente, bolo de fubá e café passado. Em muitos lugares da cidade você encontra quitandas que vendem porções para levar — uma boa forma de provar mais de uma coisa.' },
      { type: 'h2', text: 'À tarde' },
      { type: 'p', text: 'Doce de leite, compotas e queijos da região. Vale entrar nas lojinhas do centro sem pressa e perguntar de onde vem cada produto.' },
      { type: 'quote', text: 'Comida mineira não se serve em porção individual. Ela é uma proposta de conversa.' },
      { type: 'h2', text: 'À noite' },
      { type: 'p', text: 'Os restaurantes da cidade são simples e acolhedores. Pratos com feijão, angu, couve e carnes aparecem com frequência no cardápio. Restrições alimentares: avise a pousada antes da chegada, para indicarmos os melhores lugares.' },
      { type: 'p', text: 'Serviço de café da manhã e refeições na pousada: [a confirmar com os anfitriões].' },
    ],
  },
  {
    slug: 'amanhecer-no-patio',
    title: 'Amanhecer no pátio: por que acordar cedo aqui',
    category: 'Guia',
    date: '2026-08-22',
    readTime: '3 min de leitura',
    excerpt: 'A luz das seis da manhã na serra tem uma cor própria. Um pequeno convite para ver o dia começar sem pressa.',
    image: 'https://readdy.ai/api/search-image?query=Early%20morning%20light%20on%20a%20white%20guesthouse%20courtyard%20with%20plants%20and%20stone%20stepping%20stones%2C%20light%20mist%2C%20main%20subject%20on%20the%20right%20third%2C%20left%20side%20calm%20pale%20misty%20air%2C%20cinematic%20soft%20dawn&width=2000&height=1200&seq=nm-blog-06&orientation=landscape',
    alt: 'Luz suave do amanhecer no pátio da pousada',
    blocks: [
      { type: 'p', text: 'Na serra, o dia começa devagar. A luz entra baixa, a neblina fica nos vales e o pátio fica só para você por alguns minutos.' },
      { type: 'p', text: 'Não é um programa. É um convite: deixe a janela aberta, acorde sem despertador e desça para o pátio antes do café. Sente numa cadeira, ouça a cidade acordar e veja a sombra mudar de lugar.' },
      { type: 'quote', text: 'Vale mais uma manhã lenta do que três passeios correndo.' },
      { type: 'p', text: 'Se quiser companhia, o café está sempre pronto. Se preferir silêncio, também sabemos respeitar.' },
    ],
  },
];

export function getPost(slug?: string) {
  return blogPosts.find((p) => p.slug === slug);
}