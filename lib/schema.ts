import type { Article } from "./articles";
import { htmlLang, routes, t, type Locale } from "./i18n";
import type { Service } from "./services";
import { getServices } from "./services";
import { site } from "./site";

const ORG_ID = `${site.url}/#organization`;
const siteId = (l: Locale) => `${site.url}/${l}#website`;

export function organizationSchema(locale: Locale) {
  const d = t(locale);
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: site.name,
    alternateName: ["Pragrammist", "Programmist.uz", "Sayt qiladigan programmist"],
    url: site.url,
    description: d.meta.description,
    telephone: site.phone,
    email: site.email,
    priceRange: "2 000 000 – 150 000 000 UZS",
    foundingDate: String(site.foundingYear),
    address: {
      "@type": "PostalAddress",
      addressLocality: locale === "ru" ? site.cityRu : site.cityUz,
      addressCountry: "UZ",
    },
    areaServed: {
      "@type": "Country",
      name: locale === "ru" ? "Узбекистан" : "O'zbekiston",
    },
    sameAs: [site.telegram],
    knowsLanguage: ["uz", "ru", "en"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: locale === "ru" ? "Услуги разработки" : "Dasturlash xizmatlari",
      itemListElement: getServices(locale).map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          url: `${site.url}${routes.service(locale, s.slug)}`,
        },
      })),
    },
  };
}

export function websiteSchema(locale: Locale) {
  const d = t(locale);
  return {
    "@type": "WebSite",
    "@id": siteId(locale),
    url: `${site.url}${routes.home(locale)}`,
    name: site.name,
    description: d.meta.description,
    inLanguage: htmlLang[locale],
    publisher: { "@id": ORG_ID },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(trail: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.name,
      item: `${site.url}${b.url}`,
    })),
  };
}

export function serviceSchema(locale: Locale, s: Service) {
  const url = `${site.url}${routes.service(locale, s.slug)}`;
  return {
    "@type": "Service",
    name: s.title,
    serviceType: s.short,
    url,
    description: s.metaDescription,
    inLanguage: htmlLang[locale],
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: locale === "ru" ? "Узбекистан" : "O'zbekiston" },
    offers: {
      "@type": "Offer",
      priceCurrency: "UZS",
      description: `${s.price} · ${s.term}`,
      availability: "https://schema.org/InStock",
      url,
    },
  };
}

export function articleSchema(locale: Locale, a: Article) {
  const url = `${site.url}${routes.article(locale, a.slug)}`;
  return {
    "@type": "Article",
    headline: a.h1,
    description: a.description,
    inLanguage: htmlLang[locale],
    datePublished: a.published,
    dateModified: a.updated,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    articleSection: a.category,
    keywords: a.keywords.join(", "),
    image: `${url}/opengraph-image`,
  };
}

/** Bir nechta sxemani bitta @graph ichida chiqarish */
export function graph(...nodes: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
