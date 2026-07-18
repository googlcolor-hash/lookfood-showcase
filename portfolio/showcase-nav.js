(() => {
  const current = document.currentScript;
  if (!current || document.querySelector('[data-showcase-nav]')) return;

  const root = new URL('../', current.src);
  const url = (path) => new URL(path, root).href;
  const routes = [
    ['Витрина', 'outputs/project-showcase.html'],
    ['FOLGA', 'portfolio/folga/index.html'],
    ['Такси', 'portfolio/taxi/index.html'],
    ['Галерея Градова', 'portfolio/tim-gradov-gallery/tim-gradov-artist-info.html#collection'],
    ['Зелёная волна', 'portfolio/green-wave/index.html'],
    ['Кирпич / BAT', 'portfolio/kirpich/index.html'],
    ['Holo Stage', 'portfolio/holo-stage/projector-constructor.html'],
    ['Вписка', 'portfolio/vpiska/index.html'],
    ['LOOKFOOD', 'index.html']
  ];

  const style = document.createElement('style');
  style.textContent = `
    .showcase-nav{position:fixed;z-index:2147483000;left:18px;top:18px;font-family:"Segoe UI Variable","Segoe UI",Arial,sans-serif;color:#f4f5f1}
    .showcase-nav__toggle{display:flex;align-items:center;gap:9px;min-height:40px;padding:0 14px;border:1px solid rgba(255,255,255,.22);border-radius:999px;color:inherit;background:rgba(8,11,10,.82);backdrop-filter:blur(18px);box-shadow:0 12px 40px rgba(0,0,0,.25);font:700 10px/1 inherit;letter-spacing:.13em;text-transform:uppercase;cursor:pointer}
    .showcase-nav__toggle::before{content:"";width:8px;height:8px;border-radius:50%;background:#a9c39c;box-shadow:0 0 0 5px rgba(169,195,156,.1)}
    .showcase-nav__panel{position:absolute;left:0;top:48px;width:min(310px,calc(100vw - 36px));padding:9px;border:1px solid rgba(255,255,255,.16);border-radius:18px;background:rgba(9,12,10,.94);backdrop-filter:blur(22px);box-shadow:0 24px 70px rgba(0,0,0,.4);opacity:0;transform:translateY(-7px);pointer-events:none;transition:.18s ease}
    .showcase-nav[data-open="true"] .showcase-nav__panel{opacity:1;transform:none;pointer-events:auto}
    .showcase-nav__panel a{display:flex;align-items:center;justify-content:space-between;min-height:37px;padding:0 11px;border-radius:10px;color:#d8ddd6;text-decoration:none;font-size:12px;letter-spacing:.02em}
    .showcase-nav__panel a::after{content:"↗";color:#8fa18e}
    .showcase-nav__panel a:hover,.showcase-nav__panel a:focus-visible{outline:none;color:#fff;background:rgba(169,195,156,.12)}
    .showcase-nav__foot{margin:7px 7px 2px;padding-top:8px;border-top:1px solid rgba(255,255,255,.1);color:#788078;font-size:9px;letter-spacing:.12em;text-transform:uppercase}
    @media(max-width:700px){.showcase-nav{left:10px;top:10px}.showcase-nav__toggle{min-height:36px;padding:0 12px}.showcase-nav__panel{top:43px}}
  `;

  const nav = document.createElement('nav');
  nav.className = 'showcase-nav';
  nav.dataset.showcaseNav = '';
  nav.dataset.open = 'false';
  nav.setAttribute('aria-label', 'Общая навигация проектов');
  nav.innerHTML = `
    <button class="showcase-nav__toggle" type="button" aria-expanded="false">Все проекты</button>
    <div class="showcase-nav__panel">
      ${routes.map(([label, path]) => `<a href="${url(path)}">${label}</a>`).join('')}
      <div class="showcase-nav__foot">актуальная рабочая витрина · 18.07.2026</div>
    </div>`;

  const button = nav.querySelector('button');
  const close = () => {
    nav.dataset.open = 'false';
    button.setAttribute('aria-expanded', 'false');
  };
  button.addEventListener('click', () => {
    const open = nav.dataset.open !== 'true';
    nav.dataset.open = String(open);
    button.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (event) => {
    if (!nav.contains(event.target)) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });

  document.head.append(style);
  document.body.append(nav);
})();
