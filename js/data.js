/* ==========================================================================
   Datos del prototipo.
   Todo lo que está entre [corchetes] es un dato a completar por el comercio.
   ========================================================================== */

window.LC = {
  store: {
    name: 'Las Castillo',
    tagline: 'Looks y café en Don Torcuato',
    address: 'Buenos Aires 1491, Don Torcuato',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Buenos+Aires+1491%2C+Don+Torcuato%2C+Buenos+Aires%2C+Argentina',
    hours: 'Lunes a sábado de 9 a 19 h · Domingos cerrado',
    cafeHours: 'Lunes a sábado de 9 a 19 h · Domingos cerrado',
    instagram: '@lascastillo.oficial',
    instagramUrl: 'https://www.instagram.com/lascastillo.oficial/',
    cafeInstagram: '@lascastillocoffeeclub',
    cafeInstagramUrl: 'https://www.instagram.com/lascastillocoffeeclub/',
    whatsapp: '+54 9 11 7600-8972',
    /* Número para los enlaces wa.me: sin +, espacios ni guiones */
    whatsappNumber: '5491176008972',
    /* Número que recibe las reservas del café. Por ahora es el mismo de la tienda */
    cafeWhatsappNumber: '5491176008972',
    /* Mapa de la página El local (Google Maps, no necesita clave) */
    mapsEmbedUrl: 'https://maps.google.com/maps?q=Buenos+Aires+1491%2C+Don+Torcuato%2C+Buenos+Aires%2C+Argentina&z=16&output=embed'
  },

  categories: [
    { id: 'todo', label: 'Todo' },
    { id: 'blusas', label: 'Camisas y blusas' },
    { id: 'remeras', label: 'Remeras y tops' },
    { id: 'tejidos', label: 'Sweaters y tejidos' },
    { id: 'vestidos', label: 'Vestidos y monos' },
    { id: 'pantalones', label: 'Pantalones y jeans' },
    { id: 'polleras', label: 'Polleras y shorts' },
    { id: 'camperas', label: 'Camperas y abrigos' },
    { id: 'accesorios', label: 'Accesorios y calzado' }
  ],

  colors: [
    { id: 'blanco', label: 'Blanco y crudo', hex: '#FFFFFF' },
    { id: 'mostaza', label: 'Mostaza', hex: '#D6A23E' },
    { id: 'terracota', label: 'Terracota', hex: '#B65A40' },
    { id: 'rosa', label: 'Rosa', hex: '#E3A9AE' },
    { id: 'rojo', label: 'Rojo', hex: '#B8322E' },
    { id: 'bordo', label: 'Bordó', hex: '#7A2E3A' },
    { id: 'verde', label: 'Verde', hex: '#7D8A5E' },
    { id: 'camel', label: 'Camel', hex: '#C19A6B' },
    { id: 'marron', label: 'Marrón', hex: '#7A5238' },
    { id: 'celeste', label: 'Celeste', hex: '#A9C3D6' },
    { id: 'azul', label: 'Azul', hex: '#3C5A80' },
    { id: 'gris', label: 'Gris', hex: '#A9A6A0' },
    { id: 'negro', label: 'Negro', hex: '#1F1C1A' },
    { id: 'dorado', label: 'Dorado', hex: '#C9A15A' }
  ],

  /* Prendas.
     Las ocho primeras son reales: la campera militar y el palazzo, con fotos y precios que pasó la tienda,
     y seis prendas con fotos y precios de la tienda de WhatsApp de Las Castillo.
     Las que llevan example: true son de muestra para la propuesta: fotos de Unsplash
     (licencia libre) y precios de referencia. Se reemplazan por prendas reales.
     Todas tienen talles para elegir; si una no tiene, lleva sizes: ['Talle único'].
     sizesLabel resume la lista en la tarjeta (por ejemplo «36 al 44»).
     promo: 20 la pone en promoción con un 20 % de descuento: muestra la burbuja azul,
     el precio con descuento y el anterior tachado. Las promociones de ahora son de muestra. */
  products: [
    {
      id: 'campera-militar-roja', name: 'Campera militar roja', cat: 'camperas',
      image: 'assets/img/productos/campera-militar-roja.jpg', tint: '#C9B8A6',
      colors: ['rojo'], sizes: ['S', 'M', 'L'], price: 50000,
      badge: 'Nuevo', isNew: true, order: 1,
      desc: 'Roja y corta, con cuello mao y botones metálicos en doble fila, al estilo militar.'
    },
    {
      id: 'pantalon-palazzo-blanco', name: 'Pantalón palazzo blanco', cat: 'pantalones',
      image: 'assets/img/productos/pantalon-palazzo-blanco.jpg', tint: '#D6BFA2',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 40000,
      badge: 'Nuevo', isNew: true, order: 2,
      desc: 'Blanco, de pierna bien ancha, con cintura elastizada fruncida y bolsillo atrás.'
    },
    {
      id: 'camisa-militar', name: 'Camisa militar', cat: 'blusas',
      image: 'assets/img/productos/camisa-militar.jpg', tint: '#C1B7A9',
      colors: ['verde', 'marron'], sizes: ['Talle único'], price: 35000,
      badge: 'Nuevo', isNew: true, order: 3,
      desc: 'Estampa camuflada, cuello camisa y botones. Viene en verde y en marrón.'
    },
    {
      id: 'camisa-broderie', name: 'Camisa broderie', cat: 'blusas',
      image: 'assets/img/productos/camisa-broderie.jpg', tint: '#C4B8AB',
      colors: ['mostaza'], sizes: ['Talle único'], price: 35000,
      badge: 'Nuevo', isNew: true, order: 4,
      desc: 'Broderie calado en tono mostaza, sin mangas, con volados en los hombros y cuello camisa.'
    },
    {
      id: 'vestido-mangas-estampado', name: 'Vestido mangas estampado', cat: 'vestidos',
      image: 'assets/img/productos/vestido-mangas-estampado.jpg', tint: '#B3AFB1',
      colors: ['terracota', 'negro'], sizes: ['Talle único'], price: 35000,
      badge: 'Nuevo', isNew: true, order: 5,
      desc: 'Suelto, con mangas cortas y estampa paisley. Viene en terracota y en negro.'
    },
    {
      id: 'campera-encaje', name: 'Campera de encaje', cat: 'camperas',
      image: 'assets/img/productos/campera-encaje.jpg', tint: '#BFBAB9',
      colors: ['blanco'], sizes: ['Talle único'], price: 50000,
      badge: 'Nuevo', isNew: true, order: 6,
      desc: 'Encaje blanco con cierre, cuello alto y puños elastizados. Liviana, para las noches de verano.'
    },
    {
      id: 'musculosa', name: 'Musculosa', cat: 'remeras',
      image: 'assets/img/productos/musculosa.jpg', tint: '#C4B8AA',
      colors: ['gris', 'celeste'], sizes: ['Talle único'], price: 30000,
      badge: 'Nuevo', isNew: true, order: 7,
      desc: 'Cuello fruncido con elástico. Viene lisa y a rayas finas, en tonos claros.'
    },
    {
      id: 'jean', name: 'Jean', cat: 'pantalones',
      image: 'assets/img/productos/jean.jpg', tint: '#CCC6BF',
      colors: ['celeste'], sizes: ['38', '40', '42', '44', '46', '48', '50'], sizesLabel: '38 al 50', price: 35000,
      badge: 'Nuevo', isNew: true, order: 8,
      desc: 'Pierna ancha, en dos lavados. Talles del 38 al 50.'
    },
    {
      id: 'blusa-bordada', name: 'Blusa bordada', cat: 'blusas', example: true,
      image: 'assets/img/productos/blusa-bordada.jpg', tint: '#C8C5BF',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 32000, order: 9,
      desc: 'Blanca, con flores bordadas y botones. Se puede anudar a la cintura.'
    },
    {
      id: 'vestido-tejido', name: 'Vestido tejido', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-tejido.jpg', tint: '#E0D6CC',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 44000, order: 10,
      desc: 'Tejido calado en crudo, sin mangas y al cuerpo.'
    },
    {
      id: 'campera-bomber', name: 'Campera bomber', cat: 'camperas', example: true,
      image: 'assets/img/productos/campera-bomber.jpg', tint: '#D9C8C0',
      colors: ['terracota'], sizes: ['S', 'M', 'L'], price: 48000, order: 11,
      desc: 'Liviana, en terracota, con cierre y puños elastizados.'
    },
    {
      id: 'aros-argolla', name: 'Aros argolla', cat: 'accesorios', example: true,
      image: 'assets/img/productos/aros-argolla.jpg', tint: '#BDB9B4',
      colors: ['dorado'], sizes: ['Talle único'], price: 12000, order: 12,
      desc: 'Argollas doradas con textura trenzada. Para todos los días.'
    },
    {
      id: 'vestido-largo', name: 'Vestido largo bordado', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-largo.jpg', tint: '#ECDCCA',
      colors: ['mostaza'], sizes: ['S', 'M', 'L'], price: 45000, order: 13,
      desc: 'Mostaza, con flores bordadas en rosa y largo hasta los tobillos.'
    },
    {
      id: 'camisa-estampada', name: 'Camisa estampada', cat: 'blusas', example: true,
      image: 'assets/img/productos/camisa-estampada.jpg', tint: '#BFAFA3',
      colors: ['terracota', 'negro'], sizes: ['S', 'M', 'L'], price: 33000, order: 14,
      desc: 'Estampas en terracota, crema y negro, en una tela liviana y fluida.'
    },
    {
      id: 'poncho-tejido', name: 'Poncho tejido', cat: 'camperas', example: true,
      image: 'assets/img/productos/poncho-tejido.jpg', tint: '#E3DFD8',
      colors: ['blanco'], sizes: ['Talle único'], price: 38000,
      badge: 'Últimas unidades', badgeDark: true, order: 15,
      desc: 'Tejido calado en crudo, con escote en V y flecos.'
    },
    {
      id: 'cartera-croco', name: 'Cartera croco', cat: 'accesorios', example: true,
      image: 'assets/img/productos/cartera-croco.jpg', tint: '#D6C9BF',
      colors: ['marron'], sizes: ['Talle único'], price: 39000, promo: 25, order: 16,
      desc: 'Marrón, con textura croco, tapa con cierre metálico y correa larga.'
    },
    {
      id: 'remera-basica', name: 'Remera básica', cat: 'remeras', example: true,
      image: 'assets/img/productos/remera-basica.jpg', tint: '#B8B9B2',
      colors: ['verde'], sizes: ['S', 'M', 'L', 'XL'], price: 18000, promo: 15, order: 17,
      desc: 'Lisa, en verde grisáceo. La que combina con todo.'
    },
    {
      id: 'vestido-floral', name: 'Vestido floral', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-floral.jpg', tint: '#C8BAB4',
      colors: ['rosa'], sizes: ['S', 'M', 'L'], price: 42000, order: 18,
      desc: 'Rosa con lunares, hombros descubiertos y mangas abullonadas con volados.'
    },
    {
      id: 'pantalon-cargo', name: 'Pantalón cargo', cat: 'pantalones', example: true,
      image: 'assets/img/productos/pantalon-cargo.jpg', tint: '#EFE6E1',
      colors: ['rosa'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', price: 36000, order: 19,
      desc: 'Rosa viejo, tiro alto, bolsillos al frente y puños en los tobillos.'
    },
    {
      id: 'camisa-blanca', name: 'Camisa blanca', cat: 'blusas', example: true,
      image: 'assets/img/productos/camisa-blanca.jpg', tint: '#E0D3C3',
      colors: ['blanco'], sizes: ['S', 'M', 'L', 'XL'], price: 34000, order: 20,
      desc: 'Clásica, con cuello y puños. Abierta sobre una musculosa o cerrada con un jean.'
    },
    {
      id: 'cardigan-tejido', name: 'Cárdigan tejido', cat: 'tejidos', example: true,
      image: 'assets/img/productos/cardigan-tejido.jpg', tint: '#EBE8E4',
      colors: ['blanco'], sizes: ['Talle único'], price: 40000, order: 21,
      desc: 'Tejido acanalado en crudo, con pintitas de color. Abrigo liviano para las noches frescas.'
    },
    {
      id: 'collar-perla', name: 'Collar con perla', cat: 'accesorios', example: true,
      image: 'assets/img/productos/collar-perla.jpg', tint: '#D6C9BE',
      colors: ['dorado'], sizes: ['Talle único'], price: 15000, order: 22,
      desc: 'Cadena fina dorada con una perla. Para usar solo o con otros collares.'
    }
,
    {
      id: 'blusa-rosa-volados', name: 'Blusa rosa con volados', cat: 'blusas', example: true,
      image: 'assets/img/productos/blusa-rosa-volados.jpg', tint: '#BBB9BE',
      colors: ['rosa'], sizes: ['S', 'M', 'L'], price: 34000, order: 23,
      desc: 'Rosa palo, liviana, con volados en el frente.'
    },
    {
      id: 'musculosa-modal', name: 'Musculosa de modal', cat: 'remeras', example: true,
      image: 'assets/img/productos/musculosa-modal.jpg', tint: '#CDCDCD',
      colors: ['negro', 'gris', 'blanco'], sizes: ['S', 'M', 'L', 'XL'], price: 15000, order: 24,
      desc: 'Breteles finos y tela suave. Viene en negro, gris y blanco.'
    },
    {
      id: 'cardigan-largo-cinto', name: 'Cárdigan largo con cinto', cat: 'tejidos', example: true,
      image: 'assets/img/productos/cardigan-largo-cinto.jpg', tint: '#D9D8D9',
      colors: ['blanco', 'marron'], sizes: ['Talle único'], price: 46000, order: 25,
      desc: 'Largo, en crudo, con cinto de cuero marrón. Se usa abierto o cerrado.'
    },
    {
      id: 'vestido-largo-rosa', name: 'Vestido largo rosa', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-largo-rosa.jpg', tint: '#C1B4A6',
      colors: ['rosa'], sizes: ['S', 'M', 'L'], price: 52000, order: 26,
      desc: 'Rosa con flores en gris azulado, sin mangas y largo midi.'
    },
    {
      id: 'jean-gris', name: 'Jean gris', cat: 'pantalones', example: true,
      image: 'assets/img/productos/jean-gris.jpg', tint: '#CACACB',
      colors: ['gris'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', price: 37000, order: 27,
      desc: 'Gris topo, tiro alto y calce recto.'
    },
    {
      id: 'pollera-tul', name: 'Pollera de tul', cat: 'polleras', example: true,
      image: 'assets/img/productos/pollera-tul.jpg', tint: '#DDD4CE',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 34000, order: 28,
      desc: 'Tul en capas, en blanco, con cintura elastizada y largo midi.'
    },
    {
      id: 'tapado-rosa', name: 'Tapado rosa', cat: 'camperas', example: true,
      image: 'assets/img/productos/tapado-rosa.jpg', tint: '#978F96',
      colors: ['rosa'], sizes: ['S', 'M', 'L'], price: 72000, order: 29,
      desc: 'Paño liviano en rosa empolvado, largo debajo de la rodilla.'
    },
    {
      id: 'sombrero-paja', name: 'Sombrero de paja', cat: 'accesorios', example: true,
      image: 'assets/img/productos/sombrero-paja.jpg', tint: '#AB8C7F',
      colors: ['camel'], sizes: ['Talle único'], price: 22000, order: 30,
      desc: 'Paja natural, ala media y cinta al tono.'
    },
    {
      id: 'blusa-rayada-hombros', name: 'Blusa rayada hombros afuera', cat: 'blusas', example: true,
      image: 'assets/img/productos/blusa-rayada-hombros.jpg', tint: '#A68E88',
      colors: ['blanco', 'azul'], sizes: ['S', 'M', 'L'], price: 30000, order: 31,
      desc: 'Rayas blancas y azules, hombros descubiertos y volado.'
    },
    {
      id: 'top-tejido-gris', name: 'Top tejido gris', cat: 'remeras', example: true,
      image: 'assets/img/productos/top-tejido-gris.jpg', tint: '#9598A6',
      colors: ['gris'], sizes: ['S', 'M', 'L', 'XL'], price: 20000, order: 32,
      desc: 'Corto, de punto gris y manga larga. Para usar con tiro alto.'
    },
    {
      id: 'polera-celeste', name: 'Polera tejida celeste', cat: 'tejidos', example: true,
      image: 'assets/img/productos/polera-celeste.jpg', tint: '#BABFC1',
      colors: ['celeste'], sizes: ['S', 'M', 'L'], price: 36000, order: 33,
      desc: 'Tejido acanalado celeste, cuello alto y calce holgado.'
    },
    {
      id: 'enterito-mostaza', name: 'Enterito corto mostaza', cat: 'vestidos', example: true,
      image: 'assets/img/productos/enterito-mostaza.jpg', tint: '#A69C93',
      colors: ['mostaza'], sizes: ['S', 'M', 'L'], price: 38000, order: 34,
      desc: 'Mostaza, con breteles y short suelto. Fresco para el verano.'
    },
    {
      id: 'jean-chupin-claro', name: 'Jean chupín claro', cat: 'pantalones', example: true,
      image: 'assets/img/productos/jean-chupin-claro.jpg', tint: '#B6BFC8',
      colors: ['celeste'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', price: 36000, order: 35,
      desc: 'Tiro alto, calce al cuerpo y lavado claro. Elastizado.'
    },
    {
      id: 'short-jean-gris', name: 'Short de jean gris', cat: 'polleras', example: true,
      image: 'assets/img/productos/short-jean-gris.jpg', tint: '#BFB6B0',
      colors: ['gris'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', price: 26000, order: 36,
      desc: 'Denim gris, tiro alto y ruedo doblado.'
    },
    {
      id: 'trench-camel', name: 'Trench camel', cat: 'camperas', example: true,
      image: 'assets/img/productos/trench-camel.jpg', tint: '#B0A8A3',
      colors: ['camel'], sizes: ['S', 'M', 'L'], price: 68000, promo: 20, order: 37,
      desc: 'Clásico cruzado, con cinto y largo a la rodilla.'
    },
    {
      id: 'aros-geometricos', name: 'Aros geométricos', cat: 'accesorios', example: true,
      image: 'assets/img/productos/aros-geometricos.jpg', tint: '#8B8989',
      colors: ['dorado'], sizes: ['Talle único'], price: 14000, order: 38,
      desc: 'Cuadrados dorados, livianos, con traba.'
    },
    {
      id: 'blusa-animal-print', name: 'Blusa animal print', cat: 'blusas', example: true,
      image: 'assets/img/productos/blusa-animal-print.jpg', tint: '#9C8A82',
      colors: ['marron'], sizes: ['S', 'M', 'L'], price: 33000, promo: 20, order: 39,
      desc: 'Estampa animal en tonos marrones, tela fluida.'
    },
    {
      id: 'chomba-pique', name: 'Chomba de piqué', cat: 'remeras', example: true,
      image: 'assets/img/productos/chomba-pique.jpg', tint: '#BFB9B0',
      colors: ['terracota', 'verde', 'gris'], sizes: ['S', 'M', 'L', 'XL'], price: 22000, promo: 20, order: 40,
      desc: 'Piqué de algodón con cuello. En coral, verde y gris.'
    },
    {
      id: 'sweater-crudo-cafe', name: 'Sweater de lana crudo', cat: 'tejidos', example: true,
      image: 'assets/img/productos/sweater-crudo-cafe.jpg', tint: '#DED9D5',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 42000, order: 41,
      desc: 'Lana gruesa en crudo, para las mañanas de café.'
    },
    {
      id: 'vestido-solero-rojo', name: 'Vestido solero rojo', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-solero-rojo.jpg', tint: '#DCC3C1',
      colors: ['rojo'], sizes: ['S', 'M', 'L'], price: 40000, promo: 25, order: 42,
      desc: 'Rojo con florcitas, breteles y largo a la rodilla.'
    },
    {
      id: 'pantalon-terracota', name: 'Pantalón terracota', cat: 'pantalones', example: true,
      image: 'assets/img/productos/pantalon-terracota.jpg', tint: '#D7C4C2',
      colors: ['terracota'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', price: 38000, order: 43,
      desc: 'Tiro alto, pierna recta y color terracota.'
    },
    {
      id: 'pollera-larga-negra', name: 'Pollera midi negra', cat: 'polleras', example: true,
      image: 'assets/img/productos/pollera-larga-negra.jpg', tint: '#696768',
      colors: ['negro'], sizes: ['S', 'M', 'L'], price: 34000, order: 44,
      desc: 'Negra con cuadrillé al tono, botones al frente y lazo en la cintura.'
    },
    {
      id: 'campera-jean-clasica', name: 'Campera de jean', cat: 'camperas', example: true,
      image: 'assets/img/productos/campera-jean-clasica.jpg', tint: '#D2D2D2',
      colors: ['celeste'], sizes: ['S', 'M', 'L'], price: 48000, order: 45,
      desc: 'Denim lavado con cuello de corderito. Corte clásico.'
    },
    {
      id: 'bolso-plisado-azul', name: 'Bolso plisado azul', cat: 'accesorios', example: true,
      image: 'assets/img/productos/bolso-plisado-azul.jpg', tint: '#99978E',
      colors: ['azul'], sizes: ['Talle único'], price: 34000, order: 46,
      desc: 'Tela plisada azul con manija redonda.'
    },
    {
      id: 'blusa-mangas-abullonadas', name: 'Blusa mangas abullonadas', cat: 'blusas', example: true,
      image: 'assets/img/productos/blusa-mangas-abullonadas.jpg', tint: '#CFC4BD',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 36000, order: 47,
      desc: 'Blanca, con mangas abullonadas y puños con elástico.'
    },
    {
      id: 'remera-celeste', name: 'Remera celeste', cat: 'remeras', example: true,
      image: 'assets/img/productos/remera-celeste.jpg', tint: '#D3D7DC',
      colors: ['celeste'], sizes: ['S', 'M', 'L', 'XL'], price: 17000, order: 48,
      desc: 'Algodón peinado celeste, cuello redondo.'
    },
    {
      id: 'sweater-rosa', name: 'Sweater rosa', cat: 'tejidos', example: true,
      image: 'assets/img/productos/sweater-rosa.jpg', tint: '#9E8C87',
      colors: ['rosa'], sizes: ['S', 'M', 'L'], price: 40000, promo: 25, order: 49,
      desc: 'Tejido grueso en rosa viejo, holgado y muy abrigado.'
    },
    {
      id: 'mono-gris', name: 'Mono largo gris', cat: 'vestidos', example: true,
      image: 'assets/img/productos/mono-gris.jpg', tint: '#939392',
      colors: ['gris'], sizes: ['S', 'M', 'L'], price: 46000, promo: 20, order: 50,
      desc: 'Gris, con escote en V, cintura marcada y pierna ancha.'
    },
    {
      id: 'jean-mom', name: 'Jean mom', cat: 'pantalones', example: true,
      image: 'assets/img/productos/jean-mom.jpg', tint: '#B4B3B1',
      colors: ['azul'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', price: 38000, promo: 15, order: 51,
      desc: 'Tiro alto, recto y holgado, en azul medio.'
    },
    {
      id: 'pollera-plisada-beige', name: 'Pollera plisada beige', cat: 'polleras', example: true,
      image: 'assets/img/productos/pollera-plisada-beige.jpg', tint: '#7A756F',
      colors: ['camel'], sizes: ['S', 'M', 'L'], price: 32000, order: 52,
      desc: 'Plisada, beige, cintura alta y largo midi.'
    },
    {
      id: 'campera-jean-oversize', name: 'Campera de jean oversize', cat: 'camperas', example: true,
      image: 'assets/img/productos/campera-jean-oversize.jpg', tint: '#BDBBBE',
      colors: ['azul'], sizes: ['S', 'M', 'L'], price: 50000, order: 53,
      desc: 'Denim azul, holgada y con hombros caídos.'
    },
    {
      id: 'cartera-negra-cadena', name: 'Cartera negra con cadena', cat: 'accesorios', example: true,
      image: 'assets/img/productos/cartera-negra-cadena.jpg', tint: '#A29A92',
      colors: ['negro'], sizes: ['Talle único'], price: 38000, order: 54,
      desc: 'Negra con herrajes plateados y cadena larga.'
    },
    {
      id: 'blusa-flores', name: 'Blusa de viscosa estampada', cat: 'blusas', example: true,
      image: 'assets/img/productos/blusa-flores.jpg', tint: '#B7A695',
      colors: ['terracota', 'blanco'], sizes: ['S', 'M', 'L'], price: 31000, order: 55,
      desc: 'Viscosa liviana con flores. Varios estampados.'
    },
    {
      id: 'remera-mostaza', name: 'Remera mostaza', cat: 'remeras', example: true,
      image: 'assets/img/productos/remera-mostaza.jpg', tint: '#948664',
      colors: ['mostaza'], sizes: ['S', 'M', 'L', 'XL'], price: 17000, order: 56,
      desc: 'Algodón mostaza, cuello redondo. Básica.'
    },
    {
      id: 'polera-negra', name: 'Polera negra', cat: 'tejidos', example: true,
      image: 'assets/img/productos/polera-negra.jpg', tint: '#86807F',
      colors: ['negro'], sizes: ['S', 'M', 'L'], price: 28000, order: 57,
      desc: 'Morley negro, cuello alto y al cuerpo. Un básico de invierno.'
    },
    {
      id: 'mono-blanco', name: 'Mono blanco', cat: 'vestidos', example: true,
      image: 'assets/img/productos/mono-blanco.jpg', tint: '#CECBC9',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 48000, order: 58,
      desc: 'Blanco, con mangas cortas abullonadas y pierna ancha.'
    },
    {
      id: 'jean-wide-leg', name: 'Jean wide leg', cat: 'pantalones', example: true,
      image: 'assets/img/productos/jean-wide-leg.jpg', tint: '#CECED0',
      colors: ['celeste'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', price: 40000, order: 59,
      desc: 'Tiro alto, pierna ancha y largo al piso. Lavado medio.'
    },
    {
      id: 'pollera-plisada-rosa', name: 'Pollera plisada rosa', cat: 'polleras', example: true,
      image: 'assets/img/productos/pollera-plisada-rosa.jpg', tint: '#BAB5B7',
      colors: ['rosa'], sizes: ['S', 'M', 'L'], price: 32000, promo: 20, order: 60,
      desc: 'Plisado fino en rosa, cintura elastizada y largo midi.'
    },
    {
      id: 'blazer-crudo-flor', name: 'Blazer crudo', cat: 'camperas', example: true,
      image: 'assets/img/productos/blazer-crudo-flor.jpg', tint: '#D4CDC5',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 58000, order: 61,
      desc: 'Sastrero en crudo, con solapa. Va con jean o con traje entero.'
    },
    {
      id: 'bijou-plateado', name: 'Bijou plateado', cat: 'accesorios', example: true,
      image: 'assets/img/productos/bijou-plateado.jpg', tint: '#C4BBBC',
      colors: ['gris'], sizes: ['Talle único'], price: 16000, order: 62,
      desc: 'Cadenas, argollas y dijes plateados. Se venden por separado.'
    },
    {
      id: 'blusa-sin-mangas', name: 'Blusa sin mangas', cat: 'blusas', example: true,
      image: 'assets/img/productos/blusa-sin-mangas.jpg', tint: '#BDB7B2',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 28000, order: 63,
      desc: 'Blanca, liviana, con botones y textura rayada.'
    },
    {
      id: 'remera-roja', name: 'Remera roja', cat: 'remeras', example: true,
      image: 'assets/img/productos/remera-roja.jpg', tint: '#8C5858',
      colors: ['rojo'], sizes: ['S', 'M', 'L', 'XL'], price: 17000, order: 64,
      desc: 'Algodón rojo, cuello redondo. Básica.'
    },
    {
      id: 'sweater-punto-ingles', name: 'Sweater punto inglés', cat: 'tejidos', example: true,
      image: 'assets/img/productos/sweater-punto-ingles.jpg', tint: '#D5D4D3',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 42000, order: 65,
      badge: 'Últimas unidades', badgeDark: true,
      desc: 'Crudo, tejido acanalado grueso, mangas largas y amplias.'
    },
    {
      id: 'vestido-camisero-bordo', name: 'Vestido camisero bordó', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-camisero-bordo.jpg', tint: '#BFABAF',
      colors: ['bordo'], sizes: ['S', 'M', 'L'], price: 48000, order: 66,
      desc: 'Corderoy bordó, botones al frente y falda amplia.'
    },
    {
      id: 'pantalon-lino-beige', name: 'Pantalón de lino', cat: 'pantalones', example: true,
      image: 'assets/img/productos/pantalon-lino-beige.jpg', tint: '#CBC0B9',
      colors: ['blanco'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', price: 36000, order: 67,
      desc: 'Lino crudo, cintura elastizada y pierna ancha.'
    },
    {
      id: 'pollera-tableada-blanca', name: 'Pollera tableada blanca', cat: 'polleras', example: true,
      image: 'assets/img/productos/pollera-tableada-blanca.jpg', tint: '#B2B1B3',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 27000, order: 68,
      desc: 'Corta, tableada y blanca. Con short interno.'
    },
    {
      id: 'tapado-cuadros', name: 'Tapado a cuadros', cat: 'camperas', example: true,
      image: 'assets/img/productos/tapado-cuadros.jpg', tint: '#A18978',
      colors: ['marron', 'terracota'], sizes: ['S', 'M', 'L'], price: 74000, promo: 30, order: 69,
      badge: 'Últimas unidades', badgeDark: true,
      desc: 'Cuadros en tonos otoñales, largo a la rodilla.'
    },
    {
      id: 'billetera-cuero', name: 'Billetera de cuero', cat: 'accesorios', example: true,
      image: 'assets/img/productos/billetera-cuero.jpg', tint: '#777A79',
      colors: ['marron'], sizes: ['Talle único'], price: 18000, order: 70,
      desc: 'Cuero marrón, con tapa y lugar para tarjetas.'
    },
    {
      id: 'blusa-encaje', name: 'Blusa de encaje', cat: 'blusas', example: true,
      image: 'assets/img/productos/blusa-encaje.jpg', tint: '#BDB4AD',
      colors: ['gris', 'blanco'], sizes: ['S', 'M', 'L'], price: 35000, order: 71,
      desc: 'Encaje gris perla, manga larga y caída suelta.'
    },
    {
      id: 'remera-azul', name: 'Remera azul marino', cat: 'remeras', example: true,
      image: 'assets/img/productos/remera-azul.jpg', tint: '#5E6069',
      colors: ['azul'], sizes: ['S', 'M', 'L', 'XL'], price: 17000, order: 72,
      desc: 'Algodón azul marino, cuello redondo. Básica.'
    },
    {
      id: 'polera-roja', name: 'Polera roja', cat: 'tejidos', example: true,
      image: 'assets/img/productos/polera-roja.jpg', tint: '#C67982',
      colors: ['rojo'], sizes: ['S', 'M', 'L'], price: 34000, order: 73,
      desc: 'Lana roja, cuello alto y mangas largas.'
    },
    {
      id: 'vestido-lino-coral', name: 'Vestido de lino coral', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-lino-coral.jpg', tint: '#CABAB2',
      colors: ['terracota', 'rosa'], sizes: ['S', 'M', 'L'], price: 50000, order: 74,
      desc: 'Lino coral, largo, con cintura marcada.'
    },
    {
      id: 'pantalon-rosa', name: 'Pantalón rosa palo', cat: 'pantalones', example: true,
      image: 'assets/img/productos/pantalon-rosa.jpg', tint: '#928B88',
      colors: ['rosa'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', price: 36000, order: 75,
      desc: 'Rosa palo, tiro alto y pierna recta.'
    },
    {
      id: 'short-jean', name: 'Short de jean', cat: 'polleras', example: true,
      image: 'assets/img/productos/short-jean.jpg', tint: '#DCE3EA',
      colors: ['celeste'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', price: 24000, order: 76,
      desc: 'Tiro alto, lavado claro y roturas. Ruedo doblado.'
    },
    {
      id: 'blazer-cuadros', name: 'Blazer a cuadros', cat: 'camperas', example: true,
      image: 'assets/img/productos/blazer-cuadros.jpg', tint: '#ACA7A2',
      colors: ['gris'], sizes: ['S', 'M', 'L'], price: 56000, order: 77,
      desc: 'Príncipe de Gales en grises, corte recto.'
    },
    {
      id: 'gorro-lana-terracota', name: 'Gorro de lana', cat: 'accesorios', example: true,
      image: 'assets/img/productos/gorro-lana-terracota.jpg', tint: '#ADA7AA',
      colors: ['terracota'], sizes: ['Talle único'], price: 14000, order: 78,
      desc: 'Tejido grueso terracota, con doblez.'
    },
    {
      id: 'blusa-paisley', name: 'Blusa paisley', cat: 'blusas', example: true,
      image: 'assets/img/productos/blusa-paisley.jpg', tint: '#DDBBAC',
      colors: ['terracota', 'mostaza'], sizes: ['S', 'M', 'L'], price: 32000, order: 79,
      desc: 'Estampa paisley en terracota y mostaza.'
    },
    {
      id: 'remera-negra', name: 'Remera negra', cat: 'remeras', example: true,
      image: 'assets/img/productos/remera-negra.jpg', tint: '#6E6665',
      colors: ['negro'], sizes: ['S', 'M', 'L', 'XL'], price: 17000, order: 80,
      desc: 'Algodón negro, cuello redondo. Básica.'
    },
    {
      id: 'sweater-terracota', name: 'Sweater terracota', cat: 'tejidos', example: true,
      image: 'assets/img/productos/sweater-terracota.jpg', tint: '#C3B2AB',
      colors: ['terracota'], sizes: ['S', 'M', 'L'], price: 38000, order: 81,
      desc: 'Tejido liviano color ladrillo, escote redondo.'
    },
    {
      id: 'vestido-verde-agua', name: 'Vestido largo verde', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-verde-agua.jpg', tint: '#989993',
      colors: ['verde'], sizes: ['S', 'M', 'L'], price: 52000, order: 82,
      desc: 'Verde petróleo, manga larga, escote cruzado y falda con vuelo.'
    },
    {
      id: 'jean-recto', name: 'Jean recto', cat: 'pantalones', example: true,
      image: 'assets/img/productos/jean-recto.jpg', tint: '#A2A6B2',
      colors: ['azul'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', price: 38000, order: 83,
      desc: 'Pierna recta, tiro medio. En tres lavados.'
    },
    {
      id: 'pollera-volados-crema', name: 'Pollera con volados', cat: 'polleras', example: true,
      image: 'assets/img/productos/pollera-volados-crema.jpg', tint: '#F0ECE9',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 33000, order: 84,
      desc: 'Crema, asimétrica, con volados en el ruedo.'
    },
    {
      id: 'blazer-largo-blanco', name: 'Blazer largo blanco', cat: 'camperas', example: true,
      image: 'assets/img/productos/blazer-largo-blanco.jpg', tint: '#DCC4B7',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 62000, order: 85,
      desc: 'Blanco, largo y amplio. Se usa también como vestido.'
    },
    {
      id: 'collar-perlas', name: 'Collar de perlas', cat: 'accesorios', example: true,
      image: 'assets/img/productos/collar-perlas.jpg', tint: '#B8B5B6',
      colors: ['blanco'], sizes: ['Talle único'], price: 22000, order: 86,
      badge: 'Últimas unidades', badgeDark: true,
      desc: 'Perlas blancas con broche dorado. Largo: 45 cm.'
    },
    {
      id: 'camisa-celeste', name: 'Camisa celeste', cat: 'blusas', example: true,
      image: 'assets/img/productos/camisa-celeste.jpg', tint: '#BCBAB7',
      colors: ['celeste'], sizes: ['S', 'M', 'L'], price: 32000, order: 87,
      desc: 'Algodón celeste, cuello camisa y bolsillo.'
    },
    {
      id: 'remera-blanca', name: 'Remera blanca', cat: 'remeras', example: true,
      image: 'assets/img/productos/remera-blanca.jpg', tint: '#B1A5A5',
      colors: ['blanco'], sizes: ['S', 'M', 'L', 'XL'], price: 17000, order: 88,
      desc: 'Algodón blanco, cuello redondo. Básica.'
    },
    {
      id: 'sweater-beige', name: 'Sweater tejido beige', cat: 'tejidos', example: true,
      image: 'assets/img/productos/sweater-beige.jpg', tint: '#ACA39B',
      colors: ['camel'], sizes: ['S', 'M', 'L'], price: 36000, order: 89,
      desc: 'Beige, punto grueso y mangas amplias.'
    },
    {
      id: 'enterito-oliva', name: 'Enterito corto oliva', cat: 'vestidos', example: true,
      image: 'assets/img/productos/enterito-oliva.jpg', tint: '#BCC1C2',
      colors: ['verde'], sizes: ['S', 'M', 'L'], price: 39000, order: 90,
      desc: 'Verde oliva, breteles, botones y cinto.'
    },
    {
      id: 'jean-oscuro', name: 'Jean oscuro', cat: 'pantalones', example: true,
      image: 'assets/img/productos/jean-oscuro.jpg', tint: '#8B8E93',
      colors: ['azul'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', price: 39000, order: 91,
      desc: 'Azul oscuro, recto y con ruedo ancho.'
    },
    {
      id: 'pollera-negra-botones', name: 'Pollera negra con botones', cat: 'polleras', example: true,
      image: 'assets/img/productos/pollera-negra-botones.jpg', tint: '#A9A5A4',
      colors: ['negro'], sizes: ['S', 'M', 'L'], price: 30000, order: 92,
      desc: 'Negra, tiro alto, con botones al frente.'
    },
    {
      id: 'tapado-rojo', name: 'Tapado rojo', cat: 'camperas', example: true,
      image: 'assets/img/productos/tapado-rojo.jpg', tint: '#A89594',
      colors: ['rojo'], sizes: ['S', 'M', 'L'], price: 76000, order: 93,
      badge: 'Últimas unidades', badgeDark: true,
      desc: 'Paño rojo, cruzado y largo a la rodilla.'
    },
    {
      id: 'collar-medallas', name: 'Collar con medalla', cat: 'accesorios', example: true,
      image: 'assets/img/productos/collar-medallas.jpg', tint: '#A19C9B',
      colors: ['dorado'], sizes: ['Talle único'], price: 17000, order: 94,
      desc: 'Cadena dorada con medalla. Lindo para superponer.'
    },
    {
      id: 'blusa-poplin', name: 'Blusa de poplín', cat: 'blusas', example: true,
      image: 'assets/img/productos/blusa-poplin.jpg', tint: '#C1AE9C',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 34000, order: 95,
      desc: 'Poplín blanco con cuello y mangas amplias.'
    },
    {
      id: 'top-negro', name: 'Top negro', cat: 'remeras', example: true,
      image: 'assets/img/productos/top-negro.jpg', tint: '#CEC5BF',
      colors: ['negro'], sizes: ['S', 'M', 'L', 'XL'], price: 16000, order: 96,
      desc: 'Corto, negro, de breteles anchos.'
    },
    {
      id: 'top-tejido-guarda', name: 'Top tejido con guarda', cat: 'tejidos', example: true,
      image: 'assets/img/productos/top-tejido-guarda.jpg', tint: '#BCB8B4',
      colors: ['marron', 'blanco'], sizes: ['S', 'M', 'L'], price: 21000, order: 97,
      desc: 'Tejido sin mangas en marrón y crudo, con guarda.'
    },
    {
      id: 'vestido-cruzado-floral', name: 'Vestido cruzado floral', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-cruzado-floral.jpg', tint: '#CFC8C2',
      colors: ['blanco', 'rosa'], sizes: ['S', 'M', 'L'], price: 46000, order: 98,
      desc: 'Crudo con flores, cruzado y con lazo a la cintura.'
    },
    {
      id: 'pantalon-celeste-elastico', name: 'Pantalón celeste', cat: 'pantalones', example: true,
      image: 'assets/img/productos/pantalon-celeste-elastico.jpg', tint: '#A7A198',
      colors: ['celeste'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', price: 34000, order: 99,
      desc: 'Tela liviana celeste, cintura con elástico y bolsillos.'
    },
    {
      id: 'pulsera-dorada', name: 'Pulsera dorada', cat: 'accesorios', example: true,
      image: 'assets/img/productos/pulsera-dorada.jpg', tint: '#E8CBC1',
      colors: ['dorado'], sizes: ['Talle único'], price: 15000, order: 100,
      desc: 'Rígida, dorada, con relieve.'
    },
    {
      id: 'camisa-rayada', name: 'Camisa rayada', cat: 'blusas', example: true,
      image: 'assets/img/productos/camisa-rayada.jpg', tint: '#D6D6D5',
      colors: ['celeste', 'blanco'], sizes: ['S', 'M', 'L'], price: 33000, order: 101,
      desc: 'Rayas celestes y blancas, corte holgado.'
    },
    {
      id: 'musculosa-blanca', name: 'Musculosa blanca', cat: 'remeras', example: true,
      image: 'assets/img/productos/musculosa-blanca.jpg', tint: '#CFCDCD',
      colors: ['blanco'], sizes: ['S', 'M', 'L', 'XL'], price: 16000, order: 102,
      desc: 'Blanca, sisa amplia y tela con cuerpo.'
    },
    {
      id: 'sweater-hilo-neutro', name: 'Sweater de hilo', cat: 'tejidos', example: true,
      image: 'assets/img/productos/sweater-hilo-neutro.jpg', tint: '#BEB1A9',
      colors: ['camel', 'blanco'], sizes: ['S', 'M', 'L'], price: 34000, order: 103,
      desc: 'Hilo liviano en tonos tierra, para entretiempo.'
    },
    {
      id: 'vestido-hombros-blanco', name: 'Vestido corto blanco', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-hombros-blanco.jpg', tint: '#B1ADAB',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 42000, order: 104,
      desc: 'Blanco, hombros descubiertos y volado.'
    },
    {
      id: 'cartera-rosa', name: 'Cartera rosa', cat: 'accesorios', example: true,
      image: 'assets/img/productos/cartera-rosa.jpg', tint: '#E3DBDA',
      colors: ['rosa'], sizes: ['Talle único'], price: 32000, order: 105,
      desc: 'Rosa con detalle a rayas y cadena plateada.'
    },
    {
      id: 'blusa-romantica', name: 'Blusa romántica', cat: 'blusas', example: true,
      image: 'assets/img/productos/blusa-romantica.jpg', tint: '#E2DAD6',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 36000, order: 106,
      desc: 'Blanca, con volados en el cuello y puños.'
    },
    {
      id: 'buzo-frisa-blanco', name: 'Buzo de frisa', cat: 'tejidos', example: true,
      image: 'assets/img/productos/buzo-frisa-blanco.jpg', tint: '#E7E3E4',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 32000, order: 107,
      desc: 'Frisa blanca, cuello redondo y puños.'
    },
    {
      id: 'vestido-camisero-jean', name: 'Vestido camisero de jean', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-camisero-jean.jpg', tint: '#C3C7D0',
      colors: ['celeste'], sizes: ['S', 'M', 'L'], price: 46000, order: 108,
      desc: 'Denim claro, botones y falda con vuelo.'
    },
    {
      id: 'botitas-cuero', name: 'Botitas de cuero', cat: 'accesorios', example: true,
      image: 'assets/img/productos/botitas-cuero.jpg', tint: '#E3DBD8',
      colors: ['marron'], sizes: ['35', '36', '37', '38', '39', '40'], sizesLabel: '35 al 40', price: 56000, order: 109,
      desc: 'Cuero marrón, con cordones y taco bajo.'
    },
    {
      id: 'blusa-volados-naranja', name: 'Blusa con volados', cat: 'blusas', example: true,
      image: 'assets/img/productos/blusa-volados-naranja.jpg', tint: '#BB9282',
      colors: ['terracota', 'mostaza'], sizes: ['S', 'M', 'L'], price: 34000, order: 110,
      desc: 'Naranja, con volados en las mangas.'
    },
    {
      id: 'sweater-naranja', name: 'Sweater naranja', cat: 'tejidos', example: true,
      image: 'assets/img/productos/sweater-naranja.jpg', tint: '#C7AF9F',
      colors: ['mostaza', 'terracota'], sizes: ['S', 'M', 'L'], price: 38000, order: 111,
      desc: 'Naranja tostado, tejido liviano y holgado.'
    },
    {
      id: 'vestido-lino-blanco', name: 'Vestido de lino blanco', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-lino-blanco.jpg', tint: '#CABEA9',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 49000, order: 112,
      desc: 'Lino blanco, camisero, con cinto.'
    },
    {
      id: 'anteojos-sol', name: 'Anteojos de sol', cat: 'accesorios', example: true,
      image: 'assets/img/productos/anteojos-sol.jpg', tint: '#C0B4AF',
      colors: ['negro'], sizes: ['Talle único'], price: 20000, promo: 20, order: 113,
      desc: 'Marco negro, lentes oscuros, con estuche.'
    },
    {
      id: 'blusa-gasa', name: 'Blusa de gasa', cat: 'blusas', example: true,
      image: 'assets/img/productos/blusa-gasa.jpg', tint: '#DED6D0',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 41000, promo: 15, order: 114,
      desc: 'Gasa blanca, liviana. Varios modelos de escote.'
    },
    {
      id: 'vestido-rojo-cinto', name: 'Vestido rojo con cinto', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-rojo-cinto.jpg', tint: '#D99E82',
      colors: ['rojo'], sizes: ['S', 'M', 'L'], price: 47000, order: 115,
      badge: 'Últimas unidades', badgeDark: true,
      desc: 'Rojo estampado, cuello en V, cinto y falda con vuelo.'
    },
    {
      id: 'cinto-cuero', name: 'Cinto de cuero', cat: 'accesorios', example: true,
      image: 'assets/img/productos/cinto-cuero.jpg', tint: '#E8E4E3',
      colors: ['marron'], sizes: ['85', '90', '95', '100'], sizesLabel: 'Del 85 al 100', price: 16000, order: 116,
      desc: 'Cuero marrón con hebilla metálica.'
    },
    {
      id: 'vestido-gris-hombros', name: 'Vestido gris holgado', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-gris-hombros.jpg', tint: '#7E9597',
      colors: ['gris'], sizes: ['S', 'M', 'L'], price: 42000, order: 117,
      desc: 'Gris, suelto, con mangas cortas y hombros caídos.'
    },
    {
      id: 'mochila-blanca', name: 'Mochila de cuero blanca', cat: 'accesorios', example: true,
      image: 'assets/img/productos/mochila-blanca.jpg', tint: '#A0A1A1',
      colors: ['blanco'], sizes: ['Talle único'], price: 42000, order: 118,
      desc: 'Cuero blanco, cierre de boquilla dorado y manija.'
    },
    {
      id: 'vestido-largo-celeste', name: 'Vestido largo celeste', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-largo-celeste.jpg', tint: '#C3C7C1',
      colors: ['celeste'], sizes: ['S', 'M', 'L'], price: 52000, promo: 30, order: 119,
      desc: 'Celeste, cruzado, con tajo y largo al piso.'
    },
    {
      id: 'stilettos-gamuza', name: 'Stilettos de gamuza', cat: 'accesorios', example: true,
      image: 'assets/img/productos/stilettos-gamuza.jpg', tint: '#D6CDC5',
      colors: ['azul'], sizes: ['35', '36', '37', '38', '39', '40'], sizesLabel: '35 al 40', price: 54000, order: 120,
      desc: 'Gamuza azul noche, punta fina y taco alto.'
    },
    {
      id: 'vestido-rayado', name: 'Vestido rayado', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-rayado.jpg', tint: '#A4998C',
      colors: ['mostaza', 'negro'], sizes: ['S', 'M', 'L'], price: 44000, order: 121,
      desc: 'Rayas mostaza, negras y blancas, cruzado y con lazo.'
    },
    {
      id: 'botinetas-gamuza', name: 'Botinetas de gamuza', cat: 'accesorios', example: true,
      image: 'assets/img/productos/botinetas-gamuza.jpg', tint: '#D2C6BD',
      colors: ['camel'], sizes: ['35', '36', '37', '38', '39', '40'], sizesLabel: '35 al 40', price: 58000, order: 122,
      desc: 'Gamuza camel, caña corta y taco bajo.'
    }
  ],

  /* Look semanal: x / y son la posición del punto sobre la foto (en %).
     Las fotos de los looks son de Unsplash, de muestra para la propuesta. */
  looks: [
    {
      id: 'look-rojo', week: 'Esta semana', tint: '#D9CFC4',
      image: 'assets/img/looks/rojo-palazzo.jpg', alt: 'Campera militar roja con top negro, pantalón palazzo blanco y un café para llevar, en la vereda',
      title: 'Rojo militar,', titleEm: 'con palazzo blanco',
      text: 'Campera militar roja y pantalón palazzo blanco, para un día de sol. Llevate el look completo o la prenda que más te guste.',
      items: [
        { id: 'campera-militar-roja', x: 63, y: 38 },
        { id: 'pantalon-palazzo-blanco', x: 53, y: 77 }
      ]
    },
    {
      id: 'look-tejido', week: 'Semana pasada', tint: '#E0D6CC',
      image: 'assets/img/looks/tejido-crudo.jpg', alt: 'Vestido tejido en crudo con una cartera croco marrón',
      title: 'Tejido crudo,', titleEm: 'con cartera croco',
      text: 'Vestido tejido en crudo y cartera croco marrón. Llevate el look completo o la prenda que más te guste.',
      items: [
        { id: 'vestido-tejido', x: 38, y: 24 },
        { id: 'cartera-croco', x: 56, y: 62 }
      ]
    },
    {
      id: 'look-jean', week: 'Hace dos semanas', tint: '#E3E1DD',
      image: 'assets/img/looks/jean-tejido.jpg', alt: 'Jean, cárdigan tejido en crudo y botitas sobre una sábana blanca',
      title: 'Jean y tejido,', titleEm: 'para las noches frescas',
      text: 'Jean de pierna ancha con un cárdigan tejido en crudo. Abrigado, sin pasar calor.',
      items: [
        { id: 'cardigan-tejido', x: 70, y: 24 },
        { id: 'jean', x: 30, y: 30 }
      ]
    },
    {
      id: 'look-flores', week: 'Hace tres semanas', tint: '#C9BEB9',
      image: 'assets/img/looks/flores-rosas.jpg', alt: 'Vestido rosa con volados y aros argolla, en un campo',
      title: 'Flores rosas', titleEm: 'para el fin de semana',
      text: 'Vestido floral con hombros descubiertos y aros argolla. Para un fin de semana al aire libre.',
      items: [
        { id: 'aros-argolla', x: 60, y: 30 },
        { id: 'vestido-floral', x: 44, y: 72 }
      ]
    }
  ],

  news: [
    {
      id: 'look-rojo', tag: 'Looks', date: '14 dic', image: 'assets/img/looks/rojo-palazzo.jpg',
      alt: 'Campera militar roja con top negro y pantalón palazzo blanco',
      title: 'Nuevo look de la semana',
      excerpt: 'Campera militar roja con palazzo blanco. Mirá cómo combinarlo.',
      body: ['Esta semana elegimos la campera militar roja, corta y con botones metálicos, con un pantalón palazzo blanco.', 'Las dos prendas llegaron al local en talles S, M y L. Podés llevarte el look completo o la prenda que más te guste.'],
      cta: { label: 'Ver el look', href: '#/look' }
    },
    {
      id: 'mesitas', tag: 'En el local', date: '12 dic', image: 'assets/img/vereda.jpg',
      alt: 'Vereda de Las Castillo con pérgola de madera y mesas al aire libre',
      title: 'Ya están las mesitas al aire libre',
      excerpt: 'Renovamos la vereda: pérgola de madera, luces y mesas para quedarse un rato más.',
      body: ['Renovamos la vereda: pérgola de madera, guirnaldas de luces y mesitas para disfrutar al aire libre.', 'Ahora podés tomar un café afuera después de probarte algo, o simplemente venir a merendar.'],
      cta: { label: 'Ver la carta del café', href: '#/cafe' }
    },
    {
      id: 'jeans', tag: 'Ingresos', date: '11 dic', image: 'assets/img/productos/jean.jpg',
      alt: 'Dos jeans de pierna ancha en distintos lavados',
      title: 'Jeans del 38 al 50',
      excerpt: 'Llegaron los jeans de pierna ancha, en dos lavados.',
      body: ['Llegaron los jeans de pierna ancha, en dos lavados: uno más gastado y otro bien clarito.', 'Hay talles del 38 al 50. Pasá a probártelos o consultanos por WhatsApp.'],
      cta: { label: 'Ver el jean', href: '#/catalogo?cat=pantalones' }
    },
    {
      id: 'nuevo-look', tag: 'Looks', date: '9 dic', image: 'assets/img/looks/tejido-crudo.jpg',
      alt: 'Vestido tejido en crudo con una cartera croco marrón',
      title: 'Nuevo look de la semana',
      excerpt: 'Tejido crudo con cartera croco. Mirá cómo combinarlo.',
      body: ['Esta semana elegimos un vestido tejido en crudo con una cartera croco marrón.', 'Podés llevarte el look completo o la prenda que más te guste.'],
      cta: { label: 'Ver el look', href: '#/look?semana=1' }
    },
    {
      id: 'broderie', tag: 'Ingresos', date: '6 dic', image: 'assets/img/productos/camisa-broderie.jpg',
      alt: 'Dos camisas broderie en tono mostaza colgadas en percheros de madera',
      title: 'Llegaron las camisas broderie',
      excerpt: 'Broderie calado en mostaza, con volados en los hombros.',
      body: ['Llegaron las camisas broderie en tono mostaza: sin mangas, con volados en los hombros y cuello camisa.', 'Quedan lindas con un jean o con un pantalón claro.'],
      cta: { label: 'Ver camisas y blusas', href: '#/catalogo?cat=blusas' }
    },
    {
      id: 'nuevo-coffee-club', tag: 'Café', date: '3 dic', image: 'assets/img/novedades/croissants.jpg',
      alt: 'Bandeja de croissants recién horneados',
      title: 'Lo nuevo del Coffee Club',
      excerpt: 'Nuevos sabores, nuevos favoritos: almuerzos, croissants, roll de canela, chipá y el café pink Barbie.',
      body: ['Sumamos almuerzos a la carta: solomillo a la criolla, chow mien de carne, pastel de papas, pollo al verdeo y wrap de bondiola, con puré o papas rústicas.', 'Y en el bakery: croissant clásico y de jamón y queso, roll de canela, chipá y el café pink Barbie.'],
      cta: { label: 'Ver la carta', href: '#/cafe#carta' }
    },
    {
      id: 'accesorios', tag: 'Ingresos', date: '28 nov', image: 'assets/img/productos/aros-argolla.jpg',
      alt: 'Aros argolla dorados apoyados junto a un caracol',
      title: 'Accesorios dorados',
      excerpt: 'Argollas trenzadas, collares con perla y carteras para completar el look.',
      body: ['Sumamos accesorios dorados: argollas trenzadas y collares de cadena fina con perla.', 'Y una cartera croco marrón que combina con todo.'],
      cta: { label: 'Ver accesorios', href: '#/catalogo?cat=accesorios' }
    }
  ],

  newsTags: ['Todas', 'Ingresos', 'Looks', 'En el local', 'Café'],

  /* Carta de Las Castillo Coffee Club.
     Cada pestaña tiene grupos; cada producto lleva price (un precio)
     o prices (varios, con su etiqueta). tag: 'Nuevo' marca lo nuevo. */
  menuNote: '10% off pagando en efectivo',
  menu: [
    {
      id: 'cafeteria', label: 'Cafetería', groups: [
        {
          title: 'Coffee time!', note: 'Adicional leche de almendras $500.', items: [
            { name: 'Café chico', price: 3000 },
            { name: 'Café jarrito', desc: 'Cortado, lágrima o espresso.', price: 3500 },
            { name: 'Café doble', price: 4000 },
            { name: 'Café con leche', price: 4000 },
            { name: 'Lágrima doble', price: 4000 },
            { name: 'Café XL con leche', price: 5000 },
            { name: 'Cappuccino', price: 5000 },
            { name: 'Submarino', price: 4500 },
            { name: 'Chocolatada', price: 4000 },
            { name: 'Té o mate cocido', price: 3000 },
            { name: 'Té especial', price: 3500 },
            { name: 'Café pink Barbie', price: 8000, tag: 'Nuevo' }
          ]
        }
      ]
    },
    {
      id: 'frios', label: 'Fríos y bebidas', groups: [
        {
          title: 'Iced & shakes', items: [
            { name: 'Iced coffee', desc: 'Hielo, café y leche.', price: 5000 },
            { name: 'Iced mocaccino', desc: 'Hielo, café, leche y chocolatada.', price: 5000 },
            { name: 'Frappuccino', desc: 'Hielo, café, leche y crema.', price: 7000 }
          ]
        },
        {
          title: 'Frescos & naturales', items: [
            { name: 'Exprimido de naranja', price: 5000 },
            { name: 'Licuado de fruta', desc: 'Con agua o leche, a elección.', price: 6000 },
            { name: 'Limonada de menta y jengibre', prices: [{ label: 'Vaso', value: 4000 }, { label: 'Jarra', value: 8000 }] },
            { name: 'Jamaica ginger', prices: [{ label: 'Vaso', value: 4000 }, { label: 'Jarra', value: 8000 }] },
            { name: 'Bowl de frutas', desc: 'Yogurt casero, chía pudding, granola y frutas de estación.', price: 8000 }
          ]
        },
        {
          title: 'Bebidas', items: [
            { name: 'Agua con o sin gas', price: 3000 },
            { name: 'Lata de gaseosa común o light', desc: 'Pepsi, 7Up, Paso de los Toros o Mirinda.', price: 4000 },
            { name: 'Botella de gaseosa común o light', desc: 'Pepsi, 7Up, Paso de los Toros o Mirinda.', price: 4500 },
            { name: 'Gatorade', price: 4500 },
            { name: 'Energizantes', price: 6000 },
            { name: 'Agua saborizada H2O', desc: 'Pomelo, manzana, naranja o limoneto.', price: 3500 }
          ]
        }
      ]
    },
    {
      id: 'dulces', label: 'Dulces', groups: [
        {
          title: 'Sweet collection', items: [
            { name: 'Cookie Teddy', price: 3500 },
            { name: 'Cookies', desc: 'Red velvet, clásica chips, triple choco o toffee. Adicional Nutella $1.000.', prices: [{ label: '', value: 3500 }, { label: 'Mini', value: 1500 }] }
          ]
        },
        {
          title: 'Alfajores', items: [
            { name: 'Alfajor sablée', price: 1500 },
            { name: 'Alfajor de maicena', price: 2000 },
            { name: 'Alfacookie', price: 3000 }
          ]
        },
        {
          title: 'Cuadrados dulces', items: [
            { name: 'Brownie', price: 6000 },
            { name: 'Frutos rojos', price: 6000 }
          ]
        },
        {
          title: 'Cuchareables Snoopy', items: [
            { name: 'Nutella', price: 7000 },
            { name: 'Crema', price: 5000 }
          ]
        },
        {
          title: 'Pâtisserie', items: [
            { name: 'Panchito tiramisú', desc: 'Vainillas en café y mascarpone.', price: 8000 },
            { name: 'Marquise', desc: 'Torta húmeda de chocolate, dulce de leche y crema.', price: 8000 },
            { name: 'Vasca', desc: 'Torta cremosa a base de queso, con sabor parecido al flan.', price: 8000 },
            { name: 'Reina madre full mousse', desc: 'Base húmeda de chocolate, mousse de chocolate semiamargo y ralladura de naranja.', price: 8000 },
            { name: 'Key lime pie', desc: 'Base crocante de galletitas, crema de lima, leche condensada y crema chantilly.', price: 8000 },
            { name: 'Apple crumble', desc: 'Base de sablée, compota de manzana y crumble.', price: 8000 },
            { name: 'Chocotorta', desc: 'La clásica: dulce de leche, queso crema y chocolinas.', price: 8000 },
            { name: 'Lemon pie', desc: 'Base de sablée, crema de limón y merengue italiano.', price: 8000 },
            { name: 'Cheesecake', desc: 'Base de galletitas, crema de queso y mermelada de frutos rojos.', price: 8000 },
            { name: 'Tarta de frutilla', desc: 'Sablée, crema chantilly y frutillas.', price: 8000 }
          ]
        }
      ]
    },
    {
      id: 'bakery', label: 'Bakery y tostados', groups: [
        {
          title: 'Bakery', items: [
            { name: 'Medialunas clásicas', price: 2000 },
            { name: 'Medialuna con jamón y queso', price: 3500 },
            { name: 'Croissant clásico', price: 5000, tag: 'Nuevo' },
            { name: 'Croissant de jamón y queso', price: 9000, tag: 'Nuevo' },
            { name: 'Roll de canela', price: 4000, tag: 'Nuevo' },
            { name: 'Chipá', price: 1500, tag: 'Nuevo' }
          ]
        },
        {
          title: '¿Tostados ok?', items: [
            { name: 'Tostados de miga', prices: [{ label: 'x2', value: 5000 }, { label: 'x4', value: 7000 }] },
            { name: 'Tostado pan árabe jamón y queso', price: 7000 },
            { name: 'Tostado pan árabe jamón crudo y queso', price: 8500 },
            { name: 'Croque madame', desc: 'Tostado gratinado con huevo.', price: 8000 },
            { name: 'Avocado toast', desc: 'Tostada con queso crema, palta, cherrys y huevo.', price: 7000 },
            { name: 'Huevos revueltos', desc: 'Tostada, palta, huevos revueltos, cherrys, jamón cocido y queso crema.', price: 10000 },
            { name: 'Tostadas (x3) + dips', desc: 'Pan clásico, de molde o salvado, a elección. Con dips de queso y mermelada.', price: 5500 }
          ]
        }
      ]
    },
    {
      id: 'almuerzos', label: 'Almuerzos', groups: [
        {
          title: '¿Y si almorzamos?', note: 'Todos los sándwiches, tartas y wraps vienen con guarnición de mix de verdes o papas.', items: [
            { name: 'Ensalada Caesar', desc: 'Pollo, croutons, hebras de queso, aderezo Caesar y mix de hojas verdes. Adicional pollo $3.000.', price: 8000 },
            { name: 'Totalgreen by Agos', desc: 'Arroz, cabutia asada, rúcula, palta, cherrys, huevo duro, queso y vinagreta balsámica. Adicional pollo $3.000.', price: 10000 },
            { name: 'Sandwich de pollo', desc: 'Pan de molde, pollo, lechuga y guacamole.', price: 10000 },
            { name: 'Sandwich caprese', desc: 'Pan de molde, tomates deshidratados, rúcula, queso y albahaca.', price: 10000 },
            { name: 'Tarta de jamón y queso', price: 8000 },
            { name: 'Tarta de pollo', price: 8000 },
            { name: 'Wrap de pollo', price: 10000 },
            { name: 'Pizza muzza', price: 13000 },
            { name: 'Pizza especial', price: 14000 },
            { name: 'Porción de papas', price: 6000 }
          ]
        },
        {
          title: '¡Armá tu sandwich focaccia!', items: [
            { name: 'Focaccia A', desc: 'Jamón, queso, lechuga y tomate.', price: 12000 },
            { name: 'Focaccia B', desc: 'Crudo, queso y tomate.', price: 13000 },
            { name: 'Focaccia C · caprese', desc: 'Queso, rúcula, albahaca y tomates deshidratados.', price: 12000 }
          ]
        },
        {
          title: 'Lo nuevo del Coffee Club', note: 'Nuevos sabores, nuevos favoritos.', items: [
            { name: 'Solomillo a la criolla', price: 15000, tag: 'Nuevo' },
            { name: 'Chow mien de carne', price: 15000, tag: 'Nuevo' },
            { name: 'Pastel de papas', price: 15000, tag: 'Nuevo' },
            { name: 'Pollo al verdeo', price: 15000, tag: 'Nuevo' },
            { name: 'Wrap de bondiola', price: 14000, tag: 'Nuevo' }
          ]
        },
        {
          title: 'Acompañamientos', items: [
            { name: 'Porción de puré', desc: 'Batata, zapallo o papa.', price: 5000 },
            { name: 'Papas rústicas', price: 5000 }
          ]
        }
      ]
    },
    {
      id: 'sin-tacc', label: 'Sin TACC', groups: [
        {
          title: 'Dulces sin TACC', items: [
            { name: 'Alfacookie', price: 9000 },
            { name: 'Brownie con nuez', prices: [{ label: 'Cuadrado', value: 12500 }, { label: 'Mini', value: 8000 }] },
            { name: 'Carrot', prices: [{ label: 'Cuadrado', value: 12500 }, { label: 'Mini', value: 8000 }] },
            { name: 'Lemonie', prices: [{ label: 'Cuadrado', value: 12000 }, { label: 'Mini', value: 6000 }] },
            { name: 'Chocotorta', price: 14000 }
          ]
        },
        {
          title: 'Salados sin TACC', items: [
            { name: 'Tarta de calabaza y queso', desc: 'Individual.', price: 13800 },
            { name: 'Tarta de zapallitos', desc: 'Individual.', price: 13800 },
            { name: 'Tarta de jamón y queso', desc: 'Individual.', price: 13800 },
            { name: 'Tostado árabe de jamón y queso', price: 13800 },
            { name: 'Roll veggie', price: 15000 }
          ]
        }
      ]
    }
  ]
};
