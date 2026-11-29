(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');
  const themeIcon = document.querySelector('.theme-icon');
  const themeLabel = document.querySelector('.theme-label');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const systemTheme = window.matchMedia('(prefers-color-scheme: light)');

  function getPreferredTheme() {
    const saved = localStorage.getItem('lime-protocol-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return systemTheme.matches ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const isDark = theme === 'dark';
    if (themeIcon) themeIcon.textContent = isDark ? '☼' : '☾';
    if (themeLabel) themeLabel.textContent = isDark ? 'LIGHT MODE' : 'DARK MODE';
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
      themeToggle.setAttribute('aria-pressed', String(!isDark));
    }
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#050705' : '#e9eee4');
  }

  applyTheme(getPreferredTheme());

  themeToggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('lime-protocol-theme', next);
    applyTheme(next);
  });

  systemTheme.addEventListener?.('change', (event) => {
    if (!localStorage.getItem('lime-protocol-theme')) {
      applyTheme(event.matches ? 'light' : 'dark');
    }
  });

  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('.site-nav');

  menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    siteNav?.classList.toggle('is-open', !isOpen);
  });

  siteNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle?.setAttribute('aria-expanded', 'false');
      menuToggle?.setAttribute('aria-label', 'Open navigation');
      siteNav.classList.remove('is-open');
    });
  });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
