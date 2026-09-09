import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calculator } from "@/components/calculator";
import { CircuitLines, DotMesh, Eyebrow, GlowField, GridFloor } from "@/components/decor";
import { FaqList } from "@/components/faq-list";
import { ArrowIcon, CheckIcon, ServiceIcon, TelegramIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { getArticles } from "@/lib/articles";
import { htmlLang, isLocale, ogLocale, routes, t, type Locale } from "@/lib/i18n";
import { alternatesFor } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, graph } from "@/lib/schema";
import { getServices } from "@/lib/services";
import { contactHref, site } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = t(locale);

  return {
    title: d.meta.title,
    description: d.meta.description,
    alternates: alternatesFor(locale, { uz: routes.home("uz"), ru: routes.home("ru") }),
    openGraph: {
      type: "website",
      url: `${site.url}${routes.home(locale)}`,
      siteName: site.name,
      locale: ogLocale[locale],
      title: d.meta.title,
      description: d.meta.description,
    },
    twitter: { card: "summary_large_image", title: d.meta.title, description: d.meta.description },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  const d = t(locale);
  const services = getServices(locale);
  const articles = getArticles(locale);
  const home = routes.home(locale);

  return (
    <>
      <JsonLd
        data={graph(
          faqSchema(d.faq),
          breadcrumbSchema([{ name: d.breadcrumb.home, url: home }]),
          {
            "@type": "WebPage",
            "@id": `${site.url}${home}#webpage`,
            url: `${site.url}${home}`,
            name: d.meta.title,
            description: d.meta.description,
            inLanguage: htmlLang[locale],
            isPartOf: { "@id": `${site.url}${home}#website` },
            about: { "@id": `${site.url}/#organization` },
          },
        )}
      />

      {/* ══════════════ HERO ══════════════ */}
      <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
        <GlowField />
        <GridFloor />
        <CircuitLines className="bottom-4 -left-8 hidden w-64 text-violet/35 lg:block" />
        <DotMesh className="right-6 top-28 hidden h-40 w-40 opacity-50 lg:block" />

        <div className="relative mx-auto max-w-6xl px-5">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="animate-rise-in">
              <Eyebrow>{d.hero.eyebrow}</Eyebrow>

              <h1 className="text-[2.7rem] leading-[1.02] sm:text-6xl lg:text-[4.2rem]">
                <span className="block text-white">{d.hero.titleTop}</span>
                <span className="neon-text block">{d.hero.titleBottom}</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
                {d.hero.lead}
              </p>

              <ul className="mt-8 grid max-w-lg grid-cols-2 gap-x-6 gap-y-3">
                {d.hero.points.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-sm text-white sm:text-base">
                    <CheckIcon className="h-4 w-4 shrink-0 text-neon" />
                    {p}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href={contactHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neon clip-corner-sm inline-flex items-center gap-2.5 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white sm:text-base"
                >
                  <TelegramIcon className="h-5 w-5" />
                  {d.cta.contactLong}
                </a>
                <Link
                  href={`${home}#kalkulyator`}
                  className="clip-corner-sm inline-flex items-center gap-2 bg-white/[0.07] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/[0.14]"
                >
                  {d.hero.secondary}
                  <ArrowIcon className="h-4 w-4" />
                </Link>
              </div>

              <p className="mt-5 text-xs text-tertiary">{d.hero.note}</p>
            </div>

            {/* Dialog kartasi — mijozning haqiqiy so'zlari va bizning javobimiz */}
            <div className="relative animate-float-slow">
              <div
                aria-hidden
                className="transform-gpu absolute inset-6 rounded-full bg-neon/25 blur-[90px]"
              />
              <div className="glass clip-corner relative p-7 sm:p-9">
                <div className="mb-6 flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-neon animate-pulse-glow" />
                  <span className="h-2.5 w-2.5 rounded-full bg-violet/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="ml-auto font-display text-[11px] italic uppercase tracking-widest text-tertiary">
                    pragrammist.uz
                  </span>
                </div>

                <p className="font-display text-sm italic uppercase tracking-wider text-neon-soft">
                  {d.hero.card.youLabel}
                </p>
                <p className="mt-2 text-lg leading-relaxed text-white">{d.hero.card.quote}</p>

                <div className="my-6 h-px w-full bg-gradient-to-r from-neon/60 via-violet/40 to-transparent" />

                <p className="font-display text-sm italic uppercase tracking-wider text-neon-soft">
                  {d.hero.card.weLabel}
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-secondary">
                  {d.hero.card.answers.map((a) => (
                    <li key={a} className="flex gap-2.5">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-neon" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ STATS ══════════════ */}
      <section className="relative border-y border-line bg-bg-2/50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-5 lg:grid-cols-4">
          {d.stats.map((s) => (
            <div key={s.label} className="px-2 py-8 text-center sm:py-10">
              <p className="font-display text-3xl italic text-white sm:text-4xl">{s.value}</p>
              <p className="mt-1.5 text-xs text-tertiary sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════ XIZMATLAR ══════════════ */}
      <section id="xizmatlar" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28">
        <DotMesh className="left-4 top-16 hidden h-32 w-32 opacity-40 lg:block" />
        <div className="relative mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <Eyebrow>{d.sections.servicesEyebrow}</Eyebrow>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl">
              <span className="text-white">{d.sections.servicesTitleA}</span>
              <span className="neon-text">{d.sections.servicesTitleB}</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-secondary">
              {d.sections.servicesLead}
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={routes.service(locale, s.slug)}
                className="glass clip-corner group relative flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong"
              >
                <span className="mb-5 grid h-12 w-12 place-items-center border border-line-strong bg-neon-dim text-neon transition-colors duration-300 group-hover:bg-neon group-hover:text-bg">
                  <ServiceIcon name={s.icon} className="h-6 w-6" />
                </span>

                <h3 className="text-lg text-white transition-colors group-hover:text-neon-soft">
                  {s.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-secondary">{s.tagline}</p>

                <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                  <span className="font-display text-sm italic text-neon-soft">{s.price}</span>
                  <span className="text-xs text-tertiary">{s.term}</span>
                </div>
              </Link>
            ))}

            <div className="glass clip-corner flex flex-col justify-center p-6">
              <h3 className="text-lg text-white">{d.sections.notListedTitle}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                {d.sections.notListedText}
              </p>
              <a
                href={contactHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-display text-sm italic uppercase text-neon transition-colors hover:text-white"
              >
                {d.cta.ask}
                <ArrowIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ KALKULYATOR ══════════════ */}
      <section
        id="kalkulyator"
        className="relative scroll-mt-20 overflow-hidden border-y border-line bg-bg-2/40 py-20 sm:py-28"
      >
        <div
          aria-hidden
          className="transform-gpu pointer-events-none absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-violet/20 blur-[110px]"
        />
        <div className="relative mx-auto max-w-6xl px-5">
          <div className="mb-12 max-w-2xl">
            <Eyebrow>{d.sections.calcEyebrow}</Eyebrow>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl">
              <span className="neon-text">{d.sections.calcTitleA}</span>
              <span className="text-white">{d.sections.calcTitleB}</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-secondary">{d.sections.calcLead}</p>
          </div>

          <Calculator locale={locale} />
        </div>
      </section>

      {/* ══════════════ QANDAY ISHLAYMIZ ══════════════ */}
      <section id="qanday" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28">
        <CircuitLines className="right-0 top-10 hidden w-64 rotate-180 text-violet/40 lg:block" />
        <div className="relative mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <Eyebrow>{d.sections.processEyebrow}</Eyebrow>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl">
              <span className="text-white">{d.sections.processTitleA}</span>
              <span className="neon-text">{d.sections.processTitleB}</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {d.process.steps.map((s) => (
              <div key={s.n} className="glass clip-corner relative p-7">
                <span className="mb-5 grid h-14 w-14 place-items-center rounded-full border border-neon/40 font-display text-xl italic text-neon shadow-[0_0_24px_-6px_rgba(255,79,176,0.9)_inset]">
                  {s.n}
                </span>
                <h3 className="text-lg text-white">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-secondary">{s.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {d.guarantees.map((g) => (
              <div
                key={g}
                className="flex items-start gap-3 border border-line bg-white/[0.02] px-5 py-4"
              >
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-neon" />
                <p className="text-sm text-secondary">{g}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ MAQOLALAR ══════════════ */}
      <section className="relative overflow-hidden border-y border-line bg-bg-2/40 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow>{d.sections.blogEyebrow}</Eyebrow>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl">
                <span className="text-white">{d.sections.blogTitleA}</span>
                <span className="neon-text">{d.sections.blogTitleB}</span>
              </h2>
            </div>
            <Link
              href={routes.blog(locale)}
              className="clip-corner-sm inline-flex items-center gap-2 bg-white/[0.07] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/[0.14]"
            >
              {d.cta.allArticles}
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <article
                key={a.slug}
                className="glass clip-corner group relative flex flex-col p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mb-4 flex items-center gap-3 text-[11px] uppercase tracking-wider text-tertiary">
                  <span className="text-neon">{a.category}</span>
                  <span>·</span>
                  <span>
                    {a.readMinutes} {d.blog.minutes}
                  </span>
                </div>
                <h3 className="text-base leading-snug text-white transition-colors group-hover:text-neon-soft sm:text-lg">
                  <Link href={routes.article(locale, a.slug)} className="after:absolute after:inset-0">
                    {a.h1}
                  </Link>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-secondary">{a.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-display text-xs italic uppercase tracking-wider text-neon">
                  {d.cta.readArticle}
                  <ArrowIcon className="h-3.5 w-3.5" />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ FAQ ══════════════ */}
      <section id="savollar" className="relative scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5">
          <div className="mb-10">
            <Eyebrow>{d.sections.faqEyebrow}</Eyebrow>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl">
              <span className="text-white">{d.sections.faqTitleA}</span>
              <span className="neon-text">{d.sections.faqTitleB}</span>
            </h2>
          </div>
          <FaqList items={d.faq} />
        </div>
      </section>

      {/* ══════════════ FINAL CTA ══════════════ */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <GlowField />
        <GridFloor />
        <div className="relative mx-auto max-w-4xl px-5 text-center">
          <h2 className="text-3xl sm:text-5xl">
            <span className="text-white">{d.sections.finalTitleA}</span>
            <span className="neon-text">{d.sections.finalTitleB}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-secondary">
            {d.sections.finalLead}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neon clip-corner-sm inline-flex items-center gap-2.5 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white sm:text-base"
            >
              <TelegramIcon className="h-5 w-5" />
              {d.cta.write}
            </a>
            <a
              href={`tel:${site.phone}`}
              className="clip-corner-sm inline-flex items-center gap-2 bg-white/[0.07] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/[0.14]"
            >
              {site.phonePretty}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
