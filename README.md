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
| `#/catalogo` | Catálogo de 122 prendas con buscador y filtros por categoría, color y promociones, que se aplican mientras elegís. Se ordena por novedad, precio o nombre, y cada prenda tiene su ficha. Se muestran de a 24, con un botón «Ver más prendas» |
| `#/cafe` | Carta del café por secciones y reserva de mesa, que se envía por WhatsApp. Se reserva desde 6 personas; para hoy solo aparecen los horarios que todavía no pasaron |
| `#/local` | Dirección, horarios, contacto, mapa y pasos para comprar |

En todas las páginas también se puede:

- Guardar prendas en **favoritos** con su talle. Al tocar el corazón de una prenda, primero pregunta el talle. Las prendas cuya foto muestra el mismo modelo en varios colores piden además el color. Si hay un solo talle («Talle único») o un solo color, se muestra como opción ya marcada y no se puede desmarcar. Los accesorios sin talle (carteras, aros, collares, anteojos…) no muestran talle en ningún lado. El talle y el color se pueden cambiar desde el panel del corazón, y todo queda guardado en el navegador.
- **Consultar por WhatsApp**. Las prendas no tienen un botón de consulta propio: se guardan en favoritos y desde ahí se consulta por todas juntas. Abre el chat de la tienda (+54 9 11 7600-8972) con el mensaje ya escrito: el detalle de cada prenda (color, talle y precio) y el total. Del look de la semana, «Guardar el look» suma sus prendas a favoritos. En el celular y la tablet, «Escribinos» está dentro del menú. El número está en `js/data.js`, en `whatsappNumber`.
- **Compartir una prenda**. Cada prenda tiene su propio link, por ejemplo `#/catalogo?prenda=jean`, que abre el catálogo con su ficha. El botón Compartir de la ficha lo manda por las apps del celular, o lo copia en la compu. Las novedades y los looks anteriores también tienen link propio.
- **Demo Navidad**. El botón de arriba a la derecha decora la página para las fiestas, para mostrar que se puede adaptar a cada época del año: barra bordó con «Esta Navidad, regalá moda», fondo de mármol suave en un crema más cálido, cada prenda en un recuadro crema liso, guirnalda con moño bajo el encabezado en todas las páginas, árbol, bolas y regalos a los costados del inicio (en el celular, los regalos al pie de la foto), bolas que cuelgan junto al título del catálogo y de novedades, fotos con marco blanco, moños de regalo en las fotos del look, del local y de las reservas, regalos al pie de la foto del café, moño en las líneas divisorias, brillos dorados y nieve. Se saca con el mismo botón y no queda guardado. Los adornos salen de la imagen de referencia que pasó la tienda, sin el fondo, y están en `assets/img/navidad/`, junto con el mármol (`marmol.svg`, dibujado aparte); los estilos, en `css/styles.css`, en la parte «Demo de temporada».
- **Volver con Atrás**. La ficha, una novedad, la elección de talle y color y los favoritos se cierran con el botón Atrás del celular, sin salir de la página.

## Buscador, filtros y promociones

El buscador está en el catálogo, junto a los filtros: busca por nombre, categoría y color, y cada palabra suma (`vestido rojo` trae los vestidos rojos). No importa el género ni el plural (`roja` encuentra lo rojo, `jeans` lo de jean) y entiende algunas palabras que no están en los nombres: `zapatos`, `botas` y `calzado` traen el calzado, `lentes` los anteojos y `falda` las polleras. Se agregan en `js/app.js`, en `SEARCH_EXTRA`. Se combina con la categoría, el color y el botón **Promociones**, y el catálogo se actualiza mientras escribís o elegís. Los filtros quedan en el link, por ejemplo `#/catalogo?cat=vestidos&color=rojo&promo=1&q=largo`.

Para poner una prenda en promoción, sumale `promo: 20` en `js/data.js` (20 es el porcentaje de descuento). Aparece con la burbuja azul «Promo −20%», el precio con descuento y el anterior tachado. El orden por precio usa el precio con descuento.

En el celular el catálogo se ve de a dos columnas y los filtros van en una fila que se desliza de costado.

## Estructura

```
index.html        Estructura fija: barra de anuncio, encabezado, pie y ventanas
css/styles.css    Estilos y variables de diseño (colores, tipografías, radios)
js/data.js        Contenido: productos, looks, novedades, carta del café y datos del local
js/app.js         Rutas, vistas e interacciones
assets/img/       Fotos del local y del café, íconos de la pestaña (icono-*.png)
                  y la imagen que se ve al compartir el link (compartir.jpg)
  productos/      Fotos de las prendas (cuadradas a 4:5)
  looks/          Fotos de los looks de la semana
  novedades/      Fotos que solo usan las novedades
```

## Qué es real y qué es de muestra

**Real**: las ocho primeras prendas del catálogo, con su foto y su precio. La campera Napoleón y el pantalón palazzo blanco los pasó la tienda, junto con la foto del look de esta semana; al palazzo se le puso un fondo marrón claro para que se vea la prenda. Las otras seis son de la tienda de WhatsApp de Las Castillo: la camisa militar, la camisa broderie, el vestido mangas estampado, la campera de encaje, la musculosa y el jean. También son reales las fotos del local y del café, la carta del Coffee Club y los datos del local: dirección, horarios y WhatsApp, sacados del perfil de empresa de WhatsApp. El café abre en el mismo horario que la tienda, de lunes a sábado de 9 a 19 h; las reservas se pueden pedir hasta las 18:30, para grupos de 6 a 12 personas.

**De muestra**, para presentar la propuesta: las otras 114 prendas, la foto del look anterior y la de los croissants de las novedades. En `js/data.js` esas prendas llevan `example: true`. Sus precios son de referencia, en el mismo rango que los reales, y también son de muestra las 14 promociones. Las fechas de las novedades también son de ejemplo. Las fotos son de [Unsplash](https://unsplash.com/license), que permite usarlas gratis y sin atribución:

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
| `productos/vestido-floral.jpg` | `images.unsplash.com/photo-1581044777550-4cfa60707c03` |
| `productos/vestido-tejido.jpg`, `productos/cartera-croco.jpg`, `looks/tejido-crudo.jpg` | `images.unsplash.com/photo-1594633313593-bab3825d0caf` |
| `productos/cardigan-tejido.jpg` | `images.unsplash.com/photo-1516762689617-e1cffcef479d` |
| `productos/collar-perla.jpg` | `images.unsplash.com/photo-1611085583191-a3b181a88401` |
| `productos/aros-argolla.jpg` | `images.unsplash.com/photo-1617038220319-276d3cfab638` |
| `novedades/croissants.jpg` | `images.unsplash.com/photo-1530610476181-d83430b64dcd` |

<details>
<summary>Fotos de las otras 100 prendas de muestra</summary>

Algunas fotos dan más de una prenda: se recortó cada una por separado.

| Archivo | Foto original |
| --- | --- |
| `productos/blusa-rosa-volados.jpg` | `images.unsplash.com/photo-1495121605193-b116b5b9c5fe` |
| `productos/musculosa-modal.jpg` | `images.unsplash.com/photo-1525171254930-643fc658b64e` |
| `productos/cardigan-largo-cinto.jpg` | `images.unsplash.com/photo-1484327973588-c31f829103fe` |
| `productos/vestido-largo-rosa.jpg` | `images.unsplash.com/photo-1499939667766-4afceb292d05` |
| `productos/jean-gris.jpg` | `images.unsplash.com/photo-1467043237213-65f2da53396f` |
| `productos/pollera-tul.jpg` | `images.unsplash.com/photo-1509551388413-e18d0ac5d495` |
| `productos/tapado-rosa.jpg` | `images.unsplash.com/photo-1485462537746-965f33f7f6a7` |
| `productos/sombrero-paja.jpg`, `productos/blusa-rayada-hombros.jpg` | `images.unsplash.com/photo-1503185912284-5271ff81b9a8` |
| `productos/top-tejido-gris.jpg` | `images.unsplash.com/photo-1534126416832-a88fdf2911c2` |
| `productos/polera-celeste.jpg` | `images.unsplash.com/photo-1504703395950-b89145a5425b` |
| `productos/enterito-mostaza.jpg` | `images.unsplash.com/photo-1503104834685-7205e8607eb9` |
| `productos/jean-chupin-claro.jpg` | `images.unsplash.com/photo-1475178626620-a4d074967452` |
| `productos/short-jean-gris.jpg`, `productos/blusa-mangas-abullonadas.jpg` | `images.unsplash.com/photo-1549062572-544a64fb0c56` |
| `productos/trench-camel.jpg` | `images.unsplash.com/photo-1539533018447-63fcce2678e3` |
| `productos/aros-geometricos.jpg` | `images.unsplash.com/photo-1549439602-43ebca2327af` |
| `productos/blusa-animal-print.jpg` | `images.unsplash.com/photo-1548142813-c348350df52b` |
| `productos/chomba-pique.jpg` | `images.unsplash.com/photo-1586363104862-3a5e2ab60d99` |
| `productos/sweater-crudo-cafe.jpg` | `images.unsplash.com/photo-1517487881594-2787fef5ebf7` |
| `productos/vestido-solero-rojo.jpg` | `images.unsplash.com/photo-1542295669297-4d352b042bca` |
| `productos/pantalon-terracota.jpg` | `images.unsplash.com/photo-1513373319109-eb154073eb0b` |
| `productos/pollera-larga-negra.jpg`, `productos/polera-negra.jpg` | `images.unsplash.com/photo-1550639525-c97d455acf70` |
| `productos/campera-jean-clasica.jpg` | `images.unsplash.com/photo-1543076447-215ad9ba6923` |
| `productos/bolso-plisado-azul.jpg` | `images.unsplash.com/photo-1564422170194-896b89110ef8` |
| `productos/remera-celeste.jpg` | `images.unsplash.com/photo-1564584217132-2271feaeb3c5` |
| `productos/sweater-rosa.jpg` | `images.unsplash.com/photo-1518577915332-c2a19f149a75` |
| `productos/mono-gris.jpg` | `images.unsplash.com/photo-1545291730-faff8ca1d4b0` |
| `productos/jean-mom.jpg` | `images.unsplash.com/photo-1576995853123-5a10305d93c0` |
| `productos/pollera-plisada-beige.jpg` | `images.unsplash.com/photo-1551163943-3f6a855d1153` |
| `productos/campera-jean-oversize.jpg` | `images.unsplash.com/photo-1546961329-78bef0414d7c` |
| `productos/cartera-negra-cadena.jpg` | `images.unsplash.com/photo-1589363358751-ab05797e5629` |
| `productos/blusa-flores.jpg` | `images.unsplash.com/photo-1612423284934-2850a4ea6b0f` |
| `productos/remera-mostaza.jpg`, `productos/remera-roja.jpg`, `productos/remera-azul.jpg`, `productos/remera-negra.jpg`, `productos/remera-blanca.jpg` | `images.unsplash.com/photo-1562157873-818bc0726f68` |
| `productos/mono-blanco.jpg` | `images.unsplash.com/photo-1566206091558-7f218b696731` |
| `productos/jean-wide-leg.jpg`, `productos/musculosa-blanca.jpg` | `images.unsplash.com/photo-1598554747436-c9293d6a588f` |
| `productos/pollera-plisada-rosa.jpg` | `images.unsplash.com/photo-1577900232427-18219b9166a0` |
| `productos/blazer-crudo-flor.jpg` | `images.unsplash.com/photo-1571513722275-4b41940f54b8` |
| `productos/bijou-plateado.jpg` | `images.unsplash.com/photo-1606760227091-3dd870d97f1d` |
| `productos/blusa-sin-mangas.jpg` | `images.unsplash.com/photo-1624206112918-f140f087f9b5` |
| `productos/sweater-punto-ingles.jpg` | `images.unsplash.com/photo-1574201635302-388dd92a4c3f` |
| `productos/vestido-camisero-bordo.jpg` | `images.unsplash.com/photo-1585487000160-6ebcfceb0d03` |
| `productos/pantalon-lino-beige.jpg`, `productos/sweater-terracota.jpg` | `images.unsplash.com/photo-1603400521630-9f2de124b33b` |
| `productos/pollera-tableada-blanca.jpg` | `images.unsplash.com/photo-1582142306909-195724d33ffc` |
| `productos/tapado-cuadros.jpg` | `images.unsplash.com/photo-1578632292335-df3abbb0d586` |
| `productos/billetera-cuero.jpg` | `images.unsplash.com/photo-1627123424574-724758594e93` |
| `productos/blusa-encaje.jpg` | `images.unsplash.com/photo-1509319117193-57bab727e09d` |
| `productos/polera-roja.jpg` | `images.unsplash.com/photo-1584670747417-594a9412fba5` |
| `productos/vestido-lino-coral.jpg` | `images.unsplash.com/photo-1596783074918-c84cb06531ca` |
| `productos/pantalon-rosa.jpg` | `images.unsplash.com/photo-1621184455862-c163dfb30e0f` |
| `productos/short-jean.jpg` | `images.unsplash.com/photo-1591195853828-11db59a44f6b` |
| `productos/blazer-cuadros.jpg` | `images.unsplash.com/photo-1597586124394-fbd6ef244026` |
| `productos/gorro-lana-terracota.jpg` | `images.unsplash.com/photo-1556905055-8f358a7a47b2` |
| `productos/blusa-paisley.jpg` | `images.unsplash.com/photo-1525845859779-54d477ff291f` |
| `productos/vestido-verde-agua.jpg` | `images.unsplash.com/photo-1609357605129-26f69add5d6e` |
| `productos/jean-recto.jpg` | `images.unsplash.com/photo-1604176354204-9268737828e4` |
| `productos/pollera-volados-crema.jpg`, `productos/top-negro.jpg` | `images.unsplash.com/photo-1592301933927-35b597393c0a` |
| `productos/blazer-largo-blanco.jpg` | `images.unsplash.com/photo-1632149877166-f75d49000351` |
| `productos/collar-perlas.jpg` | `images.unsplash.com/photo-1515562141207-7a88fb7ce338` |
| `productos/camisa-celeste.jpg` | `images.unsplash.com/photo-1558171813-4c088753af8f` |
| `productos/sweater-beige.jpg` | `images.unsplash.com/photo-1631541909061-71e349d1f203` |
| `productos/enterito-oliva.jpg` | `images.unsplash.com/photo-1618932260643-eee4a2f652a6` |
| `productos/jean-oscuro.jpg` | `images.unsplash.com/photo-1624378439575-d8705ad7ae80` |
| `productos/pollera-negra-botones.jpg`, `productos/blusa-romantica.jpg` | `images.unsplash.com/photo-1583846783214-7229a91b20ed` |
| `productos/tapado-rojo.jpg` | `images.unsplash.com/photo-1513094735237-8f2714d57c13` |
| `productos/collar-medallas.jpg` | `images.unsplash.com/photo-1506630448388-4e683c67ddb0` |
| `productos/blusa-poplin.jpg` | `images.unsplash.com/photo-1581338834647-b0fb40704e21` |
| `productos/top-tejido-guarda.jpg` | `images.unsplash.com/photo-1475180098004-ca77a66827be` |
| `productos/vestido-cruzado-floral.jpg` | `images.unsplash.com/photo-1496747611176-843222e1e57c` |
| `productos/pantalon-celeste-elastico.jpg` | `images.unsplash.com/photo-1506629082955-511b1aa562c8` |
| `productos/pulsera-dorada.jpg` | `images.unsplash.com/photo-1611591437281-460bfbe1220a` |
| `productos/camisa-rayada.jpg` | `images.unsplash.com/photo-1589810635657-232948472d98` |
| `productos/sweater-hilo-neutro.jpg` | `images.unsplash.com/photo-1558769132-cb1aea458c5e` |
| `productos/vestido-hombros-blanco.jpg` | `images.unsplash.com/photo-1515372039744-b8f02a3ae446` |
| `productos/cartera-rosa.jpg` | `images.unsplash.com/photo-1566150905458-1bf1fc113f0d` |
| `productos/buzo-frisa-blanco.jpg` | `images.unsplash.com/photo-1620799140408-edc6dcb6d633` |
| `productos/vestido-camisero-jean.jpg` | `images.unsplash.com/photo-1591369822096-ffd140ec948f` |
| `productos/botitas-cuero.jpg`, `productos/anteojos-sol.jpg`, `productos/cinto-cuero.jpg` | `images.unsplash.com/photo-1479064555552-3ef4979f8908` |
| `productos/blusa-volados-naranja.jpg` | `images.unsplash.com/photo-1532453288672-3a27e9be9efd` |
| `productos/sweater-naranja.jpg` | `images.unsplash.com/photo-1578587018452-892bacefd3f2` |
| `productos/vestido-lino-blanco.jpg` | `images.unsplash.com/photo-1617019114583-affb34d1b3cd` |
| `productos/blusa-gasa.jpg` | `images.unsplash.com/photo-1490481651871-ab68de25d43d` |
| `productos/vestido-rojo-cinto.jpg` | `images.unsplash.com/photo-1572804013309-59a88b7e92f1` |
| `productos/vestido-gris-hombros.jpg` | `images.unsplash.com/photo-1496217590455-aa63a8350eea` |
| `productos/mochila-blanca.jpg` | `images.unsplash.com/photo-1506152983158-b4a74a01c721` |
| `productos/vestido-largo-celeste.jpg` | `images.unsplash.com/photo-1539008835657-9e8e9680c956` |
| `productos/stilettos-gamuza.jpg` | `images.unsplash.com/photo-1515347619252-60a4bf4fff4f` |
| `productos/vestido-rayado.jpg` | `images.unsplash.com/photo-1548549557-dbe9946621da` |
| `productos/botinetas-gamuza.jpg` | `images.unsplash.com/photo-1605733160314-4fc7dac4bb16` |

</details>

Para cambiar una prenda de muestra por una real, reemplazá su foto en `assets/img/productos/` y actualizá su nombre, precio, talles y descripción en `js/data.js`. Después sacale el `example: true`. Si la foto muestra el mismo modelo en varios colores, poné esos colores en `colors` y sumale `colorChoice: true`, así la ficha pide elegir el color además del talle.

## Para completar

- Los talles de las seis prendas de la tienda de WhatsApp: por ahora cinco dicen «Talle único»; el jean va del 38 al 50.
- Una foto más grande de la campera Napoleón: la de ahora es una captura chica y se ve un poco borrosa.
- El segundo lavado del jean: la foto muestra dos, y por ahora figuran como celeste y gris.
- El número de WhatsApp de las reservas del café: por ahora es el de la tienda. Se cambia en `js/data.js`, en `cafeWhatsappNumber`.
- La dirección donde se publique la página. La vista previa al compartir el link necesita direcciones completas: `og:url` y `og:image`, en `index.html`, apuntan a `https://valenarri.github.io/LasCastillo/`. Si se publica en otro lado, hay que cambiarlas.
