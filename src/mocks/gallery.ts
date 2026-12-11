export type GalleryCategory = 'patio' | 'detalhes' | 'cidade';

export interface GalleryPhoto { id: string; src: string; alt: string; caption: string; category: GalleryCategory }

export const galleryCategories: { key: 'todos' | GalleryCategory; label: string }[] = [
  { key: 'todos', label: 'Todas' },
  { key: 'patio', label: 'Pátio e jardim' },
  { key: 'detalhes', label: 'Quartos e detalhes' },
  { key: 'cidade', label: 'São Thomé' },
];

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'g01', category: 'patio', caption: 'O pátio ao entardecer',
    alt: 'Pátio com mesa de toalha clara, bancos de pedra e janelas iluminadas ao anoitecer',
    src: 'https://readdy.ai/api/search-image?query=Courtyard%20of%20a%20small%20white%20Brazilian%20guesthouse%20at%20dusk%2C%20round%20table%20with%20cream%20cloth%20and%20pale%20stone%20stools%2C%20dark%20wood%20windows%20glowing%20amber%2C%20lush%20plants%2C%20deep%20blue%20sky%2C%20warm%20cinematic%20light&width=1200&height=1500&seq=nm-ph-01&orientation=portrait',
  },
  {
    id: 'g02', category: 'patio', caption: 'Pedras em forma de coração',
    alt: 'Pedras claras em formato de coração no gramado do jardim, com sombra de folhas',
    src: 'https://readdy.ai/api/search-image?query=Heart%20shaped%20pale%20stepping%20stones%20across%20green%20grass%20beside%20a%20white%20lime%20wall%20with%20terracotta%20pots%2C%20golden%20low%20sun%20and%20leaf%20shadows%2C%20quiet%20guesthouse%20garden%2C%20warm%20cinematic%20tones&width=1400&height=1000&seq=nm-ph-02&orientation=landscape',
  },
  {
    id: 'g03', category: 'detalhes', caption: 'Janela e lamparina',
    alt: 'Janela de madeira escura com luz quente acesa e lamparina na parede branca',
    src: 'https://readdy.ai/api/search-image?query=Dark%20wood%20framed%20window%20in%20textured%20white%20lime%20wall%2C%20warm%20lamp%20glowing%20inside%2C%20small%20wall%20lantern%2C%20evening%20blue%20hour%2C%20rustic%20Minas%20Gerais%20guesthouse%20detail&width=1200&height=1500&seq=nm-ph-03&orientation=portrait',
  },
  {
    id: 'g04', category: 'patio', caption: 'Vasos na varanda',
    alt: 'Vasos de barro com samambaias e bromélias rosas ao longo da parede branca',
    src: 'https://readdy.ai/api/search-image?query=Terracotta%20pots%20with%20ferns%20and%20pink%20bromeliads%20lined%20along%20a%20white%20wall%20ledge%2C%20dappled%20late%20sun%20through%20tree%20canopy%2C%20cozy%20Brazilian%20guesthouse%20garden&width=1400&height=1000&seq=nm-ph-04&orientation=landscape',
  },
  {
    id: 'g05', category: 'detalhes', caption: 'Quarto com janela grande',
    alt: 'Quarto simples com cama de roupa clara, janela de madeira e luz quente',
    src: 'https://readdy.ai/api/search-image?query=Simple%20cozy%20guesthouse%20bedroom%20with%20white%20linen%20bed%2C%20dark%20wood%20window%20frame%2C%20warm%20bedside%20lamp%2C%20lime%20washed%20walls%2C%20plants%20in%20a%20corner%2C%20soft%20evening%20light%2C%20warm%20cinematic%20tones&width=1400&height=1000&seq=nm-ph-05&orientation=landscape',
  },
  {
    id: 'g06', category: 'patio', caption: 'A árvore do pátio',
    alt: 'Grande árvore com copa densa sobre o pátio, luz do sol atravessando as folhas',
    src: 'https://readdy.ai/api/search-image?query=Large%20old%20tree%20with%20dense%20canopy%20rising%20from%20a%20stone%20paved%20courtyard%20of%20a%20white%20country%20guesthouse%2C%20sun%20rays%20through%20leaves%2C%20dusk%20blue%20sky%2C%20cinematic%20warm%20highlights&width=1200&height=1500&seq=nm-ph-06&orientation=portrait',
  },
  {
    id: 'g07', category: 'detalhes', caption: 'Mesa posta no jardim',
    alt: 'Mesa coberta com toalha clara e vaso de flores no meio do pátio',
    src: 'https://readdy.ai/api/search-image?query=Outdoor%20table%20covered%20with%20cream%20tablecloth%20and%20a%20vase%20of%20pink%20flowers%2C%20stone%20stools%20around%2C%20white%20walls%20and%20greenery%20behind%2C%20warm%20evening%20light%2C%20quiet%20guesthouse%20courtyard&width=1400&height=1000&seq=nm-ph-07&orientation=landscape',
  },
  {
    id: 'g08', category: 'detalhes', caption: 'Detalhe da madeira',
    alt: 'Detalhe de esquadria de madeira escura contra parede branca texturizada',
    src: 'https://readdy.ai/api/search-image?query=Close%20detail%20of%20dark%20wood%20window%20mullions%20against%20a%20textured%20white%20lime%20plaster%20wall%2C%20warm%20highlight%20travelling%20along%20the%20edge%2C%20minimal%20quiet%20composition%2C%20cinematic%20evening%20light&width=1200&height=1500&seq=nm-ph-08&orientation=portrait',
  },
  {
    id: 'g09', category: 'cidade', caption: 'Casas de pedra da cidade',
    alt: 'Ruas de São Thomé das Letras com casas construídas em pedra',
    src: 'https://readdy.ai/api/search-image?query=Narrow%20street%20of%20a%20historic%20Brazilian%20highland%20village%20with%20houses%20built%20from%20grey%20quartzite%20stone%20blocks%2C%20warm%20lamps%20in%20doorways%2C%20dusk%20blue%20sky%2C%20cinematic%20travel%20photography&width=1400&height=1000&seq=nm-ph-09&orientation=landscape',
  },
  {
    id: 'g10', category: 'cidade', caption: 'Serra ao amanhecer',
    alt: 'Serra rochosa de Minas Gerais vista ao amanhecer com névoa',
    src: 'https://readdy.ai/api/search-image?query=Rocky%20quartzite%20highland%20ridges%20of%20southern%20Minas%20Gerais%20at%20dawn%20with%20low%20mist%20in%20the%20valleys%2C%20soft%20amber%20light%2C%20wide%20quiet%20landscape%2C%20cinematic%20travel%20photography&width=1400&height=1000&seq=nm-ph-10&orientation=landscape',
  },
  {
    id: 'g11', category: 'patio', caption: 'Rede e sombra',
    alt: 'Rede armada entre dois postes de madeira sob a sombra de árvores',
    src: 'https://readdy.ai/api/search-image?query=Hammock%20strung%20between%20two%20wooden%20posts%20in%20a%20shaded%20garden%20corner%20of%20a%20country%20guesthouse%2C%20dappled%20sunlight%2C%20green%20tropical%20plants%2C%20warm%20relaxed%20afternoon%20mood&width=1200&height=1500&seq=nm-ph-11&orientation=portrait',
  },
  {
    id: 'g12', category: 'cidade', caption: 'Fim de tarde na serra',
    alt: 'Vista da serra com o céu em tons de azul profundo e âmbar',
    src: 'https://readdy.ai/api/search-image?query=Highland%20stone%20outcrop%20above%20a%20small%20Brazilian%20mountain%20village%20at%20sunset%2C%20deep%20blue%20sky%20with%20amber%20horizon%2C%20warm%20village%20lights%20below%2C%20cinematic%20wide%20landscape&width=1400&height=1000&seq=nm-ph-12&orientation=landscape',
  },
];

export const galleryVideos = [
  {
    id: 'v01', title: 'A pousada ao anoitecer', duration: '0:14', available: true,
    src: 'https://storage.helloreaddy.io/project_files/c8a4de33-9cd1-4fb2-895b-d496a9fbc81b/1c6ba51a-b008-4fff-88af-1268ca523bed_scrub.mp4',
    thumb: 'https://readdy.ai/api/search-image?query=White%20courtyard%20of%20a%20Brazilian%20guesthouse%20at%20dusk%20with%20warm%20lamps%20coming%20on%20inside%20dark%20wood%20windows%2C%20blue%20evening%20sky%2C%20cinematic%20film%20still&width=1200&height=800&seq=nm-vid-01&orientation=landscape',
    alt: 'Pátio da pousada ao anoitecer, com as luzes internas acesas',
  },
  {
    id: 'v02', title: 'Caminho do jardim', duration: '—', available: false,
    thumb: 'https://readdy.ai/api/search-image?query=Low%20camera%20view%20along%20heart%20shaped%20stepping%20stones%20on%20a%20garden%20lawn%20beside%20a%20white%20wall%20at%20golden%20hour%2C%20cinematic%20film%20still&width=1200&height=800&seq=nm-vid-02&orientation=landscape',
    alt: 'Pedras em forma de coração no gramado, vistas de baixo',
  },
  {
    id: 'v03', title: 'Janelas acesas', duration: '—', available: false,
    thumb: 'https://readdy.ai/api/search-image?query=Close%20view%20of%20dark%20wood%20window%20frames%20on%20a%20white%20wall%20with%20warm%20light%20glowing%20from%20inside%2C%20night%20garden%20reflections%2C%20cinematic%20film%20still&width=1200&height=800&seq=nm-vid-03&orientation=landscape',
    alt: 'Janelas de madeira escura iluminadas por dentro à noite',
  },
];