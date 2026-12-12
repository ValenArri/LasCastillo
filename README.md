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
- **Consultar por WhatsApp**. En el prototipo solo aparece un aviso con el mensaje que se enviaría.

## Estructura

```
index.html        Estructura fija: barra de anuncio, encabezado, pie y ventanas
css/styles.css    Estilos y variables de diseño (colores, tipografías, radios)
js/data.js        Contenido: productos, looks, novedades, carta del café y datos del local
js/app.js         Rutas, vistas e interacciones
assets/img/       Fotos del local
```

## Para completar

Todo lo que aparece entre `[corchetes]` es un dato que falta: precios de la ropa, dirección, horarios, número de WhatsApp y fechas de las novedades. La carta del café ya tiene los productos y precios reales del Coffee Club. Está todo en `js/data.js`. Los recuadros de color con un dibujo marcan dónde van las fotos de las prendas y de los looks.
