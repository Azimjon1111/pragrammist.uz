import Link from "next/link";
import { getArticles } from "@/lib/articles";
import { routes, t, type Locale } from "@/lib/i18n";
import { getServices } from "@/lib/services";
import { contactHref, site } from "@/lib/site";
import { MailIcon, PhoneIcon, TelegramIcon } from "./icons";

export function Footer({ locale }: { locale: Locale }) {
  const d = t(locale);
  const city = locale === "ru" ? site.cityRu : site.cityUz;

  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-2/40">
      <div
        aria-hidden
        className="transform-gpu pointer-events-none absolute -bottom-32 left-1/2 h-72 w-[680px] -translate-x-1/2 rounded-full bg-violet/20 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <Link href={routes.home(locale)} className="flex items-center gap-2.5">
              <span className="relative grid h-9 w-9 place-items-center">
                <span className="absolute inset-0 rotate-45 rounded-[10px] bg-gradient-to-br from-magenta to-violet" />
                <span className="relative font-display text-sm font-bold italic text-white">P</span>
              </span>
              <span className="font-display text-lg italic text-white">
                pragrammist<span className="text-neon">.uz</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-tertiary">
              {d.footer.about} {city}.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xs uppercase tracking-[0.2em] text-neon-soft">
              {d.footer.servicesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {getServices(locale).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={routes.service(locale, s.slug)}
                    className="text-secondary transition-colors hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs uppercase tracking-[0.2em] text-neon-soft">
              {d.footer.articlesTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {getArticles(locale).map((a) => (
                <li key={a.slug}>
                  <Link
                    href={routes.article(locale, a.slug)}
                    className="text-secondary transition-colors hover:text-white"
                  >
                    {a.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs uppercase tracking-[0.2em] text-neon-soft">
              {d.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={contactHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-secondary transition-colors hover:text-white"
                >
                  <TelegramIcon className="h-4 w-4 text-neon" />
                  {site.telegramHandle}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phone}`}
                  className="flex items-center gap-2.5 text-secondary transition-colors hover:text-white"
                >
                  <PhoneIcon className="h-4 w-4 text-neon" />
                  {site.phonePretty}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 text-secondary transition-colors hover:text-white"
                >
                  <MailIcon className="h-4 w-4 text-neon" />
                  {site.email}
                </a>
              </li>
            </ul>

            <a
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neon clip-corner-sm mt-6 inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white"
            >
              <TelegramIcon className="h-4 w-4" />
              {d.cta.ask}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-tertiary sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.foundingYear}–2026 {site.name}. {d.footer.rights}
          </p>
          <p>{d.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
