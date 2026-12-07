/* ============================================================
   PORTFOLIO — layout.js
   Injects shared nav and footer into every page.
   ============================================================ */

(function () {
  // ── Selector de idioma (componente único) ──────────────────
  // Píldora con las dos banderas y una cápsula que resalta la del idioma activo.
  // Se usa en el nav (todas las páginas) y en el modal de projects.html
  // (hueco <div data-lang-switch-slot>). El comportamiento está en
  // initLangSwitch() / updateLangSwitches() de js/main.js.
  // Se pinta ya con el idioma guardado para que la cápsula arranque en su sitio.
  const savedLang = localStorage.getItem('lang') === 'en' ? 'en' : 'es';
  const LANG_OPTIONS = [
    { lang: 'en', label: 'English', flag: 'assets/img/logos/Flags/Gb.svg' },
    { lang: 'es', label: 'Español', flag: 'assets/img/logos/Flags/es.svg' },
  ];
  function langSwitchHTML(extraClass) {
    const btns = LANG_OPTIONS.map(o => {
      const active = o.lang === savedLang;
      return `<button type="button" class="lang-switch__btn" data-lang-option="${o.lang}" aria-label="${o.label}"${active ? ' aria-current="true" tabindex="-1"' : ''}><img class="lang-switch__flag" src="${o.flag}" alt=""></button>`;
    }).join('');
    return `<div class="lang-switch${extraClass ? ' ' + extraClass : ''}" role="group" aria-label="${savedLang === 'en' ? 'Language' : 'Idioma'}" data-lang="${savedLang}"><span class="lang-switch__capsule" aria-hidden="true"></span>${btns}</div>`;
  }

  const NAV_HTML = `
    <nav class="nav">
      <div class="nav__inner">
        <a href="index.html" class="nav__logo">Álvaro <span>Gómez Expósito</span></a>

        <div class="nav__links">
          <a href="index.html"    data-i18n="nav.home">Inicio</a>
          <a href="projects.html" data-i18n="nav.projects">Proyectos</a>
          <a href="skills.html"   data-i18n="nav.skills">Habilidades</a>
          <a href="about.html"    data-i18n="nav.about">Sobre mí</a>
          <a href="contact.html"  data-i18n="nav.contact">Contacto</a>
        </div>

        <div class="nav__controls">
          ${langSwitchHTML()}
          <button id="navBurger" class="nav__burger" aria-label="Abrir menú" aria-expanded="false">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>

    <div id="mobileMenu" class="nav__mobile" role="navigation" aria-label="Menú móvil">
      <a href="index.html"    data-i18n="nav.home">Inicio</a>
      <a href="projects.html" data-i18n="nav.projects">Proyectos</a>
      <a href="skills.html"   data-i18n="nav.skills">Habilidades</a>
      <a href="about.html"    data-i18n="nav.about">Sobre mí</a>
      <a href="contact.html"  data-i18n="nav.contact">Contacto</a>
    </div>
  `;

  const FOOTER_HTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer__inner">
          <p class="footer__copy" data-i18n="footer.copy">© 2025 Álvaro Gómez Expósito. Todos los derechos reservados.</p>
          <div class="footer__links">
            <a href="https://alvatrom.artstation.com/" target="_blank" rel="noopener">
              <span>ArtStation</span>
              <img src="assets/img/logos/ArtstationLogo.png" alt="" class="footer__link-logo">
            </a>
            <a href="https://github.com/AlvaroGomezExposito" target="_blank" rel="noopener">
              <span>GitHub</span>
              <img src="assets/img/logos/Github_logo.png" alt="" class="footer__link-logo footer__link-logo--white">
            </a>
            <a href="https://www.linkedin.com/in/alvaro-gomez-exposito-3d" target="_blank" rel="noopener">
              <span>LinkedIn</span>
              <img src="assets/img/logos/Linkedin.png" alt="" class="footer__link-logo">
            </a>
          </div>
          <a href="privacy.html" class="footer__legal" data-i18n="footer.privacy">Privacidad</a>
        </div>
      </div>
    </footer>
  `;

  const navEl    = document.getElementById('nav-placeholder');
  const footerEl = document.getElementById('footer-placeholder');

  if (navEl)    navEl.innerHTML    = NAV_HTML;
  if (footerEl) footerEl.innerHTML = FOOTER_HTML;

  // Huecos para el selector fuera del nav (p. ej. modal de projects.html).
  // data-lang-switch-slot="clase-extra" añade una variante de tamaño.
  document.querySelectorAll('[data-lang-switch-slot]').forEach(slot => {
    slot.outerHTML = langSwitchHTML(slot.dataset.langSwitchSlot);
  });
})();
