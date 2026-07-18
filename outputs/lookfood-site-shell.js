(() => {
  if (window.__LOOKFOOD_SITE_SHELL__) return;
  window.__LOOKFOOD_SITE_SHELL__ = true;

  const scriptPath = new URL(document.currentScript?.src || '/outputs/lookfood-site-shell.js', location.href).pathname;
  const scriptMarker = '/outputs/lookfood-site-shell.js';
  const siteBase = scriptPath.endsWith(scriptMarker) ? scriptPath.slice(0, -scriptMarker.length) : '';
  const siteUrl = (href) => href.startsWith('/') ? `${siteBase}${href}` || href : href;

  const FALLBACK_PAGES = [
    { id: 'today', title: 'Сегодня', eyebrow: 'Прототип', description: 'Персональный сезонный маршрут питания.', href: '/' },
    { id: 'concept', title: 'Концепция и выводы', eyebrow: 'Главный документ', description: 'Логическая выжимка, риски, границы и дальнейшие шаги.', href: '/outputs/lookfood-concept-hub.html#overview' },
    { id: 'evidence', title: 'Карта доверия', eyebrow: 'Проверка утверждений', description: 'Что оставить, переписать или убрать из продукта.', href: '/outputs/lookfood-evidence-map.html' },
    { id: 'atlas', title: 'Сезонный атлас', eyebrow: 'Исследование', description: 'Китайские модели сезонности как отдельный культурный слой.', href: '/_AGENTS/CHINESE_SEASONAL_PHILOSOPHY_ATLAS.html' },
    { id: 'projects', title: 'Другие проекты', eyebrow: 'Общая витрина', description: 'Публичные прототипы, исследования и инструменты команды.', href: '/outputs/project-showcase.html' },
  ];
  const icons = {
    menu: '<svg class="lf-site-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    note: '<svg class="lf-site-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v12H9l-4 4V4Z"/><path d="M9 8h6M9 12h4"/></svg>',
    arrow: '<svg class="lf-site-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
  };

  const path = location.pathname.replace(/\/+$/, '') || '/';
  const localPath = siteBase && path.startsWith(siteBase) ? path.slice(siteBase.length) || '/' : path;
  const pageId = localPath === '/' || localPath === '/index.html'
    ? 'today'
    : localPath.includes('lookfood-concept-hub')
      ? 'concept'
      : localPath.includes('lookfood-evidence-map')
        ? 'evidence'
        : localPath.includes('CHINESE_SEASONAL_PHILOSOPHY_ATLAS')
          ? 'atlas'
          : localPath.includes('project-showcase')
            ? 'projects'
          : 'concept';
  let pages = FALLBACK_PAGES;
  let filter = 'page';
  let notes = [];
  let lastFocus = null;
  let inertSiblings = [];

  const shell = document.createElement('div');
  shell.id = 'lf-site-shell';
  shell.dataset.open = '';
  shell.innerHTML = `
    <button class="lf-site-backdrop" type="button" tabindex="-1" aria-label="Закрыть панель"></button>
    <aside class="lf-site-panel lf-site-panel--menu" aria-hidden="true" aria-label="Карта сайта">
      <header class="lf-site-panel-head">
        <div class="lf-site-panel-title"><span class="lf-site-kicker">LOOKFOOD · все локации</span><h2>Карта сайта</h2></div>
        <button class="lf-site-close" type="button" aria-label="Закрыть меню">×</button>
      </header>
      <div class="lf-site-panel-body">
        <p class="lf-site-intro">Все страницы доступны отсюда. Переходы анимированы, но остаются обычными ссылками.</p>
        <nav class="lf-site-map" aria-label="Все страницы LOOKFOOD"></nav>
      </div>
    </aside>
    <aside class="lf-site-panel lf-site-panel--notes" aria-hidden="true" aria-label="Заметки команды">
      <header class="lf-site-panel-head">
        <div class="lf-site-panel-title"><span class="lf-site-kicker">Общая память проекта</span><h2>Заметки</h2></div>
        <button class="lf-site-close" type="button" aria-label="Закрыть заметки">×</button>
      </header>
      <div class="lf-site-panel-body">
        <p class="lf-site-intro">Запись сохраняется на сервере и будет видна при следующем открытии.</p>
        <form class="lf-site-note-form">
          <div class="lf-site-field"><label for="lf-site-author">Ваше имя</label><input id="lf-site-author" name="author" maxlength="80" autocomplete="name" placeholder="Например, Анна" required></div>
          <div class="lf-site-field"><label for="lf-site-note">Заметка об этой странице</label><textarea id="lf-site-note" name="text" maxlength="4000" placeholder="Вопрос, комментарий или предложение…" required></textarea></div>
          <div class="lf-site-form-foot"><span class="lf-site-status" role="status" aria-live="polite"></span><button class="lf-site-save" type="submit">Сохранить</button></div>
        </form>
        <div class="lf-site-feed-head">
          <strong>Лента</strong>
          <div class="lf-site-filter" role="group" aria-label="Фильтр заметок">
            <button type="button" data-filter="page" aria-pressed="true">Эта страница</button>
            <button type="button" data-filter="all" aria-pressed="false">Весь сайт</button>
          </div>
        </div>
        <div class="lf-site-notes" aria-live="polite"></div>
      </div>
    </aside>
    <div class="lf-site-dock" role="navigation" aria-label="Глобальная навигация LOOKFOOD">
      <a class="lf-site-home" href="/" aria-label="LOOKFOOD — главная">LF</a>
      <div class="lf-site-current"><small>Сейчас</small><strong>LOOKFOOD</strong></div>
      <button type="button" data-open-panel="menu" aria-label="Все страницы" aria-expanded="false">${icons.menu}<span class="lf-site-button-label">Все страницы</span></button>
      <button type="button" data-open-panel="notes" aria-label="Заметки" aria-expanded="false">${icons.note}<span class="lf-site-button-label">Заметки</span><span class="lf-site-count" hidden>0</span></button>
    </div>
    <div class="lf-site-travel" aria-hidden="true"><span>Переходим к локации</span></div>`;
  document.body.append(shell);
  document.documentElement.classList.add('lf-site-active');

  const menuPanel = shell.querySelector('.lf-site-panel--menu');
  const notesPanel = shell.querySelector('.lf-site-panel--notes');
  const map = shell.querySelector('.lf-site-map');
  const authorInput = shell.querySelector('#lf-site-author');
  const noteInput = shell.querySelector('#lf-site-note');
  const form = shell.querySelector('.lf-site-note-form');
  const status = shell.querySelector('.lf-site-status');
  const feed = shell.querySelector('.lf-site-notes');
  const noteCount = shell.querySelector('.lf-site-count');
  const saveButton = shell.querySelector('.lf-site-save');
  const currentTitle = shell.querySelector('.lf-site-current strong');
  const dock = shell.querySelector('.lf-site-dock');
  menuPanel.inert = true;
  notesPanel.inert = true;

  authorInput.value = localStorage.getItem('lookfood_note_author') || '';

  function pageById(id) {
    return pages.find((page) => page.id === id) || pages[0];
  }

  function setStatus(message = '', state = '') {
    status.textContent = message;
    status.dataset.state = state;
  }

  function renderMap() {
    const current = pageById(pageId);
    currentTitle.textContent = current?.title || document.title;
    map.replaceChildren(...pages.map((page, index) => {
      const link = document.createElement('a');
      link.className = 'lf-site-location';
      link.href = siteUrl(page.href);
      link.dataset.page = page.id;
      if (page.id === pageId) link.setAttribute('aria-current', 'page');
      link.innerHTML = `<span class="lf-site-location-num">${String(index + 1).padStart(2, '0')}</span><span><small>${escapeHtml(page.eyebrow)}</small><strong>${escapeHtml(page.title)}</strong><span>${escapeHtml(page.description)}</span></span>${icons.arrow}`;
      link.addEventListener('click', animateNavigation);
      return link;
    }));
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  }

  function openPanel(name) {
    if (!shell.dataset.open) {
      inertSiblings = [...document.body.children]
        .filter((element) => element !== shell)
        .map((element) => ({ element, wasInert: element.inert }));
      inertSiblings.forEach(({ element }) => { element.inert = true; });
    }
    lastFocus = document.activeElement;
    shell.dataset.open = name;
    document.documentElement.classList.add('lf-site-panel-open');
    menuPanel.setAttribute('aria-hidden', String(name !== 'menu'));
    notesPanel.setAttribute('aria-hidden', String(name !== 'notes'));
    menuPanel.inert = name !== 'menu';
    notesPanel.inert = name !== 'notes';
    dock.inert = true;
    shell.querySelectorAll('[data-open-panel]').forEach((button) => button.setAttribute('aria-expanded', String(button.dataset.openPanel === name)));
    const panel = name === 'menu' ? menuPanel : notesPanel;
    setTimeout(() => panel.querySelector('.lf-site-close')?.focus(), 50);
    if (name === 'notes') loadNotes();
  }

  function closePanel() {
    shell.dataset.open = '';
    document.documentElement.classList.remove('lf-site-panel-open');
    menuPanel.setAttribute('aria-hidden', 'true');
    notesPanel.setAttribute('aria-hidden', 'true');
    menuPanel.inert = true;
    notesPanel.inert = true;
    dock.inert = false;
    inertSiblings.forEach(({ element, wasInert }) => { element.inert = wasInert; });
    inertSiblings = [];
    shell.querySelectorAll('[data-open-panel]').forEach((button) => button.setAttribute('aria-expanded', 'false'));
    if (lastFocus instanceof HTMLElement) lastFocus.focus();
  }

  function animateNavigation(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = new URL(event.currentTarget.href, location.href);
    if (target.origin !== location.origin || target.pathname === location.pathname && target.hash === location.hash) return;
    event.preventDefault();
    const destinationId = event.currentTarget.dataset.page || 'today';
    shell.querySelector('.lf-site-travel span').textContent = `Локация · ${pageById(destinationId)?.title || 'LOOKFOOD'}`;
    shell.dataset.travel = 'true';
    setTimeout(() => { location.href = target.href; }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 20 : 550);
  }

  function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('ru-RU', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(date);
  }

  function renderNotes() {
    const visible = filter === 'all' ? notes : notes.filter((note) => note.pageId === pageId);
    const thisPageCount = notes.filter((note) => note.pageId === pageId).length;
    noteCount.hidden = thisPageCount === 0;
    noteCount.textContent = String(thisPageCount);
    if (!visible.length) {
      const empty = document.createElement('div');
      empty.className = 'lf-site-empty';
      empty.textContent = filter === 'all' ? 'На сайте пока нет заметок.' : 'На этой странице пока нет заметок.';
      feed.replaceChildren(empty);
      return;
    }
    feed.replaceChildren(...visible.map((note) => {
      const article = document.createElement('article');
      article.className = 'lf-site-note';
      const top = document.createElement('div');
      top.className = 'lf-site-note-top';
      const meta = document.createElement('div');
      meta.className = 'lf-site-note-meta';
      const author = document.createElement('strong');
      author.textContent = note.author;
      const details = document.createElement('small');
      details.textContent = `${pageById(note.pageId)?.title || note.pageId} · ${formatDate(note.createdAt)}`;
      meta.append(author, details);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'lf-site-note-delete';
      remove.textContent = 'Удалить';
      remove.addEventListener('click', () => deleteNote(note, remove));
      top.append(meta, remove);
      const text = document.createElement('p');
      text.textContent = note.text;
      article.append(top, text);
      return article;
    }));
  }

  async function loadNotes() {
    setStatus('Загружаю…');
    try {
      const response = await fetch(siteUrl('/api/notes?page=all'), { cache: 'no-store' });
      if (!response.ok) throw new Error('Сервер заметок недоступен');
      const data = await response.json();
      notes = Array.isArray(data.notes) ? data.notes : [];
      renderNotes();
      setStatus('Синхронизировано', 'ok');
    } catch (error) {
      setStatus('Backend не отвечает. Запустите LOOKFOOD server.', 'error');
      feed.innerHTML = '<div class="lf-site-empty">Не удалось получить сохранённые заметки.</div>';
    }
  }

  async function saveNote(event) {
    event.preventDefault();
    const author = authorInput.value.trim();
    const text = noteInput.value.trim();
    if (!author || !text) {
      setStatus('Заполните имя и заметку.', 'error');
      (!author ? authorInput : noteInput).focus();
      return;
    }
    saveButton.disabled = true;
    setStatus('Сохраняю…');
    try {
      const response = await fetch(siteUrl('/api/notes'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pageId, pageUrl: location.pathname + location.hash, author, text }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Не удалось сохранить');
      localStorage.setItem('lookfood_note_author', author);
      noteInput.value = '';
      notes.unshift(data.note);
      renderNotes();
      setStatus('Сохранено на сервере', 'ok');
    } catch (error) {
      setStatus(error.message || 'Ошибка сохранения', 'error');
    } finally {
      saveButton.disabled = false;
    }
  }

  async function deleteNote(note, button) {
    if (button.dataset.confirm !== 'true') {
      button.dataset.confirm = 'true';
      button.textContent = 'Точно?';
      setTimeout(() => {
        button.dataset.confirm = 'false';
        button.textContent = 'Удалить';
      }, 2600);
      return;
    }
    button.disabled = true;
    try {
      const response = await fetch(siteUrl(`/api/notes/${encodeURIComponent(note.id)}`), { method: 'DELETE' });
      if (!response.ok) throw new Error('Не удалось удалить');
      notes = notes.filter((item) => item.id !== note.id);
      renderNotes();
      setStatus('Заметка удалена', 'ok');
    } catch (error) {
      setStatus(error.message, 'error');
      button.disabled = false;
    }
  }

  shell.querySelectorAll('[data-open-panel]').forEach((button) => button.addEventListener('click', () => openPanel(button.dataset.openPanel)));
  shell.querySelectorAll('.lf-site-close, .lf-site-backdrop').forEach((button) => button.addEventListener('click', closePanel));
  shell.querySelectorAll('[data-filter]').forEach((button) => button.addEventListener('click', () => {
    filter = button.dataset.filter;
    shell.querySelectorAll('[data-filter]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    renderNotes();
  }));
  shell.querySelector('.lf-site-home').addEventListener('click', animateNavigation);
  form.addEventListener('submit', saveNote);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && shell.dataset.open) closePanel();
    if (event.key === 'Tab' && shell.dataset.open) {
      const panel = shell.dataset.open === 'menu' ? menuPanel : notesPanel;
      const focusable = [...panel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  shell.querySelector('.lf-site-home').href = siteUrl('/');
  fetch(siteUrl('/api/pages'), { cache: 'no-store' })
    .then((response) => response.ok ? response.json() : Promise.reject())
    .then((data) => { if (Array.isArray(data.pages)) pages = data.pages; })
    .catch(() => {})
    .finally(renderMap);
  loadNotes();
})();
