"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { routes, t, type Locale } from "@/lib/i18n";
import { contactHref } from "@/lib/site";
import { TelegramIcon } from "./icons";
import { LangSwitch } from "./lang-switch";

export function Header({ locale }: { locale: Locale }) {
  const d = t(locale);
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  const home = routes.home(locale);
  const nav = [
    { href: `${home}#xizmatlar`, label: d.nav.services },
    { href: `${home}#kalkulyator`, label: d.nav.calculator },
    { href: `${home}#qanday`, label: d.nav.process },
    { href: routes.blog(locale), label: d.nav.blog },
    { href: `${home}#savollar`, label: d.nav.faq },
  ];

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-line bg-bg/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:h-18">
        <Link href={home} className="group flex shrink-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="relative grid h-9 w-9 place-items-center">
            <span className="absolute inset-0 rotate-45 rounded-[10px] bg-gradient-to-br from-magenta to-violet transition-transform duration-500 group-hover:rotate-[135deg]" />
            <span className="relative font-display text-sm font-bold italic text-white">P</span>
          </span>
          <span className="font-display text-lg italic tracking-tight text-white">
            pragrammist<span className="text-neon">.uz</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label={d.a11y.mainNav}>
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-secondary transition-colors hover:text-white"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangSwitch locale={locale} label={d.a11y.langSwitch} />

          <a
            href={contactHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon clip-corner-sm hidden items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white sm:inline-flex"
          >
            <TelegramIcon className="h-4 w-4" />
            {d.cta.contact}
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? d.a11y.closeMenu : d.a11y.openMenu}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-md border border-line text-white lg:hidden"
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition-all duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-5 bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition-all duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-bg/97 backdrop-blur-xl lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-5" aria-label={d.a11y.mobileNav}>
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/60 py-3.5 font-display text-base italic uppercase text-white"
              >
                {n.label}
              </Link>
            ))}
            <a
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neon clip-corner-sm mt-4 inline-flex items-center justify-center gap-2 px-6 py-3.5 font-semibold text-white"
            >
              <TelegramIcon className="h-4 w-4" />
              {d.cta.contactLong}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
