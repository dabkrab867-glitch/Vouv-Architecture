document.addEventListener("DOMContentLoaded", () => {
  // 1. Данные чертежа
  const towerTypes = {
    vouv: "<strong>Боевая башня (Воув):</strong> 5–6 этажей, высота 20–30 м, квадратное основание 5×5 м. Предназначалась для обороны и сигнальной связи.",
    semi: "<strong>Полубоевая башня:</strong> переходный тип высотой 12–16 м (3–4 этажа). Сочетала жилые помещения с бойницами и балкончиками-машикулями.",
    gala: "<strong>Жилая башня (ГIала):</strong> 2–3 этажа с плоской земляной крышей и центральным опорным столбом. Нижний этаж отводился для скота, верхние — для семьи."
  };

  const blueprintNodes = {
    roof: {
      tag: "УЗЕЛ 01 · ВЕРХНИЙ ЯРУС",
      title: "Пирамидально-ступенчатая кровля",
      desc: "Складывалась из 12–13 рядов сланцевых плит, нависающих друг над другом, и венчалась конусообразным замковым камнем (цIув). Защищала кладку от осадков и огня."
    },
    machicolation: {
      tag: "УЗЕЛ 02 · ОБОРОНА",
      title: "Машикули (навесные балкончики)",
      desc: "Каменные выступы в верхней части стен с отверстием в полу. Позволяли защитникам сбрасывать камни и лить кипяток на нападавших у самого основания башни."
    },
    vault: {
      tag: "УЗЕЛ 03 · ПЕРЕКРЫТИЕ",
      title: "Каменный ложный свод",
      desc: "Над вторым и верхним этажами выкладывался прочный каменный свод с перекрещивающимися арками-гуртами, который связывал стены и повышал сейсмостойкость."
    },
    walls: {
      tag: "УЗЕЛ 04 · КЛАДКА",
      title: "Сужающиеся стены на растворе кир",
      desc: "Стены толщиной до 1 м у основания плавно сужались кверху под углом 10–12°. Каменные блоки подгоняли плотно на прочном известковом растворе."
    },
    entrance: {
      tag: "УЗЕЛ 05 · ДОСТУП",
      title: "Вход на уровне второго этажа",
      desc: "Арочный проём располагался на высоте 3–4 метров от земли. Внутрь поднимались по приставной деревянной лестнице, которую при осаде убирали."
    },
    foundation: {
      tag: "УЗЕЛ 06 · ОСНОВАНИЕ",
      title: "Установка на скальную породу",
      desc: "Фундамент в современном смысле часто отсутствовал: в основание укладывали массивные угловые валуны прямо на выровненный выступ скалы."
    }
  };

  // Переключение типов башен
  document.querySelectorAll("#tower-tabs .tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#tower-tabs .tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("type-summary").innerHTML = towerTypes[btn.dataset.type];
    });
  });

  // Клики по узлам чертежа
  const selectNode = (key) => {
    const data = blueprintNodes[key];
    if (!data) return;
    document.querySelectorAll(".bp-node").forEach(n => n.classList.toggle("active", n.dataset.node === key));
    document.getElementById("node-tag").textContent = data.tag;
    document.getElementById("node-title").textContent = data.title;
    document.getElementById("node-desc").textContent = data.desc;
  };

  document.querySelectorAll(".bp-node").forEach(node => {
    node.addEventListener("click", () => selectNode(node.dataset.node));
    node.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectNode(node.dataset.node); }
    });
  });

  // 2. Данные комплексов для карты
  const complexes = {
    vovnushki: {
      coords: "42°47′55″ с. ш. 45°03′43″ в. д.",
      title: "Вовнушки",
      sub: "Ущелье реки Гулой-Хи · Позднее Средневековье",
      desc: "Два отдельных замковых комплекса на вершинах отвесных сланцевых скал, которые в древности соединялись подвесным мостом. Служили сторожевым форпостом на ответвлении торгового пути.",
      alt: "~1 450 м",
      status: "3 боевые башни"
    },
    egikal: {
      coords: "42°49′46″ с. ш. 44°54′53″ в. д.",
      title: "Эгикал",
      sub: "Южный склон горы Цей-Лоам · Крупнейший центр",
      desc: "Один из самых больших средневековых аулов горной Ингушетии. Сохранилась 27-метровая боевая башня, десятки полуразрушенных жилых башен и склеповый некрополь.",
      alt: "~1 250 м",
      status: "1 целая боевая + 60 построек"
    },
    erzi: {
      coords: "42°49′35″ с. ш. 44°45′18″ в. д.",
      title: "Эрзи",
      sub: "Долина реки Армхи · Название означает «Орёл»",
      desc: "Крупный башенный комплекс на крутом склоне. Именно здесь в XIX веке была найдена знаменитая бронзовая фигура орла VIII века («Орёл Сулеймана»).",
      alt: "~1 300 м",
      status: "8 боевых башен"
    },
    targim: {
      coords: "42°49′34″ с. ш. 44°56′40″ в. д.",
      title: "Таргим",
      sub: "Берег реки Ассы · Таргимская котловина",
      desc: "Комплекс замкового типа, окружённый в прошлом оборонительной стеной. На фасаде одной из боевых башен выложен крупный каменный крест.",
      alt: "~1 080 м",
      status: "4 боевые, 2 полубоевые"
    },
    pyaling: {
      coords: "42°47′14″ с. ш. 44°59′24″ в. д.",
      title: "Пялинг",
      sub: "Верхний и Нижний Пялинг · Контроль ущелья",
      desc: "Мощный замковый комплекс, контролировавший важную горную дорогу. Известен редкими фигурными изображениями, выложенными прямо в кладке фасадов.",
      alt: "~1 380 м",
      status: "4 боевые, 16 жилых"
    },
    khamkhi: {
      coords: "42°48′32″ с. ш. 44°55′57″ в. д.",
      title: "Хамхи",
      sub: "Левый берег реки Ассы · Родовой аул",
      desc: "Древнее поселение на скалистом отроге, вместе с Эгикалом и Таргимом образующее исторический треугольник Таргимской котловины.",
      alt: "~1 180 м",
      status: "4 боевые, 16 жилых"
    }
  };

  const selectComplex = (id) => {
    const c = complexes[id];
    if (!c) return;
    document.querySelectorAll(".map-point").forEach(p => p.classList.toggle("active", p.dataset.id === id));
    document.querySelectorAll(".pill").forEach(p => p.classList.toggle("active", p.dataset.id === id));
    document.getElementById("cx-coords").textContent = c.coords;
    document.getElementById("cx-title").textContent = c.title;
    document.getElementById("cx-sub").textContent = c.sub;
    document.getElementById("cx-desc").textContent = c.desc;
    document.getElementById("cx-alt").textContent = c.alt;
    document.getElementById("cx-status").textContent = c.status;
  };

  document.querySelectorAll(".map-point, .pill").forEach(el => {
    el.addEventListener("click", () => selectComplex(el.dataset.id));
    el.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectComplex(el.dataset.id); }
    });
  });

  // 3. Каталог петроглифов
  const glyphs = [
    {
      title: "Солярная спираль",
      cat: "solar",
      catLabel: "СОЛЯРНЫЙ ЗНАК",
      short: "Символ движения солнца и цикличности времени.",
      desc: "Один из самых распространённых мотивов на Кавказе. По мнению большинства исследователей, спираль символизировала солнце, бесконечность и служила оберегом дома.",
      place: "Где находили: замковые камни арок в Эгикале и Таргиме.",
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M32 32m-2 0a2 2 0 1 0 4 0a4 4 0 1 0-8 0a8 8 0 1 0 16 0a14 14 0 1 0-28 0a22 22 0 1 0 44 0"/></svg>`
    },
    {
      title: "Ладонь мастера",
      cat: "clan",
      catLabel: "ОБЕРЕГ И ПОДПИСЬ",
      short: "Отпечаток раскрытой руки зодчего.",
      desc: "Выбивалась на видном камне после завершения стройки. Считалась одновременно подписью мастера и защитным знаком, отводящим беду от обитателей башни.",
      place: "Где находили: над входом и на угловых камнях в Эрзи и Хамхи.",
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 52V24m0 0V14a2 2 0 0 1 4 0v14m0-14V10a2 2 0 0 1 4 0v18m0-16a2 2 0 0 1 4 0v18m0-12a2 2 0 0 1 4 0v18c0 9-5 16-14 16H22z"/></svg>`
    },
    {
      title: "Крест в круге",
      cat: "solar",
      catLabel: "СОЛЯРНЫЙ ЗНАК",
      short: "Древний знак сторон света и солнца.",
      desc: "Встречается как в виде выбитых петроглифов, так и в виде крупных крестов, выложенных на фасадах из камней. Исследователи связывают его с дохристианской солярной символикой.",
      place: "Где находили: фасады боевых башен в Таргиме и Эгикале.",
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="32" cy="32" r="22"/><line x1="32" y1="10" x2="32" y2="54"/><line x1="10" y1="32" x2="54" y2="32"/></svg>`
    },
    {
      title: "Родовая тамга",
      cat: "clan",
      catLabel: "РОДОВАЯ МЕТКА",
      short: "Геометрический знак собственности тейпа.",
      desc: "Индивидуальный знак фамилии или рода, обозначавший принадлежность башни и земель. Точное прочтение многих редких тамг сегодня утрачено.",
      place: "Где находили: угловые блоки стен в Пялинге и Ний.",
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M16 48L32 14L48 48M22 36H42M32 14V52"/></svg>`
    },
    {
      title: "Схематичный тур",
      cat: "zoomorphic",
      catLabel: "ФИГУРНЫЙ ЗНАК",
      short: "Изображение горного козла с изогнутыми рогами.",
      desc: "Образ кавказского тура в горском фольклоре связан с охотничьей удачей, силой, выносливостью и покровительством горных духов.",
      place: "Где находили: камни кладки в Эрзи, Цори и Хамхи.",
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M16 40H44M20 40L16 52M40 40L44 52M44 40L48 28M48 28C44 16 32 14 26 20"/></svg>`
    },
    {
      title: "Солярная розетка",
      cat: "solar",
      catLabel: "СОЛЯРНЫЙ ЗНАК",
      short: "Симметричный шестилепестковый знак.",
      desc: "Орнаментальный символ, широко распространённый в резьбе по камню и дереву на всём Северном Кавказе. Трактуется как благопожелательный оберег.",
      place: "Где находили: перемычки окон и входов в Эгикале.",
      svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2"><circle cx="32" cy="32" r="22"/><path d="M32 10C38 22 38 42 32 54C26 42 26 22 32 10Z"/><path d="M13 21C26 22 42 32 51 43C38 42 22 32 13 21Z"/><path d="M51 21C38 22 22 32 13 43C26 42 42 32 51 21Z"/></svg>`
    }
  ];

  const grid = document.getElementById("glyph-grid");
  const modalBackdrop = document.getElementById("modal-backdrop");

  const renderGlyphs = (filter = "all") => {
    grid.innerHTML = "";
    glyphs
      .filter(g => filter === "all" || g.cat === filter)
      .forEach(g => {
        const card = document.createElement("button");
        card.className = "glyph-card";
        card.innerHTML = `<div class="glyph-icon">${g.svg}</div><h4>${g.title}</h4><p>${g.short}</p>`;
        card.addEventListener("click", () => {
          document.getElementById("modal-svg").innerHTML = g.svg;
          document.getElementById("modal-cat").textContent = g.catLabel;
          document.getElementById("modal-title").textContent = g.title;
          document.getElementById("modal-desc").textContent = g.desc;
          document.getElementById("modal-place").textContent = g.place;
          modalBackdrop.hidden = false;
        });
        grid.appendChild(card);
      });
  };

  renderGlyphs();

  document.querySelectorAll("#glyph-filters .tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#glyph-filters .tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderGlyphs(btn.dataset.cat);
    });
  });

  document.getElementById("modal-close").addEventListener("click", () => { modalBackdrop.hidden = true; });
  modalBackdrop.addEventListener("click", e => { if (e.target === modalBackdrop) modalBackdrop.hidden = true; });
  document.addEventListener("keydown", e => { if (e.key === "Escape") modalBackdrop.hidden = true; });
});
