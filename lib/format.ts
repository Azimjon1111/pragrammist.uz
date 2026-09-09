import type { Locale } from "./i18n";

const months: Record<Locale, string[]> = {
  uz: [
    "yanvar",
    "fevral",
    "mart",
    "aprel",
    "may",
    "iyun",
    "iyul",
    "avgust",
    "sentabr",
    "oktabr",
    "noyabr",
    "dekabr",
  ],
  ru: [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
  ],
};

/** uz: 8-sentabr 2026 · ru: 8 сентября 2026 */
export function formatDate(locale: Locale, iso: string) {
  const d = new Date(iso);
  const day = d.getUTCDate();
  const month = months[locale][d.getUTCMonth()];
  const year = d.getUTCFullYear();
  return locale === "ru" ? `${day} ${month} ${year}` : `${day}-${month} ${year}`;
}
