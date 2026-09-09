import type { MetadataRoute } from "next";
import { getArticleByKey, getArticles } from "@/lib/articles";
import { locales, routes, type Locale } from "@/lib/i18n";
import { getServiceByKey, getServices } from "@/lib/services";
import { site } from "@/lib/site";

const abs = (path: string) => `${site.url}${path}`;

/** Har bir URL uchun hreflang alternativlari (Google'ning ko'p tilli sitemap tavsiyasi) */
function languages(paths: Record<Locale, string>) {
  const out: Record<string, string> = {};
  for (const l of locales) out[l] = abs(paths[l]);
  out["x-default"] = abs(paths.uz);
  return out;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  // Bosh sahifalar
  const homePaths = { uz: routes.home("uz"), ru: routes.home("ru") } as Record<Locale, string>;
  for (const l of locales) {
    entries.push({
      url: abs(routes.home(l)),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages: languages(homePaths) },
    });
  }

  // Blog ro'yxati
  const blogPaths = { uz: routes.blog("uz"), ru: routes.blog("ru") } as Record<Locale, string>;
  for (const l of locales) {
    entries.push({
      url: abs(routes.blog(l)),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: { languages: languages(blogPaths) },
    });
  }

  // Xizmat sahifalari
  for (const l of locales) {
    for (const s of getServices(l)) {
      const paths = {} as Record<Locale, string>;
      for (const other of locales) {
        const match = getServiceByKey(other, s.key);
        paths[other] = match ? routes.service(other, match.slug) : routes.home(other);
      }
      entries.push({
        url: abs(routes.service(l, s.slug)),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.9,
        alternates: { languages: languages(paths) },
      });
    }
  }

  // Maqolalar
  for (const l of locales) {
    for (const a of getArticles(l)) {
      const paths = {} as Record<Locale, string>;
      for (const other of locales) {
        const match = getArticleByKey(other, a.key);
        paths[other] = match ? routes.article(other, match.slug) : routes.blog(other);
      }
      entries.push({
        url: abs(routes.article(l, a.slug)),
        lastModified: new Date(a.updated),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: languages(paths) },
      });
    }
  }

  return entries;
}
