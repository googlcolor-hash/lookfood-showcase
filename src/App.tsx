import { useEffect, useMemo, useState } from 'react'

type Page = 'today' | 'plan' | 'journal' | 'profile' | 'method' | 'seasons' | 'work'
type Sheet = 'reason' | 'replace' | 'checkin' | null
type IconName = 'sun' | 'calendar' | 'book' | 'user' | 'leaf' | 'clock' | 'spark' | 'arrow' | 'check' | 'swap' | 'info' | 'moon' | 'shield' | 'close' | 'plus'

const navItems: Array<{ id: Page; label: string; icon: IconName }> = [
  { id: 'today', label: 'Сегодня', icon: 'sun' },
  { id: 'plan', label: 'План', icon: 'calendar' },
  { id: 'journal', label: 'Дневник', icon: 'book' },
  { id: 'profile', label: 'Профиль', icon: 'user' },
]

const workNavItem: { id: Page; label: string; icon: IconName } = { id: 'work', label: 'Задачи сайта', icon: 'check' }

const meals = [
  { time: '08:30', title: 'Тёплое начало', note: 'Спокойный ритм после пробуждения', state: 'done' },
  { time: '12:40', title: 'Сезонная основа', note: 'Главный приём пищи · 25 минут', state: 'current' },
  { time: '17:30', title: 'Лёгкое завершение', note: 'По аппетиту и нагрузке', state: 'next' },
]

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    sun: <><circle cx="12" cy="12" r="3.5"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    book: <><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H11v18H6.5A2.5 2.5 0 0 0 4 22V4.5ZM20 4.5A2.5 2.5 0 0 0 17.5 2H13v18h4.5A2.5 2.5 0 0 1 20 22V4.5Z"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 22a8 8 0 0 1 16 0"/></>,
    leaf: <><path d="M20 4c-8 0-14 4-14 10 0 3 2 5 5 5 6 0 9-7 9-15Z"/><path d="M4 22c3-7 7-11 13-14"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    spark: <path d="m12 2 1.6 5.4L19 9l-5.4 1.6L12 16l-1.6-5.4L5 9l5.4-1.6L12 2ZM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"/>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    swap: <><path d="m17 3 4 4-4 4M3 7h18M7 21l-4-4 4-4M21 17H3"/></>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/></>,
    moon: <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"/>,
    shield: <><path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function App() {
  const [page, setPage] = useState<Page>('today')
  const [sheet, setSheet] = useState<Sheet>(null)
  const [completed, setCompleted] = useState(false)
  const [checkedIn, setCheckedIn] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const pageTitle = useMemo(() => ({
    today: 'Сегодня', plan: 'План питания', journal: 'Дневник', profile: 'Профиль', method: 'Методика', seasons: 'Сезонный ритм', work: 'Задачи сайта',
  }[page]), [page])

  const navigate = (target: Page) => {
    setPage(target)
    setSheet(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Основная навигация">
        <button className="brand" onClick={() => navigate('today')} aria-label="LOOKFOOD, на главную">
          <span className="brand-mark"><Icon name="leaf" size={22} /></span>
          <span>LOOKFOOD</span>
        </button>

        <nav className="main-nav">
          <p className="nav-label">Ваш день</p>
          {navItems.map(item => (
            <button key={item.id} className={page === item.id ? 'nav-item active' : 'nav-item'} onClick={() => navigate(item.id)}>
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {item.id === 'today' && <span className="nav-dot" />}
            </button>
          ))}
          <p className="nav-label secondary-label">Узнать больше</p>
          <button className={page === 'method' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('method')}><Icon name="info" /><span>Методика</span></button>
          <button className={page === 'seasons' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('seasons')}><Icon name="leaf" /><span>Сезоны</span></button>
          <p className="nav-label secondary-label">Работа над сайтом</p>
          <button className={page === 'work' ? 'nav-item active' : 'nav-item'} onClick={() => navigate('work')}><Icon name="check" /><span>Задачи сайта</span><span className="nav-count">1</span></button>
        </nav>

        <div className="sidebar-foot">
          <div className="expert-mini">
            <div className="avatar">А</div>
            <div><strong>Авторская система</strong><span>Демо-прототип</span></div>
          </div>
          <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Переключить тему">
            <Icon name={theme === 'dark' ? 'moon' : 'sun'} />
          </button>
        </div>
      </aside>

      <main>
        <header className="mobile-header">
          <button className="brand compact" onClick={() => navigate('today')}><span className="brand-mark"><Icon name="leaf" size={18} /></span><span>LOOKFOOD</span></button>
          <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Переключить тему"><Icon name={theme === 'dark' ? 'moon' : 'sun'} /></button>
        </header>

        <div className="page-topline">
          <div>
            <span className="eyebrow">Среда · 15 июля</span>
            <h1>{pageTitle}</h1>
          </div>
          <ContextStrip compact />
        </div>

        {page === 'today' && <TodayPage checkedIn={checkedIn} completed={completed} onSheet={setSheet} />}
        {page === 'plan' && <PlanPage completed={completed} onComplete={() => setCompleted(!completed)} onSheet={setSheet} />}
        {page === 'journal' && <JournalPage completed={completed} />}
        {page === 'profile' && <ProfilePage onNavigate={navigate} />}
        {page === 'method' && <MethodPage />}
        {page === 'seasons' && <SeasonsPage />}
        {page === 'work' && <WorkPage />}
      </main>

      <aside className="context-panel" aria-label="Контекст дня">
        <div className="context-panel-top">
          <span className="eyebrow">Контекст сейчас</span>
          <span className="status-dot"><i /> актуален</span>
        </div>
        <div className="season-orbit" aria-hidden="true"><span>ЛЕТО</span><small>середина сезона</small></div>
        <dl className="context-list">
          <div><dt><Icon name="clock" />Фаза дня</dt><dd>День · 12:20</dd></div>
          <div><dt><Icon name="spark" />Состояние</dt><dd>{checkedIn ? 'Спокойное' : 'Не уточнено'}</dd></div>
          <div><dt><Icon name="leaf" />Цель</dt><dd>Ровная энергия</dd></div>
        </dl>
        <button className="checkin-button" onClick={() => setSheet('checkin')}>
          <span>{checkedIn ? 'Обновить состояние' : 'Уточнить состояние'}</span><Icon name="arrow" />
        </button>
        <div className="demo-note"><Icon name="shield" /><p><strong>Демонстрационный режим</strong>Правила питания будут добавлены после проверки экспертом.</p></div>
      </aside>

      <nav className="bottom-nav" aria-label="Мобильная навигация">
        {[...navItems, workNavItem].map(item => <button key={item.id} className={page === item.id ? 'active' : ''} onClick={() => navigate(item.id)}><Icon name={item.icon} /><span>{item.label}</span></button>)}
      </nav>

      {sheet && <Sheet type={sheet} onClose={() => setSheet(null)} onCheckin={() => { setCheckedIn(true); setSheet(null) }} onReplace={() => setSheet(null)} />}
    </div>
  )
}

function ContextStrip({ compact = false }: { compact?: boolean }) {
  return <div className={compact ? 'context-strip compact-strip' : 'context-strip'}>
    <span><i className="season-swatch" /> Лето</span><span><Icon name="clock" size={16} /> 12:20</span><span><Icon name="spark" size={16} /> Ровная энергия</span>
  </div>
}

function TodayPage({ checkedIn, completed, onSheet }: { checkedIn: boolean; completed: boolean; onSheet: (sheet: Sheet) => void }) {
  return <div className="today-layout page-enter">
    <section className="recommendation-hero">
      <div className="hero-copy">
        <div className="hero-meta"><span className="demo-badge">DEMO · требует проверки</span><span>Ближайший шаг · 12:40</span></div>
        <p className="hero-kicker">Сейчас вам подходит</p>
        <h2>Сезонная основа<br/>без спешки</h2>
        <p className="hero-description">Сделайте главный приём пищи дня спокойным и понятным. Здесь появится точная рекомендация автора методики.</p>
        <div className="hero-actions">
          <button className="primary-button" onClick={() => onSheet('reason')}><span>Почему мне это?</span><Icon name="arrow" /></button>
          <button className="secondary-button" onClick={() => onSheet('replace')}><Icon name="swap" /><span>Заменить</span></button>
        </div>
      </div>
      <div className="hero-visual">
        <div className="plate"><span className="plate-leaf leaf-one"/><span className="plate-leaf leaf-two"/><span className="plate-center">12:40<small>25 минут</small></span></div>
        <div className="season-word">лето</div>
      </div>
    </section>

    <section className="timeline-section">
      <div className="section-head"><div><span className="eyebrow">Ваш ритм</span><h3>Остальная часть дня</h3></div><button className="text-button">Открыть план <Icon name="arrow" size={16}/></button></div>
      <div className="meal-timeline">
        {meals.map((meal, index) => <article key={meal.time} className={`timeline-item ${meal.state} ${completed && index === 1 ? 'done' : ''}`}>
          <time>{meal.time}</time><span className="timeline-node">{(meal.state === 'done' || (completed && index === 1)) && <Icon name="check" size={14}/>}</span>
          <div><strong>{meal.title}</strong><p>{meal.note}</p></div>
          {meal.state === 'current' && !completed && <span className="current-label">сейчас</span>}
        </article>)}
      </div>
    </section>

    <section className="insight-band">
      <div className="insight-mark">“</div>
      <div><span className="eyebrow">Наблюдение дня</span><p>{checkedIn ? 'Сегодня состояние уточнено — план готов учитывать ваш реальный ритм.' : 'Уточните своё состояние, чтобы будущие экспертные правила учитывали не только календарь.'}</p></div>
      <span className="lora-note">данные, а не догадки</span>
    </section>
  </div>
}

function PlanPage({ completed, onComplete, onSheet }: { completed: boolean; onComplete: () => void; onSheet: (sheet: Sheet) => void }) {
  return <div className="page-enter inner-page">
    <div className="toolbar"><div className="segmented"><button className="active">День</button><button>Неделя</button></div><button className="date-picker"><Icon name="calendar"/>15 июля</button></div>
    <section className="plan-focus">
      <div className="plan-time"><span>12:40</span><small>сейчас</small></div>
      <div className="plan-card-content"><span className="demo-badge">DEMO</span><h2>Сезонная основа</h2><p>Структура приёма пищи будет заполнена после интервью с автором. Пока здесь показана логика решения и действий.</p>
        <div className="ingredient-row"><span>сезонный продукт</span><span>мягкий способ</span><span>спокойный темп</span></div>
        <div className="plan-actions"><button className="primary-button" onClick={onComplete}><Icon name="check"/><span>{completed ? 'Отмечено' : 'Отметить'}</span></button><button className="secondary-button" onClick={() => onSheet('replace')}><Icon name="swap"/>Заменить</button><button className="secondary-button" onClick={() => onSheet('reason')}><Icon name="info"/>Почему?</button></div>
      </div>
    </section>
    <div className="day-rail">{meals.map((meal, index) => <div className={index === 1 ? 'day-rail-item active' : 'day-rail-item'} key={meal.time}><time>{meal.time}</time><span/><div><strong>{meal.title}</strong><small>{index === 0 ? 'завершено' : index === 1 && completed ? 'отмечено' : meal.note}</small></div></div>)}</div>
  </div>
}

function JournalPage({ completed }: { completed: boolean }) {
  const days = ['ПН','ВТ','СР','ЧТ','ПТ','СБ','ВС']
  return <div className="page-enter inner-page">
    <section className="journal-summary"><div><span className="eyebrow">Неделя · 13–19 июля</span><h2>Наблюдайте без оценки</h2><p>Дневник ищет мягкие закономерности и не делит дни на хорошие и плохие.</p></div><div className="week-strip">{days.map((day, index) => <button className={index === 2 ? 'active' : ''} key={day}><span>{day}</span><strong>{13 + index}</strong><i className={index < 2 || (index === 2 && completed) ? 'filled' : ''}/></button>)}</div></section>
    <section className="journal-grid">
      <article className="journal-entry-card"><div className="section-head"><div><span className="eyebrow">Сегодня</span><h3>Короткая запись</h3></div><button className="icon-button"><Icon name="plus"/></button></div><div className="mood-scale"><span>До</span><div><button>1</button><button>2</button><button className="selected">3</button><button>4</button><button>5</button></div><strong>спокойно</strong></div><div className="journal-line"><Icon name="check"/><span>Утренний шаг отмечен</span><time>08:52</time></div><div className="journal-line muted"><Icon name="clock"/><span>Главный шаг {completed ? 'отмечен' : 'ожидает'}</span><time>12:40</time></div></article>
      <article className="observation-card"><Icon name="spark"/><span className="eyebrow">Наблюдение</span><h3>Данных пока недостаточно</h3><p>После нескольких записей здесь появятся нейтральные наблюдения без медицинских выводов.</p><div className="data-meter"><span style={{width:'22%'}}/></div><small>2 из 7 дней для первого наблюдения</small></article>
    </section>
  </div>
}

function ProfilePage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return <div className="page-enter inner-page">
    <section className="profile-hero"><div className="profile-monogram">АЛ</div><div><span className="eyebrow">Ваш контекст</span><h2>Алексей</h2><p>Профиль заполнен на 60% · демонстрационные данные</p></div><button className="secondary-button">Редактировать</button></section>
    <div className="profile-grid">
      <article className="profile-section"><Icon name="spark"/><span className="eyebrow">Цель</span><h3>Ровная энергия</h3><p>Без жёстких ограничений и оценок.</p></article>
      <article className="profile-section"><Icon name="clock"/><span className="eyebrow">Режим</span><h3>07:30 — 23:30</h3><p>Рабочий день · Москва</p></article>
      <article className="profile-section warning"><Icon name="user"/><span className="eyebrow">Тип организма</span><h3>Не определён</h3><p>Определяется вместе со специалистом.</p></article>
      <article className="profile-section"><Icon name="shield"/><span className="eyebrow">Ограничения</span><h3>Требуют проверки</h3><p>До публикации правил экспертом.</p></article>
    </div>
    <div className="profile-links"><button onClick={() => onNavigate('seasons')}><span><Icon name="leaf"/>Сезонный ритм</span><Icon name="arrow"/></button><button onClick={() => onNavigate('method')}><span><Icon name="info"/>Как работает методика</span><Icon name="arrow"/></button></div>
  </div>
}

function MethodPage() {
  return <div className="page-enter inner-page editorial-page"><section><span className="eyebrow">Принцип системы</span><h2>Не универсальная диета.<br/><em>Личный контекст.</em></h2><p className="lead">LOOKFOOD соединяет особенности человека, текущий сезон и состояние сейчас — и только затем применяет проверенные правила автора.</p></section><div className="formula"><div><strong>01</strong><span>Кто вы</span><p>Режим, цель, ограничения и тип по авторской методике.</p></div><b>×</b><div><strong>02</strong><span>Что сейчас</span><p>Сезон, фаза дня, сон, энергия, стресс и нагрузка.</p></div><b>→</b><div className="formula-result"><strong>03</strong><span>Что подходит</span><p>Проверенная рекомендация, объяснение и допустимая замена.</p></div></div><div className="method-safety"><Icon name="shield"/><div><h3>Граница ответственности</h3><p>Прототип не ставит диагнозов и не подменяет врача. Все содержательные правила появятся только после проверки экспертом.</p></div></div></div>
}

function SeasonsPage() {
  const seasons = [{name:'Весна',note:'переход и обновление',color:'#a9c889'},{name:'Лето',note:'активная фаза сейчас',color:'#dab76d'},{name:'Осень',note:'собранность и переход',color:'#c57b5c'},{name:'Зима',note:'бережный внутренний ритм',color:'#8099aa'}]
  return <div className="page-enter inner-page"><section className="season-intro"><span className="eyebrow">Сейчас · середина лета</span><h2>Сезон — это контекст,<br/>а не декорация</h2><p>После интервью автор методики определит, где проходят границы сезонов и какие правила действительно меняются.</p></section><div className="season-list">{seasons.map((season,index) => <article className={index === 1 ? 'active' : ''} key={season.name} style={{'--season':season.color} as React.CSSProperties}><span className="season-index">0{index+1}</span><div className="season-disc"/><div><h3>{season.name}</h3><p>{season.note}</p></div>{index === 1 && <span className="now-pill">сейчас</span>}<Icon name="arrow"/></article>)}</div></div>
}

function WorkPage() {
  const steps = [
    { status: 'done', label: 'Исследование источников', note: '54 ссылки · риски и безопасные формулировки собраны' },
    { status: 'current', label: 'Получить методику автора', note: 'Нужны первоисточник, формулы часов, школа и география расчёта' },
    { status: 'waiting', label: 'Зафиксировать календарную систему', note: 'Выбрать одну школу, версию и воспроизводимый алгоритм' },
    { status: 'waiting', label: 'Провести контентный safety-review', note: 'Отделить культурный слой от медицинских утверждений' },
    { status: 'waiting', label: 'Собрать и протестировать MVP', note: 'Карточка дня, источник, культурный смысл и нейтральные рецепты' },
  ]

  const questions = [
    'Какой первичный алманах и какая календарная школа используются?',
    'Где опубликована полная формула расчёта часов?',
    'Для какого города, часового пояса и координат сделан расчёт?',
    'Почему данные о «ЛА» расходятся на странице источника и в присланном тексте?',
    'Откуда взяты формулы «яд/нектар» и почему они поданы как медицинский факт?',
  ]

  return <div className="page-enter inner-page work-page">
    <section className="work-brief">
      <div className="work-brief-copy">
        <div className="work-meta"><span className="work-code">LF · 07</span><span className="work-status"><i/> ожидает ответа автора</span></div>
        <span className="eyebrow">Отдельное продуктовое задание</span>
        <h2>Тибетский календарь:<br/><em>проверить перед внедрением</em></h2>
        <p>Подготовить безопасный культурный модуль для LOOKFOOD. Не допустить, чтобы календарь влиял на лекарства, лечение, операции или обязательный пост.</p>
        <div className="work-actions">
          <a className="primary-button" href="/_AGENTS/TIBETAN_DAY_RESEARCH.md" target="_blank" rel="noreferrer">Открыть исследование <Icon name="arrow" size={16}/></a>
          <span className="work-owner">Ответственные · продукт + редактор традиции + medical safety</span>
        </div>
      </div>
      <div className="work-scope" aria-label="Результат задания">
        <span>Результат</span>
        <strong>Безопасный MVP</strong>
        <p>Дата, праздник, смысл традиции, источник и тематические рецепты без health claims.</p>
        <div className="work-progress"><span style={{width:'20%'}}/></div>
        <small>1 из 5 этапов завершён</small>
      </div>
    </section>

    <section className="work-board">
      <div className="work-lane">
        <div className="section-head"><div><span className="eyebrow">План работы</span><h3>Пять контрольных этапов</h3></div><span className="lane-state">в работе</span></div>
        <div className="verification-rail">
          {steps.map((step, index) => <article className={`verification-step ${step.status}`} key={step.label}>
            <span className="verification-marker">{step.status === 'done' ? <Icon name="check" size={14}/> : index + 1}</span>
            <div><strong>{step.label}</strong><p>{step.note}</p></div>
            <span className="step-state">{step.status === 'done' ? 'готово' : step.status === 'current' ? 'сейчас' : 'после проверки'}</span>
          </article>)}
        </div>
      </div>

      <aside className="work-guardrail">
        <Icon name="shield" size={26}/>
        <span className="eyebrow">Жёсткая граница</span>
        <h3>Никогда не внедрять</h3>
        <ul>
          <li>«Лекарство или еда становятся ядом/нектаром»</li>
          <li>Перенос дозы, лечения, обследования или операции</li>
          <li>Обязательный полный пост и обещания очищения</li>
          <li>Тревожные «опасные часы» и медицинский score дня</li>
        </ul>
      </aside>
    </section>

    <section className="author-questions">
      <div className="questions-heading"><span className="eyebrow">Следующий рабочий шаг</span><h3>Запрос автору методики</h3><p>Без этих ответов точные часы, «ЛА», цвета, слоги и персональные прогнозы не переходят в разработку.</p></div>
      <ol>{questions.map((question, index) => <li key={question}><span>0{index + 1}</span><p>{question}</p></li>)}</ol>
    </section>

    <section className="definition-done">
      <div><span className="eyebrow">Критерий готовности</span><h3>Когда задача может перейти в дизайн</h3></div>
      <div className="done-chips"><span><Icon name="check" size={15}/> Названа школа</span><span><Icon name="check" size={15}/> Формула воспроизводится</span><span><Icon name="check" size={15}/> Текст прошёл safety-review</span><span><Icon name="check" size={15}/> Медицинские CTA исключены</span></div>
    </section>
  </div>
}

function Sheet({ type, onClose, onCheckin, onReplace }: { type: Exclude<Sheet, null>; onClose: () => void; onCheckin: () => void; onReplace: () => void }) {
  return <div className="sheet-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}><section className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title"><button className="sheet-close" onClick={onClose} aria-label="Закрыть"><Icon name="close"/></button>
    {type === 'reason' && <><span className="eyebrow">Прозрачное решение</span><h2 id="sheet-title">Почему это подходит сейчас</h2><p className="sheet-lead">Это демонстрация объяснимости. Реальные причины появятся только из опубликованных правил эксперта.</p><div className="reason-list"><div><span><Icon name="sun"/></span><p><strong>Середина лета</strong>Сезонный фактор активен, правило пока не подтверждено.</p></div><div><span><Icon name="clock"/></span><p><strong>Главная фаза дня</strong>Ваш режим указывает на центральный приём пищи.</p></div><div><span><Icon name="spark"/></span><p><strong>Цель: ровная энергия</strong>Вы выбрали её при настройке профиля.</p></div></div><div className="rule-source"><span>Версия правила</span><strong>DEMO · не опубликовано</strong></div></>}
    {type === 'replace' && <><span className="eyebrow">Одобренные варианты</span><h2 id="sheet-title">Чем можно заменить</h2><p className="sheet-lead">Пока эксперт не подтвердил эквивалентные варианты, приложение не предлагает замену автоматически.</p><div className="empty-replace"><Icon name="shield" size={30}/><h3>Замены ещё проверяются</h3><p>Это честнее, чем придумывать похожий продукт без правил автора.</p></div><button className="primary-button wide" onClick={onReplace}>Понятно</button></>}
    {type === 'checkin' && <><span className="eyebrow">30 секунд для себя</span><h2 id="sheet-title">Как вы сейчас?</h2><p className="sheet-lead">Ответы помогают уточнить контекст дня. Это не медицинская оценка.</p><div className="checkin-question"><label>Уровень энергии</label><div className="answer-row"><button>Низкий</button><button className="selected">Ровный</button><button>Высокий</button></div></div><div className="checkin-question"><label>Аппетит</label><div className="answer-row"><button>Нет</button><button className="selected">Обычный</button><button>Сильный</button></div></div><button className="primary-button wide" onClick={onCheckin}>Обновить мой день <Icon name="arrow"/></button></>}
  </section></div>
}

export default App
