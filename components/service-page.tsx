import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticles } from "@/lib/articles";
import { locales, ogLocale, routes, t, type Locale } from "@/lib/i18n";
import { alternatesFor } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, graph, serviceSchema } from "@/lib/schema";
import { getService, getServiceByKey, getServices } from "@/lib/services";
import { contactHref, site } from "@/lib/site";
import { CircuitLines, Eyebrow, GlowField, GridFloor } from "./decor";
import { FaqList } from "./faq-list";
import { ArrowIcon, CheckIcon, ServiceIcon, TelegramIcon } from "./icons";
import { JsonLd } from "./json-ld";

/** Xizmatning har ikkala tildagi manzili — hreflang uchun */
function servicePaths(key: string): Record<Locale, string> {
  const paths = {} as Record<Locale, string>;
  for (const l of locales) {
    const s = getServiceByKey(l, key);
    paths[l] = s ? routes.service(l, s.slug) : routes.home(l);
  }
  return paths;
}

export function serviceMetadata(locale: Locale, slug: string): Metadata {
  const service = getService(locale, slug);
  if (!service) return { title: "404" };

  const url = `${site.url}${routes.service(locale, service.slug)}`;

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: alternatesFor(locale, servicePaths(service.key)),
    openGraph: {
      type: "website",
      url,
      title: service.metaTitle,
      description: service.metaDescription,
      locale: ogLocale[locale],
      siteName: site.name,
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
    },
  };
}

export function ServicePageView({ locale, slug }: { locale: Locale; slug: string }) {
  const service = getService(locale, slug);
  if (!service) notFound();

  const d = t(locale);
  const others = getServices(locale).filter((s) => s.slug !== service.slug);
  const articles = getArticles(locale).slice(0, 3);

  return (
    <>
      <JsonLd
        data={graph(
          serviceSchema(locale, service),
          faqSchema(service.faq),
          breadcrumbSchema([
            { name: d.breadcrumb.home, url: routes.home(locale) },
            { name: d.breadcrumb.services, url: `${routes.home(locale)}#xizmatlar` },
            { name: service.title, url: routes.service(locale, service.slug) },
          ]),
        )}
      />

      {/* Sarlavha */}
      <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
        <GlowField />
        <GridFloor />
        <CircuitLines className="bottom-6 right-0 hidden w-64 rotate-180 text-violet/40 lg:block" />

        <div className="relative mx-auto max-w-6xl px-5">
          <nav aria-label={d.a11y.breadcrumb} className="mb-6 text-xs text-tertiary">
            <Link href={routes.home(locale)} className="transition-colors hover:text-neon-soft">
              {d.breadcrumb.home}
            </Link>
            <span className="mx-2">/</span>
            <Link
              href={`${routes.home(locale)}#xizmatlar`}
              className="transition-colors hover:text-neon-soft"
            >
              {d.breadcrumb.services}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-secondary">{service.short}</span>
          </nav>

          <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="mb-6 inline-grid h-14 w-14 place-items-center border border-line-strong bg-neon-dim text-neon">
                <ServiceIcon name={service.icon} className="h-7 w-7" />
              </span>

              <Eyebrow>{service.short}</Eyebrow>

              <h1 className="text-3xl leading-[1.05] sm:text-5xl">
                <span className="neon-text">{service.title}</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
                {service.intro}
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={contactHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neon clip-corner-sm inline-flex items-center gap-2.5 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white"
                >
                  <TelegramIcon className="h-5 w-5" />
                  {d.cta.knowPrice}
                </a>
                <Link
                  href={`${routes.home(locale)}#kalkulyator`}
                  className="clip-corner-sm inline-flex items-center gap-2 bg-white/[0.07] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/[0.14]"
                >
                  {d.cta.calculator}
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Narx kartasi */}
            <div className="glass clip-corner p-7 sm:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-neon-soft">
                {d.service.priceLabel}
              </p>
              <p className="mt-2 font-display text-4xl italic text-white">{service.price}</p>
              <p className="mt-1 text-sm text-tertiary">
                {d.service.termLabel} {service.term}
              </p>

              <div className="my-6 h-px w-full bg-gradient-to-r from-neon/60 via-violet/40 to-transparent" />

              <p className="mb-4 text-xs uppercase tracking-[0.24em] text-neon-soft">
                {d.service.includes}
              </p>
              <ul className="space-y-2.5">
                {service.includes.map((it) => (
                  <li key={it} className="flex gap-3 text-sm leading-relaxed text-secondary">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-neon" />
                    {it}
                  </li>
                ))}
              </ul>

              <a
                href={contactHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-neon clip-corner-sm mt-7 flex w-full items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white"
              >
                <TelegramIcon className="h-4 w-4" />
                {d.cta.freeConsult}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Jarayon */}
      <section className="border-y border-line bg-bg-2/40 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mb-10 text-2xl text-white sm:text-3xl">{d.service.process}</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {d.process.steps.map((s) => (
              <div key={s.n} className="clip-corner bg-white/[0.04] p-6">
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-full border border-neon/40 font-display text-base italic text-neon">
                  {s.n}
                </span>
                <h3 className="text-base text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="mb-8 text-2xl text-white sm:text-3xl">{d.service.faq}</h2>
          <FaqList items={service.faq} />
        </div>
      </section>

      {/* Boshqa xizmatlar */}
      <section className="border-t border-line py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mb-8 text-2xl text-white sm:text-3xl">{d.service.others}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={routes.service(locale, s.slug)}
                className="glass clip-corner group flex flex-col p-5 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong"
              >
                <span className="mb-4 grid h-10 w-10 place-items-center border border-line-strong bg-neon-dim text-neon">
                  <ServiceIcon name={s.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-sm leading-snug text-white transition-colors group-hover:text-neon-soft">
                  {s.title}
                </h3>
                <p className="mt-2 font-display text-xs italic text-neon-soft">{s.price}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Maqolalar */}
      <section className="border-t border-line bg-bg-2/40 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mb-8 text-2xl text-white sm:text-3xl">{d.service.useful}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {articles.map((a) => (
              <article
                key={a.slug}
                className="clip-corner group relative bg-white/[0.04] p-5 transition-colors hover:bg-white/[0.09]"
              >
                <p className="mb-3 text-[11px] uppercase tracking-wider text-neon">{a.category}</p>
                <h3 className="text-sm leading-snug text-white transition-colors group-hover:text-neon-soft">
                  <Link
                    href={routes.article(locale, a.slug)}
                    className="after:absolute after:inset-0"
                  >
                    {a.h1}
                  </Link>
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
