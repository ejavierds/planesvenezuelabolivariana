"use client";

import { AUDIENCE_OPTIONS, DICTIONARY, type AudienceProfile, type Language } from "@/data/i18n";
import { Users } from "lucide-react";

interface AudienceFilterProps {
  lang: Language;
  selectedAudience: AudienceProfile;
  onChangeAudience: (audience: AudienceProfile) => void;
}

export function AudienceFilter({ lang, selectedAudience, onChangeAudience }: AudienceFilterProps) {
  const dict = DICTIONARY[lang];
  const current = AUDIENCE_OPTIONS.find((item) => item.id === selectedAudience) ?? AUDIENCE_OPTIONS[0];

  return (
    <section
      aria-labelledby="audience-filter-title"
      className="bento-glass rounded-3xl p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-plan7t dark:text-rose-400">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === "es" ? "Enfoque Ciudadano y Sectorial" : "Citizen & Sector Lens"}</span>
          </div>
          <h2
            id="audience-filter-title"
            className="mt-1 font-display text-lg font-extrabold text-slateInk dark:text-white"
          >
            {dict.audienceTitle}
          </h2>
          <p className="text-xs text-slateSubtle dark:text-slate-300">{dict.audienceSubtitle}</p>
        </div>
      </div>

      {/* Interactive Pills */}
      <div
        role="radiogroup"
        aria-label={dict.audienceTitle}
        className="mt-4 flex flex-wrap gap-2"
      >
        {AUDIENCE_OPTIONS.map((option) => {
          const active = selectedAudience === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChangeAudience(option.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-renace ${
                active
                  ? "bg-slateInk text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
                  : "border border-slate-200 bg-white/90 text-slateSubtle hover:border-slate-300 hover:text-slateInk dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              {lang === "es" ? option.labelEs : option.labelEn}
            </button>
          );
        })}
      </div>

      {current ? (
        <div
          aria-live="polite"
          className="mt-4 rounded-2xl border border-synergy-border bg-synergy-soft/60 px-4 py-3 text-xs leading-relaxed text-slateInk dark:border-emerald-500/35 dark:bg-emerald-950/35 dark:text-slate-100 sm:text-sm"
        >
          <span className="font-display font-bold text-synergy dark:text-emerald-300">
            {lang === "es" ? current.labelEs : current.labelEn}:{" "}
          </span>
          <span>{lang === "es" ? current.summaryEs : current.summaryEn}</span>
        </div>
      ) : null}
    </section>
  );
}
