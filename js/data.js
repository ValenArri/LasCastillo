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
    cafeHours: '[Días y horarios del café]',
    instagram: '@lascastillo.oficial',
    instagramUrl: 'https://www.instagram.com/lascastillo.oficial/',
    cafeInstagram: '@lascastillocoffeeclub',
    cafeInstagramUrl: 'https://www.instagram.com/lascastillocoffeeclub/',
    whatsapp: '+54 9 11 7600-8972',
    /* Número para los enlaces wa.me: sin +, espacios ni guiones */
    whatsappNumber: '5491176008972'
  },

  categories: [
    { id: 'todo', label: 'Todo' },
    { id: 'blusas', label: 'Camisas y blusas' },
    { id: 'remeras', label: 'Remeras y musculosas' },
    { id: 'vestidos', label: 'Vestidos' },
    { id: 'pantalones', label: 'Pantalones' },
    { id: 'camperas', label: 'Camperas y abrigos' },
    { id: 'accesorios', label: 'Accesorios' }
  ],

  colors: [
    { id: 'blanco', label: 'Blanco y crudo', hex: '#FFFFFF' },
    { id: 'mostaza', label: 'Mostaza', hex: '#D6A23E' },
    { id: 'terracota', label: 'Terracota', hex: '#B65A40' },
    { id: 'rosa', label: 'Rosa', hex: '#E3A9AE' },
    { id: 'verde', label: 'Verde', hex: '#7D8A5E' },
    { id: 'marron', label: 'Marrón', hex: '#7A5238' },
    { id: 'celeste', label: 'Celeste', hex: '#A9C3D6' },
    { id: 'gris', label: 'Gris', hex: '#A9A6A0' },
    { id: 'negro', label: 'Negro', hex: '#1F1C1A' },
    { id: 'dorado', label: 'Dorado', hex: '#C9A15A' }
  ],

  /* Prendas.
     Las seis primeras son reales: fotos y precios de la tienda de WhatsApp de Las Castillo.
     Las que llevan example: true son de muestra para la propuesta: fotos de Unsplash
     (licencia libre) y precios de referencia. Se reemplazan por prendas reales.
     Sin sizes (lista vacía) se muestra sizesLabel y la consulta va sin talle. */
  products: [
    {
      id: 'camisa-militar', name: 'Camisa militar', cat: 'blusas',
      image: 'assets/img/productos/camisa-militar.jpg', tint: '#C1B7A9',
      colors: ['verde', 'marron'], sizes: [], sizesLabel: 'Consultá talles', price: 35000,
      badge: 'Nuevo', isNew: true, order: 1,
      desc: 'Estampa camuflada, cuello camisa y botones. Viene en verde y en marrón.'
    },
    {
      id: 'camisa-broderie', name: 'Camisa broderie', cat: 'blusas',
      image: 'assets/img/productos/camisa-broderie.jpg', tint: '#C4B8AB',
      colors: ['mostaza'], sizes: [], sizesLabel: 'Consultá talles', price: 35000,
      badge: 'Nuevo', isNew: true, order: 2,
      desc: 'Broderie calado en tono mostaza, sin mangas, con volados en los hombros y cuello camisa.'
    },
    {
      id: 'vestido-mangas-estampado', name: 'Vestido mangas estampado', cat: 'vestidos',
      image: 'assets/img/productos/vestido-mangas-estampado.jpg', tint: '#B3AFB1',
      colors: ['terracota', 'negro'], sizes: [], sizesLabel: 'Consultá talles', price: 35000,
      badge: 'Nuevo', isNew: true, order: 3,
      desc: 'Suelto, con mangas cortas y estampa paisley. Viene en terracota y en negro.'
    },
    {
      id: 'campera-encaje', name: 'Campera de encaje', cat: 'camperas',
      image: 'assets/img/productos/campera-encaje.jpg', tint: '#BFBAB9',
      colors: ['blanco'], sizes: [], sizesLabel: 'Consultá talles', price: 50000,
      badge: 'Nuevo', isNew: true, order: 4,
      desc: 'Encaje blanco con cierre, cuello alto y puños elastizados. Liviana, para las noches de verano.'
    },
    {
      id: 'musculosa', name: 'Musculosa', cat: 'remeras',
      image: 'assets/img/productos/musculosa.jpg', tint: '#C4B8AA',
      colors: ['gris', 'celeste'], sizes: [], sizesLabel: 'Consultá talles', price: 30000,
      badge: 'Nuevo', isNew: true, order: 5,
      desc: 'Cuello fruncido con elástico. Viene lisa y a rayas finas, en tonos claros.'
    },
    {
      id: 'jean', name: 'Jean', cat: 'pantalones',
      image: 'assets/img/productos/jean.jpg', tint: '#CCC6BF',
      colors: ['celeste'], sizes: ['38', '40', '42', '44', '46', '48', '50'], sizesLabel: '38 al 50', price: 35000,
      badge: 'Nuevo', isNew: true, order: 6,
      desc: 'Pierna ancha, en dos lavados. Talles del 38 al 50.'
    },
    {
      id: 'blusa-bordada', name: 'Blusa bordada', cat: 'blusas', example: true,
      image: 'assets/img/productos/blusa-bordada.jpg', tint: '#C8C5BF',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 32000, order: 7,
      desc: 'Blanca, con flores bordadas y botones. Se puede anudar a la cintura.'
    },
    {
      id: 'vestido-tejido', name: 'Vestido tejido', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-tejido.jpg', tint: '#E0D6CC',
      colors: ['blanco'], sizes: ['S', 'M', 'L'], price: 44000, order: 8,
      desc: 'Tejido calado en crudo, sin mangas y al cuerpo.'
    },
    {
      id: 'campera-bomber', name: 'Campera bomber', cat: 'camperas', example: true,
      image: 'assets/img/productos/campera-bomber.jpg', tint: '#D9C8C0',
      colors: ['terracota'], sizes: ['S', 'M', 'L'], price: 48000, order: 9,
      desc: 'Liviana, en terracota, con cierre y puños elastizados.'
    },
    {
      id: 'aros-argolla', name: 'Aros argolla', cat: 'accesorios', example: true,
      image: 'assets/img/productos/aros-argolla.jpg', tint: '#BDB9B4',
      colors: ['dorado'], sizes: [], sizesLabel: 'Dorados', price: 12000, order: 10,
      desc: 'Argollas doradas con textura trenzada. Para todos los días.'
    },
    {
      id: 'vestido-largo', name: 'Vestido largo bordado', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-largo.jpg', tint: '#ECDCCA',
      colors: ['mostaza'], sizes: ['S', 'M', 'L'], price: 45000, order: 11,
      desc: 'Mostaza, con flores bordadas en rosa y largo hasta los tobillos.'
    },
    {
      id: 'camisa-estampada', name: 'Camisa estampada', cat: 'blusas', example: true,
      image: 'assets/img/productos/camisa-estampada.jpg', tint: '#BFAFA3',
      colors: ['terracota', 'negro'], sizes: ['S', 'M', 'L'], price: 33000, order: 12,
      desc: 'Estampas en terracota, crema y negro, en una tela liviana y fluida.'
    },
    {
      id: 'poncho-tejido', name: 'Poncho tejido', cat: 'camperas', example: true,
      image: 'assets/img/productos/poncho-tejido.jpg', tint: '#E3DFD8',
      colors: ['blanco'], sizes: [], sizesLabel: 'Talle único', price: 38000,
      badge: 'Últimas unidades', badgeDark: true, order: 13,
      desc: 'Tejido calado en crudo, con escote en V y flecos.'
    },
    {
      id: 'cartera-croco', name: 'Cartera croco', cat: 'accesorios', example: true,
      image: 'assets/img/productos/cartera-croco.jpg', tint: '#D6C9BF',
      colors: ['marron'], sizes: [], sizesLabel: 'Con correa larga', price: 39000, order: 14,
      desc: 'Marrón, con textura croco, tapa con cierre metálico y correa larga.'
    },
    {
      id: 'remera-basica', name: 'Remera básica', cat: 'remeras', example: true,
      image: 'assets/img/productos/remera-basica.jpg', tint: '#B8B9B2',
      colors: ['verde'], sizes: ['S', 'M', 'L', 'XL'], price: 18000, order: 15,
      desc: 'Lisa, en verde grisáceo. La que combina con todo.'
    },
    {
      id: 'vestido-floral', name: 'Vestido floral', cat: 'vestidos', example: true,
      image: 'assets/img/productos/vestido-floral.jpg', tint: '#C8BAB4',
      colors: ['rosa'], sizes: ['S', 'M', 'L'], price: 42000, order: 16,
      desc: 'Rosa con lunares, hombros descubiertos y mangas abullonadas con volados.'
    },
    {
      id: 'pantalon-cargo', name: 'Pantalón cargo', cat: 'pantalones', example: true,
      image: 'assets/img/productos/pantalon-cargo.jpg', tint: '#EFE6E1',
      colors: ['rosa'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', price: 36000, order: 17,
      desc: 'Rosa viejo, tiro alto, bolsillos al frente y puños en los tobillos.'
    },
    {
      id: 'camisa-blanca', name: 'Camisa blanca', cat: 'blusas', example: true,
      image: 'assets/img/productos/camisa-blanca.jpg', tint: '#E0D3C3',
      colors: ['blanco'], sizes: ['S', 'M', 'L', 'XL'], price: 34000, order: 18,
      desc: 'Clásica, con cuello y puños. Abierta sobre una musculosa o cerrada con un jean.'
    },
    {
      id: 'cardigan-tejido', name: 'Cárdigan tejido', cat: 'camperas', example: true,
      image: 'assets/img/productos/cardigan-tejido.jpg', tint: '#EBE8E4',
      colors: ['blanco'], sizes: [], sizesLabel: 'Talle único', price: 40000, order: 19,
      desc: 'Tejido acanalado en crudo, con pintitas de color. Abrigo liviano para las noches frescas.'
    },
    {
      id: 'collar-perla', name: 'Collar con perla', cat: 'accesorios', example: true,
      image: 'assets/img/productos/collar-perla.jpg', tint: '#D6C9BE',
      colors: ['dorado'], sizes: [], sizesLabel: 'Cadena dorada', price: 15000, order: 20,
      desc: 'Cadena fina dorada con una perla. Para usar solo o con otros collares.'
    }
  ],

  /* Look semanal: x / y son la posición del punto sobre la foto (en %).
     Las fotos de los looks son de Unsplash, de muestra para la propuesta. */
  looks: [
    {
      id: 'look-tejido', week: 'Esta semana', tint: '#E0D6CC',
      image: 'assets/img/looks/tejido-crudo.jpg', alt: 'Vestido tejido en crudo con una cartera croco marrón',
      title: 'Tejido crudo,', titleEm: 'con cartera croco',
      text: 'Vestido tejido en crudo y cartera croco marrón. Llevate el look completo o la prenda que más te guste.',
      items: [
        { id: 'vestido-tejido', x: 38, y: 24 },
        { id: 'cartera-croco', x: 56, y: 62 }
      ]
    },
    {
      id: 'look-jean', week: 'Semana pasada', tint: '#E3E1DD',
      image: 'assets/img/looks/jean-tejido.jpg', alt: 'Jean, cárdigan tejido en crudo y botitas sobre una sábana blanca',
      title: 'Jean y tejido,', titleEm: 'para las noches frescas',
      text: 'Jean de pierna ancha con un cárdigan tejido en crudo. Abrigado, sin pasar calor.',
      items: [
        { id: 'cardigan-tejido', x: 70, y: 24 },
        { id: 'jean', x: 30, y: 30 }
      ]
    },
    {
      id: 'look-flores', week: 'Hace dos semanas', tint: '#C9BEB9',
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
      cta: { label: 'Ver el look', href: '#/look' }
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
