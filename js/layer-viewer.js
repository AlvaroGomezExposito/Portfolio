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
     mover la imagen ampliada, que puede salir del recuadro y ocupar toda la
     pantalla. Con zoom se ocultan nombre y botones; un clic/toque lo quita.
     Motor de zoom compartido con el visor de fotos: js/image-zoom.js (debe
     cargarse antes que este archivo)
   - En móvil, al maximizar se pide la pantalla completa del navegador
   - Pistas de que las franjas se pueden pulsar: aviso superpuesto ("Haz clic
     en una franja…", versión táctil "Toca…") que se va tras la primera
     interacción y no vuelve hasta recargar; barrido de luz inicial por las
     franjas; resaltado de la franja bajo el ratón; franjas enfocables con
     teclado (un <button> oculto por franja, Enter/Espacio, foco visible)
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

  const MAX_ZOOM = 8;          // zoom máximo sobre la capa ampliada (1 = sin zoom)

  const ICON_MAX = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';
  const ICON_MIN = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const ICON_CLICK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l6.5 15.5 2.3-6.7 6.7-2.3L4 4z"/><path d="M13.2 13.2l5.3 5.3"/></svg>';
  const ICON_TAP = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8" opacity="0.5"/></svg>';

  const SWEEP_DELAY = 700;     // ms desde que carga el visor hasta el barrido inicial
  const SWEEP_STEP = 150;      // ms que se ilumina cada franja durante el barrido

  // ── Textos ───────────────────────────────────────────────────
  // Se leen del objeto TRANSLATIONS de js/main.js (claves layers.* y gallery.*);
  // esta copia solo se usa si el visor está en una página sin main.js.
  const TEXT_FALLBACK = {
    es: {
      'layers.hint': 'Haz clic en una franja para ver su canal',
      'layers.hint.touch': 'Toca una franja para ver su canal',
      'layers.hint.drag': 'Arrastra las líneas para ajustar las franjas',
      'layers.strip': 'Ver canal {name}',
      'layers.strips': 'Canales del material',
      'gallery.download': 'Descargar',
      'gallery.maximize': 'Ver en pantalla completa',
      'gallery.minimize': 'Salir de pantalla completa',
    },
    en: {
      'layers.hint': 'Click a strip to view its channel',
      'layers.hint.touch': 'Tap a strip to view its channel',
      'layers.hint.drag': 'Drag the lines to adjust the strips',
      'layers.strip': 'View {name} channel',
      'layers.strips': 'Material channels',
      'gallery.download': 'Download',
      'gallery.maximize': 'View full screen',
      'gallery.minimize': 'Exit full screen',
    },
  };
  function isEs() { return (document.documentElement.lang || '').toLowerCase().startsWith('es'); }
  function txt(key, vars) {
    const lang = isEs() ? 'es' : 'en';
    let s = null;
    // eslint-disable-next-line no-undef
    try { s = TRANSLATIONS[lang][key]; } catch (_) { /* página sin main.js */ }
    if (!s) s = TEXT_FALLBACK[lang][key] || key;
    return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : s;
  }

  function isTouch() { return matchMedia('(pointer: coarse)').matches; }
  function reducedMotion() { return matchMedia('(prefers-reduced-motion: reduce)').matches; }

  // ── Aviso "haz clic en una franja" ───────────────────────────
  // Compartido por todos los visores de la página: la primera interacción con
  // cualquiera (abrir un canal o arrastrar una línea) lo oculta en todos, y no
  // vuelve a salir hasta recargar la página (a propósito, sin localStorage).
  let hintDismissed = false;
  const hintListeners = new Set();
  function dismissHints() {
    if (hintDismissed) return;
    hintDismissed = true;
    hintListeners.forEach(fn => fn());
  }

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

    // Resaltado de una franja (ratón encima, foco de teclado o barrido inicial):
    // un polígono con la forma diagonal de la franja. Va en su propio SVG para
    // seguir visible con la capa ampliada (foco de teclado = recuadro entero).
    const hlSvg = document.createElementNS(SVG_NS, 'svg');
    hlSvg.setAttribute('class', 'layer-viewer__hl');
    hlSvg.setAttribute('viewBox', '0 0 100 100');
    hlSvg.setAttribute('preserveAspectRatio', 'none');
    hlSvg.setAttribute('aria-hidden', 'true');
    const hlPoly = document.createElementNS(SVG_NS, 'polygon');
    hlPoly.setAttribute('class', 'layer-viewer__hl-shape');
    hlSvg.appendChild(hlPoly);
    stage.appendChild(hlSvg);

    // Teclado y lectores de pantalla: un botón oculto por franja (Tab llega a
    // cada una, Enter/Espacio abre su canal y, sobre el canal abierto, vuelve a
    // las franjas). No reciben clics de ratón: esos van por stripAt().
    const stripsWrap = document.createElement('div');
    stripsWrap.className = 'layer-viewer__strips';
    stripsWrap.setAttribute('role', 'group');
    const stripBtns = layers.map((l, k) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'layer-viewer__strip';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', e => {
        e.stopPropagation();
        if (full === k) exitFull(); else enterFull(k);
      });
      b.addEventListener('focus', () => { focusK = k; updateHl(); });
      b.addEventListener('blur', () => { if (focusK === k) { focusK = -1; updateHl(); } });
      stripsWrap.appendChild(b);
      return b;
    });
    stage.appendChild(stripsWrap);

    // Aviso superpuesto; los textos llevan data-i18n para que el cambio de
    // idioma de main.js los traduzca con su fundido
    const hintKey = isTouch() ? 'layers.hint.touch' : 'layers.hint';
    let hint = null;
    if (!hintDismissed) {
      hint = document.createElement('div');
      hint.className = 'layer-viewer__hint';
      hint.setAttribute('aria-hidden', 'true');   // los botones de franja ya lo dicen
      hint.innerHTML = `<span class="layer-viewer__hint-icon">${isTouch() ? ICON_TAP : ICON_CLICK}</span>`
        + `<span class="layer-viewer__hint-text"><span class="layer-viewer__hint-main" data-i18n="${hintKey}"></span>`
        + '<span class="layer-viewer__hint-sub" data-i18n="layers.hint.drag"></span></span>';
      stage.appendChild(hint);
    }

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
    let hoverK = -1, focusK = -1, sweepK = -1;   // franja resaltada por ratón / teclado / barrido
    let sweepTimer = null;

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
      updateHl();
    }

    // Prioridad: foco de teclado > ratón > barrido. Ratón y barrido solo en la
    // vista de franjas; el foco también con el canal abierto (recuadro entero).
    function updateHl() {
      let k = -1, mode = '';
      if (focusK !== -1) { k = focusK; mode = 'focus'; }
      else if (full === -1 && hoverK !== -1) { k = hoverK; mode = 'hover'; }
      else if (full === -1 && sweepK !== -1) { k = sweepK; mode = 'sweep'; }
      hlSvg.classList.toggle('is-on', k !== -1);
      ['focus', 'hover', 'sweep'].forEach(m => hlSvg.classList.toggle('is-' + m, m === mode));
      if (k !== -1) {   // sin franja se conservan los puntos para que el fundido no salte
        const pts = full === k
          ? '0,0 100,0 100,100 0,100'
          : `${lineX(k, 0) * 100},0 ${lineX(k + 1, 0) * 100},0 ${lineX(k + 1, 1) * 100},100 ${lineX(k, 1) * 100},100`;
        hlPoly.setAttribute('points', pts);
      }
      labels.forEach((l, i) => l.classList.toggle('is-hot', i === k && full === -1));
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
      dismissHints();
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

    // ── Ratón encima de una franja → resaltado ─────────────────
    // (en táctil no hay hover: ahí la pista es el aviso y el barrido inicial)
    stage.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const t = e.target;
      const onControl = t && t.closest && t.closest('.layer-viewer__hit, .layer-viewer__max, .layer-viewer__download');
      const k = full === -1 && !drag && !onControl ? stripAt(e.clientX, e.clientY) : -1;
      if (k !== hoverK) { hoverK = k; updateHl(); }
    });
    stage.addEventListener('pointerleave', () => {
      if (hoverK !== -1) { hoverK = -1; updateHl(); }
    });

    // ── Barrido inicial: una pasada de luz por las franjas ─────
    function startSweep() {
      if (hintDismissed || reducedMotion()) return;
      let k = 0;
      const step = () => {
        if (destroyed || hintDismissed || full !== -1 || k >= N) { stopSweep(); return; }
        sweepK = k++;
        updateHl();
        sweepTimer = setTimeout(step, SWEEP_STEP);
      };
      sweepTimer = setTimeout(step, SWEEP_DELAY);
    }
    function stopSweep() {
      clearTimeout(sweepTimer);
      sweepTimer = null;
      if (sweepK !== -1) { sweepK = -1; updateHl(); }
    }

    function hideHint() {
      stopSweep();
      if (!hint) return;
      const h = hint;
      hint = null;
      h.classList.remove('is-shown');
      setTimeout(() => h.remove(), reducedMotion() ? 0 : 400);
    }
    hintListeners.add(hideHint);

    // ── Zoom sobre la capa ampliada (solo a pantalla completa) ──
    // Motor compartido con el visor de fotos (js/image-zoom.js): rueda o
    // pellizco, arrastrar con zoom, la capa puede salir del recuadro y ocupar
    // toda la pantalla (clase is-zoom-overflow, ver CSS) y con zoom se ocultan
    // nombre y botones (is-zoomed).
    function canZoom() { return maximized && full !== -1; }
    function stripAt(clientX, clientY) {
      const rect = stage.getBoundingClientRect();
      const x = (clientX - rect.left) / rect.width;
      const y = (clientY - rect.top) / rect.height;
      let k = 0;
      for (let i = 1; i < N; i++) if (x > lineX(i, y)) k = i;
      return k;
    }
    const zoomer = window.ImageZoom ? window.ImageZoom.attach(stage, {
      maxScale: MAX_ZOOM,
      enabled: canZoom,
      getTarget: () => (full !== -1 ? imgs[full] : null),
      transitionExtra: ', clip-path var(--lv-duration) ease',
      onZoomChange(zoomed) {
        root.classList.toggle('is-zoomed', zoomed);
        if (zoomed) root.classList.add('is-zoom-overflow');
      },
      // is-zoom-overflow se quita cuando la capa ha terminado de encogerse
      // (si no, el recuadro la recortaría a mitad de la transición)
      onSettled() {
        if (!root.classList.contains('is-zoomed')) root.classList.remove('is-zoom-overflow');
      },
      onPanning(on) { root.classList.toggle('is-panning', on); },
      // Clic / toque sin moverse: franjas → amplía esa capa; capa con zoom →
      // quita el zoom (con transición); capa sin zoom → vuelve a las franjas
      onTap(e) {
        if (full === -1) enterFull(stripAt(e.clientX, e.clientY));
        else if (zoomer.isZoomed()) zoomer.reset(true);
        else exitFull();
      },
    }) : null;
    function applyZoom() { if (zoomer) zoomer.refresh(); }
    function resetZoom() {
      if (zoomer) zoomer.reset(false);
      root.classList.remove('is-zoomed', 'is-panning', 'is-zoom-overflow');
    }

    // ── Maximizar el visor completo ────────────────────────────
    // El mismo visor (mismo DOM y estado) se mueve a una capa a pantalla
    // completa y vuelve a su sitio al cerrar: las líneas conservan su posición.
    function updateMaxBtn() {
      const label = txt(maximized ? 'gallery.minimize' : 'gallery.maximize');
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
      if (window.ImageZoom) window.ImageZoom.enterScreen(maxOverlay);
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
      resetZoom();   // el zoom solo existe a pantalla completa
      if (window.ImageZoom && maxOverlay) window.ImageZoom.exitScreen(maxOverlay);
      if (maxOverlay) maxOverlay.remove();
      maxOverlay = null;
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
    function updateDownload() {
      const url = full !== -1 && layers[full].download;
      dlBtn.hidden = !url;
      if (!url) return;
      const text = txt('gallery.download');
      dlBtn.href = url;
      dlBtn.setAttribute('aria-label', `${text} — ${layers[full].name}`);
      dlBtn.querySelector('.gallery__download-text').textContent = text;
    }

    // Botones de franja: aria-pressed en el canal abierto y, con un canal
    // abierto, solo ese queda en el orden de Tab (Enter sobre él = volver)
    function updatePressed() {
      stripBtns.forEach((b, i) => {
        b.setAttribute('aria-pressed', String(i === full));
        b.tabIndex = full === -1 || i === full ? 0 : -1;
      });
    }

    // Textos que dependen del idioma; se repintan al cambiar <html lang>
    function updateTexts() {
      stripsWrap.setAttribute('aria-label', txt('layers.strips'));
      stripBtns.forEach((b, k) => b.setAttribute('aria-label', txt('layers.strip', { name: layers[k].name })));
      if (hint) {
        hint.querySelector('.layer-viewer__hint-main').textContent = txt(hintKey);
        hint.querySelector('.layer-viewer__hint-sub').textContent = txt('layers.hint.drag');
      }
      updateMaxBtn();
      updateDownload();
    }
    const langObserver = new MutationObserver(updateTexts);
    langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    function enterFull(k) {
      dismissHints();
      resetZoom();
      // si el foco de teclado estaba en otra franja, pasa a la del canal abierto
      if (focusK !== -1 && focusK !== k) stripBtns[k].focus({ preventScroll: true });
      full = k;
      updatePressed();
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
      updatePressed();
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

    updateTexts();
    updatePressed();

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
      if (hint) requestAnimationFrame(() => { if (hint) hint.classList.add('is-shown'); });
      startSweep();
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
        stopSweep();
        hintListeners.delete(hideHint);
        langObserver.disconnect();
        window.removeEventListener('keydown', onKey, true);
        window.removeEventListener('resize', layout);
        if (ro) ro.disconnect();
        if (zoomer) zoomer.destroy();
        root.remove();
      },
    };
  }

  // icons: los mismos iconos ⤢ / salir los usa el visor de fotos (js/main.js)
  window.LayerViewer = { mount, sets: LAYER_SETS, icons: { max: ICON_MAX, min: ICON_MIN } };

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
