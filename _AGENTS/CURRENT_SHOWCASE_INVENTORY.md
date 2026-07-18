# Текущая общая витрина — инвентарь проектов

Снимок: 2026-07-18, после локальной сборки общей витрины, но до публикации каталога `portfolio/`. Проверка только read-only: исходные проекты, Git-репозитории и внешние сайты не изменялись.

## Главный вывод

Для общей витрины уже найдено и локально собрано семь направлений:

- LOOKFOOD уже имеет работающий публичный GitHub Pages;
- FOLGA, Taxi Union, Green Wave, Kirpich/BAT, Holo Stage и VPISKA уже скопированы в `C:\Users\User\Documents\01 LOOKFOOD app\portfolio\`;
- общая навигация для копий лежит в `portfolio/showcase-nav.js` и подключена к проектным HTML;
- но `portfolio/`, обновлённая `outputs/project-showcase.html` и изменение workflow на момент проверки не закоммичены;
- поэтому будущие адреса `/portfolio/...` сейчас отвечают 404.

Размер текущего полного Pages input: около **49.62 MiB / 42 файла**. Из них LOOKFOOD core — примерно 7.67 MiB, портфель остальных проектов — 41.95 MiB.

## Сводная таблица

| Проект | Реальный source entrypoint | Подготовленный entrypoint в витрине | Пакет | Git / подтверждённый публичный адрес | Состояние |
|---|---|---|---:|---|---|
| FOLGA | `C:\Users\User\Documents\FOLGA\work\future-archive-site\public\projects\folga\FOLGA_capsule.html` | `portfolio/folga/index.html` | 7 файлов / 2.97 MiB | nested repo без remote; старый live-хост отвечает 401 | Почти готово |
| Taxi Union | `C:\Users\User\Documents\Codex\2026-07-18\new-chat-3\outputs\taxi-union-moscow-pilot-v0.1.html` | `portfolio/taxi/index.html` | 1 файл / 0.06 MiB | отдельного repo/remote/public URL не найдено | Готово к упаковке |
| Green Wave | `C:\Users\User\Documents\Codex\2026-07-18\new-chat-3\outputs\green-wave-final-onepage.html` | `portfolio/green-wave/index.html` | 2 файла / 2.22 MiB | отдельного repo/remote/public URL не найдено | Готово к упаковке |
| Kirpich / BAT | `C:\Users\User\Documents\FOLGA\work\future-archive-site\public\projects\kirpich-battery\index.html` | `portfolio/kirpich/index.html` | 11 файлов / 34.62 MiB | BAT repo без коммитов и remote; старый live-хост отвечает 401 | Работает, но тяжёлый |
| Holo Stage | `C:\Users\User\Documents\FOLGA\work\future-archive-site\public\projects\holo-stage\projector-constructor.html` | `portfolio/holo-stage/projector-constructor.html` | 2 файла / 0.01 MiB | находится в nested FOLGA repo без remote; старый live-хост отвечает 401 | Нужны 2 правки ссылок |
| VPISKA | `C:\Users\User\Documents\Codex\2026-07-18\piska-roommate-project\outputs\vpiska-final-onepage.html` | `portfolio/vpiska/index.html` | 3 файла / 2.06 MiB | отдельного repo/remote/public URL не найдено | Нужна 1 правка ссылки |
| LOOKFOOD | `C:\Users\User\Documents\01 LOOKFOOD app\index.html`; концепция: `outputs/lookfood-concept-hub.html` | корень текущего repo + `outputs/project-showcase.html` | core ≈ 7.67 MiB | `https://github.com/googlcolor-hash/lookfood-showcase`; Pages 200 | Уже публичен, новые проекты ещё не опубликованы |

## 1. FOLGA

### Источник

`C:\Users\User\Documents\FOLGA\work\future-archive-site\public\projects\folga\FOLGA_capsule.html`

- HTML: 64,308 bytes.
- Полный исходный набор по фактическим локальным ссылкам: 22 файла / 6.17 MiB.
- Все 21 локальная ссылка на изображения разрешается; missing assets не найдено.
- Source лежит в nested Git-репозитории `C:\Users\User\Documents\FOLGA\work\future-archive-site`, последний локальный commit: `7dff94f Restore approved FOLGA cockpit and remove scroll jumps`.
- Remote у nested repo не настроен.

### Подготовленная копия

`C:\Users\User\Documents\01 LOOKFOOD app\portfolio\folga\index.html`

- 7 файлов / 2.97 MiB.
- Это более компактная самостоятельная презентация: HTML + 6 локальных изображений.
- Самый тяжёлый ассет: `assets/fluid-silver.png`, 2.35 MiB.

### Public

В журнале FOLGA указан `https://folga-future-archive.geta33.chatgpt.site`, но HEAD-проверка корня и проектных путей вернула **401 Unauthorized**. Для показа людям этот адрес сейчас нельзя считать публичным.

## 2. Taxi Union

### Источник

`C:\Users\User\Documents\Codex\2026-07-18\new-chat-3\outputs\taxi-union-moscow-pilot-v0.1.html`

- Title: `Человеческое такси — московский пилот v0.1`.
- 63,110 bytes.
- Локальных asset-зависимостей нет: страница самодостаточна.
- Внешние URL — ссылки на источники и референсы, не runtime assets.
- Каталог не является отдельным Git-репозиторием.
- Поиск публичного кода в аккаунте `googlcolor-hash` по имени файла ничего не нашёл.

### Подготовленная копия

`portfolio/taxi/index.html`, 63,161 bytes, подключён `../showcase-nav.js`.

Это самый быстрый и безопасный кандидат на публикацию.

## 3. Green Wave

### Источник

`C:\Users\User\Documents\Codex\2026-07-18\new-chat-3\outputs\green-wave-final-onepage.html`

- Title: `Зелёная волна — финальная презентация`.
- HTML: 16,235 bytes.
- Главный локальный asset: `green-wave-project-cover-final.png`, около 2.20 MiB.
- Исходная страница связана с Taxi Union и старым локальным `file:///E:/_PROJECTS/PROJECTS_INDEX.html`; в подготовленной копии эта схема заменена общей навигацией.
- Отдельного repo/remote и подтверждённого public URL нет.

### Подготовленная копия

`portfolio/green-wave/index.html` + локальная обложка: 2 файла / 2.22 MiB.

Локальные зависимости разрешаются, missing assets не найдено.

## 4. Kirpich / BAT

### Источник для показа

`C:\Users\User\Documents\FOLGA\work\future-archive-site\public\projects\kirpich-battery\index.html`

Это более подходящий showcase entrypoint, чем внутренний инженерный индекс `C:\Users\User\Documents\BAT\KIRPICH_ENGINEERING_PACK_V0.html`: он уже собран как визуальная презентация батарейного пакета.

### Подготовленная копия

`portfolio/kirpich/index.html`, весь пакет — 11 файлов / 34.62 MiB.

Основной вес:

- `KIRPICH_BATTERY_HANDOFF_V3_FILM.mp4` — 24.03 MiB;
- `KIRPICH_BATTERY_MISHA_HANDOFF_V3.pdf` — 5.57 MiB;
- три большие PNG — примерно 1.8–2.3 MiB каждый.

Все локальные ссылки подготовленной копии разрешаются.

### Git / public

- `C:\Users\User\Documents\BAT` — Git repo без коммитов и без remote.
- FOLGA nested repo также без remote.
- Старый `geta33.chatgpt.site` отвечает 401.
- Публичного GitHub-файла по имени source entrypoint не найдено.

Публиковать можно, но пакет формирует около 70% всего веса новой витрины. Для первого быстрого показа допустимо оставить как есть; для постоянного портфеля лучше отдельно ужать MP4 и большие PNG.

## 5. Holo Stage

### Источник и копия

- Конструктор: `C:\Users\User\Documents\FOLGA\work\future-archive-site\public\projects\holo-stage\projector-constructor.html`.
- 3D-аксонометрия: `...\axonometry-3d.html`.
- Подготовленная папка: `portfolio/holo-stage/`.
- 2 файла / 15,626 bytes.

### Зависимости и дефекты

- Конструктор работает на локальном inline JS и не требует ассетов.
- Аксонометрия загружает Three.js r128 с `cdnjs.cloudflare.com`; без интернета 3D не откроется.
- В обеих страницах осталась ссылка `href="/"` «Общий архив». На project site она поведёт в корень `googlcolor-hash.github.io`, а не в LOOKFOOD showcase.
- Отдельного `index.html` в папке нет; общая витрина правильно ведёт прямо на `projector-constructor.html`.

До публикации заменить две корневые ссылки на base-aware переход к общей витрине. Внешний Three.js можно пока оставить, но для полностью автономного пакета лучше положить локально.

## 6. VPISKA

### Источник

`C:\Users\User\Documents\Codex\2026-07-18\piska-roommate-project\outputs\vpiska-final-onepage.html`

- Title: `Вписка — финальная одностраничная презентация`.
- HTML: 15,257 bytes.
- Source outputs: финальная страница, карта проекта, альтернативная neon-story и обложка.
- Отдельного repo/remote и подтверждённого public URL нет.

### Подготовленная копия

`portfolio/vpiska/index.html` + project map + cover: 3 файла / 2.06 MiB.

Найден один broken local link: внутри `portfolio/vpiska/vpiska-project-map-v0.1.html` осталась ссылка на `vpiska-final-onepage.html`, но файл в пакете переименован в `index.html`.

Перед публикацией заменить обратную ссылку на `index.html`.

## 7. LOOKFOOD и общая витрина

### Git / public

- Repo: `https://github.com/googlcolor-hash/lookfood-showcase`.
- Ветка: `main`.
- Текущий опубликованный commit: `956cecb feat: publish LOOKFOOD showcase with shared navigation and notes`.
- Pages workflow run `29652537511` завершён успешно.
- `https://googlcolor-hash.github.io/lookfood-showcase/` — HTTP 200.
- `https://googlcolor-hash.github.io/lookfood-showcase/outputs/project-showcase.html` — HTTP 200.

### Что ещё не опубликовано

На момент проверки:

- `.github/workflows/pages.yml` изменён локально для копирования `portfolio`;
- `outputs/project-showcase.html` изменён локально и уже содержит карточки шести проектов;
- `portfolio/` полностью untracked;
- `git ls-files portfolio` возвращает 0 файлов;
- все шесть ожидаемых public URL под `/lookfood-showcase/portfolio/...` возвращают 404.

Текущий workflow после локальной правки правильно собирает общий artifact: Vite `dist/`, `outputs/`, `portfolio/` и сезонный атлас.

### Размеры publish input

| Группа | Файлы | Размер |
|---|---:|---:|
| `dist/` | 3 | 0.25 MiB |
| `outputs/` | 11 | 7.38 MiB |
| `portfolio/` | 27 | 41.95 MiB |
| сезонный атлас | 1 | 0.04 MiB |
| Итого | 42 | 49.62 MiB |

Примечание: Python backend заметок остаётся локальным и на GitHub Pages не запускается; это не мешает просмотру портфеля, но общие сохранённые заметки потребуют внешнего API.

## Проверка переносимости подготовленного `portfolio/`

Проверены локальные `src`/`href` во всех HTML-копиях.

Найдены только три проблемы:

1. `portfolio/holo-stage/projector-constructor.html` → `href="/"`.
2. `portfolio/holo-stage/axonometry-3d.html` → `href="/"`.
3. `portfolio/vpiska/vpiska-project-map-v0.1.html` → отсутствующий `vpiska-final-onepage.html`.

Остальные локальные assets в FOLGA, Green Wave, Kirpich и VPISKA присутствуют.

## Приоритет упаковки

### P0 — перед следующим commit

1. Исправить две root-ссылки Holo Stage.
2. Исправить обратную ссылку VPISKA.
3. Проверить, что `portfolio/`, новые preview assets, `outputs/project-showcase.html` и обновлённый workflow входят в один осознанный commit.
4. После deploy проверить все шесть public URL и возврат из каждого проекта в общую витрину.

### P1 — публиковать первой волной

1. **Taxi Union** — полностью самодостаточен, 0.06 MiB.
2. **Green Wave** — 2.22 MiB, зависимости локальные.
3. **FOLGA** — 2.97 MiB, уже сделана компактная презентационная копия.
4. **VPISKA** — 2.06 MiB, после одной правки ссылки.

### P2 — сразу после базовой проверки

5. **Holo Stage** — почти невесомый, но требуется base-aware back link; 3D зависит от CDN.
6. **Kirpich / BAT** — визуально готов и локально полный, но 34.62 MiB; проверить мобильную загрузку MP4 и желательно ужать тяжёлые медиа.

### Уже опубликованный каркас

7. **LOOKFOOD** — оставить корнем общей витрины; требуется только довести и опубликовать текущий portfolio commit.

