/* =====================================================================
   ПРОЄКТИ
   ---------------------------------------------------------------------
   Кожен проєкт — це блок між { і }, після якого стоїть кома.
   Порядок проєктів на сайті = порядок у цьому файлі.
   Щоб змінити порядок — перенесіть блок вище або нижче цілком.

   ЩОБ ДОДАТИ НОВИЙ ПРОЄКТ:
   1. Скопіюйте ШАБЛОН у самому кінці файлу (він закоментований).
   2. Вставте його перед рядком "];" і приберіть позначки /* та *\/.
   3. Придумайте id латиницею без пробілів, наприклад "forum-2025".
   4. Створіть папку images/projects/forum-2025 і покладіть туди фото.

   ПОЛЯ:
   id           — коротка назва латиницею, використовується в адресі сторінки
   group        — (необовʼязково) група, наприклад "shotam" — див. GROUPS нижче
   size         — (необовʼязково) "short" = короткий фотокейс: менша картка,
                  на сторінці спершу фото. Без цього рядка — основний кейс.
   title        — назва проєкту
   categories   — одна або кілька категорій зі списку CATEGORIES нижче
   year         — рік або період, наприклад "2024" чи "2022–2024"
   organization — компанія або організація
   short        — 1 речення для картки на головній
   highlight    — головна цифра для картки: { value: "1000+", label: "гостей" }
                  (можна видалити рядок, якщо цифри немає)
   description  — абзаци опису
   role         — ваша роль
   tasks        — список завдань
   results      — масштаб і результати
   partners     — партнери (лише ті, кого можна називати публічно)
   cover        — головне фото: { src: "шлях", position: "center" }
   photos       — галерея: { src: "шлях", caption: "підпис" }
   links        — посилання: { title: "Назва", url: "https://..." }

   Текст у [квадратних дужках] — поле, яке треба заповнити або видалити.
   ВАЖЛИВО: пункти «Мої завдання» взяті з вашого загального опису досвіду.
   Перевірте, що кожен пункт стосується саме цього проєкту.
   ===================================================================== */

window.CATEGORIES = [
  { id: "festivals", title: "Фестивалі та масштабні події" },
  { id: "education", title: "Освітні проєкти" },
  { id: "grants",    title: "Грантові та партнерські проєкти" },
  { id: "culture",   title: "Внутрішні комунікації та корпоративна культура" }
];

/* Групи проєктів. На головній проєкти з однаковим group показуються разом,
   під спільним заголовком. Щоб прибрати групу — видаліть рядок group у проєкті. */
window.GROUPS = {
  shotam: { title: "Події та проєкти #ШОТАМ", text: "Різні формати подій медіа #ШОТАМ — від фестивалю й конференції до рейву та святкування." }
};

window.PROJECTS = [

  /* ---------------------------------------------------------------- */
  {
    id: "knyzhkova-krayina",
    title: "«Книжкова країна»",
    categories: ["festivals"],
    year: "2025 — дотепер",
    organization: "Фестиваль «Книжкова країна», ВДНГ",
    short: "Повна координація двох книжкових фестивалів: понад 250 подій у першому й понад 450 — у другому.",
    highlight: { value: "700+", label: "подій у двох фестивалях" },
    description: [
      "Книжковий фестиваль на ВДНГ у Києві, який відбувається двічі на рік — у квітні та вересні. Я відповідаю за координацію подій фестивалю з березня 2025 року."
    ],
    role: "Координаторка подій фестивалю",
    tasks: [
      "Повна координація подій двох фестивалів",
      "Розробка та супровід програми заходів",
      "Організація та контроль роботи волонтерів, формування команд",
      "Логістика та тайм-менеджмент подій",
      "Комунікація з учасниками, видавцями та волонтерами"
    ],
    results: [
      "Понад 250 подій у програмі першого фестивалю",
      "Понад 450 подій у програмі другого фестивалю"
    ],
    partners: [],
    cover: { src: "images/projects/knyzhkova-krayina/05.jpg", position: "center 65%" },
    photos: [
      { src: "images/projects/knyzhkova-krayina/05.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/06.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/07.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/08.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/09.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/10.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/11.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/12.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/13.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/14.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/15.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/16.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/17.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/18.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/19.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/20.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/21.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/22.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/23.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/24.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/25.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/26.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/27.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/28.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/29.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/30.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/31.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/32.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/33.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/34.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/35.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/44.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/01.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/02.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/03.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/36.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/37.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/38.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/39.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/40.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/41.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/42.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/43.jpg", caption: "" },
      { src: "images/projects/knyzhkova-krayina/04.jpg", caption: "" }
    ],
    links: []
  },

  /* ---------------------------------------------------------------- */
  {
    id: "vidnaideni",
    group: "shotam",
    title: "Фестиваль «Віднайдені»",
    categories: ["festivals"],
    year: "2026",
    organization: "Медіа #ШОТАМ",
    short: "Етнофестиваль медіа #ШОТАМ на Поляні ВДНГ: музика, розмови про культуру, майстер-класи, ярмарок та інтерактивні зони для понад 1000 гостей.",
    highlight: { value: "1000+", label: "гостей" },
    description: [
      "«Віднайдені» — етнофестиваль від медіа #ШОТАМ про українську культуру, традиції та сучасне переосмислення спадщини. 17 травня 2026 року, Поляна ВДНГ, Київ.",
      "У програмі поєдналися музичні виступи, розмови про культуру, майстер-класи, ярмарок та інтерактивні зони."
    ],
    role: "Менеджерка з організації фестивалю",
    tasks: [
      "Координація підготовки та проведення фестивалю",
      "Робота з партнерами, підрядниками та учасниками",
      "Участь у розробці концепцій фестивальних зон і активностей",
      "Координація організаційних процесів, логістики й таймінгів",
      "Робота з бюджетом і документацією"
    ],
    results: [
      "Понад 1000 відвідувачів",
      "Програма: 17 артистів, 50 учасників, 10 майстер-класів і 5 інтерактивних зон",
      "Ярмарок із 20 українськими крафтовими брендами",
      "Команда: 21 людина від #ШОТАМ, 15 волонтерів і 7 партнерів",
      "82 700 грн на добрі справи: збір для розвідників Окремої президентської бригади, протезування ветеранів у реабілітаційному центрі TYTANOVI та збір БФ «Спільнота Стерненка»"
    ],
    partners: [],
    cover: { src: "images/projects/vidnaideni/01.jpg", position: "center" },
    photos: [
      { src: "images/projects/vidnaideni/01.jpg", caption: "" },
      { src: "images/projects/vidnaideni/09.jpg", caption: "" },
      { src: "images/projects/vidnaideni/10.jpg", caption: "" },
      { src: "images/projects/vidnaideni/11.jpg", caption: "" },
      { src: "images/projects/vidnaideni/12.jpg", caption: "" },
      { src: "images/projects/vidnaideni/13.jpg", caption: "" },
      { src: "images/projects/vidnaideni/14.jpg", caption: "" },
      { src: "images/projects/vidnaideni/15.jpg", caption: "" },
      { src: "images/projects/vidnaideni/16.jpg", caption: "" },
      { src: "images/projects/vidnaideni/02.jpg", caption: "" },
      { src: "images/projects/vidnaideni/03.jpg", caption: "" },
      { src: "images/projects/vidnaideni/04.jpg", caption: "" },
      { src: "images/projects/vidnaideni/05.jpg", caption: "" },
      { src: "images/projects/vidnaideni/06.jpg", caption: "" },
      { src: "images/projects/vidnaideni/07.jpg", caption: "" },
      { src: "images/projects/vidnaideni/08.jpg", caption: "" },
      { src: "images/projects/vidnaideni/17.jpg", caption: "" },
      { src: "images/projects/vidnaideni/18.jpg", caption: "" },
      { src: "images/projects/vidnaideni/19.jpg", caption: "" },
      { src: "images/projects/vidnaideni/20.jpg", caption: "" },
      { src: "images/projects/vidnaideni/21.jpg", caption: "" },
      { src: "images/projects/vidnaideni/22.jpg", caption: "" },
      { src: "images/projects/vidnaideni/23.jpg", caption: "" },
      { src: "images/projects/vidnaideni/24.jpg", caption: "" },
      { src: "images/projects/vidnaideni/25.jpg", caption: "" },
      { src: "images/projects/vidnaideni/26.jpg", caption: "" },
      { src: "images/projects/vidnaideni/27.jpg", caption: "" },
      { src: "images/projects/vidnaideni/28.jpg", caption: "" },
      { src: "images/projects/vidnaideni/29.jpg", caption: "" },
      { src: "images/projects/vidnaideni/30.jpg", caption: "" },
      { src: "images/projects/vidnaideni/31.jpg", caption: "" },
      { src: "images/projects/vidnaideni/32.jpg", caption: "" },
      { src: "images/projects/vidnaideni/33.jpg", caption: "" },
      { src: "images/projects/vidnaideni/34.jpg", caption: "" },
      { src: "images/projects/vidnaideni/35.jpg", caption: "" },
      { src: "images/projects/vidnaideni/36.jpg", caption: "" },
      { src: "images/projects/vidnaideni/37.jpg", caption: "" },
      { src: "images/projects/vidnaideni/38.jpg", caption: "" },
      { src: "images/projects/vidnaideni/39.jpg", caption: "" },
      { src: "images/projects/vidnaideni/40.jpg", caption: "" },
      { src: "images/projects/vidnaideni/41.jpg", caption: "" },
      { src: "images/projects/vidnaideni/42.jpg", caption: "" },
      { src: "images/projects/vidnaideni/43.jpg", caption: "" }
    ],
    links: [
      // Приклад:
      // { title: "Фотозвіт на сайті #ШОТАМ", url: "https://..." },
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    id: "shotam-grants",
    group: "shotam",
    title: "Грантові проєкти #ШОТАМ",
    categories: ["grants"],
    year: "2025–2026",
    organization: "Медіа #ШОТАМ",
    short: "Координація грантових проєктів і партнерських подій за підтримки міжнародних фондів та програм.",
    highlight: { value: "5", label: "міжнародних донорів і програм" },
    description: [
      "У #ШОТАМ я займалася не лише організацією подій, а й реалізацією грантових проєктів: координувала активності, комунікувала з партнерами та підрядниками, працювала з бюджетами, договорами й KPI, готувала звітність для донорів.",
      "Серед проєктів — адвокаційний проєкт за підтримки Фонду Східна Європа та ініціативи за підтримки інших міжнародних донорів."
    ],
    role: "Координаторка грантових проєктів",
    tasks: [
      "Планування активностей",
      "Контроль KPI",
      "Координація партнерів, підрядників і команд",
      "Робота з бюджетами та договорами",
      "Підготовка звітності для донорів"
    ],
    results: [
      "Проєкти за підтримки пʼяти міжнародних донорів і програм"
    ],
    partners: [
      "Фонд Східна Європа",
      "Програма «Партнерство за сильну Україну» (PFRU)",
      "Friedrich Naumann Foundation for Freedom",
      "Internews (SIM)",
      "Міжнародний фонд відновлення українських медіа (IFRUM)"
    ],
    cover: { src: "", position: "center" },
    photos: [],
    links: []
  },

  /* ---------------------------------------------------------------- */
  {
    id: "shotam-anniversary",
    group: "shotam",
    size: "short",
    title: "8 років #ШОТАМ",
    categories: ["grants"],
    year: "2025",
    organization: "Медіа #ШОТАМ",
    short: "Святкування восьмого дня народження медіа для команди, партнерів і донаторів — понад 100 гостей.",
    highlight: { value: "100+", label: "гостей" },
    description: [
      "Святкування восьмого дня народження медіа #ШОТАМ у грудні 2025 року. Вечір обʼєднав команду, партнерів і донаторів, які підтримують розвиток медіа."
    ],
    role: "Повна організація заходу",
    tasks: [
      "Організація заходу — від підготовки до проведення",
      "Оформлення, брендування та фотозона",
      "Комунікація з партнерами та підрядниками",
      "Робота з бюджетом і логістикою"
    ],
    results: [
      "Понад 100 гостей: команда, партнери й донатори медіа"
    ],
    partners: [],
    cover: { src: "images/projects/shotam-anniversary/03.jpg", position: "center" },
    photos: [
      { src: "images/projects/shotam-anniversary/03.jpg", caption: "" },
      { src: "images/projects/shotam-anniversary/07.jpg", caption: "" },
      { src: "images/projects/shotam-anniversary/05.jpg", caption: "" },
      { src: "images/projects/shotam-anniversary/08.jpg", caption: "" },
      { src: "images/projects/shotam-anniversary/02.jpg", caption: "" },
      { src: "images/projects/shotam-anniversary/06.jpg", caption: "" },
      { src: "images/projects/shotam-anniversary/01.jpg", caption: "" },
      { src: "images/projects/shotam-anniversary/04.jpg", caption: "" }
    ],
    links: []
  },

  /* ---------------------------------------------------------------- */
  {
    id: "shotam-donors",
    group: "shotam",
    size: "short",
    title: "Події для донаторів #ШОТАМ",
    categories: ["grants"],
    year: "2025–2026",
    organization: "Медіа #ШОТАМ",
    short: "Вечори, квест і зустрічі для спільноти донаторів медіа — різні формати для людей, які підтримують #ШОТАМ.",
    highlight: { value: "4", label: "формати подій" },
    description: [
      "Зустрічі для спільноти донаторів медіа #ШОТАМ у різних форматах.",
      "Вечір без негативу — 27 червня 2025.",
      "Квест для донаторів — [дата].",
      "Вечір української мови з Аліною Острозькою — 25 липня 2025.",
      "«Сектор змін» — 8 листопада 2026."
    ],
    role: "[ваша роль у цих подіях]",
    tasks: [],
    results: [],
    partners: [],
    cover: { src: "images/projects/shotam-donors/31.jpg", position: "center" },
    photos: [
      { src: "images/projects/shotam-donors/01.jpg", caption: "Вечір без негативу" },
      { src: "images/projects/shotam-donors/02.jpg", caption: "Вечір без негативу" },
      { src: "images/projects/shotam-donors/03.jpg", caption: "Вечір без негативу" },
      { src: "images/projects/shotam-donors/04.jpg", caption: "Вечір без негативу" },
      { src: "images/projects/shotam-donors/05.jpg", caption: "Вечір без негативу" },
      { src: "images/projects/shotam-donors/06.jpg", caption: "Вечір без негативу" },
      { src: "images/projects/shotam-donors/07.jpg", caption: "Вечір без негативу" },
      { src: "images/projects/shotam-donors/08.jpg", caption: "Вечір без негативу" },
      { src: "images/projects/shotam-donors/09.jpg", caption: "Вечір без негативу" },
      { src: "images/projects/shotam-donors/10.jpg", caption: "Вечір без негативу" },
      { src: "images/projects/shotam-donors/11.jpg", caption: "Вечір без негативу" },
      { src: "images/projects/shotam-donors/12.jpg", caption: "Квест для донаторів" },
      { src: "images/projects/shotam-donors/13.jpg", caption: "Квест для донаторів" },
      { src: "images/projects/shotam-donors/14.jpg", caption: "Квест для донаторів" },
      { src: "images/projects/shotam-donors/15.jpg", caption: "Квест для донаторів" },
      { src: "images/projects/shotam-donors/16.jpg", caption: "Квест для донаторів" },
      { src: "images/projects/shotam-donors/17.jpg", caption: "Квест для донаторів" },
      { src: "images/projects/shotam-donors/18.jpg", caption: "Квест для донаторів" },
      { src: "images/projects/shotam-donors/19.jpg", caption: "Квест для донаторів" },
      { src: "images/projects/shotam-donors/20.jpg", caption: "Вечір української мови з Аліною Острозькою" },
      { src: "images/projects/shotam-donors/21.jpg", caption: "Вечір української мови з Аліною Острозькою" },
      { src: "images/projects/shotam-donors/22.jpg", caption: "Вечір української мови з Аліною Острозькою" },
      { src: "images/projects/shotam-donors/23.jpg", caption: "Вечір української мови з Аліною Острозькою" },
      { src: "images/projects/shotam-donors/24.jpg", caption: "Вечір української мови з Аліною Острозькою" },
      { src: "images/projects/shotam-donors/25.jpg", caption: "Вечір української мови з Аліною Острозькою" },
      { src: "images/projects/shotam-donors/26.jpg", caption: "Вечір української мови з Аліною Острозькою" },
      { src: "images/projects/shotam-donors/27.jpg", caption: "Вечір української мови з Аліною Острозькою" },
      { src: "images/projects/shotam-donors/28.jpg", caption: "Вечір української мови з Аліною Острозькою" },
      { src: "images/projects/shotam-donors/29.jpg", caption: "Вечір української мови з Аліною Острозькою" },
      { src: "images/projects/shotam-donors/30.jpg", caption: "Вечір української мови з Аліною Острозькою" },
      { src: "images/projects/shotam-donors/31.jpg", caption: "«Сектор змін»" },
      { src: "images/projects/shotam-donors/32.jpg", caption: "«Сектор змін»" },
      { src: "images/projects/shotam-donors/33.jpg", caption: "«Сектор змін»" },
      { src: "images/projects/shotam-donors/34.jpg", caption: "«Сектор змін»" },
      { src: "images/projects/shotam-donors/35.jpg", caption: "«Сектор змін»" },
      { src: "images/projects/shotam-donors/36.jpg", caption: "«Сектор змін»" },
      { src: "images/projects/shotam-donors/37.jpg", caption: "«Сектор змін»" },
      { src: "images/projects/shotam-donors/38.jpg", caption: "«Сектор змін»" },
      { src: "images/projects/shotam-donors/39.jpg", caption: "«Сектор змін»" },
      { src: "images/projects/shotam-donors/40.jpg", caption: "«Сектор змін»" },
      { src: "images/projects/shotam-donors/41.jpg", caption: "«Сектор змін»" }
    ],
    links: []
  },

  /* ---------------------------------------------------------------- */
  {
    id: "shotam-conference",
    group: "shotam",
    size: "short",
    title: "Презентація дослідження «Реінтеграція молоді після окупації»",
    categories: ["grants"],
    year: "2026",
    organization: "Медіа #ШОТАМ",
    short: "Презентація дослідження #ШОТАМ в Укрінформі для експертів і організацій, які працюють із молоддю.",
    highlight: { value: "30", label: "гостей: експерти та представники організацій" },
    description: [
      "18 листопада 2026 року медіа #ШОТАМ презентувало в Укрінформі дослідження «Реінтеграція молоді після окупації: досвід, потреби й виклики» — про досвід молодих українців, які виїхали з тимчасово окупованих територій.",
      "Дослідження охопило 36 глибинних інтервʼю з молоддю віком 14–25 років. Захід обʼєднав експертів і представників організацій, які працюють із молоддю."
    ],
    role: "Організаційна координація заходу",
    tasks: [
      "Організаційна координація презентації",
      "Робота з учасниками та підрядниками",
      "Підготовка документації"
    ],
    results: [
      "30 гостей: експерти та представники організацій, які працюють із молоддю"
    ],
    partners: [
      "National Endowment for Democracy (NED) — підтримка дослідження",
      "Фонд Save Ukraine — допомога в пошуку учасників дослідження"
    ],
    cover: { src: "images/projects/shotam-conference/02.jpg", position: "center" },
    photos: [
      { src: "images/projects/shotam-conference/02.jpg", caption: "" },
      { src: "images/projects/shotam-conference/01.jpg", caption: "" },
      { src: "images/projects/shotam-conference/03.jpg", caption: "" }
    ],
    links: [
      { title: "Анонс на сайті Укрінформу", url: "https://www.ukrinform.ua/rubric-presshall/4184887-reintegracia-molodi-pisla-okupacii-prezentacia-doslidzenna.html" },
      { title: "Про дослідження на shotam.info", url: "https://shotam.info/shotam-prezentuie-pershe-v-ukraini-doslidzhennia-pro-reintehratsiiu-molodi-pislia-okupatsii/" }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    id: "shotam-rave",
    group: "shotam",
    size: "short",
    title: "Терапевтичний рейв #ШОТАМ",
    categories: ["festivals"],
    year: "2026",
    organization: "Медіа #ШОТАМ",
    short: "Вечір музики, танців та емоційного розвантаження в KOMEDIANT BAR & Comedy.",
    highlight: { value: "3 год", label: "музики й танців в укритті" },
    description: [
      "6 листопада 2026 року, KOMEDIANT BAR & Comedy, Київ. Вечір музики, танців та емоційного розвантаження від медіа #ШОТАМ.",
      "Електронна музика, рок і хіти 90-х — 2010-х, спільні співи, лотерея, зона скидання негативу та вимірювання тиску."
    ],
    role: "Менеджерка з подій / координаторка грантових проєктів #ШОТАМ [уточніть, що саме ви робили в цій події]",
    tasks: [
      "[Перевірте, що кожен пункт нижче стосується саме цієї події, і допишіть свої завдання]",
      "Організація події",
      "Комунікація з партнерами та підрядниками",
      "Логістика та підготовка майданчика"
    ],
    results: [
      "Тригодинна програма: музика, танці та інтерактивні зони",
      "[Кількість гостей, відгуки — якщо можна назвати]"
    ],
    partners: [],
    // Головне фото — 02 (фото 06 низької якості, тому лише в галереї)
    cover: { src: "images/projects/shotam-rave/02.jpg", position: "center" },
    photos: [
      { src: "images/projects/shotam-rave/02.jpg", caption: "" },
      { src: "images/projects/shotam-rave/07.jpg", caption: "" },
      { src: "images/projects/shotam-rave/08.jpg", caption: "" },
      { src: "images/projects/shotam-rave/01.jpg", caption: "" },
      { src: "images/projects/shotam-rave/09.jpg", caption: "" },
      { src: "images/projects/shotam-rave/10.jpg", caption: "" },
      { src: "images/projects/shotam-rave/11.jpg", caption: "" },
      { src: "images/projects/shotam-rave/05.jpg", caption: "" },
      { src: "images/projects/shotam-rave/12.jpg", caption: "" },
      { src: "images/projects/shotam-rave/03.jpg", caption: "" },
      { src: "images/projects/shotam-rave/13.jpg", caption: "" },
      { src: "images/projects/shotam-rave/14.jpg", caption: "" },
      { src: "images/projects/shotam-rave/15.jpg", caption: "" },
      { src: "images/projects/shotam-rave/16.jpg", caption: "" },
      { src: "images/projects/shotam-rave/17.jpg", caption: "" },
      { src: "images/projects/shotam-rave/18.jpg", caption: "" },
      { src: "images/projects/shotam-rave/19.jpg", caption: "" },
      { src: "images/projects/shotam-rave/20.jpg", caption: "" },
      { src: "images/projects/shotam-rave/21.jpg", caption: "" },
      { src: "images/projects/shotam-rave/06.jpg", caption: "" }
    ],
    links: [
      { title: "Анонс на shotam.info", url: "https://shotam.info/skyn-nehatyv-na-tantspoli-shotam-zaproshuie-na-terapevtychnyy-reyv/" },
      { title: "Про ідею рейву на shotam.info", url: "https://shotam.info/vytantsiuvaty-te-shcho-nakypilo-shotam-orhanizovuie-terapevtychnyy-reyv/" },
      { title: "Відео з події (YouTube)", url: "https://www.youtube.com/shorts/7e5ywWHquNY" }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    id: "np-business-school",
    title: "Школа бізнесу Нової пошти",
    categories: ["education"],
    year: "2024",
    organization: "Нова пошта — Школа бізнесу",
    short: "30+ освітніх заходів під ключ для 5–200 учасників, курс «Ефективність бізнесу та WOW-сервіс» і дві нові навчальні програми.",
    highlight: { value: "30+", label: "освітніх і корпоративних заходів" },
    description: [
      "Освітні програми та заходи для підприємців у Школі бізнесу Нової пошти."
    ],
    role: "Event-manager Школи бізнесу",
    tasks: [
      "Організація освітніх заходів під ключ — від 5 до 200 учасників",
      "Координація курсу «Ефективність бізнесу та WOW-сервіс»",
      "Розробка та запуск двох нових навчальних програм",
      "Комунікація з тренерами, експертами, учасниками та партнерами"
    ],
    results: [
      "Понад 30 освітніх заходів під ключ",
      "Дві нові навчальні програми",
      "Захід за участю співвласників групи компаній «Нова пошта» — 200 учасників"
    ],
    partners: [],
    cover: { src: "images/projects/np-business-school/01.jpg", position: "center" },
    photos: [
      { src: "images/projects/np-business-school/01.jpg", caption: "" },
      { src: "images/projects/np-business-school/02.jpg", caption: "" },
      { src: "images/projects/np-business-school/03.jpg", caption: "" },
      { src: "images/projects/np-business-school/04.jpg", caption: "" },
      { src: "images/projects/np-business-school/05.jpg", caption: "" },
      { src: "images/projects/np-business-school/06.jpg", caption: "" }
    ],
    links: []
  },

  /* ---------------------------------------------------------------- */
  {
    id: "dniprom-academy",
    title: "Академія корпоративної освіти DNIPRO-M",
    categories: ["education"],
    year: "2022–2024",
    organization: "DNIPRO-M",
    short: "Понад 200 внутрішніх заходів — офлайн і онлайн: тренінги, навчання, стратегічні сесії та тімбілдинги.",
    highlight: { value: "200+", label: "внутрішніх заходів офлайн і онлайн" },
    description: [
      "Внутрішнє навчання працівників мережі магазинів DNIPRO-M в Академії корпоративної освіти."
    ],
    role: "Організаторка внутрішнього навчання / Event-manager",
    tasks: [
      "Організація тренінгів, навчань, стратегічних сесій і тімбілдингів",
      "Робота з тренерами та учасниками",
      "Робота в LMS-системі",
      "Планування бюджетів, звітність та оцінка ефективності заходів"
    ],
    results: [
      "Понад 200 внутрішніх заходів — значна частина з них онлайн"
    ],
    partners: [],
    cover: { src: "images/projects/dniprom-academy/01.jpg", position: "center" },
    photos: [
      { src: "images/projects/dniprom-academy/01.jpg", caption: "" },
      { src: "images/projects/dniprom-academy/02.jpg", caption: "" },
      { src: "images/projects/dniprom-academy/03.jpg", caption: "" },
      { src: "images/projects/dniprom-academy/04.jpg", caption: "" },
      { src: "images/projects/dniprom-academy/05.jpg", caption: "" },
      { src: "images/projects/dniprom-academy/06.jpg", caption: "" }
    ],
    links: []
  },

  /* ---------------------------------------------------------------- */
  {
    id: "dniprom-comms",
    title: "Внутрішні комунікації та культура DNIPRO-M",
    categories: ["culture"],
    year: "2022–2024",
    organization: "DNIPRO-M",
    short: "Корпоративний Telegram-канал, внутрішні новини та інтервʼю, офісна бібліотека й клуб настільних ігор.",
    highlight: { value: "2", label: "нові ініціативи: бібліотека і клуб ігор" },
    description: [
      "Внутрішні комунікації та ініціативи для залучення працівників і розвитку корпоративної культури.",
      "[Додайте 1–2 речення: для якої аудиторії, як часто виходили матеріали, що змінилося.]"
    ],
    role: "Організаторка внутрішнього навчання / Event-manager",
    tasks: [
      "Ведення корпоративного Telegram-каналу",
      "Написання внутрішніх новин, анонсів та інтервʼю",
      "Організація корпоративних активностей",
      "Створення офісної бібліотеки та клубу настільних ігор",
      "Розвиток ініціатив для залучення працівників"
    ],
    results: [
      "Офісна бібліотека та клуб настільних ігор, створені з нуля",
      "[Кількість підписників каналу, публікацій або учасників клубу — якщо можна назвати]"
    ],
    partners: [],
    cover: { src: "", position: "center" },
    photos: [],
    links: []
  }

  /* ================= ШАБЛОН НОВОГО ПРОЄКТУ =================
     Скопіюйте все від { до }, вставте ПІСЛЯ останнього проєкту,
     а перед ним поставте кому після попередньої закриваючої дужки }.

  ,{
    id: "novyi-proekt",
    title: "Назва проєкту",
    categories: ["festivals"],
    year: "2025",
    organization: "Назва організації",
    short: "Одне речення для картки.",
    highlight: { value: "500+", label: "учасників" },
    description: [
      "Перший абзац опису.",
      "Другий абзац опису."
    ],
    role: "Ваша роль",
    tasks: [
      "Завдання 1",
      "Завдання 2"
    ],
    results: [
      "Результат 1"
    ],
    partners: [
      "Партнер 1"
    ],
    cover: { src: "images/projects/novyi-proekt/cover.jpg", position: "center" },
    photos: [
      { src: "images/projects/novyi-proekt/01.jpg", caption: "Підпис до фото" },
      { src: "images/projects/novyi-proekt/02.jpg", caption: "" }
    ],
    links: [
      { title: "Публікація про подію", url: "https://..." }
    ]
  }
  ========================================================== */

];
