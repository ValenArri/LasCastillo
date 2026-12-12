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
    instagram: '@lascastillooficial',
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
      body: ['En Las Castillo la ropa y el café van juntos: pasá a probarte y quedate a merendar en nuestras mesas de mármol.', 'Café de especialidad, pastelería y opciones saladas para acompañar.'],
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
      id: 'pasteleria', tag: 'Café', date: '[fecha]', tint: '#F2E5C9', icon: 'taza',
      title: 'Nueva pastelería en la carta',
      excerpt: 'Tartas, budines y opciones saladas para acompañar el café.',
      body: ['Renovamos la pastelería del café con tartas, budines y opciones saladas.', 'Consultá en el local cuáles hay cada día.'],
      cta: { label: 'Ver la carta', href: '#/cafe' }
    }
  ],

  newsTags: ['Todas', 'Ingresos', 'Looks', 'En el local', 'Café'],

  /* Carta del café: precios a completar. */
  menu: [
    {
      id: 'cafeteria', label: 'Cafetería', items: [
        { name: 'Espresso', desc: 'Simple o doble.' },
        { name: 'Cortado', desc: 'Espresso con un toque de leche.' },
        { name: 'Café con leche', desc: 'En taza grande.' },
        { name: 'Flat white', desc: 'Doble espresso y leche texturizada.', tag: 'Favorito' },
        { name: 'Latte', desc: 'Suave y cremoso, con latte art.' },
        { name: 'Submarino', desc: 'Leche caliente con barra de chocolate.' }
      ]
    },
    {
      id: 'pasteleria', label: 'Pastelería', items: [
        { name: 'Tarta de limón', desc: 'Con merengue italiano.', tag: 'Favorito' },
        { name: 'Medialunas', desc: 'De manteca, por unidad.' },
        { name: 'Budín de limón', desc: 'Porción, con glaseado.' },
        { name: 'Alfajor de maicena', desc: 'Con dulce de leche y coco.' },
        { name: 'Cookie', desc: 'Con chips de chocolate.' }
      ]
    },
    {
      id: 'salado', label: 'Salado', items: [
        { name: 'Tostada con palta y huevo', desc: 'Pan de masa madre, palta, huevo y tomates.', tag: 'Favorito' },
        { name: 'Tostado de jamón y queso', desc: 'En pan de miga.' },
        { name: 'Croissant relleno', desc: 'Jamón crudo, queso y rúcula.' },
        { name: 'Yogur con granola', desc: 'Con frutas de estación y miel.' }
      ]
    },
    {
      id: 'frios', label: 'Bebidas frías', items: [
        { name: 'Iced latte', desc: 'Espresso, leche y hielo.' },
        { name: 'Limonada', desc: 'Con menta y jengibre.' },
        { name: 'Jugo de naranja', desc: 'Exprimido en el momento.' },
        { name: 'Agua', desc: 'Con o sin gas.' }
      ]
    }
  ]
};
