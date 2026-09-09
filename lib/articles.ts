import { articlesRu } from "./articles.ru";
import { articlesUz } from "./articles.uz";
import type { Locale } from "./i18n";

export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "quote"; text: string }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "callout"; title: string; text: string };

export type ArticleKey = "choose" | "price" | "types" | "bot" | "freelance";

export type Article = {
  /** Tillar orasidagi bog'lovchi identifikator (hreflang uchun) */
  key: ArticleKey;
  /** Har tilda o'z slug'i */
  slug: string;
  title: string;
  h1: string;
  description: string;
  excerpt: string;
  keywords: string[];
  published: string;
  updated: string;
  readMinutes: number;
  category: string;
  blocks: Block[];
  faq: { q: string; a: string }[];
};

const byLocale: Record<Locale, Article[]> = { uz: articlesUz, ru: articlesRu };

export const getArticles = (locale: Locale) => byLocale[locale];

export const getArticle = (locale: Locale, slug: string) =>
  byLocale[locale].find((a) => a.slug === slug);

/** hreflang uchun: bir xil maqolaning boshqa tildagi slug'i */
export const getArticleByKey = (locale: Locale, key: string) =>
  byLocale[locale].find((a) => a.key === key);
