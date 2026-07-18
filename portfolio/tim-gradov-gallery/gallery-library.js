(function () {
  const scriptUrl = document.currentScript ? new URL(".", document.currentScript.src) : new URL("./", location.href);
  const asset = (relativePath) => new URL(relativePath, scriptUrl).toString();

  const library = [
    {
      id: "butterflies",
      type: "image",
      src: asset("assets/tim-butterflies-reference.png"),
      thumb: asset("assets/tim-butterflies-reference.png"),
      poster: asset("assets/tim-butterflies-reference.png"),
      localPath: "gallery/assets/tim-butterflies-reference.png",
      alt: "Картина Тима Градова «Бабочки»",
      title: "Бабочки",
      status: "Подтверждено источником",
      verified: true,
      kind: "Живопись",
      year: "2010",
      medium: "Акрил, темпера / дерево",
      size: "60 × 80 см",
      mode: "painting",
      description: "Две яркие фигуры удерживают композицию на бирюзовом поле. Направленный свет усиливает контур, температуру фона и напряжение между цветами.",
      source: "https://www.artmajeur.com/-51/en/artworks/10155859/babocki"
    },
    {
      id: "blue-source",
      type: "image",
      src: asset("assets/tim-gradov-blue-painting-source.png"),
      thumb: asset("assets/tim-gradov-blue-painting-source.png"),
      poster: asset("assets/tim-gradov-blue-painting-source.png"),
      localPath: "gallery/assets/tim-gradov-blue-painting-source.png",
      alt: "Синяя живописная композиция из архива проекта Тима Градова",
      title: "Синяя композиция",
      status: "Архив проекта",
      verified: false,
      kind: "Рабочее название",
      year: "Уточняется",
      medium: "Паспорт работы ожидается",
      size: "Не указан",
      mode: "painting",
      description: "Вертикальная работа строится на столкновении холодной водной массы и тонкой красной линии. Именно она стала основой 30-секундного светового цикла.",
      source: ""
    },
    {
      id: "studio-light",
      type: "image",
      src: asset("assets/tim-studio-reference.jpg"),
      thumb: asset("assets/tim-studio-reference.jpg"),
      poster: asset("assets/tim-studio-reference.jpg"),
      localPath: "gallery/assets/tim-studio-reference.jpg",
      alt: "Документальный кадр световой постановки картины в мастерской",
      title: "Световая постановка",
      status: "Архив проекта",
      verified: false,
      kind: "Документальный кадр",
      year: "Дата уточняется",
      medium: "Картина и управляемый свет",
      size: "Камерный показ",
      mode: "studio",
      description: "Кадр показывает метод напрямую: источники света стоят по сторонам полотна, а смена спектра становится частью времени просмотра.",
      source: ""
    },
    {
      id: "ocean-vertical",
      type: "image",
      src: asset("assets/tim-ocean-landscape-vertical.jpg"),
      thumb: asset("assets/tim-ocean-landscape-vertical.jpg"),
      poster: asset("assets/tim-ocean-landscape-vertical.jpg"),
      localPath: "gallery/assets/tim-ocean-landscape-vertical.jpg",
      alt: "Вертикальная морская картина из архива проекта Тима Градова",
      title: "Морская вертикаль",
      status: "Архив проекта",
      verified: false,
      kind: "Замена для витрины",
      year: "Уточняется",
      medium: "Архивное изображение",
      size: "Вертикальный формат",
      mode: "painting",
      description: "Спокойный морской слой хорошо держит мягкий холодный свет и подходит как сменный пример для будущей витрины.",
      source: ""
    },
    {
      id: "wave-wide",
      type: "image",
      src: asset("assets/tim-ocean-wave-wide-source.png"),
      thumb: asset("assets/tim-ocean-wave-wide-source.png"),
      poster: asset("assets/tim-ocean-wave-wide-source.png"),
      localPath: "gallery/assets/tim-ocean-wave-wide-source.png",
      alt: "Широкая синяя волна для светового теста",
      title: "Синяя волна",
      status: "Архив проекта",
      verified: false,
      kind: "Широкий тестовый холст",
      year: "Уточняется",
      medium: "Архивное изображение",
      size: "Широкий формат",
      mode: "painting",
      description: "Широкая волновая поверхность удобна для видео-пролета: свет по ней читается длинной полосой, а переходы остаются мягкими.",
      source: ""
    },
    {
      id: "hidden-layer-fish",
      type: "image",
      src: asset("assets/tim-hidden-layer-fish.jpg"),
      thumb: asset("assets/tim-hidden-layer-fish.jpg"),
      poster: asset("assets/tim-hidden-layer-fish.jpg"),
      localPath: "gallery/assets/tim-hidden-layer-fish.jpg",
      alt: "Рыбный образ со скрытым слоем",
      title: "Скрытый слой / рыба",
      status: "Архив проекта",
      verified: false,
      kind: "Сюжетный тест",
      year: "Уточняется",
      medium: "Архивное изображение",
      size: "Средний формат",
      mode: "painting",
      description: "Эта работа полезна для проверки того, как LED-переходы вытягивают скрытый рисунок и контрастируют тёплый и холодный регистры.",
      source: ""
    },
    {
      id: "light-cycle",
      type: "video",
      src: asset("assets/tim-gradov-light-cycle-30s-web.mp4"),
      thumb: asset("assets/tim-gradov-light-cycle-poster.jpg"),
      poster: asset("assets/tim-gradov-light-cycle-poster.jpg"),
      localPath: "gallery/assets/tim-gradov-light-cycle-30s-web.mp4",
      alt: "30-секундный видеоцикл светового проявления",
      title: "Световой цикл / 30 секунд",
      status: "Готовый видео-ассет",
      verified: true,
      kind: "Видео",
      year: "2026",
      medium: "MP4 / петля",
      size: "1920 × 1080",
      mode: "video",
      description: "Готовый ролик для запуска в витрине или в отдельном видео-пролете. Можно держать как пример живого проявления слоев.",
      source: ""
    }
  ];

  const index = Object.fromEntries(library.map((item) => [item.id, item]));
  window.TIMGalleryLibrary = {
    baseHref: scriptUrl.href,
    library,
    program: ["butterflies", "blue-source", "studio-light"],
    flythrough: ["light-cycle", "wave-wide", "ocean-vertical", "hidden-layer-fish"],
    getProgram() {
      return this.program.map((id) => index[id]).filter(Boolean);
    },
    getFlythrough() {
      return this.flythrough.map((id) => index[id]).filter(Boolean);
    }
  };
})();
