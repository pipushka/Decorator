
/* ============================================================
   ОСНОВНЫЕ ФЛАЖКИ ТИПИРОВАНИЯ
   ============================================================ */

const FLAG_DATA = [
  {

     id: "flag-1",
    name: "Пожирающий свет хищным взглядом",
   src: "assets/т11.png",
    description: "Солнце скрылось за верхушками деревьев, открывая путь для дикого танца теней. Вы чувствуете, как глубинный страх сковывает дыхание перед тем, что так боялось обжечься о солнечные лучи. Теперь, когда свет угас, оно смотрит на вас в ответ.",
    obtain: [
      ["Сомята", "Находчивость", "Безопасность", "Детство"],
      ["Сомята", "Решимость", "Ресурсы", "Творчество"],
      ["Сомята", "Вера", "Безопасность", "Детство"],
      ["Лягушата", "Решимость", "Активность", "Творчество"],
      ["Выдрята", "Решимость", "Ресурсы", "Активность"],
      ["Лягушата", "Вера", "Безопасность", "Творчество"]
    ]
  },
  {

     id: "flag-2",
    name: "Жаждущий перекроить судьбы наперекор опасности",
    src: "assets/т5.png",
    description: "Огонь вспыхивает вокруг вас, наполняя воздух жаром и силой. Вы чувствуете, как в вас просыпается решимость, способная изменить даже предначертанную судьбу. Глядя на языки пламени, вы понимаете: опасность больше не властна над вами.",
    obtain: [
      ["Сомята", "Решимость", "Безопасность", "Активность"],
      ["Лягушата", "Находчивость", "Безопасность", "Активность"],
      ["Лягушата", "Находчивость", "Активность", "Детство"],
      ["Выдрята", "Находчивость", "Ресурсы", "Творчество"],
      ["Выдрята", "Решимость", "Безопасность", "Творчество"],
      ["Сомята", "Вера", "Безопасность", "Детство"]
    ]
  },
  {
     id: "flag-3",
    name: "Откинувший путы, да чтящий истоки",
    src: "assets/т16.png",
    description: "Светлые рога утопают в осенней листве, убаюканные шелестом мха и тонких побегов. Всё здесь замерло, и лес бережно хранит этот покой, словно боясь спугнуть безмятежный сон. Тот, кто оставил их, наконец вернулся туда, откуда пришёл.",
    obtain: [
      ["Сомята", "Находчивость", "Ресурсы", "Творчество"],
      ["Сомята", "Решимость", "Ресурсы", "Детство"],
      ["Сомята", "Вера", "Безопасность", "Ресурсы"],
      ["Сомята", "Вера", "Активность", "Детство"],
      ["Лягушата", "Находчивость", "Безопасность", "Ресурсы"],
      ["Выдрята", "Решимость", "Активность", "Творчество"]
    ]
  },
  {
     id: "flag-4",
    name: "Видящий больше, чем позволяют глаза",
    src: "assets/т9.png",
    description: "Тёплый свет болотных огоньков пляшет в пустых глазницах, а колдовской круг сжимается, захватывая вас в тиски. Внезапно кажется, что будто кто-то незримый наблюдает за вами, заглядывая в самые потаённые уголки души.",
    obtain: [
      ["Сомята", "Находчивость", "Детство", "Творчество"],
      ["Лягушата", "Решимость", "Безопасность", "Ресурсы"],
      ["Выдрята", "Находчивость", "Ресурсы", "Активность"],
      ["Выдрята", "Находчивость", "Активность", "Детство"],
      ["Выдрята", "Вера", "Детство", "Творчество"]
    ]
  },
  {
    id: "flag-5",
    name: "Знающий истинную тяжесть ответственности",
    src: "assets/т6.png",
    description: "Вы петляете меж деревьев, следуя за цепочкой кровавых следов, тянущихся по влажной лесной земле. С каждым шагом лапы становятся тяжелее, словно лес проверяет, хватит ли у вас сил нести то, что ждёт впереди.",
    obtain: [
      ["Сомята", "Решимость", "Безопасность", "Ресурсы"],
      ["Сомята", "Решимость", "Безопасность", "Творчество"],
      ["Лягушата", "Вера", "Детство", "Творчество"],
      ["Выдрята", "Находчивость", "Безопасность", "Ресурсы"],
      ["Выдрята", "Решимость", "Безопасность", "Активность"],
      ["Выдрята", "Вера", "Ресурсы", "Детство"]
    ]
  },
  {
      id: "flag-6",
    name: "Чующий приближение перемен в оттенках небес",
    src: "assets/т12.png",
    description: "Тьма бесконечной ночи трескается по краям, уступая место чему-то новому. Предрассветная тишина становится почти осязаемой, словно мир затаил дыхание. Золотистые лучи пробиваются сквозь горизонт, принося с собой предчувствие перемен, разлитое в оттенках небес.",
    obtain: [
      ["Сомята", "Находчивость", "Ресурсы", "Детство"],
      ["Лягушата", "Решимость", "Безопасность", "Творчество"],
      ["Выдрята", "Находчивость", "Безопасность", "Детство"],
      ["Выдрята", "Решимость", "Ресурсы", "Детство"],
      ["Выдрята", "Вера", "Ресурсы", "Творчество"]
    ]
  },
  {
     id: "flag-7",
    name: "Одаряющий надеждой, что поглощает души",
    src: "assets/т7.png",
    description: "Бездонную темноту пещеры рассекает мягкий отблеск из глубин. Страх перед неизвестностью наконец отступает. Вы ложитесь рядом с цветком, излучающим тепло и проваливаетесь в умиротворённый сон. Что именно он забирает у вас взамен — тревоги или нечто большее — остаётся лишь догадываться.",
    obtain: [
      ["Сомята", "Вера", "Ресурсы", "Активность"],
      ["Лягушата", "Находчивость", "Детство", "Творчество"],
      ["Лягушата", "Вера", "Ресурсы", "Творчество"],
      ["Лягушата", "Вера", "Активность", "Творчество"],
      ["Выдрята", "Находчивость", "Ресурсы", "Детство"],
      ["Выдрята", "Решимость", "Активность", "Детство"]
    ]
  },
  {
     id: "flag-8",
    name: "Погибший, но вознёсшийся вопреки ",
    src: "assets/т2.png",
    description: "Обугленные ветви тянутся к небу, словно в немом крике, но у самых корней уже теплится жизнь. Никакая сила не смогла уничтожить семя, и теперь оно тянется к солнцу с удвоенной силой. Каждая клеточка тела отзывается этим упрямым стремлением — жить и расти вопреки всему.",
    obtain: [
      ["Сомята", "Вера", "Безопасность", "Активность"],
      ["Сомята", "Вера", "Активность", "Творчество"],
      ["Лягушата", "Вера", "Активность", "Безопасность"],
      ["Лягушата", "Вера", "Ресурсы", "Активность"],
      ["Выдрята", "Находчивость", "Творчество", "Активность"],
      ["Выдрята", "Вера", "Безопасность", "Активность"]
    ]
  },
  {
      id: "flag-9",
    name: "Смотрящий на сердцевину сквозь обманчивую красоту",
    src: "assets/т15.png",
    description: "Среди высокой травы лежит наливное яблоко, алая кожура которого блестит в солнечных лучах. По нему неспешно ползёт гусеница, но взгляд невольно останавливается на трещине, обнажающей сердцевину плода. Безупречная с виду красота открывается совсем с другой стороны.",
    obtain: [
      ["Сомята", "Находчивость", "Ресурсы", "Активность"],
      ["Сомята", "Решимость", "Безопасность", "Детство"],
      ["Лягушата", "Находчивость", "Ресурсы", "Активность"],
      ["Лягушата", "Вера", "Безопасность", "Детство"],
      ["Лягушата", "Вера", "Активность", "Детство"],
      ["Выдрята", "Находчивость", "Безопасность", "Творчество"]
    ]
  },
  {
    id: "flag-10",
    name: "Хранящий покой мимолётного счастья",
  src: "assets/т13.png",
    description: "Среди зелёных зарослей покоится венок, когда-то сплетённый с любовью. В его цветах ещё угадываются следы чьей-то тихой игры, словно оставленной в память о беззаботных днях. Кажется, даже время не решается потревожить этот забытый уголок.",
    obtain: [
      ["Сомята", "Находчивость", "Активность", "Детство"],
      ["Сомята", "Решимость", "Детство", "Творчество"],
      ["Сомята", "Вера", "Ресурсы", "Творчество"],
      ["Сомята", "Вера", "Детство", "Творчество"],
      ["Лягушата", "Решимость", "Ресурсы", "Активность"],
      ["Лягушата", "Вера", "Ресурсы", "Детство"]
    ]
  },
  {
    id: "flag-11",
    name: "Играющийся с блеском в каплях росы ",
    src: "assets/т8.png",
    description: "Сквозь стихающий дождь пробиваются солнечные лучи, раскрашивая небеса яркими цветами. Вы ловите их отблески в каплях росы, и кажется, будто само небо улыбается вам навстречу.",
    obtain: [
      ["Сомята", "Находчивость", "Активность", "Творчество"],
      ["Лягушата", "Решимость", "Ресурсы", "Творчество"],
      ["Лягушата", "Решимость", "Активность", "Детство"],
      ["Выдрята", "Решимость", "Безопасность", "Ресурсы"],
      ["Выдрята", "Вера", "Безопасность", "Творчество"]
    ]
  },
  {
     id: "flag-12",
    name: "Согревающий лаской ледяные сердца",
    src: "assets/т1.png",
    description: "Зимние чары развеиваются, уступая место первым весенним ручьям. И где-то среди снега, освобождаясь от ледяных оков, пробуждается жизнь. Наконец возвращается тепло.",
    obtain: [
      ["Сомята", "Решимость", "Активность", "Творчество"],
      ["Лягушата", "Находчивость", "Ресурсы", "Творчество"],
      ["Лягушата", "Решимость", "Ресурсы", "Детство"],
      ["Выдрята", "Вера", "Безопасность", "Ресурсы"],
      ["Выдрята", "Вера", "Активность", "Детство"]
    ]
  },
  {
    id: "flag-13",
    name: "Танцующий на острие незыблемых чувств",
    src: "assets/т4.png",
    description: "Яркие вспышки рождаются среди темноты разыгравшейся бури. Молнии рассекают небо будто в неистовом танце, даря ощущение невероятной свободы и первобытной мощи. Сердце бьётся в такт ритму, и вы не находите в себе сил отвести взгляда от этого завораживающего зрелища.  ",
    obtain: [
      ["Сомята", "Находчивость", "Безопасность", "Активность"],
      ["Сомята", "Решимость", "Ресурсы", "Активность"],
      ["Лягушата", "Находчивость", "Безопасность", "Творчество"],
      ["Выдрята", "Находчивость", "Детство", "Творчество"],
      ["Выдрята", "Решимость", "Безопасность", "Детство"],
      ["Выдрята", "Вера", "Ресурсы", "Активность"]
    ]
  },
  {
     id: "flag-14",
    name: "Скрывающий искренность в пучинах глубин",
    src: "assets/т3.png",
    description: "Пучины вод вздымаются в безостановочном беге, с невиданной силой завлекая вас за собой. Что-то вынырнуло на гребне волны, на мгновение блеснув глазами из морской пены. Или вам показалось?",
    obtain: [
      ["Сомята", "Находчивость", "Безопасность", "Ресурсы"],
      ["Сомята", "Находчивость", "Безопасность", "Творчество"],
      ["Выдрята", "Вера", "Безопасность", "Детство"],
      ["Лягушата", "Находчивость", "Безопасность", "Детство"],
      ["Лягушата", "Находчивость", "Активность", "Творчество"],
      ["Лягушата", "Решимость", "Безопасность", "Детство"]
    ]
  },
  {
     id: "flag-15",
    name: "Несущий свет тем, кто сбился с пути",
    src: "assets/т14.png",
    description: "Ночь скрывает знакомые лесные тропы. Над головой вспыхивает падающая звезда, на мгновение озаряя путь, а следом из-за облаков появляется луна, разгоняющая мрак мягким светом. Быть может, даже в самой глубокой темноте найдётся тот, кто укажет дорогу? ",
    obtain: [
      ["Сомята", "Решимость", "Активность", "Детство"],
      ["Сомята", "Вера", "Безопасность", "Творчество"],
      ["Лягушата", "Находчивость", "Ресурсы", "Детство"],
      ["Лягушата", "Решимость", "Безопасность", "Активность"],
      ["Выдрята", "Решимость", "Ресурсы", "Творчество"],
      ["Выдрята", "Вера", "Активность", "Творчество"]
    ]
  },
  {
    id: "flag-16",
    name: "Застывший в воспоминаниях далёкого прошлого",
     src: "assets/т10.png",
    description: "Заледеневшие ветви елей склонились к земле под тяжестью льда, храня в своих узорах отголоски прошлого. В причудливых переливах проступают смутно знакомые очертания. Но страх увидеть то, что лучше бы забыть, сковывает вас сильнее холода.",
    obtain: [
      ["Сомята", "Вера", "Детство", "Ресурсы"],
      ["Лягушата", "Решимость", "Детство", "Творчество"],
      ["Лягушата", "Вера", "Безопасность", "Ресурсы"],
      ["Лягушата", "Вера", "Безопасность", "Детство"],
      ["Выдрята", "Находчивость", "Безопасность", "Активность"],
      ["Выдрята", "Решимость", "Детство", "Творчество"]
    ]
  }
];

/* ============================================================
   ФЛАЖКИ ЭТАПОВ ЖИЗНИ
   ============================================================ */

const LIFE_FLAG_DATA = {
  child: [
    {
      id: "child-1",
      name: "Сомята",
      src: "assets/ф1.png",
      description: "Сом тихо бороздит речные воды, и его мудрый, немигающий взгляд будто проникает в самую суть вещей.   С таким проводником любые задачи решаются с лёгкой улыбкой. Внутри разливается несокрушимая уверенность: все тайны становятся явными, а любые преграды — лишь рябью на водной глади."
    },
    {
      id: "child-2",
      name: "Выдрята",
      src: "assets/ф2.png",
      description: "Выдра ловко скользит по речной глади, заражая вас своим озорством. Скука отступает прочь, а на её место приходит веселье и желание творить добрые шалости. Хочется нырять в омут приключений с головой, ловко обходить любые преграды и делиться этим искрящимся задором с каждым, кто окажется рядом."
    },
    {
      id: "child-3",
      name: "Лягушата",
      src: "assets/ф3.png",
      description: "Лягушонок задорно скачет по листьям кувшинок, заражая своим наивным любопытством. Рутина отступает перед лёгким дуновением вдохновения, уступая место ярким грёзам. В голове рождаются невероятные идеи, а мир вокруг превращается в холст для самых добрых и весёлых фантазий."
    }
  ],
  adult: [
    {
      id: "adult-1",
      name: "Решимость",
      src: "assets/ф4.png",
      description: "Сердце, объятое алым пламенем, бьётся ровно и мощно. Внутри разгорается решимость, способная сокрушить любую преграду. Слабость и страх отступают, оставляя лишь чистую волю к победе."
    },
    {
      id: "adult-2",
      name: "Находчивость",
      src: "assets/ф5.png",
      description: "Взгляд блестит лукавством и уверенностью. Порой выход находится даже там, где он скрыт от посторонних глаз. А если тропы не видно, может, стоит проложить её самому?"
    },
    {
      id: "adult-3",
      name: "Вера",
      src: "assets/ф6.png",
      description: "Светлый поток окутывает разум, успокаивая любые тревоги. Вера в течение жизни становится вашей опорой: она несёт вперёд, даже если берега скрыты туманом. Кажется, что сама судьба ведёт вас за собой, и в сердце поселяется тихая гармония."
    }
  ]
};

/* ============================================================
   ФЛАЖКИ СФЕР ДЕЯТЕЛЬНОСТИ
   ============================================================ */

const SPHERE_FLAG_DATA = [
  {
    id: "sphere-1",
    name: "Детство",
    src: "assets/ф7.png",
    description: "Воздух наполнен звонким смехом, а вокруг расцветает целое море ярких цветов. В это мгновение счастье не нужно искать: оно само прыгает в лапы. И, если прислушаться, эта мелодия продолжает звучать даже спустя долгие годы."
  },
  {
    id: "sphere-2",
    name: "Безопасность",
    src: "assets/ф8.png",
    description: "В пылу сражения за спиной мелькает тень древнего хищника, словно пробудившегося от многовекового сна. Кажется, будто незримый защитник стоит за спиной, придавая стойкости перед лицом любых испытаний."
  },
  {
    id: "sphere-3",
    name: "Ресурсы",
    src: "assets/ф9.png",
    description: "Не каждое сокровище сверкает на солнце, и не каждое богатство лежит на виду. Иногда достаточно присмотреться к чему-то привычному, чтобы обнаружить нечто по-настоящему ценное."
  },
  {
    id: "sphere-4",
    name: "Активность",
    src: "assets/ф10.png",
    description: "Жизнь не стоит на месте, каждый день открывая нам новые возможности. Стоит лишь подхватить её стремительное течение, и даже привычные будни наполнятся яркими событиями."
  },
  {
    id: "sphere-5",
    name: "Творчество",
    src: "assets/ф11.png",
    description: "В лапках маленького ёжика привычный мир преображается, наполняясь причудливыми образами. Ведь настоящее волшебство порой рождается не из чудес, а из умения их замечать."
  }
];

/* ============================================================
   НОРМАЛИЗАЦИЯ
   ============================================================ */

const TYPOLOGY_ALIASES = {
  "Детстсво": "Детство"
};

function normalizeWord(value) {
  if (typeof value !== "string") return value;

  const trimmed = value.trim();
  return TYPOLOGY_ALIASES[trimmed] || trimmed;
}

function normalizeFlagData() {
  FLAG_DATA.forEach(flag => {
    flag.obtain = flag.obtain.map(combination =>
      combination.map(word => normalizeWord(word))
    );
  });
}

/* ============================================================
   ЭЛЕМЕНТЫ СТРАНИЦЫ
   ============================================================ */

const flagGrid = document.getElementById("flagGrid");
const flagDetails = document.getElementById("flagDetails");

const detailsName = document.getElementById("detailsName");
const detailsImage = document.getElementById("detailsImage");
const detailsDescription = document.getElementById("detailsDescription");
const detailsTableBody = document.getElementById("detailsTableBody");

const wordSelectors = document.getElementById("wordSelectors");
const wordResultButton = document.getElementById("wordResultButton");

const wordResult = document.getElementById("wordResult");
const wordResultName = document.getElementById("wordResultName");
const wordResultImage = document.getElementById("wordResultImage");
const wordResultDescription = document.getElementById("wordResultDescription");

let selectedFlag = null;

/* ============================================================
   ДОПОЛНИТЕЛЬНЫЕ ФЛАЖКИ
   ============================================================ */

function renderExtraFlagGroup(containerId, flags, detailsId, type) {
  const container = document.getElementById(containerId);
  const details = document.getElementById(detailsId);

  if (!container || !details) {
    console.warn("Не найден контейнер дополнительных флажков:", containerId);
    return;
  }

  container.innerHTML = "";

  flags.forEach(flag => {
    const card = document.createElement("article");
    card.className = "extra-flag-card";
    card.dataset.flagId = flag.id;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "extra-flag-button";
    button.setAttribute("aria-label", `Открыть ${flag.name}`);
    button.setAttribute("aria-expanded", "false");

    const image = document.createElement("img");
    image.src = flag.src;
    image.alt = flag.name;
    image.loading = "lazy";

    const name = document.createElement("span");
    name.className = "extra-flag-name";
    name.textContent = flag.name;

    button.append(image, name);
    card.appendChild(button);
    container.appendChild(card);

    button.addEventListener("click", () => {
      const wasSelected = card.classList.contains("is-selected");

      const groups = type === "life"
        ? ["childFlags", "adultFlags"]
        : [containerId];

      groups.forEach(groupId => {
        const group = document.getElementById(groupId);
        if (!group) return;

        group.querySelectorAll(".extra-flag-card").forEach(item => {
          item.classList.remove("is-selected");

          const itemButton = item.querySelector("button");
          if (itemButton) {
            itemButton.setAttribute("aria-expanded", "false");
          }
        });
      });

      if (wasSelected) {
        details.classList.remove("is-open");
        return;
      }

      card.classList.add("is-selected");
      button.setAttribute("aria-expanded", "true");

      const prefix = type === "life" ? "life" : "sphere";

     const nameElement = document.getElementById(`${prefix}DetailsName`);
const descriptionElement = document.getElementById(`${prefix}DetailsDescription`);

if (!nameElement || !descriptionElement) {
  console.warn("Не найдены элементы описания для:", flag.name);
  return;
}

nameElement.textContent = flag.name;
descriptionElement.textContent = flag.description;

details.classList.add("is-open");
    });
  });
}

function renderLifeFlags() {
  renderExtraFlagGroup(
    "childFlags",
    LIFE_FLAG_DATA.child,
    "lifeFlagDetails",
    "life"
  );

  renderExtraFlagGroup(
    "adultFlags",
    LIFE_FLAG_DATA.adult,
    "lifeFlagDetails",
    "life"
  );
}

function renderSphereFlags() {
  renderExtraFlagGroup(
    "sphereFlags",
    SPHERE_FLAG_DATA,
    "sphereFlagDetails",
    "sphere"
  );
}

/* ============================================================
   РЕЗУЛЬТАТ ИЗНАЧАЛЬНО СКРЫТ
   ============================================================ */

if (wordResultImage) {
  wordResultImage.style.display = "none";
}

/* ============================================================
   СЕТКА ОСНОВНЫХ ФЛАЖКОВ
   ============================================================ */

function renderFlagGrid() {
  if (!flagGrid) return;

  flagGrid.innerHTML = "";

  FLAG_DATA.forEach(flag => {
    const card = document.createElement("article");
    card.className = "flag-card";
    card.dataset.flagId = flag.id;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "flag-button";
    button.setAttribute("aria-label", `Открыть ${flag.name}`);

    const image = document.createElement("img");
    image.src = flag.src;
    image.alt = flag.name;
    image.loading = "lazy";

    button.appendChild(image);
    card.appendChild(button);
    flagGrid.appendChild(card);

    button.addEventListener("click", () => {
      if (selectedFlag && selectedFlag.id === flag.id) {
        selectedFlag = null;
        hideFlagDetails();
        return;
      }

      selectedFlag = flag;
      showFlagDetails(flag);
    });
  });
}

/* ============================================================
   ПОДРОБНОСТИ ОСНОВНОГО ФЛАЖКА
   ============================================================ */

function showFlagDetails(flag) {
  if (!flagDetails || !detailsName || !detailsImage ||
      !detailsDescription || !detailsTableBody) return;

  detailsName.textContent = flag.name;
  detailsImage.src = flag.src;
  detailsImage.alt = flag.name;
  detailsDescription.textContent = flag.description;

  detailsTableBody.innerHTML = "";

  flag.obtain.forEach(row => {
    const tr = document.createElement("tr");

    row.forEach(value => {
      const td = document.createElement("td");
      td.textContent = normalizeWord(value);
      tr.appendChild(td);
    });

    detailsTableBody.appendChild(tr);
  });

  flagDetails.classList.add("is-open");

  document.querySelectorAll(".flag-card").forEach(card => {
    card.classList.toggle(
      "is-selected",
      card.dataset.flagId === flag.id
    );
  });
}

function hideFlagDetails() {
  if (!flagDetails) return;

  flagDetails.classList.remove("is-open");

  document.querySelectorAll(".flag-card").forEach(card => {
    card.classList.remove("is-selected");
  });
}

/* ============================================================
   СОЗДАНИЕ НИЖНИХ СПИСКОВ
   ============================================================ */

function buildWordListsFromFlags() {
  const firstValues = new Set();
  const secondValues = new Set();
  const lastTwoValues = new Set();

  FLAG_DATA.forEach(flag => {
    flag.obtain.forEach(combination => {
      if (!Array.isArray(combination) || combination.length < 4) {
        return;
      }

      firstValues.add(normalizeWord(combination[0]));
      secondValues.add(normalizeWord(combination[1]));
      lastTwoValues.add(normalizeWord(combination[2]));
      lastTwoValues.add(normalizeWord(combination[3]));
    });
  });

  return [
    {
      title: "Детский",
      values: [...firstValues]
    },
    {
      title: "Взрослый",
      values: [...secondValues]
    },
    {
      title: "Сфера 1",
      values: [...lastTwoValues]
    },
    {
      title: "Сфера 2",
      values: [...lastTwoValues]
    }
  ];
}

/* ============================================================
   НИЖНИЕ СПИСКИ
   ============================================================ */

function renderWordSelectors() {
  if (!wordSelectors) return;

  wordSelectors.innerHTML = "";

  const wordLists = buildWordListsFromFlags();

  wordLists.forEach((list, index) => {
    const wrapper = document.createElement("label");
    wrapper.className = "word-select";

    const title = document.createElement("span");
    title.textContent = list.title;

    const select = document.createElement("select");
    select.dataset.index = index;

    list.values.forEach(value => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.appendChild(option);
    });

    wrapper.appendChild(title);
    wrapper.appendChild(select);
    wordSelectors.appendChild(wrapper);
  });
}

/* ============================================================
   ПРОВЕРКА ДВУХ ПОСЛЕДНИХ ЗНАЧЕНИЙ
   ============================================================ */

function lastTwoMatch(selectedThird, selectedFourth, flagThird, flagFourth) {
  const selectedPair = [
    normalizeWord(selectedThird),
    normalizeWord(selectedFourth)
  ].sort();

  const flagPair = [
    normalizeWord(flagThird),
    normalizeWord(flagFourth)
  ].sort();

  return (
    selectedPair[0] === flagPair[0] &&
    selectedPair[1] === flagPair[1]
  );
}

/* ============================================================
   ПОИСК ФЛАЖКА ПО ТИПИРОВАНИЮ
   ============================================================ */

function findFlagByCombination(values) {
  if (!Array.isArray(values) || values.length !== 4) {
    return null;
  }

  const firstValue = normalizeWord(values[0]);
  const secondValue = normalizeWord(values[1]);
  const thirdValue = normalizeWord(values[2]);
  const fourthValue = normalizeWord(values[3]);

  for (const flag of FLAG_DATA) {
    for (const combination of flag.obtain) {
      if (!Array.isArray(combination) || combination.length !== 4) {
        continue;
      }

      const firstMatches =
        normalizeWord(combination[0]) === firstValue;

      const secondMatches =
        normalizeWord(combination[1]) === secondValue;

      if (!firstMatches || !secondMatches) {
        continue;
      }

      const lastTwoMatches = lastTwoMatch(
        thirdValue,
        fourthValue,
        combination[2],
        combination[3]
      );

      if (lastTwoMatches) {
        return flag;
      }
    }
  }

  return null;
}

/* ============================================================
   ПОКАЗ РЕЗУЛЬТАТА
   ============================================================ */

function showWordResult() {
  if (!wordSelectors || !wordResult || !wordResultName ||
      !wordResultImage || !wordResultDescription) return;

  const selects = [...wordSelectors.querySelectorAll("select")];
  const values = selects.map(select => select.value);

  if (values.length !== 4) return;

  const resultFlag = findFlagByCombination(values);

  if (!resultFlag) {
    wordResultName.textContent = "Флажок не найден";
    wordResultDescription.textContent =
      "Для выбранной комбинации нет флажка.";

    wordResultImage.removeAttribute("src");
    wordResultImage.removeAttribute("alt");
    wordResultImage.style.display = "none";

    wordResult.style.textAlign = "center";
    wordResultName.style.textAlign = "center";
    wordResultDescription.style.textAlign = "center";

    wordResult.classList.add("is-open");
    return;
  }

  wordResultName.textContent = resultFlag.name;
  wordResultImage.src = resultFlag.src;
  wordResultImage.alt = resultFlag.name;
  wordResultImage.style.display = "";

  wordResultDescription.textContent = resultFlag.description;

  wordResult.style.textAlign = "";
  wordResultName.style.textAlign = "";
  wordResultDescription.style.textAlign = "";

  wordResult.classList.add("is-open");
}

/* ============================================================
   ИНИЦИАЛИЗАЦИЯ
   ============================================================ */

normalizeFlagData();

renderLifeFlags();
renderSphereFlags();

renderFlagGrid();
renderWordSelectors();

if (wordResultButton) {
  wordResultButton.addEventListener("click", showWordResult);
}

requestAnimationFrame(() => {
  document.body.classList.add("page-ready");
});
