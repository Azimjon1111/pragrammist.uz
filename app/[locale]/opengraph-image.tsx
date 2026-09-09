import { ImageResponse } from "next/og";
import { OgTemplate } from "@/components/og-template";
import { isLocale, locales, t } from "@/lib/i18n";

export const alt = "Pragrammist.uz";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const l = isLocale(locale) ? locale : "uz";
  const d = t(l);

  return new ImageResponse(
    (
      <OgTemplate
        eyebrow={l === "ru" ? "Разработчик, который сделает сайт" : "Sayt qiladigan dasturchi"}
        title={`${d.hero.titleTop} ${d.hero.titleBottom}`}
        meta={
          l === "ru"
            ? "Сайт · Telegram-бот · Интернет-магазин · CRM"
            : "Sayt · Telegram bot · Internet do'kon · CRM"
        }
        region={l === "ru" ? "Ташкент · Узбекистан" : "Toshkent · O'zbekiston"}
      />
    ),
    { ...size },
  );
}
