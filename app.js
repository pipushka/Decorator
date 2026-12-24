// =============================================================
// КАТЕГОРИИ ДЕКОРА

const CATEGORY_ORDER = [
  ["far", "Дальняя ветка"],
  ["near", "Ближняя ветка"],
  ["cat", "На коте"],
  ["plan", "Общий план"],
  ["sky", "Небо"],
  ["set", "Сеты"]
];

// ============================================================
// СОСТОЯНИЕ

const state = {

  // какая основа сейчас показана
  baseKey: "withClone",

  // выбранный декор
  selected: new Map(),

  // открытые категории
  open: new Set([
  "far",
  "near",
  "cat",
  "plan",
  "sky",
  "set"
])

};


// ============================================================
// ДВЕ ОСНОВЫ
// buttonText — что написано на кнопке, пока видна эта основа

const BASES = {
  withClone: {
    src: "assets/dekor1.png",
    label: "С клоном",
    buttonText: "Посмотреть без клона"
  },
  withoutClone: {
    src: "assets/плашка1.png",
    label: "Без клона",
    buttonText: "Посмотреть с клоном"
  }
};

const baseToggle = document.getElementById("baseToggle");
const baseImage = document.getElementById("baseImage");
const basePreview = document.getElementById("basePreview");
const layers = document.getElementById("layers");

const skyUnderLayer = document.getElementById("skyUnderLayer");
const skyOverlayLayer = document.getElementById("skyOverlayLayer");

const categories = document.getElementById("categories");
const selectedNames = document.getElementById("selectedNames");
const totalPrice = document.getElementById("totalPrice");


// ============================================================
// ПОЛУЧЕНИЕ ДЕКОРА

function allDecor() {
  return DECOR_DATA;
}


// ============================================================
// ДЕКОР КОНКРЕТНОЙ КАТЕГОРИИ

function getCategoryItems(category) {

  return allDecor().filter(
    item => item.category === category
  );

}


// ============================================================
// СЛОИ И КАТЕГОРИЯ

function isLayerCategory(category) {
  return [
    "plan",
    "sky",
    "near",
    "cat",
    "far"
  ].includes(category);
}

// ============================================================
// ОТРИСОВКА КАТЕГОРИЙ С СОХРАНЕНИЕМ ПРОКРУТКИ

function renderCategories() {

  const pageScroll = window.scrollY;
  const rightPanel = categories.closest(".right-panel");

  const panelScroll = rightPanel
    ? rightPanel.scrollTop
    : 0;

  const categoryScroll = {};

  categories.querySelectorAll(".category").forEach(section => {

    const body = section.querySelector(".category-body");

    if (body) {
      const category = section.dataset.category;
      categoryScroll[category] = body.scrollTop;
    }

  });


  // ----------------------------------------------------------
  // ПЕРЕРИСОВКА

  categories.innerHTML = "";

  for (const [category, title] of CATEGORY_ORDER) {

    const section = document.createElement("section");

    section.className =
      "category" +
      (
        state.open.has(category)
          ? " open"
          : ""
      );

    section.dataset.category = category;


    // --------------------------------------------------------
    // ЗАГОЛОВОК

    const head = document.createElement("button");

    head.className = "category-head";

    head.innerHTML = `
      <span>${title}</span>
      <span class="arrow">▼</span>
    `;


    head.addEventListener("click", () => {

      if (state.open.has(category)) {
        state.open.delete(category);
      } else {
        state.open.add(category);
      }

      renderCategories();

    });


    // --------------------------------------------------------
    // СОДЕРЖИМОЕ

    const body = document.createElement("div");

    body.className = "category-body";

    const items = getCategoryItems(category);


    if (!items.length) {

      body.innerHTML = `<div class="empty">Пока пусто</div>`;

    } else {

      for (const item of items) {

        const button = document
          .getElementById("itemTemplate")
          .content
          .firstElementChild
          .cloneNode(true);


        button.querySelector(".item-name").textContent = item.name;

        button.querySelector(".item-price").textContent =
          `${item.price} жемчужин`;

        button.querySelector(".item-thumb").src = item.src;

        button.querySelector(".item-thumb").alt = item.name;


        if (state.selected.has(item.id)) {
          button.classList.add("selected");
        }


        button.addEventListener("click", () => selectDecor(item));

        body.appendChild(button);

      }

    }


    section.append(head, body);

    categories.appendChild(section);

  }


  // ----------------------------------------------------------
  // ВОССТАНАВЛИВАЕМ ПРОКРУТКУ ПОСЛЕ ПЕРЕРИСОВКИ

  requestAnimationFrame(() => {

    if (rightPanel) {
      rightPanel.scrollTop = panelScroll;
    }

    categories.querySelectorAll(".category").forEach(section => {

      const body = section.querySelector(".category-body");

      if (!body) return;

      const category = section.dataset.category;

      if (category in categoryScroll) {
        body.scrollTop = categoryScroll[category];
      }

    });

    window.scrollTo({
      top: pageScroll,
      behavior: "instant"
    });

  });

}


// ============================================================
// ВЫБОР ДЕКОРА

function selectDecor(item) {

  // ==========================================================
  // ЕСЛИ ЭТОТ ЭЛЕМЕНТ УЖЕ ВЫБРАН

  if (state.selected.has(item.id)) {

    state.selected.delete(item.id);

  }

  // ==========================================================
  // ЕСЛИ ЭЛЕМЕНТ ЕЩЁ НЕ ВЫБРАН

  else {

    // --------------------------------------------------------
    // СЕТ

    if (item.category === "set") {

      state.selected.clear();

      state.selected.set(item.id, item);

    }

    // --------------------------------------------------------
    // ОБЫЧНЫЙ ДЕКОР

    else {

      for (const [id, selected] of state.selected) {

        if (selected.category === "set") {
          state.selected.delete(id);
        }

      }

      if (isLayerCategory(item.category)) {

        for (const [id, selected] of state.selected) {

          if (selected.category === item.category) {
            state.selected.delete(id);
          }

        }

      }

      state.selected.set(item.id, item);

    }

  }


  // ==========================================================
  // ОБНОВЛЕНИЕ ИНТЕРФЕЙСА

  renderCategories();
  renderCanvas();
  renderInfo();

}


// ============================================================
// ОТРИСОВКА ПЛАШКИ

function renderCanvas() {

  layers.innerHTML = "";


  // ==========================================================
  // ВЫБОР НЕБА

  const selectedSky = [...state.selected.values()].find(item => {

    return (
     item.category === "sky" &&
      /^небо\s*-\s*[123]$/i.test(
        String(item.name || "").trim()
      )
    );

  });


  // ==========================================================
  // ИНДИВИДУАЛЬНЫЕ ИЗОБРАЖЕНИЯ НЕБА

  if (selectedSky) {

    const skyName = String(selectedSky.name).trim();

    skyUnderLayer.src =
      `assets/${skyName} вниз.png`;

    skyOverlayLayer.src =
      `assets/${skyName} поверх.png`;

    skyUnderLayer.style.display = "block";
    skyOverlayLayer.style.display = "block";

  } else {

    skyUnderLayer.style.display = "none";
    skyOverlayLayer.style.display = "none";

  }


  // ==========================================================
  // ОБЫЧНЫЙ ДЕКОР

const ordered = [...state.selected.values()]
  .filter(item =>
    isLayerCategory(item.category) &&
    item.category !== "sky"
  );
  
  // Порядок слоёв

  const z = {
  plan: 20,
  sky: 20,
  near: 30,
  cat: 40,
  far: 50
};


  ordered.sort(
    (a, b) => z[a.category] - z[b.category]
  );


  // ----------------------------------------------------------
  // ОТРИСОВКА ОБЫЧНОГО ДЕКОРА

  ordered.forEach(item => {

    const img = document.createElement("img");

    img.className = "decor-layer";

    img.src = item.src;
    img.alt = item.name;

    img.style.zIndex = z[item.category];


    img.onerror = () => {
      img.style.display = "none";
    };


    layers.appendChild(img);

  });


  // ----------------------------------------------------------
  // СЕТ

  const set = [...state.selected.values()].find(
    item => item.category === "set"
  );


  if (set) {

    const img = document.createElement("img");

    img.className = "decor-layer";

    img.src = set.src;
    img.alt = set.name;

    img.style.zIndex = 100;


    img.onerror = () => {
      img.style.display = "none";
    };


    layers.appendChild(img);

  }

}


// ============================================================
// ИНФОРМАЦИЯ О ВЫБРАННОМ ДЕКОРЕ

function renderInfo() {

  const items = [...state.selected.values()];


  // ----------------------------------------------------------
  // НИЧЕГО НЕ ВЫБРАНО

  if (!items.length) {

    selectedNames.innerHTML = "Ничего не выбрано";

    totalPrice.textContent = "0";

    return;

  }


  // ----------------------------------------------------------
  // ВЕРТИКАЛЬНЫЙ СПИСОК

  selectedNames.innerHTML = "";

  for (const [category, title] of CATEGORY_ORDER) {

    const categoryItems = items.filter(
      item => item.category === category
    );


    for (const item of categoryItems) {

      const row = document.createElement("div");

      row.className = "selected-decor-row";

      row.textContent =
        `${title} — ${item.name} (${item.price})`;

      selectedNames.appendChild(row);

    }

  }


  // ----------------------------------------------------------
  // ОБЩАЯ СТОИМОСТЬ

  totalPrice.textContent = items.reduce(
    (sum, item) => sum + Number(item.price || 0),
    0
  );

}


// ============================================================
// УСТАНОВКА ОСНОВЫ

function setBase(src, label) {

  baseImage.src = src;

  baseImage.style.display = "block";


  basePreview.innerHTML = "";

  const img = document.createElement("img");

  img.src = src;
  img.alt = label;

  basePreview.appendChild(img);

}


// ============================================================
// ПЕРЕКЛЮЧЕНИЕ ОСНОВЫ

function showBase(key) {

  state.baseKey = key;

  const base = BASES[key];

  setBase(base.src, base.label);

  baseToggle.textContent = base.buttonText;

}


baseToggle.addEventListener("click", () => {

  showBase(
    state.baseKey === "withClone"
      ? "withoutClone"
      : "withClone"
  );

});


// ============================================================
// ЗАГРУЗКА СОБСТВЕННОЙ ОСНОВЫ

document
  .getElementById("baseInput")
  .addEventListener("change", event => {

    const file = event.target.files?.[0];

    if (!file) {
      return;
    }


    if (file.type !== "image/png") {

      alert("Основа должна быть PNG.");

      event.target.value = "";

      return;

    }


    const url = URL.createObjectURL(file);

    const img = new Image();


    img.onload = () => {

      if (
        img.naturalWidth !== 621 ||
        img.naturalHeight !== 381
      ) {

        alert("Размер плашки должен быть ровно 621×381 px.");

        URL.revokeObjectURL(url);

        event.target.value = "";

        return;

      }

      // свой окрас заменяет ту основу, которая сейчас на экране
      BASES[state.baseKey].src = url;

      showBase(state.baseKey);

    };


    img.onerror = () => {

      alert("Не удалось загрузить изображение.");

      URL.revokeObjectURL(url);

      event.target.value = "";

    };


    img.src = url;

  });


// ============================================================
// СБРОС

document
  .getElementById("resetBtn")
  .addEventListener("click", () => {

    state.selected.clear();

    renderCategories();
    renderCanvas();
    renderInfo();

  });


// ============================================================
// ПЕРВОНАЧАЛЬНОЕ СОСТОЯНИЕ

showBase("withClone");


// ============================================================
// ПЛАВНОЕ ПОЯВЛЕНИЕ ИНТЕРФЕЙСА

window.addEventListener("load", () => {

  requestAnimationFrame(() => {

    requestAnimationFrame(() => {

      document.body.classList.add("page-ready");

    });

  });

});


renderCategories();
renderCanvas();
renderInfo();