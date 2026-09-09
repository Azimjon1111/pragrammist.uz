"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getArticleByKey, getArticles } from "@/lib/articles";
import { locales, localeNames, servicesSegment, type Locale } from "@/lib/i18n";
import { getServiceByKey, getServices } from "@/lib/services";

/**
 * Til almashtirgich. Joriy sahifaning boshqa tildagi ekvivalentiga o'tadi:
 * maqola va xizmat sahifalarida slug ham tarjima qilinadi.
 */
export function LangSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? "";

  return (
    <div
      className="flex items-center gap-0.5 border border-line p-0.5 text-xs"
      role="group"
      aria-label={label}
    >
      {locales.map((l) => (
        <Link
          key={l}
          href={translatePath(pathname, locale, l)}
          hrefLang={l}
          aria-current={l === locale ? "true" : undefined}
          className={`px-2.5 py-1 font-semibold transition-colors ${
            l === locale
              ? "bg-gradient-to-r from-magenta to-violet text-white"
              : "text-tertiary hover:text-white"
          }`}
        >
          {localeNames[l].short}
        </Link>
      ))}
    </div>
  );
}

/** /uz/blog/xxx → /ru/blog/yyy (slug'lar har tilda boshqacha) */
export function translatePath(pathname: string, from: Locale, to: Locale): string {
  if (from === to) return pathname;

  const parts = pathname.split("/").filter(Boolean);
  // parts[0] — joriy til prefiksi
  const rest = parts.slice(1);

  if (rest.length === 0) return `/${to}`;

  if (rest[0] === "blog") {
    if (rest.length === 1) return `/${to}/blog`;
    const current = getArticles(from).find((a) => a.slug === rest[1]);
    const target = current && getArticleByKey(to, current.key);
    return target ? `/${to}/blog/${target.slug}` : `/${to}/blog`;
  }

  if (rest[0] === servicesSegment[from]) {
    const current = getServices(from).find((s) => s.slug === rest[1]);
    const target = current && getServiceByKey(to, current.key);
    return target ? `/${to}/${servicesSegment[to]}/${target.slug}` : `/${to}`;
  }

  return `/${to}`;
}
