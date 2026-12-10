/* ============================================================
   PORTFOLIO — main.js
   ============================================================ */

// ── Language toggle ──────────────────────────────────────────
const TRANSLATIONS = {
  es: {
    'nav.home':     'Inicio',
    'nav.projects': 'Proyectos',
    'nav.skills':   'Habilidades',
    'nav.about':    'Sobre mí',
    'nav.contact':  'Contacto',

    'hero.tag':      'Generalista 3D · VFX · Producción Audiovisual',
    'hero.title':    'Álvaro Gómez<br><em>Expósito</em>',
    'hero.subtitle': 'Generalista 3D especializado en modelado orgánico, efectos visuales y producción audiovisual. De la idea a la imagen final.',
    'hero.cta1':     'Ver proyectos',
    'hero.cta2':     'CV',
    'hero.tools.more': 'Ver todas las herramientas',
    'hero.stat2':    'Años exp.',
    'hero.stat3':    'Herramientas',
    'hero.recent':   'Trabajos recientes',

    'projects.eyebrow': 'Galería',
    'projects.title':   'Proyectos',
    'projects.sub':     'Visualización 3D, arte digital y videojuegos.',
    'filter.all':   'Todo',
    'filter.3d':    '3D / Arq.',
    'filter.art':   'Arte digital',
    'filter.game':  'Games',

    'skills.eyebrow': 'Stack',
    'skills.title':   'Habilidades',
    'skills.sub':     'Software, técnicas y flujos de trabajo que domino.',

    'skills.sec.modeling':    'Modelado',
    'skills.sec.texturing':   'Texturizado',
    'skills.sec.animation':   'Animación',
    'skills.sec.languages':   'Lenguajes',
    'skills.sec.rendering':   'Renderizado',
    'skills.sec.postprod':    'Postproducción',
    'skills.sec.fx':          'FX / Simulación',
    'skills.sec.gameengines': 'Motores de Juego',
    'skills.sec.stack':       'Todo el stack',

    'skill.cat.3dsmax.mod':  'Modelado · Rigging · Escena',
    'skill.cat.substance':   'Texturizado · UDIM',
    'skill.cat.rizom':       'UV Unwrap · UDIM',
    'skill.cat.zbrush':      'Escultura digital',
    'skill.cat.maya':        'Modelado · Animación · Retopología',
    'skill.cat.ps.mod':      'Retoque · Texturizado',
    'skill.cat.topogun':     'Retopología',
    'skill.cat.blender':     'Modelado · Sculpt · Render',
    'skill.cat.3dsmax.anim': 'Animación · Rigging',
    'skill.cat.unity.anim':  'Animación · Game Engine',
    'skill.cat.csharp':      'Scripting · Unity',
    'skill.cat.arnold':      'Render · AOVs · Compositing',
    'skill.cat.corona':      'Render fotorrealista · Iluminación',
    'skill.cat.marmoset':    'Baking · Presentación 3D',
    'skill.cat.ae':          'Compositing · Motion · VFX',
    'skill.cat.ps.post':     'Postproducción · Compositing',
    'skill.cat.tyflow':      'Simulaciones · Partículas · FX',
    'skill.cat.unity.game':     '2D · 3D · Game Engine',
    'skill.cat.godot':          '2D · Game Engine',
    'skill.cat.gdscript':       'Scripting · Godot',
    'skill.cat.versioncontrol': 'Git · Branching · Merge',

    'skill.level.avanzado':  'Avanzado',
    'skill.level.intermedio':'Intermedio',
    'skill.level.basico':    'Básico',
    'skill.level.inter.avz': 'Intermedio-Avanzado',

    'about.eyebrow': 'Quién soy',
    'about.title':   'Sobre mí',
    'about.p1':      'Soy Álvaro Gómez Expósito, generalista 3D con base en España.',
    'about.p2':      'Mi trabajo abarca el modelado orgánico, la creación de efectos visuales y la producción audiovisual. Domino herramientas de modelado, texturizado y renderizado, así como Unity, lo que me permite abordar distintas fases del pipeline de producción 3D con autonomía y criterio creativo.',
    'about.p3':      'Me caracterizo por la creatividad y la capacidad de llevar un proyecto desde la fase de concepto hasta el resultado final. Estoy en constante aprendizaje, buscando siempre mejorar procesos y metodologías para obtener los mejores resultados en cada producción.',
    'about.exp':     'Experiencia y Formación',
    'about.exp.r1':  'Desarrollo de Juego 2D en GODOT',
    'about.exp.c1':  'Outlander Games',
    'about.exp.r2':  'Desarrollo completo de anuncio publicitario',
    'about.exp.c2':  'Escuela de formación laboral (ESCALA)',
    'about.exp.r3':  'Ciclo Formativo de Grado Superior',
    'about.exp.c3':  'Animaciones 3D, Juegos y Entornos Interactivos · UDIT',
    'about.philosophy':          'Filosofía de trabajo',
    'about.tag.curiosity':       'Curiosidad técnica',
    'about.tag.improvement':     'Mentalidad de mejora continua',
    'about.tag.research':        'Investigación autónoma',
    'about.tag.openness':        'Apertura a nuevas herramientas y tecnologías',
    'about.tag.experimentation': 'Experimentación e iteración',
    'about.tag.resourceful':     'Resolutivo',
    'about.tag.adaptability':    'Adaptabilidad ante nuevos retos',
    'about.tag.detail':          'Atención al detalle',
    'about.tag.versatility':     'Versatilidad',
    'about.tag.proactivity':     'Proactividad',
    'about.tag.passion3d':       'Pasión por el desarrollo 3D y la tecnología',

    'contact.eyebrow':          'Hablemos',
    'contact.title':            'Contacto',
    'contact.sub':              'Disponible para proyectos freelance, colaboraciones y nuevas oportunidades.',
    'contact.name':             'Nombre',
    'contact.email':            'Email',
    'contact.email.placeholder':'tu@email.com',
    'contact.email.invalid':    'Introduce un email válido (ejemplo: tu@email.com)',
    'contact.msg':              'Mensaje',
    'contact.send':             'Enviar mensaje →',
    'contact.success':          'Mensaje enviado. ¡Te contesto pronto!',
    'contact.error':            'No se pudo enviar el mensaje. Prueba de nuevo o escríbeme directamente a alvarogomez0402@gmail.com',
    'contact.cv.val':           'Descargar CV (PDF)',
    'contact.availability':     'Disponibilidad',
    'contact.available':        'Disponible para proyectos',

    'gallery.download': 'Descargar',
    'gallery.maximize': 'Ver en pantalla completa',
    'gallery.minimize': 'Salir de pantalla completa',

    'layers.hint':       'Haz clic en una franja para ver su canal',
    'layers.hint.touch': 'Toca una franja para ver su canal',
    'layers.hint.drag':  'Arrastra las líneas para ajustar las franjas',
    'layers.strip':      'Ver canal {name}',
    'layers.strips':     'Canales del material',

    'privacy.eyebrow': 'Legal',
    'privacy.title':   'Política de Privacidad',
    'privacy.sub':     'Cómo se recogen, usan y protegen tus datos al visitar este portfolio.',
    'privacy.updated': 'Última actualización: septiembre de 2026',
    'privacy.controller.title': 'Responsable del tratamiento',
    'privacy.controller.body':  '<p>Álvaro Gómez Expósito es el responsable del tratamiento de los datos recogidos a través de este sitio web. Para cualquier consulta relacionada con esta política o tus datos personales, puedes escribir a <a href="mailto:alvarogomez0402@gmail.com">alvarogomez0402@gmail.com</a>.</p>',
    'privacy.contact.title': 'Formulario de contacto',
    'privacy.contact.body':  '<p>Al enviar el formulario de la sección Contacto, se recogen tu nombre, email y el mensaje que escribas. Estos datos se usan únicamente para responder a tu consulta y no se ceden a terceros con fines comerciales.</p><p>El envío se procesa mediante Google Apps Script, que reenvía el mensaje directamente a mi correo de Gmail — no se guarda ninguna copia en una base de datos. Google actúa aquí como proveedor técnico (encargado del tratamiento) para el envío del correo.</p><p>La base legal de este tratamiento es tu consentimiento, otorgado voluntariamente al rellenar y enviar el formulario.</p>',
    'privacy.analytics.title': 'Analítica web',
    'privacy.analytics.body':  '<p>Este sitio usa <a href="https://umami.is" target="_blank" rel="noopener">Umami</a> para obtener estadísticas de uso anónimas (páginas visitadas, procedencia del tráfico, etc.). Umami no usa cookies ni almacena información en tu navegador.</p><p>El identificador de visita se genera a partir de un hash de tu IP, navegador y este dominio, que se recalcula cada día — no se guarda tu IP y no es posible identificarte individualmente a partir de estos datos.</p><p>El servicio de analítica está alojado por Umami Software Inc. (cloud.umami.is), que actúa como encargado del tratamiento de estos datos anonimizados.</p>',
    'privacy.rights.title': 'Tus derechos',
    'privacy.rights.body':  '<p>Puedes solicitar acceso, rectificación o supresión de los datos personales que hayas enviado a través del formulario de contacto, escribiendo a <a href="mailto:alvarogomez0402@gmail.com">alvarogomez0402@gmail.com</a>.</p><p>Los datos de analítica web son anónimos, por lo que no es posible asociarlos a una persona concreta ni atender solicitudes individuales sobre ellos.</p>',
    'privacy.changes.title': 'Cambios en esta política',
    'privacy.changes.body':  '<p>Esta política puede actualizarse si cambian las herramientas o el tratamiento de datos del sitio. La fecha de la última actualización aparece al principio de esta página.</p>',

    'footer.privacy': 'Privacidad',
    'lang.group': 'Idioma',
    'lang.switch': 'Cambiar a Inglés',
    'footer.copy': '© 2025 Álvaro Gómez Expósito. Todos los derechos reservados.',
  },
  en: {
    'nav.home':     'Home',
    'nav.projects': 'Projects',
    'nav.skills':   'Skills',
    'nav.about':    'About',
    'nav.contact':  'Contact',

    'hero.tag':      '3D Generalist · VFX · Audiovisual Production',
    'hero.title':    'Álvaro Gómez<br><em>Expósito</em>',
    'hero.subtitle': '3D generalist specialising in organic modelling, visual effects and audiovisual production. From idea to final image.',
    'hero.cta1':     'View projects',
    'hero.cta2':     'CV',
    'hero.tools.more': 'See all tools',
    'hero.stat2':    'Yrs exp.',
    'hero.stat3':    'Tools',
    'hero.recent':   'Recent work',

    'projects.eyebrow': 'Gallery',
    'projects.title':   'Projects',
    'projects.sub':     '3D visualisation, digital art and video games.',
    'filter.all':   'All',
    'filter.3d':    '3D / Arch.',
    'filter.art':   'Digital art',
    'filter.game':  'Games',

    'skills.eyebrow': 'Stack',
    'skills.title':   'Skills',
    'skills.sub':     'Software, techniques and workflows I master.',

    'skills.sec.modeling':    'Modeling',
    'skills.sec.texturing':   'Texturing',
    'skills.sec.animation':   'Animation',
    'skills.sec.languages':   'Languages',
    'skills.sec.rendering':   'Rendering',
    'skills.sec.postprod':    'Post-Production',
    'skills.sec.fx':          'FX / Simulation',
    'skills.sec.gameengines': 'Game Engines',
    'skills.sec.stack':       'Full Stack',

    'skill.cat.3dsmax.mod':  'Modelling · Rigging · Scene',
    'skill.cat.substance':   'Texturing · UDIM',
    'skill.cat.rizom':       'UV Unwrap · UDIM',
    'skill.cat.zbrush':      'Digital Sculpting',
    'skill.cat.maya':        'Modelling · Animation · Retopology',
    'skill.cat.ps.mod':      'Retouching · Texturing',
    'skill.cat.topogun':     'Retopology',
    'skill.cat.blender':     'Modelling · Sculpt · Render',
    'skill.cat.3dsmax.anim': 'Animation · Rigging',
    'skill.cat.unity.anim':  'Animation · Game Engine',
    'skill.cat.csharp':      'Scripting · Unity',
    'skill.cat.arnold':      'Rendering · AOVs · Compositing',
    'skill.cat.corona':      'Photorealistic Render · Lighting',
    'skill.cat.marmoset':    'Baking · 3D Presentation',
    'skill.cat.ae':          'Compositing · Motion · VFX',
    'skill.cat.ps.post':     'Post-production · Compositing',
    'skill.cat.tyflow':      'Simulations · Particles · FX',
    'skill.cat.unity.game':     '2D · 3D · Game Engine',
    'skill.cat.godot':          '2D · Game Engine',
    'skill.cat.gdscript':       'Scripting · Godot',
    'skill.cat.versioncontrol': 'Git · Branching · Merge',

    'skill.level.avanzado':  'Advanced',
    'skill.level.intermedio':'Intermediate',
    'skill.level.basico':    'Basic',
    'skill.level.inter.avz': 'Intermediate-Advanced',

    'about.eyebrow': 'Who I am',
    'about.title':   'About me',
    'about.p1':      'I\'m Álvaro Gómez Expósito, a 3D generalist based in Spain.',
    'about.p2':      'My work covers organic modelling, visual effects creation and audiovisual production. I master modelling, texturing and rendering tools, as well as Unity, which allows me to tackle different stages of the 3D production pipeline with autonomy and creative judgement.',
    'about.p3':      'I am defined by creativity and the ability to take a project from the concept stage to the final result. I am constantly learning, always looking to improve processes and methodologies to achieve the best results in each production.',
    'about.exp':     'Experience & Education',
    'about.exp.r1':  '2D Game Development in GODOT',
    'about.exp.c1':  'Outlander Games',
    'about.exp.r2':  'Full development of an advertising campaign',
    'about.exp.c2':  'Vocational training school (ESCALA)',
    'about.exp.r3':  'Higher Vocational Training',
    'about.exp.c3':  '3D Animation, Games and Interactive Environments · UDIT',
    'about.philosophy':          'Work Philosophy',
    'about.tag.curiosity':       'Technical curiosity',
    'about.tag.improvement':     'Continuous improvement mindset',
    'about.tag.research':        'Autonomous research',
    'about.tag.openness':        'Openness to new tools and technologies',
    'about.tag.experimentation': 'Experimentation and iteration',
    'about.tag.resourceful':     'Resourceful',
    'about.tag.adaptability':    'Adaptability to new challenges',
    'about.tag.detail':          'Attention to detail',
    'about.tag.versatility':     'Versatility',
    'about.tag.proactivity':     'Proactivity',
    'about.tag.passion3d':       'Passion for 3D development and technology',

    'contact.eyebrow':          'Get in touch',
    'contact.title':            'Contact',
    'contact.sub':              'Available for freelance projects, collaborations and new opportunities.',
    'contact.name':             'Name',
    'contact.email':            'Email',
    'contact.email.placeholder':'your@email.com',
    'contact.email.invalid':    'Enter a valid email (e.g. your@email.com)',
    'contact.msg':              'Message',
    'contact.send':             'Send message →',
    'contact.success':          'Message sent. I\'ll get back to you soon!',
    'contact.error':            'Couldn\'t send the message. Try again or email me directly at alvarogomez0402@gmail.com',
    'contact.cv.val':           'Download CV (PDF)',
    'contact.availability':     'Availability',
    'contact.available':        'Available for projects',

    'gallery.download': 'Download',
    'gallery.maximize': 'View full screen',
    'gallery.minimize': 'Exit full screen',

    'layers.hint':       'Click a strip to view its channel',
    'layers.hint.touch': 'Tap a strip to view its channel',
    'layers.hint.drag':  'Drag the lines to adjust the strips',
    'layers.strip':      'View {name} channel',
    'layers.strips':     'Material channels',

    'privacy.eyebrow': 'Legal',
    'privacy.title':   'Privacy Policy',
    'privacy.sub':     'How your data is collected, used and protected when you visit this portfolio.',
    'privacy.updated': 'Last updated: September 2026',
    'privacy.controller.title': 'Data controller',
    'privacy.controller.body':  '<p>Álvaro Gómez Expósito is the controller responsible for the data collected through this website. For any question about this policy or your personal data, you can write to <a href="mailto:alvarogomez0402@gmail.com">alvarogomez0402@gmail.com</a>.</p>',
    'privacy.contact.title': 'Contact form',
    'privacy.contact.body':  '<p>Submitting the form on the Contact page collects your name, email and the message you write. This data is used only to reply to your enquiry and is never shared with third parties for commercial purposes.</p><p>The submission is processed through Google Apps Script, which forwards the message directly to my Gmail inbox — no copy is stored in any database. Google acts here as a technical provider (data processor) for delivering the email.</p><p>The legal basis for this processing is your consent, given voluntarily when you fill in and submit the form.</p>',
    'privacy.analytics.title': 'Web analytics',
    'privacy.analytics.body':  '<p>This site uses <a href="https://umami.is" target="_blank" rel="noopener">Umami</a> to gather anonymous usage statistics (pages visited, traffic sources, etc.). Umami does not use cookies or store information in your browser.</p><p>The visit identifier is generated from a hash of your IP, browser and this domain, recalculated every day — your IP is not stored and you cannot be individually identified from this data.</p><p>The analytics service is hosted by Umami Software Inc. (cloud.umami.is), which acts as processor for this anonymized data.</p>',
    'privacy.rights.title': 'Your rights',
    'privacy.rights.body':  '<p>You can request access to, correction of, or deletion of any personal data you submitted through the contact form by writing to <a href="mailto:alvarogomez0402@gmail.com">alvarogomez0402@gmail.com</a>.</p><p>Web analytics data is anonymous, so it cannot be linked to a specific person or matched to individual requests.</p>',
    'privacy.changes.title': 'Changes to this policy',
    'privacy.changes.body':  '<p>This policy may be updated if the tools or data processing on this site change. The date of the last update appears at the top of this page.</p>',

    'footer.privacy': 'Privacy',
    'lang.group': 'Language',
    'lang.switch': 'Switch to Spanish',
    'footer.copy': '© 2025 Álvaro Gómez Expósito. All rights reserved.',
  }
};

let currentLang = localStorage.getItem('lang') || 'es';
let currentModalItem = null;

function refreshModalText() {
  if (!currentModalItem) return;
  const overlay = document.getElementById('modalOverlay');
  if (!overlay) return;
  const d = currentModalItem.dataset;
  const en = currentLang === 'en';
  overlay.querySelector('.modal__cat').textContent   = (en && d.catEn)   ? d.catEn   : (d.catEs || d.cat || '');
  overlay.querySelector('.modal__title').textContent = (en && d.titleEn) ? d.titleEn : (d.title || '');
  overlay.querySelector('.modal__desc').innerHTML    = (en && d.descEn)  ? d.descEn  : (d.desc  || '');
  const dlText = overlay.querySelector('.gallery__download-text');
  if (dlText) {
    dlText.textContent = t('gallery.download');
    dlText.closest('.gallery__download').setAttribute('aria-label', t('gallery.download'));
  }
  overlay.querySelectorAll('.gallery__max').forEach(btn => {
    btn.setAttribute('aria-label', t('gallery.maximize'));
    btn.title = t('gallery.maximize');
  });
}

function t(key) {
  return TRANSLATIONS[currentLang][key] || key;
}

function applyLang() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (val) el.innerHTML = val;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    const val = t(key);
    if (val) el.placeholder = val;
  });
  const en = currentLang === 'en';
  document.querySelectorAll('.project-item').forEach(item => {
    const d = item.dataset;
    const titleEl = item.querySelector('.project-item__title');
    const catEl   = item.querySelector('.project-item__cat');
    if (titleEl && (d.listTitle || d.listTitleEn))
      titleEl.textContent = en && d.listTitleEn ? d.listTitleEn : (d.listTitle || titleEl.textContent);
    if (catEl && (d.catEs || d.catEn))
      catEl.textContent = en && d.catEn ? d.catEn : (d.catEs || catEl.textContent);
    const descEl = item.querySelector('.project-item__desc');
    if (descEl && d.listDescEn)
      descEl.textContent = en ? d.listDescEn : descEl.textContent;
  });
  updateLangSwitches();
  document.documentElement.lang = currentLang;

  // Refresh hero slideshow caption if active
  if (typeof window._heroSlideshowUpdateLang === 'function') window._heroSlideshowUpdateLang();
}

// ── Selector de idioma (píldora con banderas) ────────────────
// El HTML lo genera langSwitchHTML() en js/layout.js (nav + modal de projects).
// Aquí: estado (cápsula, aria-current, tabindex), clic/teclado y la etiqueta
// que sigue al cursor. Colores en :root de css/style.css (--lang-*).

// Fundido corto al cambiar de idioma: los textos traducibles se desvanecen,
// se cambian y vuelven a aparecer. Solo texto (no imágenes ni vídeos). Se usa
// Web Animations (element.animate) para no pisar los transition/animation
// propios de cada elemento; sin keyframe inicial/final explícito parte de la
// opacidad actual y vuelve a ella (p. ej. la descripción oculta de las
// tarjetas de projects sigue oculta).
const LANG_FADE_OUT_MS = 120;
const LANG_FADE_IN_MS  = 180;
const LANG_FADE_TARGETS = [
  '[data-i18n]',
  '.project-item__title', '.project-item__cat', '.project-item__desc',
  '.modal__cat', '.modal__title', '.modal__desc', '.gallery__download-text',
  '#heroSlideCat', '#heroSlideName',
].join(',');
let langFadeTimer = null;
let langFadeOut = [];

function setLang(lang) {
  if (lang !== 'es' && lang !== 'en') return;
  if (lang === currentLang) return;
  currentLang = lang;
  localStorage.setItem('lang', currentLang);
  updateLangSwitches();   // la cápsula de la píldora se mueve ya, sin esperar al fundido

  const swap = () => { applyLang(); refreshModalText(); };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || typeof Element.prototype.animate !== 'function') { swap(); return; }

  // Cambio rápido de idioma durante el fundido: se reaprovecha el fundido en curso
  clearTimeout(langFadeTimer);
  if (!langFadeOut.length) {
    langFadeOut = Array.from(document.querySelectorAll(LANG_FADE_TARGETS)).map(el =>
      el.animate([{ opacity: 0 }], { duration: LANG_FADE_OUT_MS, easing: 'ease-out', fill: 'forwards' })
    );
  }
  langFadeTimer = setTimeout(() => {
    swap();
    langFadeOut.forEach(a => a.cancel());
    langFadeOut = [];
    document.querySelectorAll(LANG_FADE_TARGETS).forEach(el =>
      el.animate([{ opacity: 0 }, {}], { duration: LANG_FADE_IN_MS, easing: 'ease-in' })
    );
  }, LANG_FADE_OUT_MS);
}

// Sincroniza todos los selectores de la página con currentLang. La bandera
// activa queda fuera del orden de Tab (tabindex -1) y no reacciona al clic.
function updateLangSwitches() {
  document.querySelectorAll('.lang-switch').forEach(sw => {
    sw.dataset.lang = currentLang;
    sw.setAttribute('aria-label', t('lang.group'));
    sw.querySelectorAll('.lang-switch__btn').forEach(btn => {
      const active = btn.dataset.langOption === currentLang;
      if (active) {
        btn.setAttribute('aria-current', 'true');
        btn.setAttribute('tabindex', '-1');
      } else {
        btn.removeAttribute('aria-current');
        btn.removeAttribute('tabindex');
      }
    });
  });
}

function initLangSwitch() {
  const switches = document.querySelectorAll('.lang-switch');
  if (!switches.length) return;

  // Transición de la cápsula activada tras el primer pintado: al cargar la
  // página la cápsula aparece ya en su sitio, sin deslizarse.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    switches.forEach(sw => sw.classList.add('is-ready'));
  }));

  // Etiqueta única, compartida por todos los selectores.
  const tip = document.createElement('div');
  tip.className = 'lang-tooltip';
  tip.setAttribute('aria-hidden', 'true');
  document.body.appendChild(tip);

  const MARGIN = 8;    // distancia mínima a los bordes de la ventana
  const OFFSET = 14;   // separación respecto al cursor
  let tipMode = null;  // 'mouse' | 'focus' | null

  // Coloca la etiqueta en (left, top) sin dejar que se salga de la ventana.
  function placeTip(left, top) {
    const w = tip.offsetWidth, h = tip.offsetHeight;
    left = Math.max(MARGIN, Math.min(left, window.innerWidth - w - MARGIN));
    top  = Math.max(MARGIN, Math.min(top, window.innerHeight - h - MARGIN));
    tip.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
  }
  // Junto al cursor (abajo a la derecha); cerca de un borde pasa al otro lado.
  function placeTipAtCursor(x, y) {
    const w = tip.offsetWidth, h = tip.offsetHeight;
    let left = x + OFFSET, top = y + OFFSET;
    if (left + w > window.innerWidth - MARGIN) left = x - OFFSET - w;
    if (top + h > window.innerHeight - MARGIN) top  = y - OFFSET - h;
    placeTip(left, top);
  }
  function showTip(text, mode) {
    tip.textContent = text;
    tipMode = mode;
    tip.classList.add('is-visible');
  }
  function hideTip() {
    tipMode = null;
    tip.classList.remove('is-visible');
  }
  const isActive = btn => btn.getAttribute('aria-current') === 'true';

  switches.forEach(sw => {
    sw.querySelectorAll('.lang-switch__btn').forEach(btn => {
      btn.addEventListener('click', e => {
        if (isActive(btn)) return;
        // Activado con teclado (detail 0): el foco pasa a la otra bandera, que
        // es la única alcanzable con Tab tras el cambio.
        const viaKeyboard = e.detail === 0;
        hideTip();
        setLang(btn.dataset.langOption);
        if (viaKeyboard) {
          const other = sw.querySelector('.lang-switch__btn:not([aria-current="true"])');
          if (other) other.focus();
        }
      });

      // Ratón: etiqueta que sigue al cursor, solo sobre la bandera no activa.
      // En táctil (pointerType touch/pen) no se muestra.
      btn.addEventListener('pointerenter', e => {
        if (e.pointerType !== 'mouse' || isActive(btn)) return;
        showTip(t('lang.switch'), 'mouse');
        placeTipAtCursor(e.clientX, e.clientY);
      });
      btn.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        if (isActive(btn)) { if (tipMode === 'mouse') hideTip(); return; }
        if (tipMode !== 'mouse') showTip(t('lang.switch'), 'mouse');
        placeTipAtCursor(e.clientX, e.clientY);
      });
      btn.addEventListener('pointerleave', () => { if (tipMode === 'mouse') hideTip(); });

      // Teclado: etiqueta fija bajo la bandera, solo con el nombre del idioma.
      btn.addEventListener('focus', () => {
        if (isActive(btn) || !btn.matches(':focus-visible')) return;
        showTip(btn.getAttribute('aria-label'), 'focus');
        const r = btn.getBoundingClientRect();
        placeTip(r.left + r.width / 2 - tip.offsetWidth / 2, r.bottom + 8);
      });
      btn.addEventListener('blur', () => { if (tipMode === 'focus') hideTip(); });
    });
  });

  window.addEventListener('scroll', () => { if (tipMode) hideTip(); }, { passive: true });
}

// ── Mobile nav ───────────────────────────────────────────────
function initMobileNav() {
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (!burger || !mobileMenu) return;
  burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

// ── Active nav link ──────────────────────────────────────────
function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a, .nav__mobile a').forEach(a => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === page || (page === 'index.html' && href === 'index.html'));
  });
}

// ── Habilidades: cascada de tarjetas + avance de barras ──────
// Cada .skill-card aparece (fundido + subida + escalado) al entrar en pantalla
// con el scroll; las que entran juntas se escalonan entre sí (de izquierda a
// derecha y de arriba abajo). Al aparecer la tarjeta, su barra avanza de 0 a
// su valor. Mismo comportamiento en móvil y escritorio.
// Se observa la tarjeta, no la barra: la barra mide 2px de alto y empieza con
// scaleX(0) (área visible nula), así que el observer no siempre la detectaba
// — era el motivo de que en móvil algunas barras se quedaran vacías.
function initSkillBars() {
  const cards = Array.from(document.querySelectorAll('.skill-card'));
  if (!cards.length) return;

  // Sin IntersectionObserver: tarjetas con su .fade-up original y barras llenas.
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.skill-bar__fill').forEach(b => b.classList.add('animated'));
    return;
  }

  // El .fade-up del HTML se sustituye por la cascada (si no, su animación pisaría a esta).
  cards.forEach(card => card.classList.remove('fade-up', 'delay-1', 'delay-2', 'delay-3', 'delay-4'));
  document.documentElement.classList.add('skills-reveal');

  const obs = new IntersectionObserver(entries => {
    const entering = entries
      .filter(e => e.isIntersecting)
      .map(e => e.target)
      .sort((a, b) => cards.indexOf(a) - cards.indexOf(b));
    entering.forEach((card, i) => {
      card.style.setProperty('--i', i);
      card.classList.add('in-view');
      const fill = card.querySelector('.skill-bar__fill');
      if (fill) fill.classList.add('animated');
      obs.unobserve(card);
    });
  }, { threshold: 0.15 });
  cards.forEach(card => obs.observe(card));
}

// ── Trabajos recientes: cascada de entrada ───────────────────
function initRecentReveal() {
  const grid = document.querySelector('.recent__grid');
  if (!grid) return;
  const items = grid.querySelectorAll('.recent__item');
  if (!items.length) return;

  // Si no hay soporte de IntersectionObserver, no se añade la clase que
  // oculta las tarjetas: se quedan visibles tal cual, sin animación.
  if (!('IntersectionObserver' in window)) return;

  items.forEach((item, i) => item.style.setProperty('--i', i));
  grid.classList.add('js-reveal');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        items.forEach(item => item.classList.add('in-view'));
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  obs.observe(grid);
}

// ── Proyectos: cascada de entrada ────────────────────────────
// Mismo efecto que initRecentReveal, pero cada tarjeta se observa por separado
// (la lista es larga): las que entran juntas en pantalla se escalonan entre sí,
// y las de más abajo aparecen al llegar a ellas con el scroll.
function initProjectsReveal() {
  const list = document.querySelector('.project-list');
  if (!list) return;
  const items = Array.from(list.querySelectorAll('.project-item'));
  if (!items.length) return;

  // Sin IntersectionObserver no se toca nada: se mantiene el .fade-up original.
  if (!('IntersectionObserver' in window)) return;

  // El .fade-up del HTML se sustituye por la cascada (si no, su animación
  // pisaría a esta).
  items.forEach(item => item.classList.remove('fade-up', 'delay-1', 'delay-2', 'delay-3', 'delay-4'));
  list.classList.add('js-reveal');

  const obs = new IntersectionObserver(entries => {
    const entering = entries
      .filter(e => e.isIntersecting)
      .map(e => e.target)
      .sort((a, b) => items.indexOf(a) - items.indexOf(b));
    entering.forEach((item, i) => {
      item.style.setProperty('--i', i);
      item.classList.add('in-view');
      obs.unobserve(item);
    });
  }, { threshold: 0.15 });
  items.forEach(item => obs.observe(item));

  // Terminada la cascada, el retardo vuelve a 0: si un filtro oculta y vuelve
  // a mostrar la tarjeta, reaparece al momento (como antes con .fade-up).
  items.forEach(item => item.addEventListener('animationend', e => {
    if (e.target === item && e.animationName === 'projectCardIn') item.style.setProperty('--i', 0);
  }));

  // Al cambiar de filtro (evento lanzado por initFilter) se repite la cascada
  // como feedback: las tarjetas visibles vuelven a ocultarse y se observan de
  // nuevo, así las que quedan en pantalla entran escalonadas y las de más
  // abajo aparecen al llegar a ellas con el scroll.
  list.addEventListener('projects:filter', () => {
    const visible = items.filter(item => item.style.display !== 'none');
    visible.forEach(item => {
      obs.unobserve(item);
      item.classList.remove('in-view');
      item.style.setProperty('--i', 0);
    });
    void list.offsetHeight;  // reflow: garantiza que la animación se reinicia
    visible.forEach(item => obs.observe(item));
  });
}

// ── Project filter ───────────────────────────────────────────
function initFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.project-item');
  if (!btns.length) return;
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      items.forEach(item => {
        const show = cat === 'all' || item.dataset.cat === cat;
        item.style.display = show ? '' : 'none';
      });
      // Repite la cascada de entrada (ver initProjectsReveal)
      document.querySelector('.project-list')?.dispatchEvent(new Event('projects:filter'));
    });
  });
}

// ── Modal lightbox ───────────────────────────────────────────
function initModal() {
  const overlay     = document.getElementById('modalOverlay');
  if (!overlay) return;
  const closeBtn    = document.getElementById('modalClose');
  const items       = document.querySelectorAll('.project-item');
  const fullscreenEl = document.getElementById('imgFullscreen');
  const fsMedia      = document.getElementById('fsMedia');
  const fsPrev       = document.getElementById('fsPrev');
  const fsNext       = document.getElementById('fsNext');
  const fsCounter    = document.getElementById('fsCounter');
  let galleryState    = null;
  let fullscreenState = null;
  let activeLayerViewer = null;  // visor de capas montado en la galería (js/layer-viewer.js)

  function isVideo(src) {
    return /\.(mp4|webm|ogg|mov)$/i.test(src.split('|')[0]);
  }

  function isYoutube(src) {
    return src.includes('youtube.com/embed');
  }

  function isEmbed(src) {
    return /\.html?$/i.test(src.split('|')[0]);
  }

  // Entrada "layers:<id>" en data-gallery → visor de capas (LAYER_SETS en js/layer-viewer.js)
  function isLayers(src) {
    return src.startsWith('layers:');
  }

  // Foto normal (no vídeo, YouTube, embed ni visor de capas)
  function isImage(src) {
    return !isYoutube(src) && !isEmbed(src) && !isVideo(src) && !isLayers(src);
  }

  // Iconos ⤢ (maximizar) y salir: los mismos del visor de capas
  function maxIcon(min) {
    const icons = window.LayerViewer && window.LayerViewer.icons;
    return icons ? (min ? icons.min : icons.max) : (min ? '&#10530;' : '&#10529;');
  }

  // Enlace de descarga (Google Drive) de la entrada idx de la galería abierta
  function downloadUrl(idx) {
    if (!currentModalItem || idx === null || idx === undefined) return '';
    const links = (currentModalItem.dataset.downloadLinks || '').split(',').map(s => s.trim());
    return links[idx] || '';
  }
  function downloadHtml(url) {
    return `<a class="gallery__download" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${t('gallery.download')}">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span class="gallery__download-text">${t('gallery.download')}</span>
        </a>`;
  }

  function destroyLayerViewer() {
    if (activeLayerViewer) { activeLayerViewer.destroy(); activeLayerViewer = null; }
  }

  // Calidad pedida a YouTube (best-effort: YouTube puede ignorarla según el tamaño
  // del reproductor y la conexión). Por defecto hd1080; por entrada con |q:hd2160.
  function requestYoutubeHQ(iframe, quality) {
    iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'setPlaybackQuality', args: [quality || 'hd1080'] }), '*');
  }

  function parseMedia(entry) {
    const parts = entry.split('|');
    const src = parts[0].trim();
    const volPart = parts.find(p => p.startsWith('vol:'));
    const volume = volPart ? parseFloat(volPart.split(':')[1]) : null;
    const qPart = parts.find(p => p.startsWith('q:'));
    const quality = qPart ? qPart.split(':')[1].trim() : null;
    return { src, volume, quality };
  }

  function setFsMedia(entry, idx) {
    const { src, volume, quality } = parseMedia(entry);
    if (isYoutube(src)) {
      const vq = quality ? `&vq=${quality}` : '';
      fsMedia.innerHTML = `<iframe src="${src}?autoplay=1&enablejsapi=1${vq}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="width:100%;height:100%;border:0;"></iframe>`;
      {
        const iframe = fsMedia.querySelector('iframe');
        if (iframe) iframe.addEventListener('load', () => {
          requestYoutubeHQ(iframe, quality);
          if (volume !== null) iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [Math.round(volume * 100)] }), '*');
        });
      }
    } else if (isEmbed(src)) {
      fsMedia.innerHTML = `<iframe src="${src}" frameborder="0" allowfullscreen style="width:100%;height:100%;border:0;"></iframe>`;
    } else if (isVideo(src)) {
      fsMedia.innerHTML = `<video src="${src}" autoplay loop playsinline controls></video>`;
      if (volume !== null) { const v = fsMedia.querySelector('video'); if (v) v.volume = volume; }
    } else {
      // Foto: botón de salir (esquina inferior derecha, como el visor de capas)
      // y botón de descarga si la galería tiene enlace para esta imagen
      const dl = downloadUrl(idx);
      fsMedia.innerHTML = `<img src="${src}" alt="" draggable="false">
        ${dl ? downloadHtml(dl) : ''}
        <button type="button" class="layer-viewer__max gallery__max fs-max" aria-label="${t('gallery.minimize')}" title="${t('gallery.minimize')}">${maxIcon(true)}</button>`;
      fsMedia.querySelector('.fs-max').addEventListener('click', e => { e.stopPropagation(); closeFullscreen(); });
      const dlBtn = fsMedia.querySelector('.gallery__download');
      if (dlBtn) dlBtn.addEventListener('click', e => e.stopPropagation());
    }
    // Solo con foto: gestos para el zoom (touch-action:none) y zoom a 1x
    fullscreenEl.classList.toggle('fs-image', isImage(src));
    if (fsZoom) fsZoom.reset(false);
  }

  // ── Zoom del visor de fotos (motor compartido: js/image-zoom.js) ──
  // Rueda / pellizco, arrastrar con zoom. Con zoom se ocultan flechas,
  // contador, descarga y botón de salir, y deslizar no cambia de foto.
  // Clic / toque: con zoom lo quita; sin zoom cierra el visor (en la foto o en
  // el fondo). Sin zoom, deslizar el dedo cambia de foto.
  const fsZoom = (fullscreenEl && window.ImageZoom) ? window.ImageZoom.attach(fullscreenEl, {
    maxScale: 8,
    enabled: () => fullscreenEl.classList.contains('open'),
    getTarget: () => fsMedia.querySelector('img'),
    ignore: 'button, a',
    onZoomChange(zoomed) { fullscreenEl.classList.toggle('fs-zoomed', zoomed); },
    onPanning(on) { fullscreenEl.classList.toggle('fs-panning', on); },
    onTap() {
      if (fsZoom.isZoomed()) fsZoom.reset(true);
      else closeFullscreen();
    },
    onSwipe(dir) {
      if (fullscreenState && fullscreenState.imgs.length > 1) navigateFullscreen(dir);
    },
  }) : null;

  // ── Fullscreen viewer ──────────────────────────────────────
  function openFullscreen(imgs, idx) {
    fullscreenState = Array.isArray(imgs) ? { imgs, idx } : null;
    const src = Array.isArray(imgs) ? imgs[idx] : imgs;
    setFsMedia(src, fullscreenState ? idx : null);
    if (fullscreenState && fullscreenState.imgs.length > 1) {
      fsPrev.style.display = '';
      fsNext.style.display = '';
      fsCounter.textContent = `${idx + 1} / ${fullscreenState.imgs.length}`;
    } else {
      fsPrev.style.display = 'none';
      fsNext.style.display = 'none';
      fsCounter.textContent = '';
    }
    fullscreenEl.classList.add('open');
    // Móvil: oculta las barras del navegador (ver js/image-zoom.js)
    if (window.ImageZoom) window.ImageZoom.enterScreen(fullscreenEl);
  }

  function navigateFullscreen(dir) {
    if (!fullscreenState) return;
    fullscreenState.idx = (fullscreenState.idx + dir + fullscreenState.imgs.length) % fullscreenState.imgs.length;
    const entry = fullscreenState.imgs[fullscreenState.idx];
    const { src } = parseMedia(entry);
    if (isYoutube(src) || isVideo(src) || isLayers(src)) {
      const newIdx = fullscreenState.idx;
      closeFullscreen();
      if (galleryState) {
        galleryState.idx = newIdx;
        renderGallery(overlay.querySelector('.modal__media'), galleryState.imgs, galleryState.idx, overlay.querySelector('.modal__title').textContent);
      }
      return;
    }
    setFsMedia(entry, fullscreenState.idx);
    fsCounter.textContent = `${fullscreenState.idx + 1} / ${fullscreenState.imgs.length}`;
    if (galleryState) {
      galleryState.idx = fullscreenState.idx;
      renderGallery(overlay.querySelector('.modal__media'), galleryState.imgs, galleryState.idx, overlay.querySelector('.modal__title').textContent, false);
    }
  }

  function closeFullscreen() {
    const v = fsMedia && fsMedia.querySelector('video');
    if (v) v.pause();
    if (fsZoom) fsZoom.reset(false);
    if (fsMedia) fsMedia.innerHTML = '';
    fullscreenEl.classList.remove('open', 'fs-image', 'fs-zoomed', 'fs-panning');
    fullscreenState = null;
    if (window.ImageZoom) window.ImageZoom.exitScreen(fullscreenEl);
  }
  if (fsPrev) fsPrev.addEventListener('click', e => { e.stopPropagation(); navigateFullscreen(-1); });
  if (fsNext) fsNext.addEventListener('click', e => { e.stopPropagation(); navigateFullscreen(1); });

  // ── Modal gallery ──────────────────────────────────────────
  function renderGallery(mediaWrap, imgs, idx, title, autoplay = true) {
    destroyLayerViewer();
    const { src, volume, quality } = parseMedia(imgs[idx]);
    let mediaEl;
    if (isLayers(src)) {
      mediaEl = `<div class="layer-viewer-slot"></div>`;
    } else if (isYoutube(src)) {
      const apParam = (autoplay ? '?autoplay=1&enablejsapi=1' : '?enablejsapi=1') + (quality ? `&vq=${quality}` : '');
      mediaEl = `<iframe src="${src}${apParam}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="width:100%;height:100%;border:0;"></iframe>`;
    } else if (isEmbed(src)) {
      mediaEl = `<iframe src="${src}" frameborder="0" allowfullscreen style="width:100%;height:100%;border:0;"></iframe>`;
    } else if (isVideo(src)) {
      const muted = volume === null ? 'muted' : '';
      const apAttr = autoplay ? 'autoplay' : '';
      mediaEl = `<video src="${src}" ${apAttr} ${muted} loop playsinline controls style="width:100%;height:100%;object-fit:contain;background:#000;"></video>`;
    } else {
      mediaEl = `<img src="${src}" alt="${title}">`;
    }
    let downloadBtn = '';
    if (!isYoutube(src) && !isVideo(src) && currentModalItem) {
      const dlUrl = downloadUrl(idx);
      if (dlUrl) downloadBtn = downloadHtml(dlUrl);
    }
    // Fotos: botón ⤢ para abrir el visor a pantalla completa (igual que el
    // visor de capas, que trae el suyo). Clic en la foto también lo abre.
    const maxBtn = isImage(src)
      ? `<button type="button" class="layer-viewer__max gallery__max" aria-label="${t('gallery.maximize')}" title="${t('gallery.maximize')}">${maxIcon(false)}</button>`
      : '';
    mediaWrap.innerHTML = `
      ${mediaEl}
      ${downloadBtn}
      ${maxBtn}
      <button class="gallery__prev" aria-label="Anterior">&#8249;</button>
      <button class="gallery__next" aria-label="Siguiente">&#8250;</button>
      <div class="gallery__counter">${idx + 1} / ${imgs.length}</div>
    `;
    if (downloadBtn) {
      mediaWrap.querySelector('.gallery__download').addEventListener('click', e => e.stopPropagation());
    }
    if (maxBtn) {
      mediaWrap.querySelector('.gallery__max').addEventListener('click', e => {
        e.stopPropagation();
        openFullscreen(galleryState.imgs, galleryState.idx);
      });
    }
    if (isLayers(src) && window.LayerViewer) {
      activeLayerViewer = window.LayerViewer.mount(mediaWrap.querySelector('.layer-viewer-slot'), src.slice('layers:'.length).trim(), { fill: true, lazy: false });
    }
    if (volume !== null && isVideo(src)) { const v = mediaWrap.querySelector('video'); if (v) v.volume = volume; }
    if (isYoutube(src)) {
      const iframe = mediaWrap.querySelector('iframe');
      if (iframe) iframe.addEventListener('load', () => {
        requestYoutubeHQ(iframe, quality);
        if (volume !== null) iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [Math.round(volume * 100)] }), '*');
      });
    }
    mediaWrap.querySelector('.gallery__prev').addEventListener('click', e => {
      e.stopPropagation();
      galleryState.idx = (galleryState.idx - 1 + imgs.length) % imgs.length;
      renderGallery(mediaWrap, imgs, galleryState.idx, title);
    });
    mediaWrap.querySelector('.gallery__next').addEventListener('click', e => {
      e.stopPropagation();
      galleryState.idx = (galleryState.idx + 1) % imgs.length;
      renderGallery(mediaWrap, imgs, galleryState.idx, title);
    });
  }

  function openModal(item) {
    currentModalItem = item;
    const data = item.dataset;
    const en = currentLang === 'en';
    overlay.querySelector('.modal__cat').textContent   = (en && data.catEn)   ? data.catEn   : (data.catEs || data.cat || '');
    overlay.querySelector('.modal__title').textContent = (en && data.titleEn) ? data.titleEn : (data.title || '');
    overlay.querySelector('.modal__desc').innerHTML    = (en && data.descEn)  ? data.descEn  : (data.desc  || '');
    const mediaWrap = overlay.querySelector('.modal__media');
    galleryState = null;

    if (data.video) {
      mediaWrap.innerHTML = `<video src="${data.video}" autoplay muted loop playsinline></video>`;
    } else if (data.gallery) {
      const imgs = data.gallery.split(',').map(s => s.trim());
      galleryState = { imgs, idx: 0 };
      renderGallery(mediaWrap, imgs, 0, data.title || '');
    } else {
      mediaWrap.innerHTML = `<img src="${data.img || ''}" alt="${data.title || ''}">`;
    }

    const tagsWrap = overlay.querySelector('.modal__tags');
    tagsWrap.innerHTML = (data.tags || '').split(',').map(t => `<span class="modal__tag">${t.trim()}</span>`).join('');
    const logosWrap = overlay.querySelector('.modal__logos');
    const sourceLogos = item.querySelector('.project-item__logos');
    logosWrap.innerHTML = sourceLogos ? sourceLogos.innerHTML : '';
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    destroyLayerViewer();
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    galleryState = null;
    currentModalItem = null;
    const v = overlay.querySelector('video');
    if (v) v.pause();
    const mediaWrap = overlay.querySelector('.modal__media');
    if (mediaWrap) mediaWrap.innerHTML = '';
  }

  // Página ampliada con el zoom del navegador (pellizco con dos dedos). Mientras
  // lo está, deslizar el dedo sirve para moverse por la imagen ampliada, no para
  // cambiar de imagen: para eso se usan las flechas laterales.
  function isPageZoomed() {
    return !!(window.visualViewport && window.visualViewport.scale > 1.01);
  }

  // ── Swipe táctil en galería del modal ───────────────────────
  const galleryMediaEl = overlay.querySelector('.modal__media');
  let swipeStartX = 0;
  let swipeMulti = false;  // el gesto ha usado dos dedos (pellizco): no es swipe
  galleryMediaEl.addEventListener('touchstart', e => {
    if (e.touches.length === 1) { swipeStartX = e.touches[0].clientX; swipeMulti = false; }
    else swipeMulti = true;
  }, { passive: true });
  galleryMediaEl.addEventListener('touchend', e => {
    if (!galleryState) return;
    if (e.touches.length || swipeMulti || isPageZoomed()) return;
    // embeds (Marmoset) y visor de capas: el gesto es para interactuar con ellos
    const curSrc = parseMedia(galleryState.imgs[galleryState.idx]).src;
    if (isEmbed(curSrc) || isLayers(curSrc)) return;
    const dx = e.changedTouches[0].clientX - swipeStartX;
    if (Math.abs(dx) < 50) return;
    const title = overlay.querySelector('.modal__title').textContent;
    galleryState.idx = dx < 0
      ? (galleryState.idx + 1) % galleryState.imgs.length
      : (galleryState.idx - 1 + galleryState.imgs.length) % galleryState.imgs.length;
    renderGallery(galleryMediaEl, galleryState.imgs, galleryState.idx, title);
  }, { passive: true });

  // (El swipe del visor a pantalla completa lo gestiona fsZoom: onSwipe)

  items.forEach(item => {
    item.addEventListener('click', () => openModal(item));
    item.addEventListener('keydown', e => { if (e.key === 'Enter') openModal(item); });
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
  });

  // Auto-open project from URL param (?open=N)
  const openParam = new URLSearchParams(window.location.search).get('open');
  if (openParam !== null) {
    const idx = parseInt(openParam, 10);
    if (!isNaN(idx) && items[idx]) {
      openModal(items[idx]);
      history.replaceState(null, '', window.location.pathname);
    }
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  overlay.addEventListener('click', e => {
    if (e.target === overlay) { closeModal(); return; }
    if (e.target.tagName === 'IMG' && e.target.closest('.modal__media') && !e.target.closest('.layer-viewer')) {
      if (galleryState) {
        openFullscreen(galleryState.imgs, galleryState.idx);
      } else {
        openFullscreen(e.target.src, 0);
      }
    }
  });

  document.addEventListener('keydown', e => {
    const fsOpen = fullscreenEl && fullscreenEl.classList.contains('open');
    if (e.key === 'Escape') {
      if (fsOpen) { closeFullscreen(); return; }
      closeModal();
      return;
    }
    if (e.key === 'ArrowLeft') {
      if (fsOpen) { navigateFullscreen(-1); return; }
      if (!galleryState) return;
      galleryState.idx = (galleryState.idx - 1 + galleryState.imgs.length) % galleryState.imgs.length;
      renderGallery(overlay.querySelector('.modal__media'), galleryState.imgs, galleryState.idx, overlay.querySelector('.modal__title').textContent);
    }
    if (e.key === 'ArrowRight') {
      if (fsOpen) { navigateFullscreen(1); return; }
      if (!galleryState) return;
      galleryState.idx = (galleryState.idx + 1) % galleryState.imgs.length;
      renderGallery(overlay.querySelector('.modal__media'), galleryState.imgs, galleryState.idx, overlay.querySelector('.modal__title').textContent);
    }
  });
}

// ── Hero Slideshow ───────────────────────────────────────────
function initHeroSlideshow() {
  const link = document.getElementById('heroSlideLink');
  if (!link) return;

  const slides = link.querySelectorAll('.hero__slide');
  const dots   = link.querySelectorAll('.hero__slide-dot');
  const catEl  = document.getElementById('heroSlideCat');
  const nameEl = document.getElementById('heroSlideName');
  const fillEl = document.getElementById('heroProgressFill');

  const PROJECTS = [
    { cat: '3D / Motion',            catEn: '3D / Motion',           name: 'Robot Armado',                         nameEn: 'Armed Robot',                          idx: 0 },
    { cat: '3D / Arquitectura',      catEn: '3D / Architecture',     name: 'Exposición de Vivienda',               nameEn: 'Housing Exhibition',                   idx: 1 },
    { cat: 'Arte Digital / Fan Art', catEn: 'Digital Art / Fan Art', name: 'Nuka-Cola: Holiday Spirit Never Ends', nameEn: 'Nuka-Cola: Holiday Spirit Never Ends', idx: 2 },
    { cat: '3D / Motion',            catEn: '3D / Motion',           name: 'Anuncio Educativo ESCALA',             nameEn: 'ESCALA Educational Ad',                idx: 3 },
    { cat: 'Arte Digital / Fan Art', catEn: 'Digital Art / Fan Art', name: 'Dettlaff — Fan Art',                   nameEn: 'Dettlaff — Fan Art',                   idx: 4 },
    { cat: '3D / Motion',            catEn: '3D / Motion',           name: 'Anuncio Conceptual Canon',             nameEn: 'Conceptual Canon Ad',                  idx: 5 },
  ];

  const DURATION = 5000;
  let current    = 0;
  let tickTimer  = null;  // setTimeout for next slide
  let slideStart = null;  // Date.now() when slide last resumed (null while paused)
  let elapsed    = 0;     // ms accumulated on current slide before last pause

  function updateText(p) {
    const en = currentLang === 'en';
    if (catEl)  catEl.textContent = en ? p.catEn  : p.cat;
    if (nameEl) nameEl.textContent = en ? p.nameEn : p.name;
  }

  function animateProgress(fromMs) {
    if (!fillEl) return;
    const remaining = DURATION - fromMs;
    fillEl.style.transition = 'none';
    fillEl.style.width = (fromMs / DURATION * 100) + '%';
    fillEl.offsetWidth; // reflow
    fillEl.style.transition = `width ${remaining}ms linear`;
    fillEl.style.width = '100%';
  }

  function freezeProgress() {
    if (!fillEl) return;
    const w  = parseFloat(getComputedStyle(fillEl).width);
    const pw = parseFloat(getComputedStyle(fillEl.parentElement).width);
    fillEl.style.transition = 'none';
    fillEl.style.width = (w / pw * 100) + '%';
  }

  function scheduleNext(delay) {
    clearTimeout(tickTimer);
    tickTimer = setTimeout(() => goTo((current + 1) % slides.length), delay);
  }

  function goTo(idx) {
    clearTimeout(tickTimer);
    slides[current].classList.remove('hero__slide--active');
    dots[current].classList.remove('hero__slide-dot--active');
    current = idx;
    slides[current].classList.add('hero__slide--active');
    dots[current].classList.add('hero__slide-dot--active');
    updateText(PROJECTS[current]);
    link.href = `projects.html?open=${PROJECTS[current].idx}`;
    elapsed = 0;
    slideStart = null;
    if (!link.matches(':hover')) {
      slideStart = Date.now();
      animateProgress(0);
      scheduleNext(DURATION);
    }
  }

  link.addEventListener('mouseenter', () => {
    clearTimeout(tickTimer);
    if (slideStart !== null) {
      elapsed += Date.now() - slideStart;
      slideStart = null;
    }
    freezeProgress();
  });

  link.addEventListener('mouseleave', () => {
    const remaining = DURATION - elapsed;
    if (remaining <= 0) {
      goTo((current + 1) % slides.length);
    } else {
      slideStart = Date.now();
      animateProgress(elapsed);
      scheduleNext(remaining);
    }
  });

  dots.forEach(dot => {
    dot.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      goTo(parseInt(dot.dataset.slide, 10));
    });
  });

  window._heroSlideshowUpdateLang = () => updateText(PROJECTS[current]);
  elapsed = 0;
  slideStart = Date.now();
  updateText(PROJECTS[0]);
  animateProgress(0);
  scheduleNext(DURATION);
}

// ── Contact form (Google Apps Script + Gmail) ──────────────────
// URL del Web App desplegado en script.google.com (ver apps-script/Code.gs).
// Si se crea una implementación nueva (no solo una nueva versión), esta
// URL cambia y hay que actualizarla aquí.
const CONTACT_FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzQrNW2uInzSoJiPdO883zCqjnWyGqPFPem8_q3FMtar63xoZsTv7QLOjGVvJdXKkvJPg/exec';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const success = document.getElementById('formSuccess');
    const error = document.getElementById('formError');
    const errorEmail = document.getElementById('formErrorEmail');
    if (error) error.style.display = 'none';
    if (errorEmail) errorEmail.style.display = 'none';

    // Honeypot: campo oculto que solo rellenan los bots. Si viene relleno,
    // se descarta el envío sin avisar (ni éxito ni error) para no delatar el filtro.
    const honeypot = document.getElementById('website');
    if (honeypot && honeypot.value.trim()) return;

    const emailInput = document.getElementById('email');
    if (emailInput && !EMAIL_PATTERN.test(emailInput.value.trim())) {
      if (errorEmail) errorEmail.style.display = 'block';
      return;
    }

    const formData = new FormData(form);

    // Apps Script Web Apps no soportan CORS estándar, así que la
    // petición se hace en modo 'no-cors': el navegador no deja leer
    // la respuesta, pero el envío llega igualmente al script.
    fetch(CONTACT_FORM_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      body: formData,
    })
      .then(() => {
        if (success) {
          success.style.display = 'block';
          form.reset();
          setTimeout(() => { success.style.display = 'none'; }, 5000);
        }
      })
      .catch(() => {
        if (error) {
          error.style.display = 'block';
          setTimeout(() => { error.style.display = 'none'; }, 6000);
        }
      });
  });
}

// ── Scroll: shrink nav shadow ────────────────────────────────
function initNavScroll() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.style.borderBottomColor = window.scrollY > 20 ? 'var(--bg-line)' : 'transparent';
  }, { passive: true });
}

// ── Init ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyLang();
  initLangSwitch();
  setActiveNav();
  initMobileNav();
  initSkillBars();
  initRecentReveal();
  initProjectsReveal();
  initFilter();
  initModal();
  initContactForm();
  initNavScroll();
  initHeroSlideshow();
});
