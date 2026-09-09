import type { Locale } from "./i18n";

export type Service = {
  /** Har tilda o'z slug'i — ru uchun ruscha kalit so'zlar */
  slug: string;
  /** Ikki tilni bog'lash uchun barqaror identifikator (hreflang) */
  key: ServiceKey;
  title: string;
  short: string;
  tagline: string;
  price: string;
  term: string;
  icon: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string;
  includes: string[];
  faq: { q: string; a: string }[];
};

export type ServiceKey = "site" | "shop" | "bot" | "crm" | "mobile";

const uz: Service[] = [
  {
    key: "site",
    slug: "sayt-qiladigan-programmist",
    title: "Sayt yaratadigan programmist",
    short: "Korporativ sayt",
    tagline: "Biznesingiz uchun ishonchli, tez va Google'da topiladigan sayt.",
    price: "3 mln so'mdan",
    term: "7–20 kun",
    icon: "globe",
    metaTitle: "Sayt qiladigan programmist — sayt yaratish narxi va muddati",
    metaDescription:
      "Sayt qiladigan programmist kerakmi? Korporativ sayt, landing page va katalog saytlar 3 mln so'mdan, 7–20 kunda. Domen, hosting va SEO bilan birga.",
    keywords: [
      "sayt qiladigan programmist",
      "sayt yasaydigan odam",
      "sayt yozadigan dasturchi",
      "web programmist",
      "создание сайтов",
    ],
    intro:
      "Sayt — bu biznesingizning internetdagi ofisi. Mijoz sizni Google'dan yoki Instagram'dagi havoladan topadi va birinchi 5 soniyada ishonadimi yoki chiqib ketadimi — shu sahifa hal qiladi. Biz sayt yaratamiz: dizayn, matn, tezlik, mobil versiya va qidiruv tizimlariga moslash — hammasi bitta paketda.",
    includes: [
      "Individual dizayn (shablon emas)",
      "Mobil telefon va planshetga to'liq moslashuv",
      "Admin panel — matn va rasmlarni o'zingiz almashtirasiz",
      "Boshlang'ich SEO: meta teglar, sitemap, tezlik optimizatsiyasi",
      "Domen va hostingni ulab berish",
      "Telegram'ga ariza yuboradigan forma",
      "3 oy bepul texnik qo'llab-quvvatlash",
    ],
    faq: [
      {
        q: "Sayt necha kunda tayyor bo'ladi?",
        a: "Oddiy landing page — 5–7 kun. Korporativ sayt — 10–20 kun. Katta katalog yoki ko'p tilli sayt — 3–6 hafta. Muddat sizdan matn va rasmlar qanchalik tez kelishiga ham bog'liq.",
      },
      {
        q: "Saytni keyin o'zim to'ldira olamanmi?",
        a: "Ha. Har bir saytga admin panel beriladi — yangilik qo'shish, narxni o'zgartirish yoki rasm almashtirish uchun programmistga murojaat qilish shart emas.",
      },
      {
        q: "Domen va hosting narxga kiradimi?",
        a: "Birinchi yil uchun domen (.uz) va hosting odatda 600 ming – 1,2 mln so'm atrofida bo'ladi. Biz uni sizning nomingizga rasmiylashtiramiz — sayt sizniki bo'lib qoladi.",
      },
    ],
  },
  {
    key: "shop",
    slug: "internet-dokon-qiladigan-programmist",
    title: "Internet do'kon qiladigan programmist",
    short: "Internet do'kon",
    tagline: "Onlayn savdo: katalog, savat, to'lov va yetkazib berish.",
    price: "8 mln so'mdan",
    term: "20–45 kun",
    icon: "cart",
    metaTitle: "Internet do'kon qiladigan programmist — onlayn do'kon yaratish",
    metaDescription:
      "Internet do'kon qiladigan programmist kerakmi? Katalog, savat, Payme/Click to'lovi va yetkazib berish bilan onlayn do'kon 8 mln so'mdan.",
    keywords: [
      "internet dokon qiladigan programmist",
      "onlayn dokon yaratish",
      "интернет магазин создание",
      "internet magazin sayt",
    ],
    intro:
      "Internet do'kon — bu shunchaki mahsulotlar ro'yxati emas. Bu savat, to'lov, ombor qoldig'i, yetkazib berish va buyurtmalar boshqaruvi bir-biriga ulangan tizim. Biz do'konni shunday quramizki, siz kuniga 5 ta ham, 500 ta ham buyurtmani bemalol boshqara olasiz.",
    includes: [
      "Kategoriyalar, filtrlar va qidiruvli mahsulot katalogi",
      "Savat va bir sahifali buyurtma berish (checkout)",
      "Payme, Click, Uzum Bank to'lovlarini ulash",
      "Yetkazib berish hududlari va narxlari",
      "Ombor qoldig'i va buyurtmalar boshqaruvi",
      "Telegram bot orqali yangi buyurtma bildirishnomasi",
      "Mahsulot sahifalari uchun SEO va Google Shopping tayyorgarligi",
    ],
    faq: [
      {
        q: "1С yoki Excel bilan bog'lash mumkinmi?",
        a: "Ha. Mahsulot va qoldiqlarni Excel/CSV orqali import qilish yoki 1С bilan avtomatik sinxronlash mumkin.",
      },
      {
        q: "Payme va Click'ni ulash qancha vaqt oladi?",
        a: "Texnik ulanish 1–3 kun. Lekin to'lov tizimi sizdan yuridik hujjatlarni so'raydi — bu jarayon odatda 3–10 kun davom etadi.",
      },
    ],
  },
  {
    key: "bot",
    slug: "telegram-bot-qiladigan-programmist",
    title: "Telegram bot yozadigan programmist",
    short: "Telegram bot",
    tagline: "Buyurtma qabul qiluvchi, avtomatik javob beruvchi bot.",
    price: "2 mln so'mdan",
    term: "5–15 kun",
    icon: "bot",
    metaTitle: "Telegram bot qiladigan programmist — bot yozdirish narxi",
    metaDescription:
      "Telegram bot qiladigan programmist kerakmi? Buyurtma boti, do'kon boti, CRM'ga ulangan bot 2 mln so'mdan, 5–15 kunda tayyor.",
    keywords: [
      "telegram bot programmist",
      "telegram dasturchi",
      "telegram bot yozdirish",
      "bot qiladigan odam",
    ],
    intro:
      "O'zbekistonda mijozning telefonida eng ko'p ochiladigan ilova — Telegram. Shuning uchun bot ko'pincha saytdan ham tezroq daromad keltiradi: odam hech qayerga o'tmasdan, tanish interfeys ichida buyurtma beradi.",
    includes: [
      "Menyu, tugmalar va bosqichma-bosqich buyurtma stsenariysi",
      "Admin panel — buyurtmalar va foydalanuvchilar ro'yxati",
      "To'lovni bot ichida qabul qilish",
      "Ommaviy xabar yuborish (rassilka)",
      "Sayt yoki CRM bilan bog'lash",
      "Serverga joylashtirish va 24/7 ishlashini ta'minlash",
    ],
    faq: [
      {
        q: "Bot uchun ham server kerakmi?",
        a: "Ha, bot doimiy ishlashi uchun server kerak. Oddiy bot uchun oyiga 50–150 ming so'mlik VPS yetarli.",
      },
      {
        q: "Botni saytga ulash mumkinmi?",
        a: "Albatta. Ko'p mijozlarimizda buyurtma saytdan tushadi, bildirishnoma esa botga keladi — yoki teskarisi.",
      },
    ],
  },
  {
    key: "crm",
    slug: "crm-qiladigan-programmist",
    title: "CRM yozadigan programmist",
    short: "CRM tizimi",
    tagline: "Mijozlar, sotuvlar va xodimlar nazorati bitta oynada.",
    price: "12 mln so'mdan",
    term: "30–90 kun",
    icon: "crm",
    metaTitle: "CRM qiladigan programmist — biznes uchun CRM tizim yozdirish",
    metaDescription:
      "CRM qiladigan programmist kerakmi? Mijozlar bazasi, sotuv voronkasi, hisobotlar va rollar bilan individual CRM 12 mln so'mdan.",
    keywords: [
      "crm qiladigan programmist",
      "crm tizim yozdirish",
      "разработка crm",
      "biznes uchun dastur",
    ],
    intro:
      "Excel fayllar ko'payib ketganda, xodimlar «men aytgandim» deb bahslashganda va oy oxirida haqiqiy raqamni hech kim bilmaganda — CRM vaqti keldi. Biz tayyor CRM'ni sotmaymiz, aynan sizning jarayoningiz uchun tizim yozamiz.",
    includes: [
      "Mijozlar bazasi va aloqa tarixi",
      "Sotuv voronkasi (kanban) va vazifalar",
      "Rollar va ruxsatlar: direktor, menejer, omborchi",
      "Hisobotlar va dashboard",
      "Telegram/SMS bildirishnomalari",
      "Sayt, bot va telefoniya bilan integratsiya",
      "Xodimlarni o'qitish va qo'llanma",
    ],
    faq: [
      {
        q: "Tayyor CRM (Bitrix24, amoCRM) o'rniga nega individual?",
        a: "Tayyor CRM tez ishga tushadi, lekin jarayoningizni o'ziga moslashtirishga majbur qiladi va har oy abonent to'lovi oladi. Individual CRM qimmatroq boshlanadi, lekin 2–3 yildan keyin arzonroq tushadi va aynan sizning ish tartibingizga mos keladi.",
      },
      {
        q: "Mavjud bazani ko'chirish mumkinmi?",
        a: "Ha, Excel, Google Sheets yoki boshqa CRM'dan ma'lumotlarni ko'chirib beramiz.",
      },
    ],
  },
  {
    key: "mobile",
    slug: "mobil-ilova-qiladigan-programmist",
    title: "Mobil ilova dasturchisi",
    short: "Mobil ilova",
    tagline: "Android va iOS uchun bitta kodda ishlaydigan ilova.",
    price: "20 mln so'mdan",
    term: "45–120 kun",
    icon: "mobile",
    metaTitle: "Mobil ilova qiladigan programmist — Android va iOS ilova",
    metaDescription:
      "Mobil ilova qiladigan dasturchi kerakmi? Android va iOS uchun ilova 20 mln so'mdan. Play Market va App Store'ga joylashtirish bilan.",
    keywords: [
      "mobil ilova dasturchisi",
      "mobil ilova yaratish",
      "android dasturchi",
      "разработка мобильных приложений",
    ],
    intro:
      "Mobil ilova — doimiy mijozlari bor biznes uchun. Agar odam sizdan oyiga bir necha marta xarid qilsa yoki xizmatingizdan muntazam foydalansa, ilova sotuvni sezilarli oshiradi. Bir martalik xarid uchun esa ko'pincha sayt yoki bot yetarli — buni ochiq aytamiz.",
    includes: [
      "Android va iOS uchun bitta kod bazasi (React Native / Flutter)",
      "UI/UX dizayn va prototip",
      "Push-bildirishnomalar",
      "Ilova ichida to'lov",
      "Backend API va admin panel",
      "Play Market va App Store'ga joylashtirish",
    ],
    faq: [
      {
        q: "Menga ilova kerakmi yoki sayt yetarlimi?",
        a: "Agar mijoz sizga oyiga 2–3 martadan kam murojaat qilsa — mobil versiyasi yaxshi sayt yetarli. Ilova takroriy foydalanish, push-bildirishnoma va offline rejim kerak bo'lganda o'zini oqlaydi.",
      },
      {
        q: "Ikkala platforma ham bir narxdami?",
        a: "Biz React Native/Flutter ishlatamiz — bitta kod ikkala platformada ishlaydi. Shuning uchun iOS qo'shilishi narxni ikki barobar emas, taxminan 20–30% oshiradi.",
      },
    ],
  },
];

const ru: Service[] = [
  {
    key: "site",
    slug: "programmist-dlya-sozdaniya-sayta",
    title: "Программист для создания сайта",
    short: "Корпоративный сайт",
    tagline: "Надёжный и быстрый сайт, который находят в Google.",
    price: "от 3 млн сум",
    term: "7–20 дней",
    icon: "globe",
    metaTitle: "Программист для создания сайта — цена и сроки разработки",
    metaDescription:
      "Нужен программист, который сделает сайт? Корпоративные сайты, landing page и каталоги от 3 млн сум за 7–20 дней. Домен, хостинг и SEO включены.",
    keywords: [
      "программист для сайта",
      "создание сайтов Ташкент",
      "разработка сайтов Узбекистан",
      "заказать сайт",
      "веб-программист",
    ],
    intro:
      "Сайт — это офис вашего бизнеса в интернете. Клиент находит вас через Google или ссылку в Instagram, и первые 5 секунд решают: останется он или закроет вкладку. Мы делаем сайт целиком — дизайн, тексты, скорость, мобильная версия и подготовка под поисковые системы — одним пакетом.",
    includes: [
      "Индивидуальный дизайн (не шаблон)",
      "Полная адаптация под телефоны и планшеты",
      "Админ-панель — тексты и фото меняете сами",
      "Базовое SEO: мета-теги, sitemap, оптимизация скорости",
      "Подключение домена и хостинга",
      "Форма заявки с отправкой в Telegram",
      "3 месяца бесплатной технической поддержки",
    ],
    faq: [
      {
        q: "За сколько дней будет готов сайт?",
        a: "Простой landing page — 5–7 дней. Корпоративный сайт — 10–20 дней. Большой каталог или многоязычный сайт — 3–6 недель. Срок также зависит от того, как быстро вы передадите тексты и фотографии.",
      },
      {
        q: "Смогу ли я сам наполнять сайт?",
        a: "Да. К каждому сайту прилагается админ-панель — чтобы добавить новость, изменить цену или заменить фото, обращаться к программисту не нужно.",
      },
      {
        q: "Входят ли домен и хостинг в цену?",
        a: "Домен (.uz) и хостинг на первый год обычно обходятся в 600 тыс. – 1,2 млн сум. Мы оформляем их на ваше имя — сайт остаётся вашей собственностью.",
      },
    ],
  },
  {
    key: "shop",
    slug: "programmist-dlya-internet-magazina",
    title: "Программист для интернет-магазина",
    short: "Интернет-магазин",
    tagline: "Онлайн-продажи: каталог, корзина, оплата и доставка.",
    price: "от 8 млн сум",
    term: "20–45 дней",
    icon: "cart",
    metaTitle: "Программист для интернет-магазина — разработка онлайн-магазина",
    metaDescription:
      "Нужен программист для интернет-магазина? Каталог, корзина, оплата Payme/Click и доставка — интернет-магазин от 8 млн сум.",
    keywords: [
      "программист интернет магазин",
      "создание интернет магазина Ташкент",
      "разработка интернет магазина",
      "интернет магазин под ключ",
    ],
    intro:
      "Интернет-магазин — это не просто список товаров. Это связанная система: корзина, оплата, складские остатки, доставка и управление заказами. Мы строим магазин так, чтобы вы одинаково спокойно обрабатывали и 5, и 500 заказов в день.",
    includes: [
      "Каталог товаров с категориями, фильтрами и поиском",
      "Корзина и оформление заказа в один экран",
      "Подключение Payme, Click, Uzum Bank",
      "Зоны доставки и расчёт стоимости",
      "Учёт остатков и управление заказами",
      "Уведомления о новых заказах в Telegram",
      "SEO для карточек товаров и подготовка к Google Shopping",
    ],
    faq: [
      {
        q: "Можно ли связать магазин с 1С или Excel?",
        a: "Да. Товары и остатки можно импортировать через Excel/CSV или настроить автоматическую синхронизацию с 1С.",
      },
      {
        q: "Сколько занимает подключение Payme и Click?",
        a: "Техническое подключение — 1–3 дня. Но платёжная система запросит у вас юридические документы, и этот процесс обычно занимает 3–10 дней.",
      },
    ],
  },
  {
    key: "bot",
    slug: "programmist-telegram-bot",
    title: "Программист для Telegram-бота",
    short: "Telegram-бот",
    tagline: "Бот, который принимает заказы и отвечает автоматически.",
    price: "от 2 млн сум",
    term: "5–15 дней",
    icon: "bot",
    metaTitle: "Программист для Telegram-бота — цена разработки бота",
    metaDescription:
      "Нужен программист для Telegram-бота? Бот приёма заказов, бот-магазин, бот с подключением к CRM — от 2 млн сум за 5–15 дней.",
    keywords: [
      "программист telegram бот",
      "разработка телеграм бота",
      "заказать telegram бота",
      "telegram бот под ключ",
    ],
    intro:
      "В Узбекистане приложение, которое клиент открывает чаще всего, — это Telegram. Поэтому бот нередко приносит деньги быстрее сайта: человек оформляет заказ, не переходя никуда, в привычном интерфейсе.",
    includes: [
      "Меню, кнопки и пошаговый сценарий заказа",
      "Админ-панель со списком заказов и пользователей",
      "Приём оплаты прямо в боте",
      "Массовая рассылка по базе",
      "Связка с сайтом или CRM",
      "Размещение на сервере и работа 24/7",
    ],
    faq: [
      {
        q: "Нужен ли боту отдельный сервер?",
        a: "Да, для постоянной работы боту нужен сервер. Для простого бота достаточно VPS за 50–150 тыс. сум в месяц.",
      },
      {
        q: "Можно ли связать бота с сайтом?",
        a: "Конечно. У многих наших клиентов заказ приходит с сайта, а уведомление — в бот, или наоборот.",
      },
    ],
  },
  {
    key: "crm",
    slug: "programmist-dlya-razrabotki-crm",
    title: "Программист для разработки CRM",
    short: "CRM-система",
    tagline: "Клиенты, продажи и контроль сотрудников в одном окне.",
    price: "от 12 млн сум",
    term: "30–90 дней",
    icon: "crm",
    metaTitle: "Программист для разработки CRM — CRM-система для бизнеса",
    metaDescription:
      "Нужен программист для CRM? База клиентов, воронка продаж, отчёты и роли — индивидуальная CRM-система от 12 млн сум.",
    keywords: [
      "разработка crm",
      "программист crm",
      "crm под ключ Ташкент",
      "индивидуальная crm система",
    ],
    intro:
      "Когда Excel-файлов становится слишком много, сотрудники спорят «я же говорил», а в конце месяца никто не знает реальных цифр — пришло время CRM. Мы не перепродаём готовую систему, а пишем её под ваш процесс.",
    includes: [
      "База клиентов и история коммуникаций",
      "Воронка продаж (канбан) и задачи",
      "Роли и права: директор, менеджер, кладовщик",
      "Отчёты и дашборд",
      "Уведомления в Telegram/SMS",
      "Интеграция с сайтом, ботом и телефонией",
      "Обучение сотрудников и инструкция",
    ],
    faq: [
      {
        q: "Почему индивидуальная CRM, а не готовая (Bitrix24, amoCRM)?",
        a: "Готовая CRM запускается быстро, но заставляет подстраивать процесс под себя и берёт абонентскую плату каждый месяц. Индивидуальная дороже на старте, но через 2–3 года выходит дешевле и точно соответствует вашему порядку работы.",
      },
      {
        q: "Можно ли перенести существующую базу?",
        a: "Да, переносим данные из Excel, Google Sheets или другой CRM.",
      },
    ],
  },
  {
    key: "mobile",
    slug: "programmist-mobilnyh-prilozheniy",
    title: "Программист мобильных приложений",
    short: "Мобильное приложение",
    tagline: "Одно приложение для Android и iOS на общей кодовой базе.",
    price: "от 20 млн сум",
    term: "45–120 дней",
    icon: "mobile",
    metaTitle: "Программист мобильных приложений — Android и iOS",
    metaDescription:
      "Нужен программист мобильных приложений? Приложение для Android и iOS от 20 млн сум, с публикацией в Play Market и App Store.",
    keywords: [
      "разработка мобильных приложений Ташкент",
      "программист мобильных приложений",
      "заказать мобильное приложение",
      "android разработчик",
    ],
    intro:
      "Мобильное приложение нужно бизнесу с постоянными клиентами. Если человек покупает у вас несколько раз в месяц или регулярно пользуется услугой — приложение заметно поднимет продажи. Для разовой покупки чаще достаточно сайта или бота, и мы говорим об этом честно.",
    includes: [
      "Единая кодовая база для Android и iOS (React Native / Flutter)",
      "UI/UX-дизайн и прототип",
      "Push-уведомления",
      "Оплата внутри приложения",
      "Backend API и админ-панель",
      "Публикация в Play Market и App Store",
    ],
    faq: [
      {
        q: "Мне нужно приложение или хватит сайта?",
        a: "Если клиент обращается к вам реже 2–3 раз в месяц, достаточно сайта с хорошей мобильной версией. Приложение окупается там, где нужны повторные визиты, push-уведомления и офлайн-режим.",
      },
      {
        q: "Обе платформы стоят одинаково?",
        a: "Мы используем React Native/Flutter — один код работает на обеих платформах. Поэтому добавление iOS увеличивает цену не вдвое, а примерно на 20–30%.",
      },
    ],
  },
];

const byLocale: Record<Locale, Service[]> = { uz, ru };

export const getServices = (locale: Locale) => byLocale[locale];

export const getService = (locale: Locale, slug: string) =>
  byLocale[locale].find((s) => s.slug === slug);

/** hreflang uchun: bir xil xizmatning boshqa tildagi slug'i */
export const getServiceByKey = (locale: Locale, key: string) =>
  byLocale[locale].find((s) => s.key === key);
