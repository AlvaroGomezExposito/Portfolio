/* ============================================================
   PORTFOLIO — layer-viewer.js
   Visor 2D de capas: la misma imagen en varias capas (Full Quality,
   Wireframe, Albedo…), cortadas en franjas diagonales una al lado de otra.
   - Líneas arrastrables (ratón y dedo, Pointer Events)
   - Clic / toque en una franja → capa a todo el visor
   - Otro clic o Esc → vuelve a las franjas
   - Botón ⤢ (esquina inferior derecha) → visor completo a pantalla completa,
     igual de interactivo; se sale con el botón, Esc o clic en el fondo
   - A pantalla completa, con una capa ampliada: zoom con la rueda en la
     posición del ratón (pellizco con dos dedos en táctil) y arrastrar para
     mover la imagen ampliada
   Sin librerías. Estilos y variables: bloque "LAYER VIEWER" de css/style.css.

   Uso:
   1) Añadir un juego de capas a LAYER_SETS (abajo).
   2a) En la galería de projects.html: entrada "layers:<id>" en data-gallery.
   2b) En cualquier página: <div data-layer-viewer="<id>"></div> y cargar este
       script. Se monta solo al cargar la página.
   ============================================================ */

(function () {
  // ── Juegos de capas ──────────────────────────────────────────
  // Orden = de izquierda a derecha. "name" se muestra siempre tal cual (en
  // inglés también en la versión española). "download" (opcional): enlace de
  // descarga del original, se muestra como botón al ampliar esa capa. Todas
  // las imágenes de un juego deben ser la misma vista con la misma resolución.
  const LAYER_SETS = {
    'robot-armado': {
      folder: 'assets/img/robot-armado/visormultiple2/',
      layers: [
        { name: 'Metalness',    file: 'Metalness.webp',   download: 'https://drive.google.com/uc?export=download&id=1YaRt63sfRvSzbx3i9tw2XFGEJIRURtux' },
        { name: 'Wireframe',    file: 'Wireframe.webp',   download: 'https://drive.google.com/uc?export=download&id=1_EKsSNLbB79twz8QC1zavvDMDk7-3J7B' },
        { name: 'Albedo',       file: 'Albedo.webp',      download: 'https://drive.google.com/uc?export=download&id=1DScT-ndJdsEloGufiWiUWlMRHWUAAsNB' },
        { name: 'Full Quality', file: 'FullQuality.webp', download: 'https://drive.google.com/uc?export=download&id=1-XmjsYIH3L174FPwGM9d6n-VE02GQBxp' },
        { name: 'Roughness',    file: 'Roughness.webp',   download: 'https://drive.google.com/uc?export=download&id=1d4o2qOjnunGFyBUjtH9u6PAaTzvv3Pv1' },
        { name: 'AO',           file: 'AO.webp',          download: 'https://drive.google.com/uc?export=download&id=154NcqOYVcNYEOerIawNFMe_kuX0mBziI' },
        { name: 'Normal',       file: 'Normals.webp',     download: 'https://drive.google.com/uc?export=download&id=1b1_Fs0J7qErmJLY7b2vPgGp6mFFhsU0D' },
      ],
    },
  };

  const DRAG_THRESHOLD_PX = 6; // si el puntero se mueve más, no cuenta como clic
  const MAX_ZOOM = 8;          // zoom máximo sobre la capa ampliada (1 = sin zoom)
  const WHEEL_SPEED = 0.0015;  // sensibilidad de la rueda

  const ICON_MAX = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';
  const ICON_MIN = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function cssNumber(el, name, fallback) {
    const v = parseFloat(getComputedStyle(el).getPropertyValue(name));
    return isNaN(v) ? fallback : v;
  }

  /**
   * Monta un visor dentro de `container`.
   * @param {HTMLElement} container
   * @param {string} setId   clave de LAYER_SETS
   * @param {object} [opts]
   *   fill: true  → ocupa todo el contenedor (p. ej. la caja 16:9 del modal),
   *                 centrando la imagen con su proporción.
   *         false → ocupa el ancho del contenedor; el alto sale de la proporción.
   *   lazy: true/false → loading="lazy" en las imágenes. Por defecto: lazy solo
   *                 si el visor empieza fuera de la primera pantalla.
   * @returns {{ destroy():void, isFull():boolean, exitFull():void, isMaximized():boolean } | null}
   */
  function mount(container, setId, opts = {}) {
    const set = LAYER_SETS[setId];
    if (!container || !set) return null;
    const layers = set.layers;
    const N = layers.length;
    const fillOpt = !!opts.fill;
    const lazy = typeof opts.lazy === 'boolean'
      ? opts.lazy
      : container.getBoundingClientRect().top > window.innerHeight;

    // ── DOM ────────────────────────────────────────────────────
    const root = document.createElement('div');
    root.className = 'layer-viewer' + (fillOpt ? ' layer-viewer--fill' : '');

    const stage = document.createElement('div');
    stage.className = 'layer-viewer__stage';

    const imgs = layers.map((l, i) => {
      const img = document.createElement('img');
      img.className = 'layer-viewer__layer';
      img.alt = l.name;
      img.draggable = false;
      img.decoding = 'async';
      if (lazy) img.loading = 'lazy';
      img.style.zIndex = String(i + 1);
      img.src = set.folder + l.file;
      stage.appendChild(img);
      return img;
    });

    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'layer-viewer__lines');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const lines = [];
    for (let i = 1; i < N; i++) {
      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', 'layer-viewer__divider');
      const visible = document.createElementNS(SVG_NS, 'line');
      visible.setAttribute('class', 'layer-viewer__line');
      const hit = document.createElementNS(SVG_NS, 'line');
      hit.setAttribute('class', 'layer-viewer__hit');
      hit.dataset.index = String(i);
      g.append(visible, hit);
      svg.appendChild(g);
      lines.push({ g, visible, hit });
    }
    stage.appendChild(svg);

    const labels = layers.map(l => {
      const wrap = document.createElement('div');
      wrap.className = 'layer-viewer__label';
      const span = document.createElement('span');
      span.textContent = l.name;
      wrap.appendChild(span);
      stage.appendChild(wrap);
      return wrap;
    });

    const badge = document.createElement('div');
    badge.className = 'layer-viewer__badge';
    stage.appendChild(badge);

    // Botón de descarga de la capa ampliada: mismas clases que el de la galería
    // (.gallery__download), así se ve igual y main.js actualiza su texto al
    // cambiar de idioma dentro del modal (refreshModalText).
    const dlBtn = document.createElement('a');
    dlBtn.className = 'gallery__download layer-viewer__download';
    dlBtn.target = '_blank';
    dlBtn.rel = 'noopener noreferrer';
    dlBtn.hidden = true;
    dlBtn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg><span class="gallery__download-text"></span>';
    stage.appendChild(dlBtn);
    ['pointerdown', 'pointerup', 'click'].forEach(t => dlBtn.addEventListener(t, e => e.stopPropagation()));

    const maxBtn = document.createElement('button');
    maxBtn.type = 'button';
    maxBtn.className = 'layer-viewer__max';
    stage.appendChild(maxBtn);

    const status = document.createElement('div');
    status.className = 'layer-viewer__status';
    status.textContent = 'Loading…';

    root.append(stage, status);
    container.appendChild(root);

    // ── Estado ─────────────────────────────────────────────────
    // pos[i] (i = 1..N-1): posición de la línea i a media altura, en fracción
    // del ancho (0..1). pos[0] = 0 y pos[N] = 1 son los bordes.
    const pos = [];
    for (let i = 0; i <= N; i++) pos.push(i / N);
    let ratio = 16 / 9;   // ancho / alto de las imágenes (se lee al cargar)
    let slope = 0;        // desplazamiento horizontal arriba-abajo de cada línea, en fracción del ancho
    let full = -1;        // capa a pantalla completa (-1 = vista de franjas)
    let destroyed = false;
    let ro = null;
    let maximized = false;
    let maxOverlay = null, placeholder = null, prevBodyOverflow = '';

    function readSlope() {
      const tilt = cssNumber(root, '--lv-tilt', 10) * Math.PI / 180;
      slope = Math.tan(tilt) / ratio;   // (alto · tan θ) / ancho
    }

    // Ancho mínimo de franja en fracción del ancho; se reduce si el visor es
    // tan estrecho que no cabrían todas.
    function minFrac() {
      const w = stage.clientWidth || 1;
      const cssMin = cssNumber(root, '--lv-min-strip', 24) / w;
      const feasible = (1 - slope) / N * 0.6;
      return Math.max(0, Math.min(cssMin, feasible));
    }

    // x (fracción) de la línea i a la altura y (0 arriba, 1 abajo). Líneas "/".
    function lineX(i, y) {
      if (i <= 0) return 0;
      if (i >= N) return 1;
      return pos[i] + slope * (0.5 - y);
    }

    function pct(v) { return (v * 100).toFixed(3) + '%'; }

    function stripPolygon(k) {
      const lt = lineX(k, 0), lb = lineX(k, 1);
      const rt = lineX(k + 1, 0), rb = lineX(k + 1, 1);
      return `polygon(${pct(lt)} 0%, ${pct(rt)} 0%, ${pct(rb)} 100%, ${pct(lb)} 100%)`;
    }

    function render() {
      for (let k = 0; k < N; k++) {
        imgs[k].style.clipPath = full === k
          ? 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)'
          : stripPolygon(k);
        // Etiqueta: arriba, en el centro de la franja, girada como las líneas
        const cx = (lineX(k, 0) + lineX(k + 1, 0)) / 2;
        labels[k].style.left = pct(cx);
      }
      lines.forEach((l, idx) => {
        const i = idx + 1;
        const x1 = lineX(i, 0) * 100, x2 = lineX(i, 1) * 100;
        [l.visible, l.hit].forEach(el => {
          el.setAttribute('x1', x1); el.setAttribute('y1', 0);
          el.setAttribute('x2', x2); el.setAttribute('y2', 100);
        });
      });
    }

    // Modo fill: la caja tiene su propia proporción (16:9 en el modal), así que
    // el escenario se encaja dentro con la proporción de las imágenes.
    function layout() {
      if (fillOpt || maximized) {
        const cw = root.clientWidth, ch = root.clientHeight;
        if (!cw || !ch) return;
        let w = cw, h = cw / ratio;
        if (h > ch) { h = ch; w = ch * ratio; }
        stage.style.width = w + 'px';
        stage.style.height = h + 'px';
      } else {
        stage.style.width = '';
        stage.style.height = '';
        stage.style.aspectRatio = String(ratio);
      }
      readSlope();
      clampAll();
      render();
      applyZoom();  // el escenario puede haber cambiado de tamaño
    }

    function clampAll() {
      const m = minFrac();
      // primera y última franja: su lado más estrecho (abajo la primera,
      // arriba la última) también debe respetar el mínimo
      const lo = m + slope / 2, hi = 1 - m - slope / 2;
      for (let i = 1; i < N; i++) {
        const min = Math.max(i === 1 ? lo : pos[i - 1] + m, 0);
        pos[i] = Math.max(pos[i], min);
      }
      for (let i = N - 1; i >= 1; i--) {
        const max = i === N - 1 ? hi : pos[i + 1] - m;
        pos[i] = Math.min(pos[i], max);
      }
    }

    // ── Arrastre de líneas ─────────────────────────────────────
    let drag = null;
    function onHitDown(e) {
      if (full !== -1) return;
      const i = parseInt(e.currentTarget.dataset.index, 10);
      const rect = stage.getBoundingClientRect();
      drag = { i, pointerId: e.pointerId, offset: pos[i] - (e.clientX - rect.left) / rect.width, el: e.currentTarget };
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch (_) { /* puntero ya liberado */ }
      root.classList.add('is-dragging');
      lines[i - 1].g.classList.add('is-active');
      e.preventDefault();
      e.stopPropagation();
    }
    function onHitMove(e) {
      if (!drag || e.pointerId !== drag.pointerId) return;
      const rect = stage.getBoundingClientRect();
      const i = drag.i;
      const m = minFrac();
      const lo = i === 1 ? m + slope / 2 : pos[i - 1] + m;
      const hi = i === N - 1 ? 1 - m - slope / 2 : pos[i + 1] - m;
      const x = (e.clientX - rect.left) / rect.width + drag.offset;
      pos[i] = Math.min(hi, Math.max(lo, x));
      render();
    }
    function onHitUp(e) {
      if (!drag || e.pointerId !== drag.pointerId) return;
      lines[drag.i - 1].g.classList.remove('is-active');
      drag = null;
      root.classList.remove('is-dragging');
    }
    lines.forEach(l => {
      l.hit.addEventListener('pointerdown', onHitDown);
      l.hit.addEventListener('pointermove', onHitMove);
      l.hit.addEventListener('pointerup', onHitUp);
      l.hit.addEventListener('pointercancel', onHitUp);
      // Táctil: que arrastrar una línea nunca desplace la página/modal
      l.hit.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
    });

    // ── Zoom sobre la capa ampliada (solo a pantalla completa) ──
    // transform en la <img> de la capa: translate(tx, ty) scale(s) con origen
    // arriba a la izquierda. El escenario (overflow:hidden) recorta lo que sobra.
    const zoom = { s: 1, tx: 0, ty: 0 };
    function canZoom() { return maximized && full !== -1; }
    function applyZoom() {
      const w = stage.clientWidth, h = stage.clientHeight;
      zoom.s  = Math.min(MAX_ZOOM, Math.max(1, zoom.s));
      // la imagen siempre cubre el escenario: sin huecos al mover o alejar
      zoom.tx = Math.min(0, Math.max(w - w * zoom.s, zoom.tx));
      zoom.ty = Math.min(0, Math.max(h - h * zoom.s, zoom.ty));
      if (full === -1) return;
      const img = imgs[full];
      img.style.transform = zoom.s === 1 ? '' : `translate(${zoom.tx}px, ${zoom.ty}px) scale(${zoom.s})`;
      root.classList.toggle('is-zoomed', zoom.s > 1);
    }
    function resetZoom() {
      if (full !== -1) imgs[full].style.transform = '';
      zoom.s = 1; zoom.tx = 0; zoom.ty = 0;
      root.classList.remove('is-zoomed', 'is-panning');
    }
    // Zoom a `newS` manteniendo fijo el punto (px, py) del escenario
    function zoomAt(newS, px, py) {
      newS = Math.min(MAX_ZOOM, Math.max(1, newS));
      const k = newS / zoom.s;
      zoom.tx = px - (px - zoom.tx) * k;
      zoom.ty = py - (py - zoom.ty) * k;
      zoom.s = newS;
      applyZoom();
    }
    stage.addEventListener('wheel', e => {
      if (!canZoom()) return;   // fuera de pantalla completa la rueda funciona como siempre
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? stage.clientHeight : 1;
      const rect = stage.getBoundingClientRect();
      zoomAt(zoom.s * Math.exp(-e.deltaY * unit * WHEEL_SPEED), e.clientX - rect.left, e.clientY - rect.top);
    }, { passive: false });

    // ── Clic / toque, arrastre para mover y pellizco ────────────
    // Clic sin moverse: amplía la capa o vuelve a las franjas.
    // Con zoom: arrastrar mueve la imagen. Dos dedos: pellizco = zoom.
    let down = null;   // posible clic
    let pan = null;    // arrastre de la imagen ampliada
    let pinch = null;  // pellizco con dos dedos
    const pointers = new Map();
    function stripAt(clientX, clientY) {
      const rect = stage.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width;
      const y = (clientY - rect.top) / rect.height;
      let k = 0;
      for (let i = 1; i < N; i++) if (x > lineX(i, y)) k = i;
      return k;
    }
    function pinchState() {
      const [a, b] = [...pointers.values()];
      const rect = stage.getBoundingClientRect();
      return {
        d: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        mx: (a.x + b.x) / 2 - rect.left,
        my: (a.y + b.y) / 2 - rect.top,
      };
    }
    function endPan() {
      pan = null;
      root.classList.remove('is-panning');
    }
    stage.addEventListener('pointerdown', e => {
      if (e.button !== undefined && e.button !== 0) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        down = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
        if (canZoom() && zoom.s > 1) {
          pan = { id: e.pointerId, x: e.clientX, y: e.clientY, tx: zoom.tx, ty: zoom.ty };
          try { stage.setPointerCapture(e.pointerId); } catch (_) { /* puntero ya liberado */ }
        }
      } else if (pointers.size === 2 && canZoom()) {
        const p = pinchState();
        pinch = { d0: p.d, s0: zoom.s, ux: (p.mx - zoom.tx) / zoom.s, uy: (p.my - zoom.ty) / zoom.s };
        if (down) down.moved = true;   // un pellizco nunca cuenta como clic
        endPan();
      }
    });
    stage.addEventListener('pointermove', e => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pointers.size >= 2) {
        // el punto de la imagen que estaba entre los dedos sigue entre los dedos
        const p = pinchState();
        zoom.s = Math.min(MAX_ZOOM, Math.max(1, pinch.s0 * p.d / pinch.d0));
        zoom.tx = p.mx - pinch.ux * zoom.s;
        zoom.ty = p.my - pinch.uy * zoom.s;
        applyZoom();
        return;
      }
      if (down && e.pointerId === down.id &&
          Math.hypot(e.clientX - down.x, e.clientY - down.y) > DRAG_THRESHOLD_PX) down.moved = true;
      if (pan && e.pointerId === pan.id && down && down.moved) {
        root.classList.add('is-panning');
        zoom.tx = pan.tx + (e.clientX - pan.x);
        zoom.ty = pan.ty + (e.clientY - pan.y);
        applyZoom();
      }
    });
    function onPointerEnd(e, isUp) {
      pointers.delete(e.pointerId);
      if (pinch && pointers.size < 2) pinch = null;
      if (pan && e.pointerId === pan.id) endPan();
      if (!down || e.pointerId !== down.id) return;
      const wasClick = isUp && !down.moved;
      down = null;
      if (!wasClick) return;
      if (full === -1) enterFull(stripAt(e.clientX, e.clientY));
      else exitFull();
    }
    stage.addEventListener('pointerup', e => onPointerEnd(e, true));
    stage.addEventListener('pointercancel', e => onPointerEnd(e, false));

    // ── Maximizar el visor completo ────────────────────────────
    // El mismo visor (mismo DOM y estado) se mueve a una capa a pantalla
    // completa y vuelve a su sitio al cerrar: las líneas conservan su posición.
    function isEs() { return (document.documentElement.lang || '').toLowerCase().startsWith('es'); }
    function updateMaxBtn() {
      const label = maximized
        ? (isEs() ? 'Salir de pantalla completa' : 'Exit full screen')
        : (isEs() ? 'Ver en pantalla completa' : 'View full screen');
      maxBtn.innerHTML = maximized ? ICON_MIN : ICON_MAX;
      maxBtn.setAttribute('aria-label', label);
      maxBtn.title = label;
    }
    function maximize() {
      if (maximized) return;
      maximized = true;
      placeholder = document.createElement('div');
      placeholder.className = 'layer-viewer-placeholder';
      if (!fillOpt) placeholder.style.height = root.offsetHeight + 'px';
      root.parentNode.insertBefore(placeholder, root);
      maxOverlay = document.createElement('div');
      maxOverlay.className = 'layer-viewer-max';
      maxOverlay.addEventListener('click', e => { if (e.target === maxOverlay || e.target === root) restore(); });
      maxOverlay.appendChild(root);
      document.body.appendChild(maxOverlay);
      root.classList.add('layer-viewer--fill', 'is-maximized');
      prevBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      updateMaxBtn();
      layout();
      requestAnimationFrame(() => { if (maxOverlay) maxOverlay.classList.add('is-open'); });
      maxBtn.focus({ preventScroll: true });
    }
    function restore() {
      if (!maximized) return;
      maximized = false;
      if (!fillOpt) root.classList.remove('layer-viewer--fill');
      root.classList.remove('is-maximized');
      if (placeholder && placeholder.parentNode) placeholder.parentNode.replaceChild(root, placeholder);
      placeholder = null;
      if (maxOverlay) maxOverlay.remove();
      maxOverlay = null;
      resetZoom();   // el zoom solo existe a pantalla completa
      document.body.style.overflow = prevBodyOverflow;
      updateMaxBtn();
      layout();
    }
    maxBtn.addEventListener('pointerdown', e => e.stopPropagation());
    maxBtn.addEventListener('pointerup', e => e.stopPropagation());
    maxBtn.addEventListener('click', e => {
      e.stopPropagation();
      maximized ? restore() : maximize();
    });
    updateMaxBtn();

    function updateDownload() {
      const url = full !== -1 && layers[full].download;
      dlBtn.hidden = !url;
      if (!url) return;
      const text = isEs() ? 'Descargar' : 'Download';
      dlBtn.href = url;
      dlBtn.setAttribute('aria-label', `${text} — ${layers[full].name}`);
      dlBtn.querySelector('.gallery__download-text').textContent = text;
    }

    function enterFull(k) {
      resetZoom();
      full = k;
      updateDownload();
      badge.textContent = layers[k].name;
      imgs[k].style.zIndex = String(N + 1);
      root.classList.add('is-full');
      imgs.forEach((img, i) => img.classList.toggle('is-current', i === k));
      render();
    }
    function exitFull() {
      if (full === -1) return;
      resetZoom();
      const k = full;
      full = -1;
      updateDownload();
      root.classList.remove('is-full');
      render();
      // la capa vuelve a su orden cuando termina de encogerse
      const resetOrder = () => {
        if (full === -1) {
          imgs[k].style.zIndex = String(k + 1);
          imgs[k].classList.remove('is-current');
        }
      };
      const dur = cssNumber(root, '--lv-duration', 350);
      setTimeout(resetOrder, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : dur);
    }

    // Esc: primero sale de la capa ampliada, luego de la pantalla completa.
    // Escucha en captura en window para adelantarse a otros manejadores (p. ej.
    // el que cierra el modal). Maximizado, las flechas no cambian de pestaña.
    function onKey(e) {
      if (e.key === 'Escape' && (full !== -1 || maximized)) {
        e.stopPropagation();
        e.preventDefault();
        if (full !== -1) exitFull(); else restore();
      } else if (maximized && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        e.stopPropagation();
      }
    }
    window.addEventListener('keydown', onKey, true);

    // ── Carga: no se muestra hasta que todas las capas están listas ──
    const loads = imgs.map(img => new Promise((resolve, reject) => {
      if (img.complete && img.naturalWidth) resolve();
      else {
        img.addEventListener('load', resolve, { once: true });
        img.addEventListener('error', reject, { once: true });
      }
    }).then(() => {
      // decode() evita un parpadeo al mostrar las capas; con límite de espera
      // por si algún navegador no llega a resolverlo
      if (!img.decode) return null;
      return Promise.race([img.decode().catch(() => {}), new Promise(r => setTimeout(r, 1500))]);
    }));

    Promise.all(loads).then(() => {
      if (destroyed) return;
      ratio = imgs[0].naturalWidth / imgs[0].naturalHeight || ratio;
      layout();
      root.classList.add('is-ready');
      if ('ResizeObserver' in window) {
        ro = new ResizeObserver(() => layout());
        ro.observe(root);
      } else {
        window.addEventListener('resize', layout);
      }
    }).catch(() => {
      if (destroyed) return;
      status.textContent = 'Layers could not be loaded';
      root.classList.add('is-error');
    });

    return {
      isFull: () => full !== -1,
      isMaximized: () => maximized,
      exitFull,
      destroy() {
        destroyed = true;
        if (maximized) restore();
        window.removeEventListener('keydown', onKey, true);
        window.removeEventListener('resize', layout);
        if (ro) ro.disconnect();
        root.remove();
      },
    };
  }

  window.LayerViewer = { mount, sets: LAYER_SETS };

  // Visores sueltos en cualquier página: <div data-layer-viewer="id"></div>
  function autoMount() {
    document.querySelectorAll('[data-layer-viewer]').forEach(el => {
      if (el.dataset.layerViewerMounted) return;
      el.dataset.layerViewerMounted = '1';
      mount(el, el.dataset.layerViewer);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', autoMount);
  else autoMount();
})();
