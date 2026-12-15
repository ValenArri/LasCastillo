/* ==========================================================================
   Las Castillo · prototipo interactivo
   SPA sin dependencias: rutas por hash (#/catalogo, #/cafe, …), favoritos
   guardados en localStorage, búsqueda, filtros, modales y reserva de mesa.
   ========================================================================== */

(() => {
  'use strict';

  const D = window.LC;
  const app = document.getElementById('app');
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
  const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const pad = (n) => String(n).padStart(2, '0');
  const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  const IG_URL = D.store.instagramUrl;
  const money = (n) => `$${n.toLocaleString('es-AR')}`;
  /* Precio final: con promo, el descuento redondeado a $100 */
  const finalPrice = (p) => (p.promo ? Math.round((p.price * (100 - p.promo)) / 10000) * 100 : p.price);
  const priceOf = (p) => (p.price ? money(finalPrice(p)) : '$ [precio]');
  /* Precio para mostrar: con promo, el nuevo en azul y el anterior tachado */
  const priceHtml = (p) => (p.promo && p.price
    ? `<span class="price price--promo">${priceOf(p)}</span><s class="price-old"><span class="visually-hidden">Antes </span>${money(p.price)}</s>`
    : `<span class="price">${priceOf(p)}</span>`);
  const promoText = (p) => `Promo −${p.promo}%`;
  const productById = new Map(D.products.map((p) => [p.id, p]));
  const colorById = new Map(D.colors.map((c) => [c.id, c]));
  const catLabel = (id) => (D.categories.find((c) => c.id === id) || {}).label || '';
  const sizesText = (p) => p.sizesLabel || p.sizes.join(' · ');
  /* «talle M» o «talle único», para los mensajes */
  const sizeLabel = (s) => (norm(s) === 'talle unico' ? 'talle único' : `talle ${s}`);
  /* Prendas que vienen en varios colores (colorChoice): además del talle se elige el color.
     La elección de una prenda es { size, color }; color queda en null si no se elige. */
  const needsColor = (p) => !!p.colorChoice;
  /* Nombre del color de una prenda («Blanco»; el filtro dice «Blanco y crudo») */
  const colorTitle = (id) => { const c = colorById.get(id); return c.name || c.label; };
  const colorName = (id) => colorTitle(id).toLowerCase();
  /* Accesorios sin talle (carteras, aros, anteojos…): el talle no se muestra en ningún lado */
  const noSize = (p) => p.cat === 'accesorios' && p.sizes.length === 1 && norm(p.sizes[0]) === 'talle unico';
  const variantText = (p, v) => [v.size && !noSize(p) && sizeLabel(v.size), needsColor(p) && v.color && colorName(v.color)].filter(Boolean).join(', ');
  /* «en talle M», o «en favoritos» si no hay nada elegido para nombrar */
  const savedIn = (p, v) => variantText(p, v) || 'favoritos';
  const isComplete = (p, v) => !!(v && v.size && (!needsColor(p) || v.color));
  /* Lo que no se elige porque hay uno solo: el talle de las prendas de un solo talle y el color
     de las que no vienen en varios colores («Blanco y azul» si es estampada o rayada) */
  const onlySize = (p) => (p.sizes.length === 1 ? p.sizes[0] : null);
  const colorsText = (p) => p.colors.map((c, i) => (i ? colorName(c) : colorTitle(c))).join(' y ');
  const sameVariant = (a, b) => a.size === b.size && (a.color || null) === (b.color || null);
  /* Qué falta elegir: «el talle», «el color» o «el talle y el color» */
  const missingText = (p, v) => {
    const size = !(v && v.size);
    const color = needsColor(p) && !(v && v.color);
    return size && color ? 'el talle y el color' : color ? 'el color' : 'el talle';
  };

  /* ---------- Íconos ---------- */

  const I = {
    heart: '<path d="M19.5 12.57 12 20l-7.5-7.43A5 5 0 1 1 12 6.01a5 5 0 1 1 7.5 6.56z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    wa: '<path d="m3 21 1.65-3.8a9 9 0 1 1 3.4 2.9z"/>',
    ig: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><path d="M16.6 7.4h.01"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 1 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    share: '<path d="M12 14.5V3.5M8 7.5l4-4 4 4"/><path d="M5.5 11.5v7a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-7"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/>',
    tag: '<path d="M3.5 12.1V4.5a1 1 0 0 1 1-1h7.6l8.4 8.4a1.5 1.5 0 0 1 0 2.1l-6.1 6.1a1.5 1.5 0 0 1-2.1 0z"/><circle cx="8.2" cy="8.2" r="1.4"/>',
    cash: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5h.01M17.5 14.5h.01"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    cup: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8.5 3.5c-.6.8-.6 1.7 0 2.5M12 3.5c-.6.8-.6 1.7 0 2.5"/>'
  };

  /* Dibujos simples para los lugares donde va una foto. */
  const G = {
    remera: '<path d="M8.5 3.5 4 5.8 2.5 10l2.8 1.2v9.3h13.4v-9.3L21.5 10 20 5.8l-4.5-2.3c-.6 1.4-2 2.3-3.5 2.3s-2.9-.9-3.5-2.3z"/>',
    camisa: '<path d="M8.5 3.5 4 5.8 2.5 10l2.8 1.2v9.3h13.4v-9.3L21.5 10 20 5.8l-4.5-2.3L12 7z"/><path d="M12 7v13.5M10 3.5 12 7l2-3.5"/>',
    pantalon: '<path d="M6.5 3h11l1.2 18h-4.6L12 9.5 9.9 21H5.3z"/><path d="M6.4 6h11.2"/>',
    vestido: '<path d="M9.5 2.5v3.2L7.8 9.5 5 21h14L16.2 9.5l-1.7-3.8V2.5"/><path d="M7.8 9.5h8.4"/>',
    collar: '<path d="M5.5 3.5c0 6.5 2.9 10.5 6.5 10.5s6.5-4 6.5-10.5"/><circle cx="12" cy="17.2" r="2.6"/><circle cx="8" cy="12.3" r="1"/><circle cx="16" cy="12.3" r="1"/>',
    pulsera: '<ellipse cx="12" cy="12" rx="8" ry="5"/><ellipse cx="12" cy="12" rx="5.5" ry="2.8"/>',
    cartera: '<path d="M4.5 9h15l-1.2 11.5H5.7z"/><path d="M8.5 9V7a3.5 3.5 0 0 1 7 0v2M11 12.5h2"/>',
    percha: '<path d="M12 6.5a1.8 1.8 0 1 1 1.8-1.8c0 1-.8 1.4-1.8 2.2v1.3l9 6.3a1.2 1.2 0 0 1-.7 2.2H3.7a1.2 1.2 0 0 1-.7-2.2l9-6.3"/>',
    taza: I.cup,
    pin: I.pin
  };

  const icon = (name, size = 20) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[name]}</svg>`;

  const ph = (tint, drawing, label = '', cls = '') =>
    `<div class="ph ${cls}" style="background:${tint}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${G[drawing] || G.percha}</svg>${label ? `<span>${esc(label)}</span>` : ''}</div>`;

  /* Foto de una prenda o de un look; si todavía no tiene, el placeholder. */
  const pic = (item, label = '', cls = '') => (item.image
    ? `<img class="ph ph--img ${cls}" src="${item.image}" alt="${esc(item.alt ?? item.name ?? '')}" loading="lazy" style="background:${item.tint || '#E9DFD3'}">`
    : ph(item.tint, item.icon, label, cls));

  const LINES = (reverse = false) =>
    `<div class="container" aria-hidden="true"><div class="lines${reverse ? ' lines--reverse' : ''}"><span></span><span></span><span></span><span></span></div></div>`;

  /* Demo Navidad: árbol, bolas, regalos y brillos del inicio (solo se ven con html.is-xmas) */
  const XMAS_SCENE = `<div class="xmas-scene" aria-hidden="true">
      <span class="xmas-scene__arbol"></span><span class="xmas-scene__adornos"></span>
      ${[['calc(50% - 120px)', '62px', '20px', '0s'], ['calc(50% + 112px)', '92px', '14px', '.8s'], ['calc(50% - 30px)', '96%', '16px', '1.4s'], ['calc(var(--xmas-gap) + 10px)', '78%', '14px', '.5s'], ['calc(100% - var(--xmas-gap) - 24px)', '58%', '16px', '1.9s']]
        .map(([left, top, s, d]) => `<i class="xmas-spark" style="left:${left};top:${top};--s:${s};--d:${d}"></i>`).join('')}
    </div>`;
  /* Demo Navidad en las demás páginas: bolas que cuelgan de la guirnalda (bola, hilo de más, demora del vaivén)
     y un moño para las fotos */
  const XMAS_BALLS = `<div class="xmas-balls" aria-hidden="true">${[['rayada', 34, '-.6s'], ['dorada', 0, '-2.2s'], ['roja', 62, '-1.4s']]
    .map(([b, hilo, d]) => `<i class="xmas-ball xmas-ball--${b}" style="--hilo:${hilo}px;--d:${d}"></i>`).join('')}</div>`;
  const XMAS_BOW = '<span class="xmas-bow" aria-hidden="true"></span>';
  const HERO_LINES = '<svg class="hero__lines" aria-hidden="true" viewBox="0 0 1440 700" preserveAspectRatio="none" fill="none" stroke="#E2DDD6" stroke-linecap="round"><path class="hero__line-top" d="M-20 65C200 105 320 5 520 85s300 120 480 40 300-60 460 40" stroke-width="1.6"/><path d="M-20 540c200-50 380 80 660 20s400-120 820-40" stroke-width="1.1"/></svg>';

  /* ---------- Estado ---------- */

  const storage = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* sin almacenamiento: seguimos en memoria */ }
    }
  };

  /* Favoritos: cada prenda con su talle y, si viene en varios colores, su color ({ id, size, color }).
     Las que se guardaron antes, cuando no se pedía talle, quedan con el único que tengan
     o con lo que falte por elegir. */
  function loadFavs() {
    const favs = new Map();
    storage.get('lc-favs', []).forEach((f) => {
      const id = typeof f === 'string' ? f : f && f.id;
      const p = productById.get(id);
      if (!p) return;
      const size = f && p.sizes.includes(f.size) ? f.size : (p.sizes.length === 1 ? p.sizes[0] : null);
      const color = needsColor(p) && f && p.colors.includes(f.color) ? f.color : null;
      favs.set(id, { size, color });
    });
    return favs;
  }

  const state = {
    favs: loadFavs(), // id → { size, color } (null en lo que falte elegir)
    catalog: { cat: 'todo', color: null, promo: false, q: '', sort: 'nuevos', shown: 0 },
    look: 0,
    newsTag: 'Todas',
    menuTab: D.menu[0].id,
    people: 6, // las reservas son desde 6 personas
    modalSize: null,
    modalColor: null,
    picks: new Map() // talle y color elegidos en la ventana «¿Qué talle?»
  };

  /* ---------- Toast ---------- */

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-visible'), 3800);
  }
  /* WhatsApp de la tienda: abre el chat con el mensaje ya escrito */
  const waUrl = (msg, number = D.store.whatsappNumber) => `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
  const openWa = (msg, number) => window.open(waUrl(msg, number), '_blank', 'noopener');
  const WA_HELLO = '¡Hola! Les escribo desde la página de Las Castillo.';

  /* Link de una prenda para el botón Compartir: abre el catálogo con su ficha */
  const productLink = (id) => `${location.href.split('#')[0]}#/catalogo?prenda=${encodeURIComponent(id)}`;

  async function shareProduct(id) {
    const p = productById.get(id);
    const url = productLink(id);
    if (navigator.share) {
      try { await navigator.share({ title: `${p.name} · Las Castillo`, text: `Mirá «${p.name}» en Las Castillo`, url }); } catch (err) { /* la persona canceló */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      toast('Copiamos el link de la prenda: pegalo donde quieras');
    } catch (err) {
      window.prompt('Copiá el link de la prenda:', url);
    }
  }

  /* ---------- Favoritos ---------- */

  const saveFavs = () => storage.set('lc-favs', [...state.favs].map(([id, v]) => ({ id, size: v.size, color: v.color })));

  /* Guarda una prenda con su talle y color, o se los cambia si ya estaba */
  function setFav(id, v) {
    state.favs.set(id, { size: v.size || null, color: v.color || null });
    saveFavs();
    syncFavs(id);
  }

  function removeFav(id) {
    if (!state.favs.delete(id)) return;
    saveFavs();
    syncFavs(id);
  }

  function restart(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth; // reinicia la animación
    el.classList.add(cls);
  }

  function syncFavs(changedId) {
    const n = state.favs.size;
    const badge = $('#favs-count');
    badge.textContent = n;
    badge.hidden = n === 0;
    if (changedId) restart(badge, 'is-bump');
    $('#favs-btn').setAttribute('aria-label', n ? `Favoritos, ${n} ${n === 1 ? 'prenda' : 'prendas'}` : 'Favoritos');

    $$('[data-fav]').forEach((btn) => {
      const p = productById.get(btn.dataset.fav);
      const on = state.favs.has(p.id);
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', `${on ? 'Quitar de favoritos' : 'Guardar en favoritos'}: ${p.name}`);
      if (on && btn.dataset.fav === changedId) restart(btn, 'is-pop');
    });
    renderModalFav(changedId);

    if (!$('#drawer').hidden) renderDrawer();
  }

  /* Corazón de las tarjetas: si la prenda no está guardada, primero pregunta el talle */
  const favBtn = (p, extra = '') => {
    const on = state.favs.has(p.id);
    return `<button class="fav-btn ${extra}" type="button" data-fav="${p.id}" aria-haspopup="dialog" aria-pressed="${on}" aria-label="${on ? 'Quitar de favoritos' : 'Guardar en favoritos'}: ${esc(p.name)}">${icon('heart', 19)}</button>`;
  };

  /* Lo elegido en la ficha abierta */
  const modalChoice = (p) => ({ size: state.modalSize, color: needsColor(p) ? state.modalColor : null });

  /* Botón Guardar de la ficha: «Guardar», «Guardado · talle M, verde» o «Cambiar a talle L, verde» */
  function renderModalFav(changedId) {
    const btn = $('#modal [data-modal-fav]');
    if (!btn) return;
    const id = btn.dataset.modalFav;
    const p = productById.get(id);
    const saved = state.favs.get(id);
    const chosen = modalChoice(p);
    const changing = saved && isComplete(p, chosen) && !sameVariant(saved, chosen);
    let text = 'Guardar en favoritos';
    if (changing) text = `Cambiar a ${variantText(p, chosen)}`;
    else if (saved) text = variantText(p, saved) ? `Guardado · ${variantText(p, saved)}` : 'Guardado';
    btn.setAttribute('aria-pressed', String(!!saved && !changing));
    btn.innerHTML = `${icon('heart', 18)}${text}`;
    if (saved && id === changedId) restart(btn, 'is-pop');
  }

  /* Botón de color: una pastilla con la muestra del color */
  const swatch = (cid) => `<i style="background:${colorById.get(cid).hex}" aria-hidden="true"></i>`;
  const colorOpt = (cid, pressed, attrs) =>
    `<button class="pill pill--color" type="button" ${attrs} aria-pressed="${pressed}">${swatch(cid)}${esc(colorTitle(cid))}</button>`;

  /* Talle y color únicos: se ven como una opción más, ya marcada, y no se pueden desmarcar */
  const fixedSizeOpt = (p) => `<span class="pill is-fixed">${esc(p.sizes[0])}</span>`;
  const fixedColorOpt = (p) => `<span class="pill pill--color is-fixed">${p.colors.map(swatch).join('')}${esc(colorsText(p))}</span>`;

  /* Mensaje de WhatsApp con los favoritos: cada prenda con su color, talle y precio, y el total */
  function favsMessage() {
    const items = [...state.favs].map(([id, v]) => [productById.get(id), v]);
    const lines = items.map(([p, v], n) => {
      // El color elegido; si la prenda no se elige por color, los suyos («Blanco y azul»)
      const color = needsColor(p) ? colorTitle(v.color) : colorsText(p);
      const size = norm(v.size) === 'talle unico' ? 'Único' : v.size;
      const price = ` — ${priceOf(p)}${p.promo ? ` (promo −${p.promo}%)` : ''}`;
      // Los accesorios sin talle llevan el precio en la línea del color
      return noSize(p)
        ? `${n + 1}. ${p.name}\nColor: ${color}${price}`
        : `${n + 1}. ${p.name}\nColor: ${color}\nTalle: ${size}${price}`;
    });
    const total = items.reduce((sum, [p]) => sum + finalPrice(p), 0);
    return [
      '¡Hola! Me interesan las siguientes prendas:',
      'Detalle de la consulta',
      '',
      lines.join('\n'),
      '',
      '━━━━━━━━━━━━━━',
      `Total: ${money(total)}`,
      'Quisiera consultar si tienen disponibilidad.'
    ].join('\n');
  }

  function renderDrawer() {
    const body = $('#drawer-body');
    const foot = $('#drawer-foot');
    const items = [...state.favs.keys()].map((id) => productById.get(id)).filter(Boolean);

    /* El talle y el color se pueden cambiar desde acá; si hay uno solo, se muestra fijo */
    const fixedField = (label, value) => `<span class="fav-row__size">${label} <span class="fav-fixed">${value}</span></span>`;
    const sizeField = (p) => {
      const { size } = state.favs.get(p.id);
      if (noSize(p)) return '';
      if (onlySize(p)) return fixedField('Talle', norm(p.sizes[0]) === 'talle unico' ? 'Único' : esc(p.sizes[0]));
      return `<label class="fav-row__size">Talle
        <select class="select select--sm${size ? '' : ' is-missing'}" data-fav-size="${p.id}">
          ${size ? '' : '<option value="">Elegí</option>'}
          ${p.sizes.map((s) => `<option${s === size ? ' selected' : ''}>${esc(s)}</option>`).join('')}
        </select>
      </label>`;
    };
    const colorField = (p) => {
      if (!needsColor(p)) return fixedField('Color', `${p.colors.map(swatch).join('')}${esc(colorsText(p))}`);
      const { color } = state.favs.get(p.id);
      return `<label class="fav-row__size">Color
        <select class="select select--sm${color ? '' : ' is-missing'}" data-fav-color="${p.id}">
          ${color ? '' : '<option value="">Elegí</option>'}
          ${p.colors.map((c) => `<option value="${c}"${c === color ? ' selected' : ''}>${esc(colorTitle(c))}</option>`).join('')}
        </select>
      </label>`;
    };

    body.innerHTML = items.length
      ? items.map((p) => `
        <div class="fav-row">
          ${pic({ ...p, alt: '' })}
          <div class="fav-row__info">
            <p><button type="button" data-product="${p.id}">${esc(p.name)}</button></p>
            <p class="fav-row__meta">${priceOf(p)}${p.promo ? ' <span class="fav-row__promo">Promo</span>' : ''}</p>
            <div class="fav-row__meta fav-row__opts">${colorField(p)}${sizeField(p)}</div>
          </div>
          <button class="icon-btn" type="button" data-unfav="${p.id}" aria-label="Quitar ${esc(p.name)} de favoritos">${icon('close', 18)}</button>
        </div>`).join('')
      : `<div class="empty" style="padding:48px 0">
          <span class="muted">${icon('heart', 36)}</span>
          <p class="h3">Todavía no guardaste nada</p>
          <p class="muted" style="margin:0">Tocá el corazón de una prenda para guardarla acá.</p>
          <a class="btn btn--sm" href="#/catalogo">Ir al catálogo</a>
        </div>`;

    foot.hidden = !items.length;
    foot.innerHTML = items.length
      ? `<button class="btn btn--block" type="button" data-consult-favs>${icon('wa', 18)}Consultar ${items.length === 1 ? 'esta prenda' : `estas ${items.length} prendas`}</button>
         <button class="text-btn" type="button" data-clear-favs style="align-self:center">Vaciar favoritos</button>`
      : '';

    if (document.activeElement === document.body) $('#drawer [data-action="close-overlay"]').focus();
  }

  /* ---------- Overlays (modal, favoritos, búsqueda) ---------- */

  const OVERLAYS = ['#modal', '#drawer'];
  let lastFocus = null;
  let shownOverlay = null; // la ventana abierta, como figura en la dirección: «prenda:jean», «guardar:jean», «panel:favoritos»

  const openOverlayEl = () => OVERLAYS.map((s) => $(s)).find((el) => !el.hidden);
  const focusables = (root) => $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', root)
    .filter((el) => el.offsetParent !== null);

  function openOverlay(sel, focusSel) {
    const prev = openOverlayEl();
    if (prev) prev.hidden = true; else lastFocus = document.activeElement;
    closeMenu();
    const el = $(sel);
    el.hidden = false;
    document.body.classList.add('is-locked');
    const target = (focusSel && $(focusSel, el)) || focusables(el)[0];
    if (target) target.focus();
  }

  function closeOverlays(restoreFocus = true) {
    const el = openOverlayEl();
    if (!el) return;
    el.hidden = true;
    document.body.classList.remove('is-locked');
    if (restoreFocus && lastFocus && document.contains(lastFocus)) lastFocus.focus();
    lastFocus = null;
    shownOverlay = null;
  }

  function openProduct(id) {
    const p = productById.get(id);
    if (!p) return;
    // Si ya está en favoritos, aparecen marcados el talle y el color que se guardaron.
    // Con un solo talle, ya viene marcado.
    const savedFav = state.favs.get(id) || {};
    state.modalSize = savedFav.size || onlySize(p);
    state.modalColor = savedFav.color || null;
    const pick = needsColor(p);
    const lookIdx = D.looks.findIndex((l) => l.items.some((i) => i.id === id));
    const look = D.looks[lookIdx];
    const tags = [
      p.badge && `<span style="color:var(--accent)">${esc(p.badge)}</span>`,
      p.promo && `<span style="color:var(--promo)">${promoText(p)}</span>`
    ].filter(Boolean);
    const panel = $('#modal-panel');
    panel.className = 'modal';
    $('#modal').classList.remove('is-sheet');
    panel.innerHTML = `
      <button class="icon-btn modal__close" type="button" data-action="close-overlay" aria-label="Cerrar">${icon('close')}</button>
      <div class="modal__grid">
        ${pic(p, `Foto: ${p.name}`)}
        <div class="modal__body">
          <p class="breadcrumb" style="margin:0">${[catLabel(p.cat), ...tags].join(' · ')}</p>
          <h2 class="h2" id="modal-title">${esc(p.name)}</h2>
          <p class="prices prices--lg">${priceHtml(p)}</p>
          <p class="muted" style="margin:0;line-height:1.6">${esc(p.desc)}</p>
          ${pick ? `
          <div>
            <p class="opt-label" id="color-label">Color <span id="color-hint" style="color:var(--accent)"></span></p>
            <div class="size-opts" role="group" aria-labelledby="color-label">
              ${p.colors.map((c) => colorOpt(c, c === state.modalColor, `data-opt-color="${c}"`)).join('')}
            </div>
          </div>` : `
          <div>
            <p class="opt-label" id="color-label">Color</p>
            <div class="size-opts" role="group" aria-labelledby="color-label">${fixedColorOpt(p)}</div>
          </div>`}
          <div${noSize(p) ? ' hidden' : ''}>
            <p class="opt-label" id="size-label">Talle <span id="size-hint" style="color:var(--accent)"></span></p>
            <div class="size-opts" role="group" aria-labelledby="size-label">
              ${onlySize(p) ? fixedSizeOpt(p) : p.sizes.map((s) => `<button class="pill" type="button" data-size="${esc(s)}" aria-pressed="${s === state.modalSize}">${esc(s)}</button>`).join('')}
            </div>
          </div>
          <div class="row">
            <button class="btn fav-text" type="button" data-modal-fav="${p.id}" aria-pressed="false">${icon('heart', 18)}Guardar en favoritos</button>
            <button class="btn btn--ghost" type="button" data-share="${p.id}">${icon('share', 18)}Compartir</button>
          </div>
          ${look ? `<a class="link-arrow" style="align-self:flex-start" href="${lookHash(lookIdx)}">Es parte del look «${esc(`${look.title} ${look.titleEm}`)}»${icon('arrow', 16)}</a>` : ''}
        </div>
      </div>`;
    renderModalFav();
    openOverlay('#modal', '.modal__close');
  }

  /* Pide en la ficha lo que falte (talle, color o los dos) antes de consultar o guardar */
  function askModalChoice(p, action) {
    const chosen = modalChoice(p);
    const noColor = needsColor(p) && !chosen.color;
    const noSize = !chosen.size;
    $('#color-hint') && ($('#color-hint').textContent = noColor ? `· elegí uno para ${action}` : '');
    $('#size-hint').textContent = noSize ? `· elegí uno para ${action}` : '';
    const first = $(noColor ? '#modal [data-opt-color]' : '#modal [data-size]');
    if (first) first.focus();
    toast(`Elegí ${missingText(p, chosen)} para ${action}`);
  }
  const clearModalHints = () => {
    $('#size-hint').textContent = '';
    if ($('#color-hint')) $('#color-hint').textContent = '';
  };

  /* Guardar desde la ficha: pide talle (y color); si ya estaba guardada,
     la quita o le cambia lo elegido */
  function modalFav(id) {
    const p = productById.get(id);
    const saved = state.favs.get(id);
    const chosen = modalChoice(p);
    if (saved && (!isComplete(p, chosen) || sameVariant(saved, chosen))) {
      removeFav(id);
      toast(`Quitaste «${p.name}» de favoritos`);
      return;
    }
    if (!isComplete(p, chosen)) { askModalChoice(p, 'guardar'); return; }
    clearModalHints();
    setFav(id, chosen);
    toast(saved
      ? `Cambiaste «${p.name}» a ${variantText(p, chosen)}`
      : `Guardaste «${p.name}» en ${savedIn(p, chosen)}`);
  }

  /* Ventana «¿Qué talle?»: se abre al tocar el corazón de una prenda que no se abrió,
     o «Guardar el look» (value = «look-0»). Pide el talle de cada prenda antes de guardarla. */
  const sheetItems = (value) => {
    const m = /^look-(\d+)$/.exec(value || '');
    if (m) {
      const look = D.looks[Number(m[1])];
      return look ? { look, items: look.items.map((i) => productById.get(i.id)) } : null;
    }
    const p = productById.get(value);
    return p ? { look: null, items: [p] } : null;
  };

  function openSaveSheet(value) {
    const { look, items } = sheetItems(value);
    state.picks = new Map(items.map((p) => {
      const saved = state.favs.get(p.id) || {};
      return [p.id, { size: saved.size || onlySize(p), color: needsColor(p) ? saved.color || null : null }];
    }));
    const one = items.length === 1;
    const anyColor = items.some(needsColor);
    const anySize = items.some((p) => !onlySize(p));
    const what = anyColor && anySize ? 'talle y color' : anyColor ? 'color' : 'talle';
    const which = anyColor && anySize ? 'el talle y el color' : anyColor ? 'el color' : 'tu talle';
    const choose = anyColor || anySize; // con un solo talle y color no hay nada para elegir
    const panel = $('#modal-panel');
    panel.className = 'modal modal--sheet';
    $('#modal').classList.add('is-sheet');
    panel.innerHTML = `
      <button class="icon-btn modal__close" type="button" data-action="close-overlay" aria-label="Cerrar">${icon('close')}</button>
      <div class="sheet">
        <div class="sheet__head">
          <p class="eyebrow">Guardar en favoritos</p>
          <h2 class="h3" id="modal-title">${look ? `${esc(look.title)} <em>${esc(look.titleEm)}</em>` : choose ? `¿Qué ${what}?` : '¿La guardás?'}</h2>
          <p class="muted">${!choose ? `${one ? 'Viene' : 'Todas vienen'} en un solo ${items.every(noSize) ? 'color' : 'talle y color'}.` : one ? `Elegí ${which} para guardarla en favoritos.` : `Elegí el ${what} de cada prenda del look.`}</p>
        </div>
        ${items.map((p) => `
        <div class="sheet-item">
          ${pic({ ...p, alt: '' })}
          <div class="sheet-item__info">
            <p class="sheet-item__name" id="pick-${p.id}">${esc(p.name)}</p>
            <p class="prices">${priceHtml(p)}</p>
            <div class="size-opts" role="group" aria-label="Color de ${esc(p.name)}">
              ${needsColor(p) ? p.colors.map((c) => colorOpt(c, c === state.picks.get(p.id).color, `data-pick="${p.id}" data-pick-color="${c}"`)).join('') : fixedColorOpt(p)}
            </div>
            ${noSize(p) ? '' : `<div class="size-opts" role="group" aria-label="Talle de ${esc(p.name)}">
              ${onlySize(p) ? fixedSizeOpt(p) : p.sizes.map((s) => `<button class="pill" type="button" data-pick="${p.id}" data-pick-size="${esc(s)}" aria-pressed="${s === state.picks.get(p.id).size}">${esc(s)}</button>`).join('')}
            </div>`}
            <p class="sheet-item__hint" id="pick-hint-${p.id}" aria-live="polite"></p>
          </div>
        </div>`).join('')}
        <button class="btn btn--block" type="button" data-save-sheet>${icon('heart', 18)}${one ? 'Guardar en favoritos' : `Guardar las ${items.length} prendas`}</button>
      </div>`;
    const ready = items.every((p) => isComplete(p, state.picks.get(p.id)));
    openOverlay('#modal', ready ? '[data-save-sheet]' : '[data-pick]');
  }

  function saveSheet() {
    const missing = [...state.picks].filter(([id, v]) => !isComplete(productById.get(id), v));
    missing.forEach(([id, v]) => {
      $(`#pick-hint-${id}`).textContent = `Elegí ${missingText(productById.get(id), v)}`;
    });
    if (missing.length) {
      const [id, v] = missing[0];
      const p = productById.get(id);
      const sel = needsColor(p) && !v.color ? `[data-pick="${id}"][data-pick-color]` : `[data-pick="${id}"][data-pick-size]`;
      $(`#modal ${sel}`).focus();
      return;
    }
    const entries = [...state.picks];
    entries.forEach(([id, v]) => state.favs.set(id, { ...v }));
    saveFavs();
    hideOverlay();
    entries.forEach(([id]) => syncFavs(id));
    const [id, v] = entries[0];
    const p = productById.get(id);
    toast(entries.length === 1
      ? `Guardaste «${p.name}» en ${savedIn(p, v)}`
      : `Guardaste las ${entries.length} prendas del look en favoritos`);
  }

  function openNews(id) {
    const n = D.news.find((x) => x.id === id);
    if (!n) return;
    const panel = $('#modal-panel');
    panel.className = 'modal modal--narrow';
    $('#modal').classList.remove('is-sheet');
    panel.innerHTML = `
      <button class="icon-btn modal__close" type="button" data-action="close-overlay" aria-label="Cerrar">${icon('close')}</button>
      ${n.image ? `<img class="modal__media" src="${n.image}" alt="${esc(n.alt)}">` : ph(n.tint, n.icon, '', 'modal__media')}
      <div class="modal__body">
        <div class="news__meta"><span class="tag">${esc(n.tag)}</span><span>${esc(n.date)}</span></div>
        <h2 class="h2" id="modal-title">${esc(n.title)}</h2>
        ${n.body.map((t) => `<p class="muted" style="margin:0;font-size:17px;line-height:1.65">${esc(t)}</p>`).join('')}
        ${n.cta ? `<a class="btn" style="align-self:flex-start" href="${n.cta.href}"${n.cta.xmas ? ' data-xmas-on' : ''}>${esc(n.cta.label)}${icon('arrow', 16)}</a>` : ''}
      </div>`;
    openOverlay('#modal', '.modal__close');
  }

  /* ---------- Bloques compartidos ---------- */

  /* Burbujas sobre la foto: «Nuevo» o «Últimas unidades», y la azul de promoción */
  const badges = (p) => {
    const list = [
      p.badge && `<span class="product__badge${p.badgeDark ? ' product__badge--dark' : ''}">${esc(p.badge)}</span>`,
      p.promo && `<span class="product__badge product__badge--promo">${promoText(p)}</span>`
    ].filter(Boolean);
    return list.length ? `<div class="product__badges">${list.join('')}</div>` : '';
  };

  function productCard(p) {
    return `
      <article class="product">
        <div class="product__media">
          <button class="product__open" type="button" data-product="${p.id}" tabindex="-1" aria-hidden="true">${pic(p, p.name)}</button>
          ${badges(p)}
          ${favBtn(p)}
        </div>
        <div class="product__body">
          <h3 class="product__name"><button type="button" data-product="${p.id}">${esc(p.name)}</button></h3>
          <p class="product__meta">${noSize(p) ? '&nbsp;' : esc(sizesText(p))}</p>
          <p class="prices product__price">${priceHtml(p)}</p>
        </div>
      </article>`;
  }

  function newsCard(n) {
    return `
      <article class="news">
        ${n.image ? `<img class="news__media" src="${n.image}" alt="${esc(n.alt)}" loading="lazy">` : ph(n.tint, n.icon, '', 'news__media')}
        <div class="news__body">
          <div class="news__meta"><span class="tag">${esc(n.tag)}</span><span>${esc(n.date)}</span></div>
          <h3 class="h3">${esc(n.title)}</h3>
          <p>${esc(n.excerpt)}</p>
          <button class="text-btn" type="button" data-news="${n.id}" aria-label="Leer más: ${esc(n.title)}">Leer más</button>
        </div>
      </article>`;
  }

  const menuPrice = (it) => (it.prices
    ? it.prices.map((p) => `<span>${p.label ? `<small>${esc(p.label)}</small> ` : ''}${money(p.value)}</span>`).join('')
    : `<span>${money(it.price)}</span>`);

  const menuItem = (it) => `
    <div class="menu-item">
      <div class="menu-item__info">
        <h4>${esc(it.name)}${it.tag ? ` <span class="tag${it.tag === 'Nuevo' ? ' tag--new' : ''}">${esc(it.tag)}</span>` : ''}</h4>
        ${it.desc ? `<p>${esc(it.desc)}</p>` : ''}
      </div>
      <span class="menu-item__dots" aria-hidden="true"></span>
      <span class="menu-item__price">${menuPrice(it)}</span>
    </div>`;

  const menuGroup = (g) => `
    ${g.title ? `<div class="menu-group"><h3>${esc(g.title)}</h3>${g.note ? `<p>${esc(g.note)}</p>` : ''}</div>` : ''}
    ${g.items.map(menuItem).join('')}`;

  const pageHead = (crumb, title, lead) => `
    <section class="container page-head">
      <div class="stack">
        <p class="breadcrumb"><a href="#/">Inicio</a> / ${crumb}</p>
        <h1 class="h1">${title}</h1>
        <p class="lead">${lead}</p>
      </div>
      ${XMAS_BALLS}
    </section>`;

  function lookBlock(idx, { h = 'h2' } = {}) {
    const L = D.looks[idx];
    const items = L.items.map((i) => productById.get(i.id));
    return `
      <div class="split">
        <div class="look-media${L.tall ? ' look-media--tall' : ''}">
          ${pic(L, 'Foto del look completo', 'ph--arch')}
          ${XMAS_BOW}
          ${L.items.map((it, n) => `<button class="hotspot" type="button" style="left:${it.x}%;top:${it.y}%" data-product="${it.id}" data-spot="${it.id}" aria-label="${n + 1}. ${esc(productById.get(it.id).name)}"><span>${n + 1}</span></button>`).join('')}
        </div>
        <div class="stack" style="gap:22px">
          <p class="eyebrow">Look semanal · ${esc(L.week)}</p>
          <${h} class="h2">${esc(L.title)} <em>${esc(L.titleEm)}</em></${h}>
          <p class="lead" style="font-size:17px">${esc(L.text)}</p>
          <div class="look-list">
            ${items.map((p, n) => `
            <div class="look-item" data-spot="${p.id}">
              <span class="look-item__num" aria-hidden="true">${n + 1}</span>
              ${pic({ ...p, alt: '' })}
              <div class="look-item__info"><p>${esc(p.name)}</p><p>${priceOf(p)}${p.promo ? ' (promo)' : ''}${noSize(p) ? '' : ` · ${esc(sizesText(p))}`}</p></div>
              ${favBtn(p, 'fav-btn--inline')}
              <button class="text-btn" type="button" data-product="${p.id}" aria-label="Ver ${esc(p.name)}">Ver</button>
            </div>`).join('')}
          </div>
          <div class="row">
            <button class="btn" type="button" data-save-look="${idx}" aria-haspopup="dialog">${icon('heart', 18)}Guardar el look</button>
          </div>
        </div>
      </div>`;
  }

  function localBlock(h = 'h2') {
    const s = D.store;
    return `
      <div class="split" style="align-items:stretch;gap:48px">
        <div class="stack" style="justify-content:center">
          <p class="eyebrow">El local</p>
          <${h} class="h2">Vení a probarte <em>y quedate a tomar un café</em></${h}>
          <div class="info-list">
            <div>${icon('pin')}<span>${esc(s.address)}</span></div>
            <div>${icon('clock')}<span>${esc(s.hours)}</span></div>
            <div>${icon('ig')}<a href="${IG_URL}" target="_blank" rel="noopener">${esc(s.instagram)}</a></div>
            <div>${icon('wa')}<a href="${waUrl(WA_HELLO)}" target="_blank" rel="noopener">${esc(s.whatsapp)}</a></div>
          </div>
          <div class="row">
            <a class="btn" href="${s.mapsUrl}" target="_blank" rel="noopener">Cómo llegar</a>
            <a class="btn btn--ghost" href="${waUrl(WA_HELLO)}" target="_blank" rel="noopener">Escribinos</a>
          </div>
        </div>
        <div class="photo-wrap photo-wrap--bow-right">
          <img class="map-slot" src="assets/img/local-frente.jpg" alt="Frente de Las Castillo, con el cartel, la pérgola de madera y las mesas en la vereda" loading="lazy">
          ${XMAS_BOW}
        </div>
      </div>`;
  }

  /* ---------- Vistas ---------- */

  function viewHome() {
    const nuevos = D.products.filter((p) => p.isNew).slice(0, 4);
    return `
      <section class="hero">
        ${HERO_LINES}
        ${XMAS_SCENE}
        <div class="container split">
          <div class="stack">
            <p class="eyebrow">Moda · Don Torcuato</p>
            <h1 class="h1">Looks y café, <em>todo lo que necesitás</em></h1>
            <p class="lead">Ropa colorida y en tonos cálidos, elegida prenda por prenda. Mirá el catálogo, guardá tus favoritos y consultanos por WhatsApp.</p>
            <div class="row">
              <a class="btn" href="#/catalogo">Ver catálogo</a>
              <a class="btn btn--ghost" href="#/look">Look semanal</a>
            </div>
            <a class="social-link" href="${IG_URL}" target="_blank" rel="noopener">${icon('ig', 18)}${esc(D.store.instagram)}</a>
          </div>
          <div class="hero__media">
            <img src="assets/img/local-frente.jpg" alt="Frente de Las Castillo, con el cartel, la pérgola de madera y las mesas en la vereda">
            <span class="xmas-gifts" aria-hidden="true"></span>
          </div>
        </div>
      </section>

      ${LINES()}

      <section class="container section">
        <div class="section-head">
          <div><h2 class="h2">Nuevos ingresos</h2><p class="sub">Lo último que llegó al local.</p></div>
          <a class="link-arrow" href="#/catalogo">Ver todo el catálogo${icon('arrow', 16)}</a>
        </div>
        <div class="grid-products">${nuevos.map(productCard).join('')}</div>
      </section>`;
  }

  function viewCatalog() {
    return `
      ${pageHead('Catálogo', 'Catálogo', 'Ropa colorida y en tonos cálidos, elegida prenda por prenda. Guardá tus favoritos y consultanos por WhatsApp.')}
      <section class="container" style="padding-bottom:88px">
        <div class="toolbar">
          <div class="toolbar__top">
            <div class="search-field" role="search">
              ${icon('search', 18)}
              <label class="visually-hidden" for="cat-q">Buscar en el catálogo</label>
              <input id="cat-q" type="search" placeholder="${matchMedia('(max-width: 640px)').matches ? 'Buscá una prenda' : 'Buscá por prenda, color o categoría'}" autocomplete="off" enterkeyhint="search">
              <button class="icon-btn search-field__clear" type="button" data-clear-search aria-label="Borrar la búsqueda" hidden>${icon('close', 16)}</button>
            </div>
            <button class="pill pill--promo" type="button" data-promo-filter aria-pressed="false">${icon('tag', 16)}Promociones</button>
          </div>
          <div class="pills" role="group" aria-label="Categoría">
            ${D.categories.map((c) => `<button class="pill" type="button" data-cat="${c.id}" aria-pressed="false">${c.label}</button>`).join('')}
          </div>
          <div class="swatches" role="group" aria-label="Color">
            <span class="swatches__label" aria-hidden="true">Color</span>
            ${D.colors.map((c) => `<button class="swatch" type="button" data-color="${c.id}" aria-pressed="false" aria-label="${c.label}" title="${c.label}"><span style="background:${c.hex}"></span></button>`).join('')}
          </div>
        </div>
        <div class="toolbar-meta">
          <div class="row" style="gap:4px 12px"><span id="cat-count" aria-live="polite"></span><span id="cat-active" class="row" style="gap:4px 12px"></span></div>
          <label class="row" style="gap:10px">Ordenar
            <select class="select" id="cat-sort">
              <option value="nuevos">Nuevos primero</option>
              <option value="precio-asc">Precio: menor a mayor</option>
              <option value="precio-desc">Precio: mayor a menor</option>
              <option value="az">Nombre A–Z</option>
              <option value="za">Nombre Z–A</option>
            </select>
          </label>
        </div>
        <h2 class="visually-hidden">Prendas</h2>
        <div class="grid-products" id="cat-grid"></div>
        <div class="cat-more" id="cat-more"></div>
      </section>`;
  }

  /* ---------- Buscador del catálogo ----------
     Busca en el nombre, la categoría, los colores y «promo». Cada palabra buscada tiene que
     coincidir con el comienzo de una palabra de la prenda, o con su raíz sin plural ni género:
     «roja» encuentra «rojo», «jeans» encuentra «jean» y «pantalones» encuentra «pantalón». */
  const stem = (w) => {
    if (w.length > 4 && /[^aeiou]es$/.test(w)) w = w.slice(0, -2); // pantalones, azules, grises
    else if (w.length > 3 && /[^iu]s$/.test(w)) w = w.slice(0, -1); // rojas, jeans (no «gris»)
    return w.length > 3 ? w.replace(/[aeo]$/, '') : w; // roja/rojo, verde
  };
  const STOP_WORDS = new Set(['de', 'del', 'la', 'las', 'el', 'los', 'y', 'con', 'en', 'a', 'para', 'un', 'una']);
  /* Palabras que se usan para buscar y no están en el nombre. «Calzado» solo trae el calzado,
     aunque la categoría se llame «Accesorios y calzado». */
  const isFootwear = (p) => /bota|botita|botin|stiletto|zapat|sandalia|mocasin|zueco|ojota|chatita|alpargata|borcego|texana/.test(norm(p.name));
  const SEARCH_EXTRA = [
    [isFootwear, 'calzado zapatos botas'],
    [(p) => /anteojo/.test(norm(p.name)), 'lentes gafas'],
    [(p) => /pollera/.test(norm(p.name)), 'faldas']
  ];
  const searchWords = new Map(D.products.map((p) => {
    const cat = p.cat === 'accesorios' ? 'accesorios' : catLabel(p.cat);
    const text = norm([
      p.name, cat, ...p.colors.map((c) => colorById.get(c).label), p.promo ? 'promo promocion oferta' : '',
      ...SEARCH_EXTRA.filter(([test]) => test(p)).map(([, words]) => words)
    ].join(' '));
    return [p.id, text.split(/[^a-z0-9]+/).filter(Boolean).map((w) => [w, stem(w)])];
  }));
  const matchesWord = (id, q) => searchWords.get(id).some(([w, s]) => w.startsWith(q.w) || s === q.s);

  function filteredProducts() {
    const { cat, color, promo, q, sort } = state.catalog;
    // Cada palabra tiene que coincidir: «vestido rojo» trae los vestidos rojos
    const words = norm(q).split(/[^a-z0-9]+/).filter((w) => w && !STOP_WORDS.has(w)).map((w) => ({ w, s: stem(w) }));
    const list = D.products.filter((p) => (cat === 'todo' || p.cat === cat)
      && (!color || p.colors.includes(color))
      && (!promo || p.promo)
      && words.every((w) => matchesWord(p.id, w)));
    const byOrder = (a, b) => a.order - b.order;
    if (sort === 'precio-asc') return list.sort((a, b) => (finalPrice(a) - finalPrice(b)) || byOrder(a, b));
    if (sort === 'precio-desc') return list.sort((a, b) => (finalPrice(b) - finalPrice(a)) || byOrder(a, b));
    if (sort === 'az') return list.sort((a, b) => a.name.localeCompare(b.name, 'es'));
    if (sort === 'za') return list.sort((a, b) => b.name.localeCompare(a.name, 'es'));
    return list.sort((a, b) => (Number(!!b.isNew) - Number(!!a.isNew)) || byOrder(a, b));
  }

  /* El catálogo se muestra de a CAT_PAGE prendas; "Ver más" suma otra tanda.
     Cambiar un filtro o el orden vuelve a la primera tanda. */
  const CAT_PAGE = 24;

  function updateCatalog(more = false) {
    const c = state.catalog;
    $$('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === c.cat)));
    $$('[data-color]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.color === c.color)));
    $('[data-promo-filter]').setAttribute('aria-pressed', String(c.promo));
    const qInput = $('#cat-q');
    if (qInput.value !== c.q) qInput.value = c.q;
    $('[data-clear-search]').hidden = !c.q;
    const q = c.q.trim();
    const list = filteredProducts();
    const before = more ? c.shown : 0;
    c.shown = more ? c.shown + CAT_PAGE : CAT_PAGE;
    const visible = list.slice(0, c.shown);
    $('#cat-count').textContent = `${list.length} ${list.length === 1 ? 'prenda' : 'prendas'}`;
    const active = [
      q && `«${esc(q)}»`,
      c.cat !== 'todo' && catLabel(c.cat),
      c.color && colorById.get(c.color).label,
      c.promo && 'En promoción'
    ].filter(Boolean);
    $('#cat-active').innerHTML = active.length
      ? `<span>· ${active.join(' · ')}</span><button class="text-btn" type="button" data-clear-filters>Limpiar filtros</button>`
      : '';
    $('#cat-grid').innerHTML = list.length
      ? visible.map(productCard).join('')
      : `<div class="empty">
          <p class="h3">${q ? `No encontramos «${esc(q)}»` : 'No hay prendas con esos filtros'}</p>
          <p class="muted" style="margin:0">${q ? 'Probá con otra palabra, como “vestido”, “rosa” o “accesorios”, o sacá algún filtro.' : 'Probá con otro color o categoría.'}</p>
          <button class="btn btn--ghost btn--sm" type="button" data-clear-filters>Limpiar filtros</button>
        </div>`;
    $('#cat-more').innerHTML = list.length > visible.length
      ? `<p>Viendo ${visible.length} de ${list.length} prendas</p>
         <button class="btn btn--ghost" type="button" data-cat-more>Ver más prendas</button>`
      : '';
    /* Con "Ver más", el foco pasa a la primera prenda nueva para seguir recorriendo con teclado */
    if (more) $$('#cat-grid .product__name button')[before]?.focus({ preventScroll: true });
    const open = currentRoute().params;
    const keep = Object.fromEntries(OVERLAY_KEYS.filter((k) => open.has(k)).map((k) => [k, open.get(k)]));
    // Los filtros quedan en la dirección: #/catalogo?cat=vestidos&color=rojo&promo=1&q=largo
    const params = new URLSearchParams();
    if (c.cat !== 'todo') params.set('cat', c.cat);
    if (c.color) params.set('color', c.color);
    if (c.promo) params.set('promo', '1');
    if (q) params.set('q', q);
    history.replaceState(history.state, '', buildHash({ path: 'catalogo', params, anchor: '' }, keep));
    currentBase = buildHash(currentRoute());
  }

  function viewLook() {
    // Looks anteriores: todos menos el de esta semana (el primero), que se ve desde el menú
    const past = D.looks.map((L, i) => [L, i]).slice(1);
    return `
      <section class="section--alt"><div class="container section">${lookBlock(state.look, { h: 'h1' })}</div></section>
      ${past.length ? `
      <section class="container section">
        <div class="section-head">
          <div><h2 class="h2">Looks anteriores</h2><p class="sub">Tocá una semana para ver cómo lo combinamos.</p></div>
        </div>
        <div class="weeks">
          ${past.map(([L, i]) => `
          <a class="week-card" href="${lookHash(i)}" aria-current="${i === state.look}">
            ${pic({ ...L, alt: '' })}
            <small>${esc(L.week.toUpperCase())}</small>
            <strong>${esc(L.title)} <em>${esc(L.titleEm)}</em></strong>
          </a>`).join('')}
        </div>
      </section>` : ''}`;
  }

  function viewNews() {
    return `
      ${pageHead('Novedades', 'Novedades', 'Lo que pasa en Las Castillo: novedades del local, looks y el café.')}
      <section class="container" style="padding-bottom:88px">
        <div class="pills" role="group" aria-label="Filtrar novedades" style="margin-bottom:32px">
          ${D.newsTags.map((t) => `<button class="pill" type="button" data-news-tag="${t}" aria-pressed="false">${t}</button>`).join('')}
        </div>
        <h2 class="visually-hidden">Todas las novedades</h2>
        <div class="grid-news" id="news-grid"></div>
      </section>`;
  }

  function updateNews() {
    $$('[data-news-tag]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.newsTag === state.newsTag)));
    const list = D.news.filter((n) => state.newsTag === 'Todas' || n.tag === state.newsTag);
    $('#news-grid').innerHTML = list.map(newsCard).join('');
  }

  const field = (id, label, control, full = false) => `
    <div class="field${full ? ' field--full' : ''}">
      <label for="${id}">${label}</label>
      ${control}
      <span class="field__error" id="${id}-err"></span>
    </div>`;

  /* Reservas: el café abre de lunes a sábado de 9 a 19 h y la última mesa se reserva a las 18:30.
     Para hoy solo quedan los horarios que todavía no pasaron. Se reserva desde 6 personas. */
  const RESERVE_FIRST = 9 * 60;
  const RESERVE_LAST = 18 * 60 + 30;
  const PEOPLE_MIN = 6;
  const PEOPLE_MAX = 12;
  const nowMinutes = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
  function reserveSlots(date) {
    const today = date === isoDate(new Date());
    const slots = [];
    for (let m = RESERVE_FIRST; m <= RESERVE_LAST; m += 30) {
      if (!today || m > nowMinutes()) slots.push(`${Math.floor(m / 60)}:${pad(m % 60)}`);
    }
    return slots;
  }
  /* Primer día que se puede elegir: hoy, o mañana si hoy ya no quedan horarios */
  function firstReserveDay() {
    const d = new Date();
    if (nowMinutes() >= RESERVE_LAST) d.setDate(d.getDate() + 1);
    return isoDate(d);
  }
  const timeOptions = (date, keep = '') => `<option value="">Elegí un horario</option>${reserveSlots(date)
    .map((h) => `<option${h === keep ? ' selected' : ''}>${h}</option>`).join('')}`;
  /* Al cambiar el día, el horario muestra solo los que quedan */
  function updateReserveTimes() {
    const sel = $('#r-time');
    sel.innerHTML = timeOptions($('#r-date').value, sel.value);
  }

  function reserveForm() {
    return `
      <form class="form" id="reserve-form" novalidate>
        <h3 class="h3 field--full">Tu reserva</h3>
        ${field('r-name', 'Nombre', '<input id="r-name" name="name" autocomplete="given-name" aria-describedby="r-name-err" required>')}
        ${field('r-phone', 'Teléfono', '<input id="r-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="11 1234 5678" aria-describedby="r-phone-err" required>')}
        ${field('r-date', 'Día', `<input id="r-date" name="date" type="date" min="${firstReserveDay()}" aria-describedby="r-date-err" required>`)}
        ${field('r-time', 'Horario', `<select id="r-time" name="time" aria-describedby="r-time-err" required>${timeOptions('')}</select>`)}
        <div class="field">
          <span class="label" id="r-people-label">Personas <span class="muted">(desde ${PEOPLE_MIN})</span></span>
          <div class="stepper" role="group" aria-labelledby="r-people-label">
            <button type="button" data-step="-1" aria-label="Una persona menos"${state.people <= PEOPLE_MIN ? ' disabled' : ''}>−</button>
            <output id="r-people" aria-live="polite">${state.people}</output>
            <button type="button" data-step="1" aria-label="Una persona más"${state.people >= PEOPLE_MAX ? ' disabled' : ''}>+</button>
          </div>
        </div>
        <fieldset class="field fieldset">
          <legend>Dónde</legend>
          <div class="row" style="gap:8px">
            <label class="pill radio-pill"><input type="radio" name="zone" value="adentro" checked>Adentro</label>
            <label class="pill radio-pill"><input type="radio" name="zone" value="vereda">En la vereda</label>
          </div>
        </fieldset>
        ${field('r-notes', 'Comentarios (opcional)', '<textarea id="r-notes" name="notes" placeholder="Cumpleaños, silla para bebé, etc."></textarea>', true)}
        <p class="form-note field--full">${icon('wa', 16)}<span>Al reservar se abre WhatsApp con tu reserva ya escrita: solo tenés que enviarla.</span></p>
        <button class="btn field--full" type="submit">${icon('wa', 18)}Reservar por WhatsApp</button>
      </form>`;
  }

  function submitReserve(form) {
    const f = Object.fromEntries(new FormData(form));
    const errors = {};
    if (!f.name.trim()) errors['r-name'] = 'Contanos tu nombre.';
    if (f.phone.replace(/\D/g, '').length < 8) errors['r-phone'] = 'Ingresá un teléfono válido.';
    if (!f.date) errors['r-date'] = 'Elegí un día.';
    else if (f.date < isoDate(new Date())) errors['r-date'] = 'Elegí un día a partir de hoy.';
    else if (new Date(`${f.date}T12:00`).getDay() === 0) errors['r-date'] = 'Los domingos está cerrado. Elegí otro día.';
    else if (!reserveSlots(f.date).length) errors['r-date'] = 'Hoy ya no quedan horarios. Elegí otro día.';
    if (!f.time) errors['r-time'] = 'Elegí un horario.';
    else if (f.date && !errors['r-date'] && !reserveSlots(f.date).includes(f.time)) {
      errors['r-time'] = 'Ese horario ya pasó. Elegí otro.';
      updateReserveTimes();
    }

    ['r-name', 'r-phone', 'r-date', 'r-time'].forEach((id) => {
      const input = $(`#${id}`);
      const msg = errors[id] || '';
      input.closest('.field').classList.toggle('has-error', !!msg);
      input.setAttribute('aria-invalid', String(!!msg));
      $(`#${id}-err`).textContent = msg;
    });

    const firstError = Object.keys(errors)[0];
    if (firstError) { $(`#${firstError}`).focus(); return; }

    const [y, m, d] = f.date.split('-').map(Number);
    const fecha = new Date(y, m - 1, d).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', '');
    const n = state.people;
    const people = `${n} ${n === 1 ? 'persona' : 'personas'}`;
    const zone = f.zone === 'vereda' ? 'en la vereda' : 'adentro';
    const msg = [
      '¡Hola! Quiero reservar una mesa en el Coffee Club.',
      `Nombre: ${f.name.trim()}`,
      `Día: ${fecha}`,
      `Horario: ${f.time} h`,
      `Personas: ${n}`,
      `Lugar: ${zone}`,
      `Teléfono: ${f.phone.trim()}`,
      f.notes.trim() && `Comentarios: ${f.notes.trim()}`
    ].filter(Boolean).join('\n');
    const number = D.store.cafeWhatsappNumber || D.store.whatsappNumber;
    openWa(msg, number);
    $('#reserve-box').innerHTML = `
      <div class="success" id="reserve-success" tabindex="-1">
        <span class="success__icon">${icon('check', 28)}</span>
        <h3 class="h3">¡Listo, ${esc(f.name.trim())}!</h3>
        <p class="muted" style="margin:0;font-size:17px;line-height:1.6">Te abrimos WhatsApp con tu reserva: el <strong>${fecha}</strong> a las <strong>${esc(f.time)}</strong>, mesa para ${people} ${zone}. Mandá el mensaje y te confirmamos por ahí.</p>
        <div class="row">
          <a class="btn" href="${waUrl(msg, number)}" target="_blank" rel="noopener">${icon('wa', 18)}Abrir WhatsApp de nuevo</a>
          <button class="btn btn--ghost" type="button" data-reserve-again>Hacer otra reserva</button>
        </div>
      </div>`;
    $('#reserve-success').focus();
  }

  function viewCafe() {
    const s = D.store;
    return `
      <section class="container section split cafe-hero">
        <div class="stack">
          <p class="eyebrow">Las Castillo Coffee Club</p>
          <h1 class="h1">Café, pastelería <em>y un rato para vos</em></h1>
          <p class="lead">Café, cosas dulces, tostados y almuerzos. En las mesas de mármol o al aire libre, bajo la pérgola de la vereda.</p>
          <div class="info-list">
            <div>${icon('clock')}<span>${esc(s.cafeHours)}</span></div>
            <div>${icon('sun')}<span>Mesas adentro y en la vereda</span></div>
            <div>${icon('cash')}<span>${esc(D.menuNote)}</span></div>
            <div>${icon('ig')}<a href="${s.cafeInstagramUrl}" target="_blank" rel="noopener">${esc(s.cafeInstagram)}</a></div>
          </div>
          <div class="row">
            <a class="btn" href="#/cafe#carta">Ver la carta</a>
            <a class="btn btn--ghost" href="#/cafe#reservar">Reservá tu mesa</a>
          </div>
        </div>
        <div class="hero__media">
          <img src="assets/img/cafe-mesa.jpg" alt="Mesa de mármol con cafés, tarta de limón, tostada con palta y una cartera crema">
          <span class="xmas-gifts" aria-hidden="true"></span>
        </div>
      </section>

      ${LINES()}

      <section class="container section" id="carta">
        <div class="section-head">
          <div><h2 class="h2">La carta</h2><p class="sub">${esc(D.menuNote)}.</p></div>
        </div>
        <div class="pills menu-tabs" role="group" aria-label="Secciones de la carta">
          ${D.menu.map((m) => `<button class="pill" type="button" data-menu-tab="${m.id}" aria-pressed="false">${m.label}</button>`).join('')}
        </div>
        <div class="menu" id="menu-list" aria-live="polite"></div>
      </section>

      <section class="section--alt" id="reservar">
        <div class="container section split" style="align-items:start">
          <div class="stack">
            <p class="eyebrow">Reservas</p>
            <h2 class="h2">Reservá tu mesa</h2>
            <p class="lead">Reservas para grupos desde ${PEOPLE_MIN} personas. Elegí día, horario y si preferís adentro o en la vereda. Te confirmamos por WhatsApp.</p>
            <div class="photo-wrap">
              <img class="reserve-photo" src="assets/img/vereda.jpg" alt="Mesas al aire libre bajo la pérgola de madera" loading="lazy" style="width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:var(--radius-lg)">
              ${XMAS_BOW}
            </div>
          </div>
          <div class="reserve" id="reserve-box">${reserveForm()}</div>
        </div>
      </section>`;
  }

  function updateMenu() {
    $$('[data-menu-tab]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.menuTab === state.menuTab)));
    const section = D.menu.find((m) => m.id === state.menuTab);
    $('#menu-list').innerHTML = section.groups.map(menuGroup).join('');
  }

  function viewLocal() {
    return `
      <section class="container section">${localBlock('h1')}</section>
      <section class="container" style="padding-bottom:88px">
        <div class="section-head">
          <div><h2 class="h2">Cómo llegar</h2><p class="sub">${esc(D.store.address)}. ${esc(D.store.hours)}.</p></div>
          <a class="link-arrow" href="${D.store.mapsUrl}" target="_blank" rel="noopener">Abrir en Google Maps${icon('arrow', 16)}</a>
        </div>
        <iframe class="map-embed" src="${D.store.mapsEmbedUrl}" title="Mapa con la ubicación de Las Castillo en ${esc(D.store.address)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      </section>
      <section class="section--alt">
        <div class="container section">
          <div class="section-head">
            <div><h2 class="h2">Cómo comprar</h2><p class="sub">Simple, como en el local.</p></div>
          </div>
          <ol class="steps">
            <li>
              <span class="steps__n">1</span>
              <h3 class="h3">Elegí</h3>
              <p>Mirá el catálogo y el look de la semana. Guardá lo que te guste en favoritos.</p>
              <a class="link-arrow" href="#/catalogo">Ir al catálogo${icon('arrow', 16)}</a>
            </li>
            <li>
              <span class="steps__n">2</span>
              <h3 class="h3">Consultanos</h3>
              <p>Escribinos por WhatsApp con tus favoritos y te confirmamos talles y stock. Si no te respondimos, mandá un ❤️ y tu mensaje vuelve a aparecer arriba.</p>
              <button class="link-arrow" type="button" data-action="open-favs">Ver mis favoritos${icon('arrow', 16)}</button>
            </li>
            <li>
              <span class="steps__n">3</span>
              <h3 class="h3">Pasá a probarte</h3>
              <p>Vení al local a buscar tus prendas y, si querés, quedate a tomar un café.</p>
              <a class="link-arrow" href="#/cafe#carta">Ver la carta${icon('arrow', 16)}</a>
            </li>
          </ol>
        </div>
      </section>`;
  }

  /* ---------- Router ---------- */

  const VIEWS = {
    '': { title: 'Looks y café', render: viewHome },
    novedades: { title: 'Novedades', render: viewNews, mount: updateNews },
    look: { title: 'Look semanal', render: viewLook },
    catalogo: {
      title: 'Catálogo',
      render: viewCatalog,
      mount: () => { $('#cat-sort').value = state.catalog.sort; updateCatalog(); }
    },
    cafe: { title: 'Café', render: viewCafe, mount: updateMenu },
    local: { title: 'El local', render: viewLocal }
  };

  function parseHash() {
    let h = location.hash.slice(1);
    if (h && !h.startsWith('/')) return null; // ancla común, por ejemplo #app
    h = h.replace(/^\//, '');
    let anchor = '';
    const ai = h.indexOf('#');
    if (ai >= 0) { anchor = h.slice(ai + 1); h = h.slice(0, ai); }
    const [path, qs = ''] = h.split('?');
    return { path, params: new URLSearchParams(qs), anchor };
  }

  /* La ficha de una prenda, una novedad y los paneles de favoritos y búsqueda también van en la
     dirección: #/catalogo?prenda=jean, #/novedades?nota=mesitas, #/?panel=favoritos.
     Así cada prenda tiene un link para compartir, y el botón Atrás del celular cierra la ventana
     en lugar de salir de la página. */
  const OVERLAY_KEYS = ['prenda', 'nota', 'guardar', 'panel'];
  let currentBase = null; // la página dibujada, sin la ventana

  const currentRoute = () => parseHash() || { path: '', params: new URLSearchParams(), anchor: '' };
  const lookHash = (i) => (i > 0 ? `#/look?semana=${i}` : '#/look');

  function buildHash(route, overlay = {}) {
    const p = new URLSearchParams(route.params);
    OVERLAY_KEYS.forEach((k) => p.delete(k));
    Object.entries(overlay).forEach(([k, v]) => p.set(k, v));
    const qs = p.toString();
    return `#/${route.path}${qs ? `?${qs}` : ''}${route.anchor ? `#${route.anchor}` : ''}`;
  }

  /* Abre una ventana: suma un paso al historial, o lo reemplaza si ya había otra abierta */
  function showOverlay(key, value) {
    const hash = buildHash(currentRoute(), { [key]: value });
    if (history.state && history.state.lcOverlay) history.replaceState({ lcOverlay: true }, '', hash);
    else history.pushState({ lcOverlay: true }, '', hash);
    router();
  }

  /* Cierra la ventana: vuelve un paso si la abrimos nosotros; si llegaron con el link, la saca de la dirección */
  function hideOverlay() {
    if (!openOverlayEl()) return;
    const route = currentRoute();
    if (!OVERLAY_KEYS.some((k) => route.params.has(k))) { closeOverlays(); return; }
    if (history.state && history.state.lcOverlay) history.back();
    else { history.replaceState(null, '', buildHash(route)); router(); }
  }

  function syncOverlay(params) {
    const prenda = params.get('prenda');
    const nota = params.get('nota');
    const guardar = params.get('guardar');
    const panel = params.get('panel');
    let want = null;
    if (prenda && productById.has(prenda)) want = `prenda:${prenda}`;
    else if (nota && D.news.some((n) => n.id === nota)) want = `nota:${nota}`;
    else if (guardar && sheetItems(guardar)) want = `guardar:${guardar}`;
    else if (panel === 'favoritos') want = `panel:${panel}`;
    if (want === shownOverlay) return;
    if (!want) { closeOverlays(); return; }
    if (want.startsWith('prenda:')) openProduct(prenda);
    else if (want.startsWith('nota:')) openNews(nota);
    else if (want.startsWith('guardar:')) openSaveSheet(guardar);
    else { renderDrawer(); openOverlay('#drawer'); }
    shownOverlay = want;
  }

  function router({ focusMain = true, force = false } = {}) {
    let route = parseHash();
    if (!route) {
      if (app.childElementCount) return;
      route = { path: '', params: new URLSearchParams(), anchor: '' };
    }
    const key = VIEWS[route.path] ? route.path : '';
    const view = VIEWS[key];

    // Misma página: solo se abre o se cierra la ventana que pide la dirección
    const base = buildHash({ ...route, path: key });
    if (!force && base === currentBase && app.childElementCount) { syncOverlay(route.params); return; }
    currentBase = base;

    if (key === 'catalogo') {
      const cat = route.params.get('cat');
      state.catalog.cat = D.categories.some((c) => c.id === cat) ? cat : 'todo';
      const color = route.params.get('color');
      state.catalog.color = colorById.has(color) ? color : null;
      state.catalog.promo = route.params.get('promo') === '1';
      state.catalog.q = (route.params.get('q') || '').slice(0, 60);
    }
    if (key === 'look') {
      const n = Number(route.params.get('semana'));
      state.look = Number.isInteger(n) && n > 0 && n < D.looks.length ? n : 0;
    }

    closeOverlays(false);
    closeMenu();
    app.innerHTML = `<div class="view">${view.render()}</div>`;
    if (view.mount) view.mount();
    syncFavs();

    document.title = `${view.title} · Las Castillo`;
    $$('.nav a').forEach((a) => {
      if (a.dataset.route === key) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    const target = route.anchor && document.getElementById(route.anchor);
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    else window.scrollTo({ top: 0, behavior: 'instant' });
    if (focusMain) app.focus({ preventScroll: true });
    syncOverlay(route.params);
  }

  /* ---------- Demo de temporada: Navidad ----------
     El botón «Demo Navidad» pone y saca la decoración (guirnalda con moño, árbol, bolas y regalos,
     brillos, nieve y mensaje de fiestas). Todo está en el CSS, bajo html.is-xmas;
     para otra fecha alcanza con otra clase y sus estilos. No se guarda: al recargar vuelve la de siempre. */
  function setXmas(on) {
    document.documentElement.classList.toggle('is-xmas', on);
    $('.xmas-btn').setAttribute('aria-pressed', String(on));
    toast(on ? 'Así se vería la página para las fiestas' : 'Volvió la página de siempre');
  }

  /* ---------- Menú mobile ---------- */

  function setMenu(open) {
    const nav = $('#nav');
    const btn = $('.menu-btn');
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  const closeMenu = () => setMenu(false);

  /* ---------- Eventos ---------- */

  document.addEventListener('click', (e) => {
    const t = e.target;
    const hit = (sel) => t.closest(sel);
    let el;

    // Link de la nota de Navidad: además de ir al inicio, prende la decoración
    if (hit('[data-xmas-on]') && !document.documentElement.classList.contains('is-xmas')) setXmas(true);

    if ((el = hit('[data-action]'))) {
      const action = el.dataset.action;
      if (action === 'open-favs') {
        showOverlay('panel', 'favoritos');
      } else if (action === 'close-overlay') {
        hideOverlay();
      } else if (action === 'toggle-menu') {
        setMenu(!$('#nav').classList.contains('is-open'));
      } else if (action === 'xmas') {
        setXmas(el.getAttribute('aria-pressed') !== 'true');
      }
      return;
    }

    if ((el = hit('[data-fav]'))) {
      const p = productById.get(el.dataset.fav);
      if (state.favs.has(p.id)) {
        removeFav(p.id);
        toast(`Quitaste «${p.name}» de favoritos`);
      } else {
        showOverlay('guardar', p.id); // antes de guardarla, pregunta el talle
      }
      return;
    }
    if ((el = hit('[data-modal-fav]'))) { modalFav(el.dataset.modalFav); return; }
    if ((el = hit('[data-unfav]'))) { removeFav(el.dataset.unfav); return; }
    if ((el = hit('[data-product]'))) { showOverlay('prenda', el.dataset.product); return; }
    if ((el = hit('[data-share]'))) { shareProduct(el.dataset.share); return; }

    if ((el = hit('[data-size]'))) {
      state.modalSize = el.dataset.size;
      $$('#modal [data-size]').forEach((b) => b.setAttribute('aria-pressed', String(b === el)));
      $('#size-hint').textContent = '';
      renderModalFav();
      return;
    }
    if ((el = hit('[data-opt-color]'))) {
      state.modalColor = el.dataset.optColor;
      $$('#modal [data-opt-color]').forEach((b) => b.setAttribute('aria-pressed', String(b === el)));
      $('#color-hint').textContent = '';
      renderModalFav();
      return;
    }
    if ((el = hit('[data-pick]'))) {
      const id = el.dataset.pick;
      const kind = el.hasAttribute('data-pick-color') ? 'color' : 'size';
      state.picks.get(id)[kind] = kind === 'color' ? el.dataset.pickColor : el.dataset.pickSize;
      $$(`#modal [data-pick="${id}"][data-pick-${kind}]`).forEach((b) => b.setAttribute('aria-pressed', String(b === el)));
      const p = productById.get(id);
      const v = state.picks.get(id);
      // La pista se borra cuando ya no falta nada; si falta lo otro, lo dice
      const hint = $(`#pick-hint-${id}`);
      if (hint.textContent) hint.textContent = isComplete(p, v) ? '' : `Elegí ${missingText(p, v)}`;
      return;
    }
    if (hit('[data-save-sheet]')) { saveSheet(); return; }

    if ((el = hit('[data-cat]'))) { state.catalog.cat = el.dataset.cat; updateCatalog(); return; }
    if (hit('[data-cat-more]')) { updateCatalog(true); return; }
    if ((el = hit('[data-color]'))) {
      const c = el.dataset.color;
      state.catalog.color = state.catalog.color === c ? null : c;
      updateCatalog();
      return;
    }
    if (hit('[data-promo-filter]')) { state.catalog.promo = !state.catalog.promo; updateCatalog(); return; }
    if (hit('[data-clear-search]')) {
      state.catalog.q = '';
      updateCatalog();
      $('#cat-q').focus();
      return;
    }
    if (hit('[data-clear-filters]')) {
      Object.assign(state.catalog, { cat: 'todo', color: null, promo: false, q: '' });
      updateCatalog();
      return;
    }

    if ((el = hit('[data-save-look]'))) { showOverlay('guardar', `look-${el.dataset.saveLook}`); return; }

    if ((el = hit('[data-news-tag]'))) { state.newsTag = el.dataset.newsTag; updateNews(); return; }
    if ((el = hit('[data-news]'))) { showOverlay('nota', el.dataset.news); return; }
    if ((el = hit('[data-menu-tab]'))) { state.menuTab = el.dataset.menuTab; updateMenu(); return; }

    if ((el = hit('[data-step]'))) {
      state.people = Math.min(PEOPLE_MAX, Math.max(PEOPLE_MIN, state.people + Number(el.dataset.step)));
      $('#r-people').textContent = state.people;
      $('[data-step="-1"]').disabled = state.people <= PEOPLE_MIN;
      $('[data-step="1"]').disabled = state.people >= PEOPLE_MAX;
      return;
    }
    if (hit('[data-reserve-again]')) {
      $('#reserve-box').innerHTML = reserveForm();
      $('#r-name').focus();
      return;
    }

    if (hit('[data-consult-favs]')) {
      const missing = [...state.favs].find(([id, v]) => !isComplete(productById.get(id), v));
      if (missing) {
        const [id, v] = missing;
        const p = productById.get(id);
        const noColor = needsColor(p) && !v.color;
        toast(`Elegí ${missingText(p, v)} de «${p.name}» antes de consultar`);
        $(noColor ? `[data-fav-color="${id}"]` : `[data-fav-size="${id}"]`)?.focus();
        return;
      }
      openWa(favsMessage());
      return;
    }
    if (hit('[data-clear-favs]')) {
      state.favs.clear();
      storage.set('lc-favs', []);
      syncFavs();
      toast('Vaciaste tus favoritos');
      return;
    }

    if (hit('.nav__wa')) { closeMenu(); return; } // abre WhatsApp y cierra el menú
    if ((el = hit('a[href^="#/"]'))) {
      closeMenu();
      const href = el.getAttribute('href');
      if (href === location.hash) { e.preventDefault(); router({ force: true }); return; }
      // Un link a la página que ya está abierta, desde una ventana: solo la cierra
      if (openOverlayEl() && href === buildHash(currentRoute())) { e.preventDefault(); hideOverlay(); }
      return;
    }

    // Clic en el fondo oscuro de un overlay
    if (t.classList && t.classList.contains('overlay')) hideOverlay();
  });

  /* Resalta el número del look y su prenda en la lista a la vez, con el mouse o el teclado.
     Con el dedo no: el toque abre la ficha igual que en el catálogo, sin dejar nada pintado. */
  const setSpot = (id) => $$('[data-spot]').forEach((el) => el.classList.toggle('is-active', el.dataset.spot === id));
  const spotOf = (e) => e.target.closest && e.target.closest('[data-spot]');
  document.addEventListener('pointerover', (e) => {
    const s = e.pointerType === 'mouse' && spotOf(e);
    if (s) setSpot(s.dataset.spot);
  });
  document.addEventListener('focusin', (e) => {
    const s = spotOf(e);
    if (s && e.target.matches(':focus-visible')) setSpot(s.dataset.spot);
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'cat-sort') { state.catalog.sort = e.target.value; updateCatalog(); return; }
    if (e.target.id === 'r-date') { updateReserveTimes(); return; }
    // Cambiar el talle o el color de una prenda desde favoritos
    const ds = e.target.dataset || {};
    const id = ds.favSize || ds.favColor;
    if (id && e.target.value && state.favs.has(id)) {
      const attr = ds.favSize ? 'data-fav-size' : 'data-fav-color';
      setFav(id, { ...state.favs.get(id), [ds.favSize ? 'size' : 'color']: e.target.value });
      const select = $(`[${attr}="${id}"]`);
      if (select) select.focus();
    }
  });

  /* Buscador del catálogo: filtra mientras se escribe, junto con los demás filtros */
  document.addEventListener('input', (e) => {
    if (e.target.id === 'cat-q') { state.catalog.q = e.target.value.slice(0, 60); updateCatalog(); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.target.id === 'cat-q' && e.key === 'Enter') {
      e.preventDefault();
      e.target.blur(); // en el celular, baja el teclado para ver los resultados
    }
  });

  document.addEventListener('submit', (e) => {
    if (e.target.id === 'reserve-form') { e.preventDefault(); submitReserve(e.target); }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (openOverlayEl()) hideOverlay(); else closeMenu();
      return;
    }
    if (e.key === 'Tab') {
      const overlay = openOverlayEl();
      if (!overlay) return;
      const f = focusables(overlay);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  window.addEventListener('hashchange', () => router());

  $$('[data-wa-link]').forEach((a) => { a.href = waUrl(WA_HELLO); });
  syncFavs();
  router({ focusMain: false });
})();
