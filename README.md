# Las Castillo · prototipo web

Prototipo interactivo de la página de Las Castillo, una tienda de ropa con café en Don Torcuato. Los estilos siguen el diseño de referencia: paleta crema y carbón con acento fucsia (`#CF1279`), **Cormorant Garamond** para los títulos y **Jost** para el texto.

## Cómo verlo

No necesita instalación ni compilación. Abrí `index.html` en el navegador o servilo con cualquier servidor estático, por ejemplo:

```bash
npx serve .
```

## Secciones

| Ruta | Qué tiene |
| --- | --- |
| `#/` | Portada: presentación y nuevos ingresos. El resto se abre desde el menú |
| `#/novedades` | Novedades con filtro por tema y detalle en ventana |
| `#/look` | Look semanal con puntos sobre la foto, lista de prendas y looks anteriores |
| `#/catalogo` | Catálogo con filtros por categoría y color, orden y ficha de cada prenda |
| `#/cafe` | Carta del café por secciones y formulario de reserva de mesa |
| `#/local` | Dirección, horarios, contacto y pasos para comprar |

En todas las páginas también se puede:

- Guardar prendas en **favoritos**. Quedan guardadas en el navegador y se ven en el panel del corazón.
- **Buscar** prendas por nombre, categoría o color.
- **Consultar por WhatsApp**. Abre el chat de la tienda (+54 9 11 7600-8972) con el mensaje ya escrito: la prenda, el talle elegido y el precio. También funciona con un look completo o con todos los favoritos. El número está en `js/data.js`, en `whatsappNumber`.

## Estructura

```
index.html        Estructura fija: barra de anuncio, encabezado, pie y ventanas
css/styles.css    Estilos y variables de diseño (colores, tipografías, radios)
js/data.js        Contenido: productos, looks, novedades, carta del café y datos del local
js/app.js         Rutas, vistas e interacciones
assets/img/       Fotos del local y del café
  productos/      Fotos de las prendas (cuadradas a 4:5)
  looks/          Fotos de los looks de la semana
  novedades/      Fotos que solo usan las novedades
```

## Qué es real y qué es de muestra

**Real**, de la tienda de WhatsApp de Las Castillo: las seis primeras prendas del catálogo, con su foto y su precio. Son la camisa militar, la camisa broderie, el vestido mangas estampado, la campera de encaje, la musculosa y el jean. También son reales las fotos del local y del café, la carta del Coffee Club y los datos del local: dirección, horarios y WhatsApp, sacados del perfil de empresa de WhatsApp.

**De muestra**, para presentar la propuesta: las otras 14 prendas, las fotos de los tres looks y la de los croissants de las novedades. En `js/data.js` esas prendas llevan `example: true`. Sus precios son de referencia, en el mismo rango que los reales. Las fechas de las novedades también son de ejemplo. Las fotos son de [Unsplash](https://unsplash.com/license), que permite usarlas gratis y sin atribución:

| Archivo | Foto original |
| --- | --- |
| `productos/blusa-bordada.jpg` | `images.unsplash.com/photo-1564257631407-4deb1f99d992` |
| `productos/camisa-estampada.jpg` | `images.unsplash.com/photo-1520006403909-838d6b92c22e` |
| `productos/remera-basica.jpg` | `images.unsplash.com/photo-1523381210434-271e8be1f52b` |
| `productos/camisa-blanca.jpg` | `images.unsplash.com/photo-1603252109303-2751441dd157` |
| `productos/poncho-tejido.jpg` | `images.unsplash.com/photo-1434389677669-e08b4cac3105` |
| `productos/campera-bomber.jpg` | `images.unsplash.com/photo-1591047139829-d91aecb6caea` |
| `productos/pantalon-cargo.jpg` | `images.unsplash.com/photo-1594633312681-425c7b97ccd1` |
| `productos/vestido-largo.jpg` | `images.unsplash.com/photo-1605763240000-7e93b172d754` |
| `productos/vestido-floral.jpg`, `looks/flores-rosas.jpg` | `images.unsplash.com/photo-1581044777550-4cfa60707c03` |
| `productos/vestido-tejido.jpg`, `productos/cartera-croco.jpg`, `looks/tejido-crudo.jpg` | `images.unsplash.com/photo-1594633313593-bab3825d0caf` |
| `productos/cardigan-tejido.jpg`, `looks/jean-tejido.jpg` | `images.unsplash.com/photo-1516762689617-e1cffcef479d` |
| `productos/collar-perla.jpg` | `images.unsplash.com/photo-1611085583191-a3b181a88401` |
| `productos/aros-argolla.jpg` | `images.unsplash.com/photo-1617038220319-276d3cfab638` |
| `novedades/croissants.jpg` | `images.unsplash.com/photo-1530610476181-d83430b64dcd` |

Para cambiar una prenda de muestra por una real, reemplazá su foto en `assets/img/productos/` y actualizá su nombre, precio, talles y descripción en `js/data.js`. Después sacale el `example: true`.

## Para completar

- Los horarios del café: siguen como `[Días y horarios del café]` en `js/data.js`.
- Los talles de las seis prendas reales: por ahora dicen «Consultá talles», salvo el jean, que va del 38 al 50.
- La reserva de mesa todavía no se envía a ningún lado. Para conectarla hace falta saber a qué número de WhatsApp tienen que llegar las reservas del café.
