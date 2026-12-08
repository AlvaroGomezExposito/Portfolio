/* ============================================================
   PORTFOLIO — image-zoom.js
   Zoom de imagen compartido por los dos visores a pantalla completa de
   projects.html, para que todas las imágenes funcionen igual:
     · visor de fotos (#imgFullscreen, js/main.js)
     · visor de capas maximizado de Robot Armado (js/layer-viewer.js)

   Funcionamiento (igual en ordenador y móvil):
   - Zoom con la rueda (centrado en el cursor) o pellizco con dos dedos
     (centrado entre los dedos), de 1x a maxScale.
   - Con zoom, arrastrar (ratón o un dedo) mueve la imagen. La imagen puede
     salir de su recuadro y ocupar toda la pantalla, pero sus bordes no se
     despegan de los de la pantalla; si en un eje cabe entera, se centra.
   - Un zoom casi nulo (< 1,02x) vuelve exactamente a 1x: así nunca queda un
     "zoom invisible" que mantenga ocultos los botones.
   - Toque / clic sin moverse → onTap (cada visor decide qué hace).
   - Deslizar un dedo sin zoom → onSwipe(±1) (solo táctil; en ordenador el
     arrastre sin zoom no hace nada, como antes).
   - reset(true) quita el zoom con una transición suave.

   Uso:
     const zoom = ImageZoom.attach(area, {
       getTarget: () => elementoAEscalar,   // null = sin zoom en este momento
       enabled:   () => true,               // zoom permitido ahora
       ignore:    'button, a',              // pulsaciones que no son del visor
       onTap(e), onSwipe(dir), onZoomChange(zoomed), onSettled(), onPanning(bool),
       transitionExtra: ', clip-path 350ms ease',  // transiciones propias del elemento
     });
     zoom.reset(animado) · zoom.isZoomed() · zoom.refresh() · zoom.destroy()

   El elemento escalado lleva transform-origin 0 0 (lo pone este script).
   ============================================================ */

(function () {
  const TAP_SLOP_PX = 6;      // si el puntero se mueve más, no cuenta como toque
  const SWIPE_MIN_PX = 50;    // recorrido mínimo para cambiar de imagen deslizando
  const SNAP_SCALE = 1.02;    // por debajo, el zoom vuelve a 1x
  const WHEEL_SPEED = 0.0015; // sensibilidad de la rueda
  const RESET_MS = 300;       // duración de la transición al quitar el zoom

  function attach(area, options) {
    const o = Object.assign({
      maxScale: 8,
      enabled: () => true,
      getTarget: () => null,
      ignore: null,
      transitionExtra: '',
      onTap: null, onSwipe: null, onZoomChange: null, onSettled: null, onPanning: null,
    }, options);

    const z = { s: 1, tx: 0, ty: 0 };
    let zoomedFlag = false;
    const pointers = new Map();
    let gesture = null;   // gesto en curso: { id, x, y, moved, multi, type }
    let pan = null;       // arrastre de la imagen ampliada
    let pinch = null;     // pellizco con dos dedos
    let lastTap = false;  // el último gesto terminado fue un toque limpio
    let resetTimer = null;

    function target() { return o.enabled() ? o.getTarget() : null; }
    function isZoomed() { return z.s > 1; }

    // Rectángulo del elemento SIN la transformación del zoom (posición de
    // maquetación), para no depender de una transición a medias.
    function base(el) {
      const p = el.offsetParent;
      const pr = p ? p.getBoundingClientRect() : { left: 0, top: 0 };
      return {
        L: pr.left + (p ? p.clientLeft : 0) + el.offsetLeft,
        T: pr.top + (p ? p.clientTop : 0) + el.offsetTop,
        w: el.offsetWidth,
        h: el.offsetHeight,
      };
    }

    // Límites = la pantalla (ver cabecera)
    function clamp(b) {
      z.s = Math.min(o.maxScale, Math.max(1, z.s));
      const W = window.innerWidth, H = window.innerHeight;
      const sw = b.w * z.s, sh = b.h * z.s;
      z.tx = sw <= W ? (b.w - sw) / 2 : Math.min(-b.L, Math.max(W - sw - b.L, z.tx));
      z.ty = sh <= H ? (b.h - sh) / 2 : Math.min(-b.T, Math.max(H - sh - b.T, z.ty));
    }

    function settled() { if (o.onSettled) o.onSettled(); }

    function apply(animate) {
      const el = o.getTarget();
      if (el) {
        el.style.transformOrigin = '0 0';
        el.style.transition = animate ? `transform ${RESET_MS}ms ease${o.transitionExtra}` : '';
        el.style.transform = (z.s === 1 && !z.tx && !z.ty) ? ''
          : `translate(${z.tx}px, ${z.ty}px) scale(${z.s})`;
      }
      const zd = isZoomed();
      if (zd !== zoomedFlag) {
        zoomedFlag = zd;
        if (o.onZoomChange) o.onZoomChange(zd);
      }
      if (!animate && !zd) settled();
    }

    function reset(animate) {
      clearTimeout(resetTimer);
      const wasZoomed = isZoomed();
      z.s = 1; z.tx = 0; z.ty = 0;
      pan = null; pinch = null;
      if (o.onPanning) o.onPanning(false);
      if (animate && wasZoomed && o.getTarget()) {
        apply(true);
        // El elemento sigue encogiéndose: onSettled se avisa al terminar
        resetTimer = setTimeout(() => {
          const el = o.getTarget();
          if (el && !isZoomed()) el.style.transition = '';
          if (!isZoomed()) settled();
        }, RESET_MS + 20);
      } else {
        apply(false);
      }
    }

    // Zoom a newS manteniendo fijo el punto de pantalla (cx, cy)
    function zoomAt(newS, cx, cy) {
      const el = target();
      if (!el) return;
      const b = base(el);
      const px = (cx - b.L - z.tx) / z.s, py = (cy - b.T - z.ty) / z.s;
      const zoomingOut = newS < z.s;
      z.s = Math.min(o.maxScale, Math.max(1, newS));
      // al alejar, un zoom casi nulo vuelve a 1x (al acercar no: un trackpad
      // empieza con pasos muy pequeños)
      if (zoomingOut && z.s < SNAP_SCALE) { reset(false); return; }
      z.tx = cx - b.L - z.s * px;
      z.ty = cy - b.T - z.s * py;
      clamp(b);
      apply(false);
    }

    function startPan(id, x, y) {
      const el = target();
      if (!el || !isZoomed()) { pan = null; return; }
      pan = { id, x, y, tx: z.tx, ty: z.ty, b: base(el) };
    }

    function pinchPoints() {
      const [a, b] = [...pointers.values()];
      return {
        d: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        mx: (a.x + b.x) / 2,
        my: (a.y + b.y) / 2,
      };
    }

    // ── Pointer Events ───────────────────────────────────────
    function onDown(e) {
      if (o.ignore && e.target.closest && e.target.closest(o.ignore)) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      clearTimeout(resetTimer);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        gesture = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, multi: false, type: e.pointerType };
        lastTap = false;
        startPan(e.pointerId, e.clientX, e.clientY);
      } else if (pointers.size === 2) {
        if (gesture) gesture.multi = true;   // un pellizco nunca es toque ni swipe
        pan = null;
        const el = target();
        if (el) {
          const b = base(el);
          const p = pinchPoints();
          pinch = { b, d0: p.d, s0: z.s, px: (p.mx - b.L - z.tx) / z.s, py: (p.my - b.T - z.ty) / z.s };
        }
      }
      if (target()) { try { area.setPointerCapture(e.pointerId); } catch (_) { /* ya liberado */ } }
    }

    function onMove(e) {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pointers.size >= 2) {
        // el punto de la imagen que estaba entre los dedos sigue entre los dedos
        const p = pinchPoints();
        z.s = Math.min(o.maxScale, Math.max(1, pinch.s0 * p.d / pinch.d0));
        z.tx = p.mx - pinch.b.L - z.s * pinch.px;
        z.ty = p.my - pinch.b.T - z.s * pinch.py;
        clamp(pinch.b);
        apply(false);
        return;
      }
      if (gesture && e.pointerId === gesture.id &&
          Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y) > TAP_SLOP_PX) gesture.moved = true;
      if (pan && e.pointerId === pan.id && gesture && gesture.moved) {
        if (o.onPanning) o.onPanning(true);
        z.tx = pan.tx + (e.clientX - pan.x);
        z.ty = pan.ty + (e.clientY - pan.y);
        clamp(pan.b);
        apply(false);
      }
    }

    function onEnd(e) {
      if (!pointers.has(e.pointerId)) return;
      pointers.delete(e.pointerId);
      if (pinch && pointers.size < 2) {
        pinch = null;
        // queda un dedo: sigue arrastrando con él
        if (pointers.size === 1) {
          const [id, p] = [...pointers.entries()][0];
          startPan(id, p.x, p.y);
        }
      }
      if (pointers.size > 0) return;

      // Fin del gesto
      pan = null;
      if (o.onPanning) o.onPanning(false);
      if (z.s !== 1 && z.s < SNAP_SCALE) reset(true);
      const g = gesture;
      gesture = null;
      if (!g || e.type !== 'pointerup') return;
      if (!g.moved && !g.multi) { lastTap = true; return; }   // el toque se resuelve en 'click'
      const dx = e.clientX - g.x, dy = e.clientY - g.y;
      if (o.onSwipe && !g.multi && g.type !== 'mouse' && !isZoomed() &&
          Math.abs(dx) >= SWIPE_MIN_PX && Math.abs(dx) > Math.abs(dy)) {
        o.onSwipe(dx < 0 ? 1 : -1);
      }
    }

    // El toque se atiende en 'click' (no en pointerup) para que el clic que el
    // navegador lanza justo después no caiga sobre lo que haya debajo del visor.
    function onClick(e) {
      if (!lastTap) return;
      lastTap = false;
      if (o.onTap) o.onTap(e);
    }

    function onWheel(e) {
      const el = target();
      if (!el) return;
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      zoomAt(z.s * Math.exp(-e.deltaY * unit * WHEEL_SPEED), e.clientX, e.clientY);
    }

    // Al cambiar el tamaño de la ventana (o girar el móvil) se recoloca la imagen
    function refresh() {
      const el = target();
      if (!el || !isZoomed()) return;
      clamp(base(el));
      apply(false);
    }

    area.addEventListener('pointerdown', onDown);
    area.addEventListener('pointermove', onMove);
    area.addEventListener('pointerup', onEnd);
    area.addEventListener('pointercancel', onEnd);
    area.addEventListener('click', onClick);
    area.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', refresh);

    return {
      reset,
      refresh,
      isZoomed,
      destroy() {
        clearTimeout(resetTimer);
        area.removeEventListener('pointerdown', onDown);
        area.removeEventListener('pointermove', onMove);
        area.removeEventListener('pointerup', onEnd);
        area.removeEventListener('pointercancel', onEnd);
        area.removeEventListener('click', onClick);
        area.removeEventListener('wheel', onWheel);
        window.removeEventListener('resize', refresh);
      },
    };
  }

  // ── Pantalla completa del navegador (solo táctil) ──────────
  // Oculta las barras del navegador al maximizar en móvil (Android; iPhone
  // Safari no lo permite y se queda en el visor normal). Debe pedirse dentro
  // del toque del usuario, por eso se llama al abrir el visor.
  function enterScreen(el) {
    if (!window.matchMedia('(pointer: coarse)').matches) return;
    if (document.fullscreenElement || document.webkitFullscreenElement) return;
    const req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (!req) return;
    try {
      const r = req.call(el, { navigationUI: 'hide' });
      if (r && r.catch) r.catch(() => {});
    } catch (_) { /* no permitido: se sigue sin pantalla completa */ }
  }
  function exitScreen(el) {
    const cur = document.fullscreenElement || document.webkitFullscreenElement;
    if (!cur || (el && cur !== el)) return;
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (!exit) return;
    try {
      const r = exit.call(document);
      if (r && r.catch) r.catch(() => {});
    } catch (_) { /* ya fuera */ }
  }

  window.ImageZoom = { attach, enterScreen, exitScreen };
})();
