import { locales, type Locale } from "./i18n";

/**
 * hreflang alternates. `paths` — har bir til uchun sahifa yo'li.
 * x-default sifatida o'zbekcha versiya beriladi (asosiy auditoriya).
 */
export function alternatesFor(locale: Locale, paths: Record<Locale, string>) {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = paths[l];
  languages["x-default"] = paths.uz;

  return { canonical: paths[locale], languages };
}
