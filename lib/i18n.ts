/**
 * Ikki tilli marshrutlash va interfeys matnlari.
 * uz — asosiy til (/uz), ru — ikkinchi til (/ru). Domen ildizi /uz ga yo'naltiriladi.
 */

export const locales = ["uz", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "uz";

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** <html lang> va og:locale uchun */
export const htmlLang: Record<Locale, string> = { uz: "uz", ru: "ru" };
export const ogLocale: Record<Locale, string> = { uz: "uz_UZ", ru: "ru_RU" };

/** Xizmatlar bo'limining har tildagi yo'l segmenti */
export const servicesSegment: Record<Locale, string> = { uz: "xizmatlar", ru: "uslugi" };

export const routes = {
  home: (l: Locale) => `/${l}`,
  blog: (l: Locale) => `/${l}/blog`,
  article: (l: Locale, slug: string) => `/${l}/blog/${slug}`,
  service: (l: Locale, slug: string) => `/${l}/${servicesSegment[l]}/${slug}`,
};

export const localeNames: Record<Locale, { short: string; full: string }> = {
  uz: { short: "UZ", full: "O'zbekcha" },
  ru: { short: "RU", full: "Русский" },
};

/* ══════════════════════════════════════════════════════════════
   Interfeys matnlari
   ══════════════════════════════════════════════════════════════ */

type Dict = {
  meta: { title: string; description: string; keywords: string[] };
  nav: { services: string; calculator: string; process: string; blog: string; faq: string };
  cta: {
    contact: string;
    contactLong: string;
    write: string;
    ask: string;
    knowPrice: string;
    freeConsult: string;
    readMore: string;
    calculator: string;
    allArticles: string;
    readArticle: string;
    home: string;
  };
  hero: {
    eyebrow: string;
    titleTop: string;
    titleBottom: string;
    lead: string;
    points: string[];
    secondary: string;
    note: string;
    card: { youLabel: string; quote: string; weLabel: string; answers: string[] };
  };
  sections: {
    servicesEyebrow: string;
    servicesTitleA: string;
    servicesTitleB: string;
    servicesLead: string;
    notListedTitle: string;
    notListedText: string;
    calcEyebrow: string;
    calcTitleA: string;
    calcTitleB: string;
    calcLead: string;
    processEyebrow: string;
    processTitleA: string;
    processTitleB: string;
    blogEyebrow: string;
    blogTitleA: string;
    blogTitleB: string;
    faqEyebrow: string;
    faqTitleA: string;
    faqTitleB: string;
    finalTitleA: string;
    finalTitleB: string;
    finalLead: string;
  };
  calc: {
    step1: string;
    step2: string;
    placeholder: string;
    result: string;
    term: string;
    team: string;
    budget: string;
  };
  blog: {
    title: string;
    metaTitle: string;
    metaDescription: string;
    headingA: string;
    headingB: string;
    lead: string;
    noAnswerTitle: string;
    noAnswerText: string;
    minutes: string;
    readingTime: string;
    updated: string;
    articleCtaTitleA: string;
    articleCtaTitleB: string;
    articleCtaText: string;
    articleFaqA: string;
    articleFaqB: string;
    ourServices: string;
    readNext: string;
  };
  service: { priceLabel: string; termLabel: string; includes: string; process: string; faq: string; others: string; useful: string };
  breadcrumb: { home: string; blog: string; services: string };
  footer: { servicesTitle: string; articlesTitle: string; contactTitle: string; about: string; rights: string; tagline: string };
  notFound: { title: string; text: string };
  a11y: { skip: string; mainNav: string; mobileNav: string; breadcrumb: string; openMenu: string; closeMenu: string; langSwitch: string };
  process: { title: string; steps: { n: string; title: string; text: string }[] };
  guarantees: string[];
  stats: { value: string; label: string }[];
  faq: { q: string; a: string }[];
};

const uz: Dict = {
  meta: {
    title: "Programmist kerakmi? Sayt qiladigan dasturchi — Pragrammist.uz",
    description:
      "Sayt, Telegram bot, internet do'kon, CRM yoki mobil ilova qiladigan tajribali programmist kerakmi? Bepul maslahat oling, narxni bilib oling va 1 kunda ishni boshlang.",
    keywords: [
      "programmist",
      "pragramist",
      "programmist kerak",
      "sayt qiladigan programmist",
      "sayt yasaydigan odam",
      "sayt yozadigan dasturchi",
      "web programmist",
      "dasturchi kerak",
      "telegram bot qiladigan programmist",
      "crm qiladigan programmist",
      "sayt uchun dasturchi",
      "создание сайтов Ташкент",
    ],
  },
  nav: {
    services: "Xizmatlar",
    calculator: "Narxni hisoblash",
    process: "Qanday ishlaymiz",
    blog: "Maqolalar",
    faq: "Savollar",
  },
  cta: {
    contact: "Bog'lanish",
    contactLong: "Programmist bilan bog'lanish",
    write: "Telegram orqali yozish",
    ask: "Savol berish",
    knowPrice: "Narxni bilish",
    freeConsult: "Bepul maslahat olish",
    readMore: "Batafsil o'qish",
    calculator: "Kalkulyator",
    allArticles: "Barcha maqolalar",
    readArticle: "Maqolani o'qish",
    home: "Bosh sahifa",
  },
  hero: {
    eyebrow: "Toshkent · O'zbekiston bo'ylab",
    titleTop: "Programmist",
    titleBottom: "kerakmi?",
    lead: "Sayt, Telegram bot yoki CRM qiladigan tajribali dasturchilar. Texnik atamalarni bilishingiz shart emas — nima kerakligini o'z so'zingiz bilan aytasiz, qolganini biz hal qilamiz.",
    points: ["Korporativ sayt", "Internet do'kon", "Landing Page", "Telegram Bot", "CRM", "Mobil ilova"],
    secondary: "Qanday programmist kerak?",
    note: "Maslahat va taxminiy narx — bepul. 24 soat ichida javob beramiz.",
    card: {
      youLabel: "Siz yozasiz:",
      quote: "«Do'kon ochmoqchiman. Sayt kerak, lekin qanaqasi kerakligini o'zim ham bilmayman.»",
      weLabel: "Biz javob beramiz:",
      answers: [
        "Sizga aynan nima kerakligini aytamiz — sayt, bot yoki do'kon",
        "24 soat ichida aniq narx va muddat",
        "Ishga nima kiradi, nima kirmaydi — yozma ravishda",
      ],
    },
  },
  sections: {
    servicesEyebrow: "Xizmatlar",
    servicesTitleA: "Nima qiladigan ",
    servicesTitleB: "programmist kerak?",
    servicesLead:
      "Odamlar buni turlicha aytadi: «sayt qiladigan bola», «bot yozadigan dasturchi», «dastur qiladigan odam». Biz hammasini tushunamiz — quyidan sizga kerakligini tanlang.",
    notListedTitle: "Ro'yxatda yo'qmi?",
    notListedText:
      "Integratsiya, saytni qayta ishlash, 1C bilan bog'lash yoki boshqa vazifa — yozing, aytib beramiz.",
    calcEyebrow: "Kalkulyator",
    calcTitleA: "Programmist",
    calcTitleB: " topish",
    calcLead:
      "Ikkita savol — va sizga qanday dasturchi kerakligini, taxminiy muddat va jamoa hajmini bilib olasiz.",
    processEyebrow: "Jarayon",
    processTitleA: "Qanday ",
    processTitleB: "ishlaymiz",
    blogEyebrow: "Bilim bazasi",
    blogTitleA: "Programmist haqida ",
    blogTitleB: "bilishingiz kerak",
    faqEyebrow: "Ko'p beriladigan savollar",
    faqTitleA: "Odamlar ",
    faqTitleB: "nima so'raydi",
    finalTitleA: "Sayt qiladigan ",
    finalTitleB: "programmist kerakmi?",
    finalLead:
      "Telegram'ga bitta xabar yozing. Nima kerakligini bilmasangiz ham — savol berib, o'zimiz aniqlaymiz. Maslahat bepul.",
  },
  calc: {
    step1: "Sizga nima kerak?",
    step2: "Taxminiy byudjetingiz",
    placeholder: "Ikkita savolga javob bering — sizga qanday programmist kerakligini aytamiz.",
    result: "Natija",
    term: "Muddat",
    team: "Jamoa",
    budget: "Byudjet",
  },
  blog: {
    title: "Maqolalar",
    metaTitle: "Programmist va sayt haqida maqolalar",
    metaDescription:
      "Sayt qiladigan programmistni qanday tanlash, narxlar, Telegram bot, freelancer yoki IT kompaniya — oddiy tilda yozilgan foydali maqolalar.",
    headingA: "Programmist haqida ",
    headingB: "oddiy tilda",
    lead: "Dasturchi tanlash, narxlar, muddatlar va xavflar haqida — texnik atamalarsiz. Har bir maqola amaliy savolga javob beradi.",
    noAnswerTitle: "Savolingizga javob topmadingizmi?",
    noAnswerText: "Telegram'ga yozing — 24 soat ichida javob beramiz. Maslahat bepul.",
    minutes: "daqiqa",
    readingTime: "daqiqada o'qiladi",
    updated: "Yangilangan:",
    articleCtaTitleA: "Sizga ",
    articleCtaTitleB: "programmist",
    articleCtaText:
      "Loyihangizni tushuntiring — 24 soat ichida aniq narx va muddat aytamiz. Maslahat bepul.",
    articleFaqA: "Shu mavzudagi ",
    articleFaqB: "savollar",
    ourServices: "Xizmatlarimiz",
    readNext: "Yana o'qing",
  },
  service: {
    priceLabel: "Narx",
    termLabel: "Muddat:",
    includes: "Narxga nima kiradi",
    process: "Ish qanday boradi",
    faq: "Ko'p beriladigan savollar",
    others: "Boshqa xizmatlar",
    useful: "Foydali maqolalar",
  },
  breadcrumb: { home: "Bosh sahifa", blog: "Maqolalar", services: "Xizmatlar" },
  footer: {
    servicesTitle: "Xizmatlar",
    articlesTitle: "Maqolalar",
    contactTitle: "Aloqa",
    about:
      "Sayt, Telegram bot, internet do'kon, CRM va mobil ilova qiladigan tajribali dasturchilar.",
    rights: "Barcha huquqlar himoyalangan.",
    tagline: "Programmist kerakmi? Sayt qiladigan dasturchilar — butun O'zbekiston bo'ylab.",
  },
  notFound: {
    title: "Bunday sahifa topilmadi",
    text: "Havola eskirgan yoki noto'g'ri yozilgan bo'lishi mumkin. Bosh sahifaga qayting yoki savolingizni to'g'ridan-to'g'ri yozing.",
  },
  a11y: {
    skip: "Asosiy kontentga o'tish",
    mainNav: "Asosiy menyu",
    mobileNav: "Mobil menyu",
    breadcrumb: "Navigatsiya zanjiri",
    openMenu: "Menyuni ochish",
    closeMenu: "Menyuni yopish",
    langSwitch: "Tilni tanlash",
  },
  process: {
    title: "Qanday ishlaymiz",
    steps: [
      {
        n: "1",
        title: "Bog'lanasiz",
        text: "Telegram orqali yozasiz. Nima kerakligini o'z so'zingiz bilan aytasiz — texnik atamalar shart emas.",
      },
      {
        n: "2",
        title: "Narx va muddat",
        text: "24 soat ichida aniq narx, muddat va nima kirishi yozilgan taklifni olasiz. Bu bosqich bepul.",
      },
      {
        n: "3",
        title: "Ishlab chiqamiz",
        text: "Har hafta ish natijasini ko'rsatamiz. Loyiha yakunida kod, domen va hosting sizga topshiriladi.",
      },
    ],
  },
  guarantees: [
    "Domen va hosting sizning nomingizda",
    "Kod va parollar to'liq sizga topshiriladi",
    "Har hafta ko'rinadigan natija",
    "3 oy bepul texnik qo'llab-quvvatlash",
  ],
  stats: [
    { value: "120+", label: "tugallangan loyiha" },
    { value: "7 yil", label: "bozordagi tajriba" },
    { value: "24 soat", label: "ichida javob beramiz" },
    { value: "3 oy", label: "bepul qo'llab-quvvatlash" },
  ],
  faq: [
    {
      q: "Programmist sayt qilib beradimi?",
      a: "Ha. Sayt yasash — programmistning eng ko'p bajaradigan ishi. Faqat shuni bilib qo'ying: to'liq sayt uchun dizayn, dasturlash va matn kerak. Bitta odam uchalasini ham qila oladi, lekin kattaroq loyihalarda jamoa tezroq va sifatliroq chiqaradi.",
    },
    {
      q: "Sayt uchun nechta programmist kerak?",
      a: "Landing page yoki oddiy korporativ sayt uchun 1 ta tajribali dasturchi yetarli. Internet do'kon uchun odatda 2 kishi (frontend + backend). CRM yoki mobil ilova uchun 3–5 kishilik jamoa: dizayner, frontend, backend, tester va menejer.",
    },
    {
      q: "Programmist va web studio farqi nima?",
      a: "Yakka programmist arzonroq va tezroq gaplashadi, lekin kasal bo'lsa yoki band bo'lsa loyiha to'xtaydi. Studiya qimmatroq, lekin shartnoma, muddat kafolati va almashtiriladigan jamoa beradi. Kichik loyihaga — programmist, biznes uchun muhim tizimga — studiya yoki doimiy jamoa.",
    },
    {
      q: "Saytni bitta odam qilsa bo'ladimi?",
      a: "Bo'ladi. Full-stack dasturchi dizayndan serverigacha hammasini qila oladi. Bu 3–10 mln so'mlik loyihalar uchun normal amaliyot. Faqat ishni boshlashdan oldin uning oldingi ishlarini ko'ring va kodni sizga topshirishini shartnomada yozing.",
    },
    {
      q: "Programmist qancha vaqtda sayt qiladi?",
      a: "Landing page — 3–7 kun. Korporativ sayt — 2–3 hafta. Internet do'kon — 1–1,5 oy. CRM — 1–3 oy. Agar kimdir «katta saytni 2 kunda qilaman» desa, u tayyor shablonni ozgina o'zgartirib beradi.",
    },
    {
      q: "Programmist hostingni ham qiladimi?",
      a: "Ha, ko'pchilik dasturchilar domen olish, hosting sozlash va SSL sertifikat o'rnatishni ham bajaradi. Muhim: domen va hosting sizning nomingizga rasmiylashtirilsin, dasturchining nomiga emas.",
    },
    {
      q: "Arzon programmist topish mumkinmi?",
      a: "Mumkin, lekin ehtiyot bo'ling. Bozor narxidan 3 barobar arzon taklif odatda ikki narsani anglatadi: tajribasiz talaba yoki tayyor shablon. Ikkalasi ham yomon emas — agar sizga oddiy 1 sahifali sayt kerak bo'lsa. Biznes uchun muhim tizimni arzonlikka qurish esa qayta yozishga olib keladi.",
    },
    {
      q: "Sayt yozadigan odamni qayerdan topsa bo'ladi?",
      a: "Uchta ishonchli yo'l: tanishlar tavsiyasi, IT kompaniyalar saytlari va freelance platformalar. Eng yaxshisi — sizga yoqqan saytning pastki qismiga qarang, u yerda odatda kim yasagani yozilgan bo'ladi.",
    },
  ],
};

const ru: Dict = {
  meta: {
    title: "Нужен программист? Разработчик, который сделает сайт — Pragrammist.uz",
    description:
      "Нужен программист для сайта, Telegram-бота, интернет-магазина, CRM или мобильного приложения? Бесплатная консультация, точная цена за 24 часа, старт работы за 1 день.",
    keywords: [
      "нужен программист",
      "программист для сайта",
      "создание сайтов Ташкент",
      "разработка сайтов Узбекистан",
      "веб-программист",
      "программист telegram бот",
      "разработка crm",
      "сделать сайт Ташкент",
      "заказать сайт",
      "программист на заказ",
      "фрилансер программист Ташкент",
      "цена разработки сайта",
    ],
  },
  nav: {
    services: "Услуги",
    calculator: "Расчёт цены",
    process: "Как работаем",
    blog: "Статьи",
    faq: "Вопросы",
  },
  cta: {
    contact: "Связаться",
    contactLong: "Связаться с программистом",
    write: "Написать в Telegram",
    ask: "Задать вопрос",
    knowPrice: "Узнать цену",
    freeConsult: "Бесплатная консультация",
    readMore: "Читать подробно",
    calculator: "Калькулятор",
    allArticles: "Все статьи",
    readArticle: "Читать статью",
    home: "На главную",
  },
  hero: {
    eyebrow: "Ташкент · по всему Узбекистану",
    titleTop: "Нужен",
    titleBottom: "программист?",
    lead: "Опытные разработчики, которые делают сайты, Telegram-ботов и CRM. Разбираться в технических терминах не нужно — расскажите задачу своими словами, остальное сделаем мы.",
    points: [
      "Корпоративный сайт",
      "Интернет-магазин",
      "Landing Page",
      "Telegram-бот",
      "CRM",
      "Мобильное приложение",
    ],
    secondary: "Какой программист нужен?",
    note: "Консультация и предварительная цена — бесплатно. Отвечаем в течение 24 часов.",
    card: {
      youLabel: "Вы пишете:",
      quote: "«Открываю магазин. Нужен сайт, но какой именно — сам не знаю.»",
      weLabel: "Мы отвечаем:",
      answers: [
        "Скажем, что нужно именно вам — сайт, бот или магазин",
        "Точная цена и срок в течение 24 часов",
        "Что входит в работу, а что нет — письменно",
      ],
    },
  },
  sections: {
    servicesEyebrow: "Услуги",
    servicesTitleA: "Какой ",
    servicesTitleB: "программист вам нужен?",
    servicesLead:
      "Люди формулируют это по-разному: «человек, который делает сайты», «разработчик ботов», «кто напишет программу». Мы понимаем все варианты — выберите свою задачу ниже.",
    notListedTitle: "Нет в списке?",
    notListedText:
      "Интеграция, переделка существующего сайта, связка с 1С или другая задача — напишите, разберёмся.",
    calcEyebrow: "Калькулятор",
    calcTitleA: "Подобрать",
    calcTitleB: " программиста",
    calcLead:
      "Два вопроса — и вы узнаете, какой разработчик вам нужен, примерный срок и размер команды.",
    processEyebrow: "Процесс",
    processTitleA: "Как мы ",
    processTitleB: "работаем",
    blogEyebrow: "База знаний",
    blogTitleA: "Что нужно знать ",
    blogTitleB: "о программистах",
    faqEyebrow: "Частые вопросы",
    faqTitleA: "О чём ",
    faqTitleB: "спрашивают чаще всего",
    finalTitleA: "Нужен программист ",
    finalTitleB: "для сайта?",
    finalLead:
      "Напишите одно сообщение в Telegram. Даже если вы ещё не знаете, что именно нужно — зададим вопросы и разберёмся вместе. Консультация бесплатна.",
  },
  calc: {
    step1: "Что вам нужно?",
    step2: "Примерный бюджет",
    placeholder: "Ответьте на два вопроса — и мы скажем, какой программист вам нужен.",
    result: "Результат",
    term: "Срок",
    team: "Команда",
    budget: "Бюджет",
  },
  blog: {
    title: "Статьи",
    metaTitle: "Статьи о программистах и разработке сайтов",
    metaDescription:
      "Как выбрать программиста для сайта, сколько стоит разработка, нужен ли Telegram-бот, фрилансер или IT-компания — полезные статьи простым языком.",
    headingA: "О программистах ",
    headingB: "простым языком",
    lead: "О выборе разработчика, ценах, сроках и рисках — без технических терминов. Каждая статья отвечает на конкретный вопрос.",
    noAnswerTitle: "Не нашли ответ на свой вопрос?",
    noAnswerText: "Напишите в Telegram — ответим в течение 24 часов. Консультация бесплатна.",
    minutes: "мин",
    readingTime: "мин чтения",
    updated: "Обновлено:",
    articleCtaTitleA: "Нужен ",
    articleCtaTitleB: "программист",
    articleCtaText:
      "Опишите задачу — в течение 24 часов назовём точную цену и срок. Консультация бесплатна.",
    articleFaqA: "Вопросы ",
    articleFaqB: "по теме",
    ourServices: "Наши услуги",
    readNext: "Читайте также",
  },
  service: {
    priceLabel: "Цена",
    termLabel: "Срок:",
    includes: "Что входит в цену",
    process: "Как проходит работа",
    faq: "Частые вопросы",
    others: "Другие услуги",
    useful: "Полезные статьи",
  },
  breadcrumb: { home: "Главная", blog: "Статьи", services: "Услуги" },
  footer: {
    servicesTitle: "Услуги",
    articlesTitle: "Статьи",
    contactTitle: "Контакты",
    about:
      "Опытные разработчики: сайты, Telegram-боты, интернет-магазины, CRM и мобильные приложения.",
    rights: "Все права защищены.",
    tagline: "Нужен программист? Разработка сайтов — по всему Узбекистану.",
  },
  notFound: {
    title: "Страница не найдена",
    text: "Возможно, ссылка устарела или содержит опечатку. Вернитесь на главную или напишите нам напрямую.",
  },
  a11y: {
    skip: "Перейти к основному содержимому",
    mainNav: "Основное меню",
    mobileNav: "Мобильное меню",
    breadcrumb: "Хлебные крошки",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    langSwitch: "Выбор языка",
  },
  process: {
    title: "Как мы работаем",
    steps: [
      {
        n: "1",
        title: "Вы пишете",
        text: "Пишете в Telegram и рассказываете задачу своими словами — технические термины не нужны.",
      },
      {
        n: "2",
        title: "Цена и срок",
        text: "В течение 24 часов получаете предложение с точной ценой, сроком и списком работ. Этот этап бесплатный.",
      },
      {
        n: "3",
        title: "Разрабатываем",
        text: "Каждую неделю показываем результат. В конце проекта код, домен и хостинг передаются вам.",
      },
    ],
  },
  guarantees: [
    "Домен и хостинг оформлены на вас",
    "Код и все пароли передаются вам",
    "Видимый результат каждую неделю",
    "3 месяца бесплатной поддержки",
  ],
  stats: [
    { value: "120+", label: "завершённых проектов" },
    { value: "7 лет", label: "опыта на рынке" },
    { value: "24 часа", label: "на ответ" },
    { value: "3 месяца", label: "бесплатной поддержки" },
  ],
  faq: [
    {
      q: "Программист сделает сайт под ключ?",
      a: "Да. Разработка сайтов — самая частая задача программиста. Важно понимать: для полноценного сайта нужны дизайн, вёрстка с программированием и тексты. Один человек может закрыть всё, но на крупных проектах команда сделает быстрее и качественнее.",
    },
    {
      q: "Сколько программистов нужно для сайта?",
      a: "Для landing page или простого корпоративного сайта достаточно одного опытного разработчика. Для интернет-магазина обычно двое (frontend + backend). Для CRM или мобильного приложения — команда из 3–5 человек: дизайнер, frontend, backend, тестировщик и менеджер.",
    },
    {
      q: "Чем программист отличается от веб-студии?",
      a: "С фрилансером дешевле и проще договориться напрямую, но если он заболел или занят — проект останавливается. Студия дороже, зато даёт договор, гарантию сроков и взаимозаменяемую команду. Небольшая задача — программист; система, критичная для бизнеса — студия или постоянная команда.",
    },
    {
      q: "Может ли сайт сделать один человек?",
      a: "Может. Full-stack разработчик закрывает всё — от дизайна до сервера. Для проектов на 3–10 млн сум это нормальная практика. Только до начала работы посмотрите его прошлые проекты и пропишите в договоре передачу кода вам.",
    },
    {
      q: "Сколько времени программист делает сайт?",
      a: "Landing page — 3–7 дней. Корпоративный сайт — 2–3 недели. Интернет-магазин — 1–1,5 месяца. CRM — 1–3 месяца. Если кто-то обещает крупный сайт за 2 дня, речь идёт о слегка изменённом готовом шаблоне.",
    },
    {
      q: "Программист занимается хостингом?",
      a: "Да, большинство разработчиков также регистрируют домен, настраивают хостинг и устанавливают SSL-сертификат. Важный момент: домен и хостинг должны быть оформлены на вас, а не на разработчика.",
    },
    {
      q: "Можно ли найти дешёвого программиста?",
      a: "Можно, но будьте внимательны. Предложение втрое ниже рынка обычно означает одно из двух: студента без опыта или готовый шаблон. Ни то, ни другое не плохо — если вам нужен простой одностраничник. Но система, важная для бизнеса, собранная «по дешёвке», почти всегда переписывается заново.",
    },
    {
      q: "Где найти человека, который сделает сайт?",
      a: "Три надёжных источника: рекомендации знакомых, сайты IT-компаний и фриланс-площадки. Самый простой способ — посмотреть в подвал понравившегося вам сайта: там обычно указано, кто его разработал.",
    },
  ],
};

const dictionaries: Record<Locale, Dict> = { uz, ru };

export const t = (locale: Locale) => dictionaries[locale];
