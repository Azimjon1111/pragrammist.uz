import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/article-body";
import { Eyebrow, GlowField } from "@/components/decor";
import { FaqList } from "@/components/faq-list";
import { ArrowIcon, TelegramIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { getArticle, getArticleByKey, getArticles } from "@/lib/articles";
import { formatDate } from "@/lib/format";
import { isLocale, locales, ogLocale, routes, t, type Locale } from "@/lib/i18n";
import { alternatesFor } from "@/lib/metadata";
import { articleSchema, breadcrumbSchema, faqSchema, graph } from "@/lib/schema";
import { getServices } from "@/lib/services";
import { contactHref, site } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getArticles(locale).map((a) => ({ locale, slug: a.slug })),
  );
}

/** Maqolaning har ikkala tildagi manzili — hreflang uchun */
function articlePaths(key: string): Record<Locale, string> {
  const paths = {} as Record<Locale, string>;
  for (const l of locales) {
    const a = getArticleByKey(l, key);
    paths[l] = a ? routes.article(l, a.slug) : routes.blog(l);
  }
  return paths;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const article = getArticle(locale, slug);
  if (!article) return { title: "404" };

  const url = `${site.url}${routes.article(locale, article.slug)}`;

  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: alternatesFor(locale, articlePaths(article.key)),
    openGraph: {
      type: "article",
      url,
      title: article.title,
      description: article.description,
      publishedTime: article.published,
      modifiedTime: article.updated,
      locale: ogLocale[locale],
      siteName: site.name,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;

  const article = getArticle(locale, slug);
  if (!article) notFound();

  const d = t(locale);
  const others = getArticles(locale)
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  return (
    <>
      <JsonLd
        data={graph(
          articleSchema(locale, article),
          faqSchema(article.faq),
          breadcrumbSchema([
            { name: d.breadcrumb.home, url: routes.home(locale) },
            { name: d.breadcrumb.blog, url: routes.blog(locale) },
            { name: article.h1, url: routes.article(locale, article.slug) },
          ]),
        )}
      />

      <section className="relative overflow-hidden pt-28 pb-10 sm:pt-36 sm:pb-14">
        <GlowField />
        <div className="relative mx-auto max-w-3xl px-5">
          <nav aria-label={d.a11y.breadcrumb} className="mb-6 text-xs text-tertiary">
            <Link href={routes.home(locale)} className="transition-colors hover:text-neon-soft">
              {d.breadcrumb.home}
            </Link>
            <span className="mx-2">/</span>
            <Link href={routes.blog(locale)} className="transition-colors hover:text-neon-soft">
              {d.breadcrumb.blog}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-secondary">{article.category}</span>
          </nav>

          <Eyebrow>{article.category}</Eyebrow>

          <h1 className="text-3xl leading-[1.1] text-white sm:text-4xl lg:text-5xl">{article.h1}</h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-tertiary">
            <time dateTime={article.updated}>
              {d.blog.updated} {formatDate(locale, article.updated)}
            </time>
            <span aria-hidden>·</span>
            <span>
              {article.readMinutes} {d.blog.readingTime}
            </span>
            <span aria-hidden>·</span>
            <span>{site.name}</span>
          </div>
        </div>
      </section>

      <article className="relative pb-16">
        <div className="mx-auto max-w-3xl px-5">
          <p className="border-l-2 border-neon bg-neon-dim px-6 py-5 text-lg leading-relaxed text-white">
            {article.excerpt}
          </p>

          <div className="mt-10">
            <ArticleBody blocks={article.blocks} />
          </div>

          <aside className="glass clip-corner mt-14 p-7 text-center">
            <h2 className="text-xl text-white sm:text-2xl">
              {d.blog.articleCtaTitleA}
              <span className="neon-text">{d.blog.articleCtaTitleB}</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-secondary">
              {d.blog.articleCtaText}
            </p>
            <a
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neon clip-corner-sm mt-6 inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white"
            >
              <TelegramIcon className="h-4 w-4" />
              {d.cta.write}
            </a>
          </aside>

          {article.faq.length > 0 && (
            <section className="mt-16">
              <h2 className="mb-6 text-2xl text-white sm:text-3xl">
                {d.blog.articleFaqA}
                <span className="neon-text">{d.blog.articleFaqB}</span>
              </h2>
              <FaqList items={article.faq} />
            </section>
          )}

          <section className="mt-16">
            <h2 className="mb-6 text-2xl text-white sm:text-3xl">{d.blog.ourServices}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {getServices(locale)
                .slice(0, 4)
                .map((s) => (
                  <Link
                    key={s.slug}
                    href={routes.service(locale, s.slug)}
                    className="clip-corner-sm group flex items-center justify-between gap-4 bg-white/[0.05] px-5 py-4 transition-colors hover:bg-white/[0.11]"
                  >
                    <span className="text-sm font-medium text-white">{s.title}</span>
                    <ArrowIcon className="h-4 w-4 shrink-0 text-neon transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
            </div>
          </section>

          <section className="mt-16">
            <h2 className="mb-6 text-2xl text-white sm:text-3xl">{d.blog.readNext}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {others.map((a) => (
                <article
                  key={a.slug}
                  className="glass clip-corner group relative p-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  <p className="mb-3 text-[11px] uppercase tracking-wider text-neon">{a.category}</p>
                  <h3 className="text-base leading-snug text-white transition-colors group-hover:text-neon-soft">
                    <Link
                      href={routes.article(locale, a.slug)}
                      className="after:absolute after:inset-0"
                    >
                      {a.h1}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-secondary">{a.excerpt}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
