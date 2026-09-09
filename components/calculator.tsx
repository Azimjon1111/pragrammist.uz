"use client";

import Link from "next/link";
import { useState } from "react";
import {
  budgetLabel,
  calcResult,
  getBudgets,
  getProjects,
  type CalcBudget,
  type CalcProject,
} from "@/lib/calculator";
import { routes, t, type Locale } from "@/lib/i18n";
import { contactHref } from "@/lib/site";
import { ClockIcon, TeamIcon, TelegramIcon, WalletIcon } from "./icons";

export function Calculator({ locale }: { locale: Locale }) {
  const d = t(locale);
  const projects = getProjects(locale);
  const budgets = getBudgets(locale);

  const [project, setProject] = useState<CalcProject | null>(null);
  const [budget, setBudget] = useState<CalcBudget | null>(null);

  const result = project && budget ? calcResult(locale, project, budget) : null;

  const optionClass = (active: boolean) =>
    `clip-corner-sm px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
      active
        ? "bg-gradient-to-r from-magenta to-violet text-white shadow-[0_6px_22px_-8px_rgba(255,79,176,0.9)]"
        : "bg-white/[0.06] text-secondary hover:bg-white/[0.13] hover:text-white"
    }`;

  return (
    <div className="glass clip-corner relative overflow-hidden p-6 sm:p-10">
      <div
        aria-hidden
        className="transform-gpu pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-neon/20 blur-[90px]"
      />

      <div className="relative space-y-9">
        {/* 1-qadam */}
        <fieldset>
          <legend className="mb-4 flex items-center gap-3 text-sm font-semibold text-white">
            <span className="grid h-7 w-7 place-items-center rounded-full border border-neon/50 font-display text-xs italic text-neon">
              1
            </span>
            {d.calc.step1}
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {projects.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setProject(p.id)}
                aria-pressed={project === p.id}
                className={optionClass(project === p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </fieldset>

        {/* 2-qadam */}
        <fieldset className={project ? "" : "pointer-events-none opacity-40"}>
          <legend className="mb-4 flex items-center gap-3 text-sm font-semibold text-white">
            <span className="grid h-7 w-7 place-items-center rounded-full border border-neon/50 font-display text-xs italic text-neon">
              2
            </span>
            {d.calc.step2}
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {budgets.map((b) => (
              <button
                key={b.id}
                type="button"
                disabled={!project}
                onClick={() => setBudget(b.id)}
                aria-pressed={budget === b.id}
                className={optionClass(budget === b.id)}
              >
                {b.label}
              </button>
            ))}
          </div>
        </fieldset>

        {/* Natija */}
        <div aria-live="polite">
          {result && budget ? (
            <div className="clip-corner animate-rise-in border border-line-strong bg-gradient-to-br from-violet/20 via-neon/5 to-transparent p-6 sm:p-8">
              <p className="mb-2 text-xs uppercase tracking-[0.24em] text-neon-soft">
                {d.calc.result}
              </p>
              <h3 className="neon-text text-2xl sm:text-3xl">{result.role}</h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-secondary">{result.note}</p>

              <dl className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="flex items-center gap-3 border border-line bg-white/[0.03] px-4 py-3">
                  <ClockIcon className="h-5 w-5 shrink-0 text-neon" />
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-tertiary">
                      {d.calc.term}
                    </dt>
                    <dd className="text-sm font-semibold text-white">{result.term}</dd>
                  </div>
                </div>
                <div className="flex items-center gap-3 border border-line bg-white/[0.03] px-4 py-3">
                  <TeamIcon className="h-5 w-5 shrink-0 text-neon" />
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-tertiary">
                      {d.calc.team}
                    </dt>
                    <dd className="text-sm font-semibold text-white">{result.team}</dd>
                  </div>
                </div>
                <div className="flex items-center gap-3 border border-line bg-white/[0.03] px-4 py-3">
                  <WalletIcon className="h-5 w-5 shrink-0 text-neon" />
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-tertiary">
                      {d.calc.budget}
                    </dt>
                    <dd className="text-sm font-semibold text-white">
                      {budgetLabel(locale, budget)}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={contactHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neon clip-corner-sm inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white"
                >
                  <TelegramIcon className="h-4 w-4" />
                  {d.cta.write}
                </a>
                <Link
                  href={routes.service(locale, result.serviceSlug)}
                  className="clip-corner-sm inline-flex items-center gap-2 bg-white/[0.07] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.14]"
                >
                  {d.cta.readMore}
                </Link>
              </div>
            </div>
          ) : (
            <div className="clip-corner bg-white/[0.03] px-6 py-9 text-center">
              <p className="text-sm text-tertiary">{d.calc.placeholder}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
