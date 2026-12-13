/* ==========================================================================
   Las Castillo · hilos del fondo
   Tres líneas finas que viven detrás del contenido y se mueven con el
   scroll: bajan por la página, cambian de forma y de largo, y de a ratos
   dan una vuelta. Al subir, desandan el camino.
   Todo sale de la posición del scroll, así que con la página quieta no se
   dibuja nada. Con "reducir movimiento" quedan quietas.
   ========================================================================== */

(function () {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const TAU = Math.PI * 2;

  /* Cada hilo, en unidades de pantalla (ancho y alto = 1):
     cx/ax/bx  centro y amplitud de las ondas horizontales
     cabeza    a qué altura de la pantalla anda la punta (y cuánto oscila)
     largo     cuánto camino se ve y cuánto se estira y se encoge
     cada/en/dura/radio  cada cuánto da una vuelta, dónde, qué tan rápido
                         y de qué tamaño */
  const HILOS = [
    {
      cx: 0.5, ax: 0.36, f1: 1.05, p1: 0.6, bx: 0.08, f2: 2.6, p2: 1.3,
      cabeza: 0.78, cabezaAmp: 0.22, cabezaF: 0.9, cabezaP: 0.2,
      largo: 2.6, largoAmp: 0.25, largoF: 1.1, largoP: 1.1,
      cada: 2.3, en: 0.42, dura: 0.2, radio: 0.075, giro: 1,
      ancho: 1.6, color: '#D7CDC1',
    },
    {
      cx: 0.24, ax: 0.2, f1: 1.4, p1: 2.6, bx: 0.07, f2: 3.1, p2: 0.2,
      cabeza: 0.98, cabezaAmp: 0.2, cabezaF: 0.7, cabezaP: 2.4,
      largo: 2.2, largoAmp: 0.3, largoF: 0.8, largoP: 3.3,
      cada: 2.9, en: 0.7, dura: 0.18, radio: 0.06, giro: -1,
      ancho: 1.2, color: '#DDD4C9',
    },
    {
      cx: 0.78, ax: 0.2, f1: 1.25, p1: 4.1, bx: 0.07, f2: 2.9, p2: 2.2,
      cabeza: 0.55, cabezaAmp: 0.25, cabezaF: 0.6, cabezaP: 4.0,
      largo: 1.8, largoAmp: 0.35, largoF: 1.3, largoP: 0.4,
      cada: 3.3, en: 0.2, dura: 0.18, radio: 0.055, giro: 1,
      ancho: 1.1, color: '#DDD4C9',
    },
  ];

  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'bg-lines');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.setAttribute('fill', 'none');
  const defs = document.createElementNS(NS, 'defs');
  svg.appendChild(defs);

  // Un degradé por hilo, para que las puntas se desvanezcan en vez de cortarse.
  const trazos = HILOS.map((h, i) => {
    const grad = document.createElementNS(NS, 'linearGradient');
    grad.id = 'lc-hilo-' + i;
    grad.setAttribute('gradientUnits', 'userSpaceOnUse');
    [[0, 0], [0.22, 1], [0.86, 1], [1, 0.15]].forEach(([offset, opacity]) => {
      const stop = document.createElementNS(NS, 'stop');
      stop.setAttribute('offset', offset);
      stop.setAttribute('stop-color', h.color);
      stop.setAttribute('stop-opacity', opacity);
      grad.appendChild(stop);
    });
    defs.appendChild(grad);

    const path = document.createElementNS(NS, 'path');
    path.setAttribute('stroke', 'url(#lc-hilo-' + i + ')');
    path.setAttribute('stroke-width', h.ancho);
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);
    return { path, grad };
  });

  document.body.appendChild(svg);

  let W = 0;      // ancho de la pantalla en px
  let H = 0;      // alto de la pantalla en px
  let U = 1;      // "una pantalla" de scroll, en px (no cambia con la barra del celular)
  let amp = 1;    // en pantallas angostas las ondas se abren un poco más
  let R = 1;      // escala de las vueltas
  let N = 150;    // puntos por hilo
  let VEL = 2.2;  // cuánto camino recorre cada hilo por pantalla de scroll

  const suave = (t) => {
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    return t * t * t * (t * (t * 6 - 15) + 10);
  };

  // Posición del punto t (medido en camino recorrido) del hilo h, con la
  // página scrolleada s pantallas. Cada pantalla de scroll avanza VEL de
  // camino: el hilo queda casi pegado a la página y va "dibujándose" hacia
  // abajo; las ondas secundarias cambian con s, así que también cambia de forma.
  function punto(h, t, s, out) {
    let x = W * (h.cx
      + h.ax * amp * Math.sin(h.f1 * t + h.p1)
      + h.bx * amp * Math.sin(h.f2 * t + h.p2 + 0.9 * s));
    let y = U * (t / VEL - s + 0.06 * Math.sin(1.3 * t + 2 * h.p1 - 0.7 * s));

    const q = t / h.cada;
    const n = Math.floor(q);
    const e = suave((q - n - h.en) / h.dura);
    if (e > 0 && e < 1) {
      const a = TAU * e;
      const r = R * h.radio * (1 + 0.2 * Math.sin(n * 2.1 + h.p2));
      const lado = (n % 2 ? -1 : 1) * h.giro;
      x += lado * r * (Math.cos(a) - 1);
      y += r * Math.sin(a);
    }
    out.x = x;
    out.y = y;
  }

  const pt = { x: 0, y: 0 };
  const xs = new Float32Array(400);
  const ys = new Float32Array(400);
  const f = (v) => Math.round(v * 10) / 10;

  function dibujar(s) {
    HILOS.forEach((h, i) => {
      const cabeza = VEL * (s + h.cabeza + h.cabezaAmp * Math.sin(h.cabezaF * s + h.cabezaP));
      const largo = h.largo * (1 + h.largoAmp * Math.sin(h.largoF * s + h.largoP));
      const t0 = cabeza - largo;

      for (let k = 0; k <= N; k++) {
        punto(h, t0 + (largo * k) / N, s, pt);
        xs[k] = pt.x;
        ys[k] = pt.y;
      }

      // Curvas suaves: cada punto es control y la mitad entre dos es el ancla.
      let d = 'M' + f(xs[0]) + ' ' + f(ys[0]);
      for (let k = 1; k < N; k++) {
        d += 'Q' + f(xs[k]) + ' ' + f(ys[k]) + ' '
          + f((xs[k] + xs[k + 1]) / 2) + ' ' + f((ys[k] + ys[k + 1]) / 2);
      }
      d += 'L' + f(xs[N]) + ' ' + f(ys[N]);

      const { path, grad } = trazos[i];
      path.setAttribute('d', d);
      grad.setAttribute('x1', f(xs[0]));
      grad.setAttribute('y1', f(ys[0]));
      grad.setAttribute('x2', f(xs[N]));
      grad.setAttribute('y2', f(ys[N]));
    });
  }

  /* ---------- Scroll con inercia ---------- */

  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)');
  let destino = 0;
  let actual = 0;
  let raf = 0;
  let previo = 0;

  const scrollEnPantallas = () => window.scrollY / U;

  function cuadro(ahora) {
    const dt = previo ? Math.min(0.05, (ahora - previo) / 1000) : 1 / 60;
    previo = ahora;

    let falta = destino - actual;
    // Un salto grande (cambio de sección, tecla Fin): no rebobinar todo el camino.
    if (Math.abs(falta) > 1.5) {
      actual = destino - Math.sign(falta) * 0.4;
      falta = destino - actual;
    }
    actual += falta * (1 - Math.exp(-dt / 0.12));
    if (Math.abs(destino - actual) < 0.0003) actual = destino;

    dibujar(actual);

    if (actual === destino) {
      raf = 0;
      previo = 0;
    } else {
      raf = requestAnimationFrame(cuadro);
    }
  }

  function alScrollear() {
    if (reducir.matches) return;
    destino = scrollEnPantallas();
    if (!raf) raf = requestAnimationFrame(cuadro);
  }

  function medir(forzar) {
    const w = document.documentElement.clientWidth;
    const h = window.innerHeight;
    const cambioReal = forzar || w !== W || Math.abs(h - U) > 160;
    W = w;
    H = h;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    if (cambioReal) {
      U = Math.max(480, H);
      amp = W < 720 ? 1.7 : 1;
      R = U * Math.min(1.15, Math.max(0.75, W / U));
      N = W < 720 ? 120 : 170;
      VEL = W < 720 ? 2.8 : 2.2;
    }
    destino = reducir.matches ? 0 : scrollEnPantallas();
    actual = destino;
    dibujar(actual);
  }

  medir(true);
  window.addEventListener('scroll', alScrollear, { passive: true });
  window.addEventListener('resize', () => medir(false));
  const alCambiarPreferencia = () => medir(true);
  if (reducir.addEventListener) reducir.addEventListener('change', alCambiarPreferencia);
  else if (reducir.addListener) reducir.addListener(alCambiarPreferencia);
})();
