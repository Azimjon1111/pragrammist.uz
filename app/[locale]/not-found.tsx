import Link from "next/link";
import { GlowField, GridFloor } from "@/components/decor";
import { ArrowIcon, TelegramIcon } from "@/components/icons";
import { t } from "@/lib/i18n";
import { contactHref } from "@/lib/site";

/* not-found.tsx params ololmaydi — asosiy til matnlari ishlatiladi */
const d = t("uz");

export const metadata = {
  title: "404",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden py-24">
      <GlowField />
      <GridFloor />
      <div className="relative mx-auto max-w-2xl px-5 text-center">
        <p className="neon-text font-display text-7xl italic sm:text-9xl">404</p>
        <h1 className="mt-4 text-2xl text-white sm:text-3xl">{d.notFound.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-secondary">
          {d.notFound.text}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/uz"
            className="btn-neon clip-corner-sm inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white"
          >
            {d.cta.home}
            <ArrowIcon className="h-4 w-4" />
          </Link>
          <a
            href={contactHref}
            target="_blank"
            rel="noopener noreferrer"
            className="clip-corner-sm inline-flex items-center gap-2 bg-white/[0.07] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.14]"
          >
            <TelegramIcon className="h-4 w-4" />
            {d.cta.ask}
          </a>
        </div>
      </div>
    </section>
  );
}
