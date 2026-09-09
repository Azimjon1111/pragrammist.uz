import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow, GlowField } from "@/components/decor";
import { ArrowIcon, TelegramIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { getArticles } from "@/lib/articles";
import { formatDate } from "@/lib/format";
import { htmlLang, isLocale, ogLocale, routes, t, type Locale } from "@/lib/i18n";
import { alternatesFor } from "@/lib/metadata";
import { breadcrumbSchema, graph } from "@/lib/schema";
import { contactHref, site } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = t(locale);

  return {
    title: d.blog.metaTitle,
    description: d.blog.metaDescription,
    alternates: alternatesFor(locale, { uz: routes.blog("uz"), ru: routes.blog("ru") }),
    openGraph: {
      type: "website",
      url: `${site.url}${routes.blog(locale)}`,
      siteName: site.name,
      locale: ogLocale[locale],
      title: d.blog.metaTitle,
      description: d.blog.metaDescription,
    },
  };
}

export default async function BlogPage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  const d = t(locale);
  const articles = getArticles(locale);

  return (
    <>
      <JsonLd
        data={graph(
          breadcrumbSchema([
            { name: d.breadcrumb.home, url: routes.home(locale) },
            { name: d.breadcrumb.blog, url: routes.blog(locale) },
          ]),
          {
            "@type": "Blog",
            "@id": `${site.url}${routes.blog(locale)}#blog`,
            url: `${site.url}${routes.blog(locale)}`,
            name: d.blog.metaTitle,
            inLanguage: htmlLang[locale],
            publisher: { "@id": `${site.url}/#organization` },
            blogPost: articles.map((a) => ({
              "@type": "BlogPosting",
              headline: a.h1,
              url: `${site.url}${routes.article(locale, a.slug)}`,
              datePublished: a.published,
              dateModified: a.updated,
              description: a.description,
            })),
          },
        )}
      />

      <section className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20">
        <GlowField />
        <div className="relative mx-auto max-w-6xl px-5">
          <nav aria-label={d.a11y.breadcrumb} className="mb-6 text-xs text-tertiary">
            <Link href={routes.home(locale)} className="transition-colors hover:text-neon-soft">
              {d.breadcrumb.home}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-secondary">{d.breadcrumb.blog}</span>
          </nav>

          <Eyebrow>{d.sections.blogEyebrow}</Eyebrow>
          <h1 className="max-w-3xl text-4xl sm:text-5xl lg:text-6xl">
            <span className="text-white">{d.blog.headingA}</span>
            <span className="neon-text">{d.blog.headingB}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
            {d.blog.lead}
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-4 md:grid-cols-2">
            {articles.map((a) => (
              <article
                key={a.slug}
                className="glass clip-corner group relative flex flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong"
              >
                <div className="mb-4 flex items-center gap-3 text-[11px] uppercase tracking-wider text-tertiary">
                  <span className="text-neon">{a.category}</span>
                  <span>·</span>
                  <time dateTime={a.updated}>{formatDate(locale, a.updated)}</time>
                  <span>·</span>
                  <span>
                    {a.readMinutes} {d.blog.minutes}
                  </span>
                </div>

                <h2 className="text-lg leading-snug text-white transition-colors group-hover:text-neon-soft sm:text-xl">
                  <Link href={routes.article(locale, a.slug)} className="after:absolute after:inset-0">
                    {a.h1}
                  </Link>
                </h2>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary">{a.excerpt}</p>

                <span className="mt-6 inline-flex items-center gap-2 font-display text-xs italic uppercase tracking-wider text-neon">
                  {d.cta.readArticle}
                  <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </article>
            ))}
          </div>

          <div className="glass clip-corner mt-6 flex flex-col items-center gap-5 p-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <h2 className="text-xl text-white">{d.blog.noAnswerTitle}</h2>
              <p className="mt-2 text-sm text-secondary">{d.blog.noAnswerText}</p>
            </div>
            <a
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neon clip-corner-sm inline-flex shrink-0 items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white"
            >
              <TelegramIcon className="h-4 w-4" />
              {d.cta.ask}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
