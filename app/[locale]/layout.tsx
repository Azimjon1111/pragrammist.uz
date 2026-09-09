import type { Metadata, Viewport } from "next";
import { Exo_2, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { htmlLang, isLocale, locales, t, type Locale } from "@/lib/i18n";
import { graph, organizationSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import "../globals.css";

/* Display shrift — taqdimotdagi keng, qiya, texno sarlavhalar uchun.
   Exo 2 tanlandi: haqiqiy italic va kirill (rus tili) qo'llab-quvvatlashi bor. */
const display = Exo_2({
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-exo",
  display: "swap",
});

/* Matn shrifti — o'qishga qulay grotesk (lotin + kirill) */
const manrope = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = t(locale);

  return {
    metadataBase: new URL(site.url),
    title: { default: d.meta.title, template: `%s — ${site.name}` },
    description: d.meta.description,
    applicationName: site.name,
    keywords: d.meta.keywords,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    category: "technology",
    formatDetection: { telephone: true, email: true, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#0a0118",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const l = locale as Locale;
  const d = t(l);

  return (
    <html lang={htmlLang[l]} className={`${display.variable} ${manrope.variable}`}>
      <body className="min-h-dvh antialiased">
        <JsonLd data={graph(organizationSchema(l), websiteSchema(l))} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-neon focus:px-4 focus:py-2 focus:font-semibold focus:text-bg"
        >
          {d.a11y.skip}
        </a>
        <Header locale={l} />
        <main id="main">{children}</main>
        <Footer locale={l} />
      </body>
    </html>
  );
}
