import type { Locale } from "./i18n";
import { getServiceByKey, type ServiceKey } from "./services";

export const projectIds = ["sayt", "bot", "dokon", "crm", "ilova"] as const;
export const budgetIds = ["3", "5", "10", "20"] as const;

export type CalcProject = (typeof projectIds)[number];
export type CalcBudget = (typeof budgetIds)[number];

const projectLabels: Record<Locale, Record<CalcProject, string>> = {
  uz: {
    sayt: "Sayt",
    bot: "Telegram bot",
    dokon: "Internet do'kon",
    crm: "CRM",
    ilova: "Mobil ilova",
  },
  ru: {
    sayt: "Сайт",
    bot: "Telegram-бот",
    dokon: "Интернет-магазин",
    crm: "CRM",
    ilova: "Мобильное приложение",
  },
};

const budgetLabels: Record<Locale, Record<CalcBudget, string>> = {
  uz: { "3": "3 mln gacha", "5": "5 mln", "10": "10 mln", "20": "20 mln+" },
  ru: { "3": "до 3 млн", "5": "5 млн", "10": "10 млн", "20": "20 млн+" },
};

export const getProjects = (locale: Locale) =>
  projectIds.map((id) => ({ id, label: projectLabels[locale][id] }));

export const getBudgets = (locale: Locale) =>
  budgetIds.map((id) => ({ id, label: budgetLabels[locale][id] }));

export const budgetLabel = (locale: Locale, id: CalcBudget) => budgetLabels[locale][id];

export type CalcResult = {
  role: string;
  note: string;
  term: string;
  team: string;
  /** Tegishli xizmat sahifasiga havola uchun */
  serviceKey: ServiceKey;
  serviceSlug: string;
};

type Raw = Omit<CalcResult, "serviceSlug">;

/** Loyiha turi + byudjet → kerakli mutaxassis */
function raw(locale: Locale, project: CalcProject, budget: CalcBudget): Raw {
  const b = Number(budget);
  const ru = locale === "ru";

  if (project === "sayt") {
    if (b <= 3)
      return ru
        ? {
            role: "Вам нужен frontend-программист",
            note: "На этот бюджет получается landing page или сайт-визитка на 1–5 страниц. Один разработчик работает по готовому дизайну.",
            term: "5–10 дней",
            team: "1 человек",
            serviceKey: "site",
          }
        : {
            role: "Sizga frontend programmist kerak",
            note: "Bu budjetga 1–5 sahifali landing page yoki vizitka sayt chiqadi. Bitta dasturchi tayyor dizayn asosida ishlaydi.",
            term: "5–10 kun",
            team: "1 kishi",
            serviceKey: "site",
          };
    return ru
      ? {
          role: "Вам нужен Full Stack программист",
          note: "Корпоративный сайт с админкой: дизайн, разработка, SEO и управление контентом силами одного человека или небольшой команды.",
          term: "2–4 недели",
          team: "1–2 человека",
          serviceKey: "site",
        }
      : {
          role: "Sizga Full Stack programmist kerak",
          note: "Admin panelli korporativ sayt: dizayn, dasturlash, SEO va kontent boshqaruvi bitta odam yoki kichik jamoa tomonidan.",
          term: "2–4 hafta",
          team: "1–2 kishi",
          serviceKey: "site",
        };
  }

  if (project === "bot") {
    if (b <= 5)
      return ru
        ? {
            role: "Вам нужен backend-программист",
            note: "Для бота, который принимает заказы или отвечает на вопросы, достаточно одного backend-разработчика.",
            term: "5–12 дней",
            team: "1 человек",
            serviceKey: "bot",
          }
        : {
            role: "Sizga backend programmist kerak",
            note: "Buyurtma qabul qiladigan yoki savolga javob beradigan bot uchun bitta backend dasturchi yetarli.",
            term: "5–12 kun",
            team: "1 kishi",
            serviceKey: "bot",
          };
    return ru
      ? {
          role: "Вам нужен Full Stack программист",
          note: "Бот с админкой, оплатой и подключением к CRM — нужны и backend, и веб-панель.",
          term: "2–4 недели",
          team: "1–2 человека",
          serviceKey: "bot",
        }
      : {
          role: "Sizga Full Stack programmist kerak",
          note: "Admin panelli, to'lovli va CRM'ga ulangan bot — backend va web panel birga kerak bo'ladi.",
          term: "2–4 hafta",
          team: "1–2 kishi",
          serviceKey: "bot",
        };
  }

  if (project === "dokon") {
    if (b <= 5)
      return ru
        ? {
            role: "Вам нужен специалист по готовой платформе",
            note: "На такой бюджет писать магазин с нуля не стоит. Верное решение — настроить готовую платформу (например, WordPress/WooCommerce) и подключить оплату.",
            term: "1–3 недели",
            team: "1 человек",
            serviceKey: "shop",
          }
        : {
            role: "Sizga tayyor platforma ustasi kerak",
            note: "Bu budjetda noldan do'kon yozish tavsiya etilmaydi. To'g'ri yechim — tayyor platformani (masalan, WordPress/WooCommerce) sozlab, to'lovni ulash.",
            term: "1–3 hafta",
            team: "1 kishi",
            serviceKey: "shop",
          };
    return ru
      ? {
          role: "Вам нужен Full Stack программист",
          note: "Каталог, корзина, оплата Payme/Click и управление заказами — frontend и backend работают вместе.",
          term: "3–8 недель",
          team: "2–3 человека",
          serviceKey: "shop",
        }
      : {
          role: "Sizga Full Stack programmist kerak",
          note: "Katalog, savat, Payme/Click to'lovi va buyurtmalar boshqaruvi — frontend va backend birga ishlaydi.",
          term: "3–8 hafta",
          team: "2–3 kishi",
          serviceKey: "shop",
        };
  }

  if (project === "crm") {
    if (b <= 10)
      return ru
        ? {
            role: "Вам нужен backend-программист",
            note: "На этот бюджет получается первая версия CRM (MVP): база клиентов, задачи и простые отчёты. Дальше система расширяется поэтапно.",
            term: "3–6 недель",
            team: "1–2 человека",
            serviceKey: "crm",
          }
        : {
            role: "Sizga backend programmist kerak",
            note: "Bu budjetga CRM'ning birinchi bosqichi (MVP) chiqadi: mijozlar bazasi, vazifalar va oddiy hisobot. Keyin bosqichma-bosqich kengaytiriladi.",
            term: "3–6 hafta",
            team: "1–2 kishi",
            serviceKey: "crm",
          };
    return ru
      ? {
          role: "Вам нужна Full Stack команда",
          note: "Полноценная CRM: роли, воронка, интеграции и отчёты. Здесь подключаются также аналитик и тестировщик.",
          term: "2–4 месяца",
          team: "3–5 человек",
          serviceKey: "crm",
        }
      : {
          role: "Sizga Full Stack jamoa kerak",
          note: "To'liq CRM: rollar, voronka, integratsiyalar va hisobotlar. Bu yerda tahlilchi va tester ham qatnashadi.",
          term: "2–4 oy",
          team: "3–5 kishi",
          serviceKey: "crm",
        };
  }

  // ilova
  if (b <= 10)
    return ru
      ? {
          role: "Вам нужен мобильный разработчик (MVP)",
          note: "На этот бюджет получается первая версия приложения — 4–6 основных экранов. Или альтернатива: адаптированное под мобильные веб-приложение (PWA), оно заметно дешевле.",
          term: "4–8 недель",
          team: "1–2 человека",
          serviceKey: "mobile",
        }
      : {
          role: "Sizga mobil dasturchi (MVP) kerak",
          note: "Bu budjetga ilovaning birinchi versiyasi chiqadi — 4–6 ta asosiy ekran. Yoki muqobil: mobilga moslashgan web-ilova (PWA), u ancha arzon tushadi.",
          term: "4–8 hafta",
          team: "1–2 kishi",
          serviceKey: "mobile",
        };
  return ru
    ? {
        role: "Вам нужны мобильный разработчик и backend",
        note: "Полноценное приложение для Android и iOS: дизайн, мобильная часть, серверный API и публикация в сторах.",
        term: "2–4 месяца",
        team: "3–4 человека",
        serviceKey: "mobile",
      }
    : {
        role: "Sizga mobil dasturchi + backend kerak",
        note: "Android va iOS uchun to'liq ilova: dizayn, mobil qism, server API va do'konlarga joylashtirish.",
        term: "2–4 oy",
        team: "3–4 kishi",
        serviceKey: "mobile",
      };
}

export function calcResult(
  locale: Locale,
  project: CalcProject,
  budget: CalcBudget,
): CalcResult {
  const r = raw(locale, project, budget);
  return { ...r, serviceSlug: getServiceByKey(locale, r.serviceKey)?.slug ?? "" };
}
