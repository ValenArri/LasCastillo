/* ==========================================================================
   Datos del prototipo.
   Todo lo que está entre [corchetes] es un dato a completar por el comercio.
   ========================================================================== */

window.LC = {
  store: {
    name: 'Las Castillo',
    tagline: 'Looks y café en Don Torcuato',
    address: '[Dirección], Don Torcuato',
    hours: '[Días y horarios de atención]',
    cafeHours: '[Días y horarios del café]',
    instagram: '@lascastillo.oficial',
    instagramUrl: 'https://www.instagram.com/lascastillo.oficial/',
    cafeInstagram: '@lascastillocoffeeclub',
    cafeInstagramUrl: 'https://www.instagram.com/lascastillocoffeeclub/',
    whatsapp: '[WhatsApp]'
  },

  categories: [
    { id: 'todo', label: 'Todo' },
    { id: 'remeras', label: 'Remeras' },
    { id: 'blusas', label: 'Blusas y camisas' },
    { id: 'pantalones', label: 'Pantalones' },
    { id: 'vestidos', label: 'Vestidos' },
    { id: 'accesorios', label: 'Accesorios' }
  ],

  colors: [
    { id: 'coral', label: 'Coral', hex: '#E3876A' },
    { id: 'mostaza', label: 'Mostaza', hex: '#D6A23E' },
    { id: 'rosa', label: 'Rosa', hex: '#E89AB6' },
    { id: 'verde', label: 'Verde', hex: '#8AA578' },
    { id: 'celeste', label: 'Celeste', hex: '#93BDD3' },
    { id: 'blanco', label: 'Blanco', hex: '#FFFFFF' },
    { id: 'negro', label: 'Negro', hex: '#1F1C1A' }
  ],

  products: [
    {
      id: 'remera-estampada', name: 'Remera estampada', cat: 'remeras', icon: 'remera',
      colors: ['coral'], sizes: ['S', 'M', 'L'], tint: '#F0D5C7',
      badge: 'Nuevo', isNew: true, order: 1,
      desc: 'Algodón suave con estampa colorida. Queda linda sola o con un pantalón blanco.'
    },
    {
      id: 'blusa-bordada', name: 'Blusa bordada', cat: 'blusas', icon: 'camisa',
      colors: ['blanco'], sizes: ['Único'], sizesLabel: 'Talle único', tint: '#ECE6DC',
      badge: 'Nuevo', isNew: true, order: 2,
      desc: 'Blanca, liviana y con encaje. Para el día a día o para una salida.'
    },
    {
      id: 'pantalon-rayado', name: 'Pantalón rayado', cat: 'pantalones', icon: 'pantalon',
      colors: ['negro', 'blanco'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', tint: '#DEDAD4',
      badge: 'Últimas unidades', badgeDark: true, order: 3,
      desc: 'Rayas clásicas en blanco y negro, tiro alto y calce cómodo.'
    },
    {
      id: 'wide-leg-blanco', name: 'Pantalón wide leg blanco', cat: 'pantalones', icon: 'pantalon',
      colors: ['blanco'], sizes: ['36', '38', '40', '42', '44'], sizesLabel: '36 al 44', tint: '#F2E5C9',
      order: 4,
      desc: 'Pierna ancha y caída fluida. La base de muchos looks de la temporada.'
    },
    {
      id: 'collar-cuentas', name: 'Collar de cuentas', cat: 'accesorios', icon: 'collar',
      colors: ['rosa', 'coral'], sizes: ['Único'], sizesLabel: 'Fucsia · coral · naranja', tint: '#F3D3DF',
      order: 5,
      desc: 'Cuentas en fucsia, coral y naranja para sumarle color a cualquier look.'
    },
    {
      id: 'camisa-cuadros', name: 'Camisa a cuadros', cat: 'blusas', icon: 'camisa',
      colors: ['celeste'], sizes: ['S', 'M', 'L', 'XL'], tint: '#DCE3E9',
      order: 6,
      desc: 'Cuadros en celeste y blanco. Abierta sobre una remera o anudada a la cintura.'
    },
    {
      id: 'vestido-estampado', name: 'Vestido estampado', cat: 'vestidos', icon: 'vestido',
      colors: ['mostaza'], sizes: ['S', 'M', 'L'], tint: '#F2DCC0',
      badge: 'Nuevo', isNew: true, order: 7,
      desc: 'Estampa en tonos cálidos y largo midi. Fresco para los días de calor.'
    },
    {
      id: 'pulseras-tejidas', name: 'Pulseras tejidas', cat: 'accesorios', icon: 'pulsera',
      colors: ['verde', 'coral'], sizes: ['Único'], sizesLabel: 'Set de 3', tint: '#E6DDD2',
      order: 8,
      desc: 'Set de tres pulseras tejidas a mano, para usar juntas o separadas.'
    },
    {
      id: 'remera-basica-verde', name: 'Remera básica', cat: 'remeras', icon: 'remera',
      colors: ['verde'], sizes: ['S', 'M', 'L', 'XL'], tint: '#DDE5D3',
      order: 9,
      desc: 'Lisa, en verde suave. La que combina con todo.'
    },
    {
      id: 'vestido-lino', name: 'Vestido de lino', cat: 'vestidos', icon: 'vestido',
      colors: ['celeste'], sizes: ['S', 'M', 'L'], tint: '#DCE6EC',
      badge: 'Nuevo', isNew: true, order: 10,
      desc: 'Lino celeste con breteles finos. Liviano y fácil de llevar.'
    },
    {
      id: 'camisa-gasa', name: 'Camisa de gasa', cat: 'blusas', icon: 'camisa',
      colors: ['rosa'], sizes: ['S', 'M', 'L'], tint: '#F3DCE4',
      order: 11,
      desc: 'Gasa rosa, semitransparente y con mangas amplias.'
    },
    {
      id: 'cartera-crema', name: 'Cartera crema', cat: 'accesorios', icon: 'cartera',
      colors: ['blanco'], sizes: ['Único'], sizesLabel: 'Talle único', tint: '#EFE7DA',
      order: 12,
      desc: 'Cartera chica en tono crema con cierre dorado.'
    }
  ],

  /* Look semanal: x / y son la posición del punto sobre la foto (en %). */
  looks: [
    {
      id: 'look-blanco', week: 'Esta semana', tint: '#E2D7CA',
      title: 'Blanco total,', titleEm: 'con un toque de color',
      text: 'Remera estampada, wide leg blanco y collar de cuentas. Llevate el look completo o la prenda que más te guste.',
      items: [
        { id: 'collar-cuentas', x: 50, y: 22 },
        { id: 'remera-estampada', x: 36, y: 38 },
        { id: 'wide-leg-blanco', x: 56, y: 70 }
      ]
    },
    {
      id: 'look-rayas', week: 'Semana pasada', tint: '#DEDAD4',
      title: 'Rayas clásicas,', titleEm: 'pulseras de color',
      text: 'Blusa bordada con pantalón rayado. Las pulseras tejidas le dan el toque de color.',
      items: [
        { id: 'blusa-bordada', x: 46, y: 32 },
        { id: 'pulseras-tejidas', x: 26, y: 52 },
        { id: 'pantalon-rayado', x: 54, y: 72 }
      ]
    },
    {
      id: 'look-vestido', week: 'Hace dos semanas', tint: '#F2DCC0',
      title: 'Estampado', titleEm: 'para el fin de semana',
      text: 'Vestido estampado en tonos cálidos y una cartera crema. Simple, cómodo y listo para merendar en el café.',
      items: [
        { id: 'vestido-estampado', x: 36, y: 66 },
        { id: 'cartera-crema', x: 72, y: 44 }
      ]
    }
  ],

  news: [
    {
      id: 'blusas-bordadas', tag: 'Ingresos', date: '[fecha]', tint: '#ECE6DC', icon: 'camisa',
      title: 'Llegaron las blusas bordadas',
      excerpt: 'Blancas, livianas y con encaje. Ya están en el catálogo.',
      body: ['Llegaron las blusas bordadas que tanto nos pidieron: blancas, livianas y con detalles de encaje.', 'Son talle único y combinan con todo, desde un wide leg hasta un jean. Pasá a probártelas.'],
      cta: { label: 'Ver blusas y camisas', href: '#/catalogo?cat=blusas' }
    },
    {
      id: 'mesitas', tag: 'En el local', date: '[fecha]', image: 'assets/img/vereda.jpg',
      alt: 'Vereda de Las Castillo con pérgola de madera y mesas al aire libre',
      title: 'Ya están las mesitas al aire libre',
      excerpt: 'Renovamos la vereda: pérgola de madera, luces y mesas para quedarse un rato más.',
      body: ['Renovamos la vereda: pérgola de madera, guirnaldas de luces y mesitas para disfrutar al aire libre.', 'Ahora podés tomar un café afuera después de probarte algo, o simplemente venir a merendar.'],
      cta: { label: 'Ver la carta del café', href: '#/cafe' }
    },
    {
      id: 'looks-y-cafe', tag: 'Café', date: '[fecha]', image: 'assets/img/cafe-mesa.jpg',
      alt: 'Mesa de mármol con cafés, tarta de limón y tostada con palta',
      title: 'Looks y café',
      excerpt: 'Pasá a probarte y quedate a merendar en nuestras mesas de mármol.',
      body: ['En Las Castillo la ropa y el café van juntos: pasá a probarte y quedate a merendar en nuestras mesas de mármol.', 'Café, pastelería, tostados y almuerzos en Las Castillo Coffee Club.'],
      cta: { label: 'Reservá tu mesa', href: '#/cafe#reservar' }
    },
    {
      id: 'nuevo-look', tag: 'Looks', date: '[fecha]', tint: '#E2D7CA', icon: 'remera',
      title: 'Nuevo look de la semana',
      excerpt: 'Blanco total con un toque de color. Mirá cómo combinarlo.',
      body: ['Esta semana elegimos un look en blanco total con un toque de color: remera estampada, wide leg blanco y collar de cuentas.', 'Podés llevarte el look completo o la prenda que más te guste.'],
      cta: { label: 'Ver el look', href: '#/look' }
    },
    {
      id: 'accesorios', tag: 'Ingresos', date: '[fecha]', tint: '#F3D3DF', icon: 'collar',
      title: 'Accesorios de colores',
      excerpt: 'Collares de cuentas y pulseras tejidas para sumarle color a cualquier look.',
      body: ['Sumamos collares de cuentas y pulseras tejidas en fucsia, coral, naranja y verde.', 'Son ideales para darle color a un look neutro.'],
      cta: { label: 'Ver accesorios', href: '#/catalogo?cat=accesorios' }
    },
    {
      id: 'nuevo-coffee-club', tag: 'Café', date: '[fecha]', tint: '#F2E5C9', icon: 'taza',
      title: 'Lo nuevo del Coffee Club',
      excerpt: 'Nuevos sabores, nuevos favoritos: almuerzos, croissants, roll de canela, chipá y el café pink Barbie.',
      body: ['Sumamos almuerzos a la carta: solomillo a la criolla, chow mien de carne, pastel de papas, pollo al verdeo y wrap de bondiola, con puré o papas rústicas.', 'Y en el bakery: croissant clásico y de jamón y queso, roll de canela, chipá y el café pink Barbie.'],
      cta: { label: 'Ver la carta', href: '#/cafe#carta' }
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
