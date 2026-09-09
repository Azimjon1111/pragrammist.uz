import { ImageResponse } from "next/og";
import { OgTemplate } from "@/components/og-template";
import { getArticle, getArticles } from "@/lib/articles";
import { isLocale, locales, t } from "@/lib/i18n";

export const alt = "Pragrammist.uz";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.flatMap((locale) => getArticles(locale).map((a) => ({ locale, slug: a.slug })));
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const l = isLocale(locale) ? locale : "uz";
  const d = t(l);
  const article = getArticle(l, slug);

  return new ImageResponse(
    (
      <OgTemplate
        eyebrow={article?.category ?? d.blog.title}
        title={article?.h1 ?? d.meta.title}
        meta={article ? `${article.readMinutes} ${d.blog.readingTime} · pragrammist.uz` : "pragrammist.uz"}
        region={l === "ru" ? "Ташкент · Узбекистан" : "Toshkent · O'zbekiston"}
      />
    ),
    { ...size },
  );
}
