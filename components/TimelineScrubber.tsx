"use client";

import { DICTIONARY, type Language } from "@/data/i18n";
import { MACRO_PROJECTIONS_2025_2036, TIMELINE_MILESTONES } from "@/data/venezuelaRenace";
import { CalendarClock } from "lucide-react";
import { useState } from "react";

interface TimelineScrubberProps {
  lang: Language;
}

export function TimelineScrubber({ lang }: TimelineScrubberProps) {
  const dict = DICTIONARY[lang];
  const [selectedYear, setSelectedYear] = useState<number>(2031);

  const macroRow =
    MACRO_PROJECTIONS_2025_2036.find((r) => r.year === selectedYear) ?? MACRO_PROJECTIONS_2025_2036[0];

  // Closest or active milestone for narrative sync
  const activeMilestone =
    TIMELINE_MILESTONES.find((m) => m.year === selectedYear) ??
    [...TIMELINE_MILESTONES].reverse().find((m) => m.year <= selectedYear) ??
    TIMELINE_MILESTONES[0];

  const minYear = 2025;
  const maxYear = 2036;

  return (
    <section
      aria-labelledby="timeline-scrubber-title"
      className="bento-glass rounded-3xl p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-renace dark:text-sky-400">
            <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === "es" ? "Sincronizador Temporal 2025–2036" : "Synchronized Horizon 2025–2036"}</span>
          </div>
          <h2
            id="timeline-scrubber-title"
            className="mt-1 font-display text-lg font-extrabold text-slateInk dark:text-white"
          >
            {dict.timelineTitle}
          </h2>
          <p className="text-xs text-slateSubtle dark:text-slate-300">{dict.timelineSubtitle}</p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 dark:border-slate-700 dark:bg-slate-900">
          <span className="text-xs font-semibold text-slateSubtle dark:text-slate-400">
            {lang === "es" ? "Año activo" : "Active year"}
          </span>
          <span className="kpi-num text-2xl font-extrabold text-renace dark:text-sky-400">
            {selectedYear}
          </span>
        </div>
      </div>

      {/* Quick Milestone Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {TIMELINE_MILESTONES.map((milestone) => {
          const active = selectedYear === milestone.year;
          return (
            <button
              key={milestone.year}
              type="button"
              onClick={() => setSelectedYear(milestone.year)}
              className={`rounded-xl border px-3 py-1.5 text-left text-xs transition focus:outline-none focus-visible:ring-2 focus-visible:ring-renace ${
                active
                  ? "border-renace bg-renace text-white shadow-sm dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950"
                  : "border-slate-200 bg-white/80 text-slateInk hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
              }`}
            >
              <span className="kpi-num font-extrabold">{milestone.year}</span>
              <span className="ml-1.5 opacity-90">
                · {lang === "es" ? milestone.tagEs : milestone.tagEn}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Slider */}
      <div className="mt-4">
        <label htmlFor="horizon-range" className="sr-only">
          {lang === "es" ? "Seleccionar año entre 2025 y 2036" : "Select year between 2025 and 2036"}
        </label>
        <input
          id="horizon-range"
          type="range"
          min={minYear}
          max={maxYear}
          step={1}
          value={selectedYear}
          onChange={(e) => setSelectedYear(Number(e.target.value))}
          className="atlas-range h-2 w-full cursor-pointer rounded-lg bg-slate-200 dark:bg-slate-700"
        />
        <div className="kpi-num mt-1.5 flex justify-between text-[11px] font-semibold text-slateSubtle dark:text-slate-400">
          {MACRO_PROJECTIONS_2025_2036.map((row) => (
            <button
              key={row.year}
              type="button"
              onClick={() => setSelectedYear(row.year)}
              className={`rounded px-1 transition hover:text-slateInk dark:hover:text-white ${
                selectedYear === row.year ? "font-extrabold text-renace dark:text-sky-400" : ""
              }`}
            >
              {row.year}
            </button>
          ))}
        </div>
      </div>

      {/* Live Synchronized Metrics */}
      {macroRow ? (
        <div
          aria-live="polite"
          className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          <div className="rounded-2xl border border-slate-200 bg-white/85 p-3 dark:border-slate-700 dark:bg-slate-900/80">
            <div className="text-[11px] font-semibold text-slateSubtle dark:text-slate-400">
              {lang === "es" ? "PIB Nominal" : "Nominal GDP"}
            </div>
            <div className="kpi-num mt-1 text-lg font-extrabold text-slateInk dark:text-white">
              ${macroRow.nominalGdpUsdB.toFixed(1)}B
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white/85 p-3 dark:border-slate-700 dark:bg-slate-900/80">
            <div className="text-[11px] font-semibold text-slateSubtle dark:text-slate-400">
              {lang === "es" ? "PIB No Petrolero" : "Non-Oil GDP"}
            </div>
            <div className="kpi-num mt-1 text-lg font-extrabold text-synergy dark:text-emerald-400">
              ${macroRow.nonOilGdpUsdB.toFixed(1)}B
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white/85 p-3 dark:border-slate-700 dark:bg-slate-900/80">
            <div className="text-[11px] font-semibold text-slateSubtle dark:text-slate-400">
              {lang === "es" ? "Crudo (Mbd)" : "Crude (Mb/d)"}
            </div>
            <div className="kpi-num mt-1 text-lg font-extrabold text-renace dark:text-sky-400">
              {macroRow.crudeMbd.toFixed(2)}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white/85 p-3 dark:border-slate-700 dark:bg-slate-900/80">
            <div className="text-[11px] font-semibold text-slateSubtle dark:text-slate-400">
              {lang === "es" ? "Inflación Prom." : "Avg. Inflation"}
            </div>
            <div className="kpi-num mt-1 text-lg font-extrabold text-amberAlert dark:text-amber-400">
              {macroRow.inflationAvgPct}%
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white/85 p-3 dark:border-slate-700 dark:bg-slate-900/80">
            <div className="text-[11px] font-semibold text-slateSubtle dark:text-slate-400">
              {lang === "es" ? "Saldo SPNF" : "SPNF Balance"}
            </div>
            <div className="kpi-num mt-1 text-lg font-extrabold text-slateInk dark:text-white">
              {macroRow.spnfPrimaryBalancePctGdp > 0 ? "+" : ""}
              {macroRow.spnfPrimaryBalancePctGdp.toFixed(1)}% PIB
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white/85 p-3 dark:border-slate-700 dark:bg-slate-900/80">
            <div className="text-[11px] font-semibold text-slateSubtle dark:text-slate-400">
              {lang === "es" ? "PIB per cápita" : "GDP per Capita"}
            </div>
            <div className="kpi-num mt-1 text-lg font-extrabold text-slateInk dark:text-white">
              ${macroRow.gdpPerCapitaUsd.toLocaleString("en-US")}
            </div>
          </div>
        </div>
      ) : null}

      {/* Dual Narrative Synchronization Card */}
      {activeMilestone ? (
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-plan7t-border bg-plan7t-soft/60 p-4 dark:border-rose-500/35 dark:bg-rose-950/25">
            <div className="text-[11px] font-bold uppercase tracking-wider text-plan7t dark:text-rose-300">
              Plan de la Patria 7T (2025–2031) · {activeMilestone.year}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slateInk dark:text-slate-200">
              {lang === "es" ? activeMilestone.plan7tNoteEs : activeMilestone.plan7tNoteEn}
            </p>
          </div>

          <div className="rounded-2xl border border-renace-border bg-renace-soft/60 p-4 dark:border-sky-500/35 dark:bg-sky-950/25">
            <div className="text-[11px] font-bold uppercase tracking-wider text-renace dark:text-sky-300">
              Plan Venezuela Renace (2026–2036) · {activeMilestone.year}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slateInk dark:text-slate-200">
              {lang === "es" ? activeMilestone.renaceNoteEs : activeMilestone.renaceNoteEn}
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
