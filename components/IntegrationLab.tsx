"use client";

import type { AudienceProfile, Language } from "@/data/i18n";
import {
  CONVERGENCE_MATRIX_7X4,
  STRATEGIC_SYNERGIES,
  STRATEGIC_TENSIONS,
  type ConvergenceCell,
} from "@/data/integration";
import { TRANSFORMATIONS_7T } from "@/data/plan7t";
import { RENACE_PILLARS } from "@/data/venezuelaRenace";
import { GitMerge, Scale, Sparkles, X } from "lucide-react";
import { useState } from "react";

interface IntegrationLabProps {
  lang: Language;
  selectedAudience: AudienceProfile;
}

export function IntegrationLab({ lang, selectedAudience }: IntegrationLabProps) {
  const [selectedCell, setSelectedCell] = useState<ConvergenceCell>(
    CONVERGENCE_MATRIX_7X4[0] as ConvergenceCell
  );

  const getCell = (tId: string, pId: string) =>
    CONVERGENCE_MATRIX_7X4.find((c) => c.transformationId === tId && c.pillarId === pId);

  const getIntensityClasses = (cell: ConvergenceCell, isSelected: boolean) => {
    const base =
      cell.intensity === "high"
        ? "bg-synergy text-white border-synergy dark:bg-emerald-500/90 dark:text-slate-950 dark:border-emerald-400"
        : cell.intensity === "medium"
          ? "bg-renace-soft text-renace border-renace-border dark:bg-sky-950/75 dark:text-sky-200 dark:border-sky-500/40"
          : "bg-slate-100 text-slateInk border-slate-200 dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-700";

    const audienceDim =
      selectedAudience === "all" || cell.audiences.includes(selectedAudience)
        ? "opacity-100"
        : "opacity-45 hover:opacity-95";

    return `${base} ${audienceDim} ${isSelected ? "ring-2 ring-slateInk ring-offset-2 dark:ring-white dark:ring-offset-slate-900" : ""}`;
  };

  return (
    <section aria-labelledby="integration-lab-heading" className="space-y-6">
      {/* Intro Banner */}
      <div className="bento-glass rounded-3xl border-synergy-border/80 p-6 shadow-sm sm:p-8">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-synergy-soft px-3 py-1 text-xs font-bold text-synergy dark:bg-emerald-950/70 dark:text-emerald-300">
          <GitMerge className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {lang === "es"
              ? "Laboratorio Integrador · 7 Transformaciones × 4 Pilares"
              : "Integration Lab · 7 Transformations × 4 Pillars"}
          </span>
        </div>

        <h2
          id="integration-lab-heading"
          className="mt-3 font-display text-2xl font-extrabold text-slateInk dark:text-white sm:text-3xl"
        >
          {lang === "es"
            ? "Arquitectura Dual de Convergencia: Plan 7T × Venezuela Renace"
            : "Dual Convergence Architecture: 7T Plan × Venezuela Renace"}
        </h2>
        <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slateSubtle dark:text-slate-300">
          {lang === "es"
            ? "Mientras la Ley Orgánica 7T define el horizonte constitucional, territorial y social (2025–2031), Venezuela Renace aporta la ingeniería macroeconómica, fiscal, energética y financiera (2026–2036). Explora los 28 nodos de cruce, las 7 grandes sinergias y las 3 tensiones de gobernanza."
            : "While the 7T Organic Law sets the constitutional, territorial, and social horizon (2025–2031), Venezuela Renace delivers macroeconomic, fiscal, energy, and debt engineering (2026–2036). Explore all 28 cross-links, 7 synergies, and 3 governance tensions."}
        </p>

        {/* Overlapping Horizons Visual Rail */}
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-plan7t-border bg-plan7t-soft/65 p-4 dark:border-rose-500/35 dark:bg-rose-950/30">
            <div className="flex items-center justify-between text-xs font-extrabold text-plan7t dark:text-rose-300">
              <span>PLAN DE LA PATRIA 7T</span>
              <span className="kpi-num">2025 → 2031 (6 años)</span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/80 dark:bg-slate-900">
              <div className="h-full w-[58%] rounded-full bg-plan7t dark:bg-rose-400" />
            </div>
            <p className="mt-2 text-xs text-slateInk dark:text-slate-200">
              {lang === "es"
                ? "Legitimidad popular, método ACA, Estado Comunal, protección social y mundo pluripolar."
                : "Grassroots legitimacy, ACA methodology, Communal State, social protection, and multipolar diplomacy."}
            </p>
          </div>

          <div className="rounded-2xl border border-renace-border bg-renace-soft/65 p-4 dark:border-sky-500/35 dark:bg-sky-950/30">
            <div className="flex items-center justify-between text-xs font-extrabold text-renace dark:text-sky-300">
              <span>PLAN VENEZUELA RENACE</span>
              <span className="kpi-num">2026 → 2036 (3 fases)</span>
            </div>
            <div className="mt-2 flex h-2.5 w-full gap-1 overflow-hidden rounded-full bg-white/80 dark:bg-slate-900">
              <div className="h-full w-[20%] bg-amberAlert dark:bg-amber-400" title="Fase 1: 2026-2027" />
              <div className="h-full w-[30%] bg-renace dark:bg-sky-400" title="Fase 2: 2028-2030" />
              <div className="h-full w-[50%] bg-synergy dark:bg-emerald-400" title="Fase 3: 2031-2036" />
            </div>
            <p className="mt-2 text-xs text-slateInk dark:text-slate-200">
              {lang === "es"
                ? "Reconstrucción GRADE, equilibrio SPNF 2031, desinflación 24%, reestructuración de deuda y Fondo Soberano."
                : "GRADE rebuilding, 2031 SPNF balance, 24% inflation anchor, debt workout, and Sovereign Wealth Fund."}
            </p>
          </div>
        </div>
      </div>

      {/* Interactive 7x4 Heatmap Matrix + Detail Inspector */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="bento-glass rounded-3xl p-5 shadow-sm lg:col-span-8 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-extrabold text-slateInk dark:text-white sm:text-lg">
              {lang === "es"
                ? "Matriz de Calor Interactiva 7×4 (28 Cruces)"
                : "Interactive 7×4 Convergence Heatmap (28 Crossings)"}
            </h3>

            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded bg-synergy dark:bg-emerald-400" />
                {lang === "es" ? "Alta convergencia" : "High alignment"}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded border border-renace-border bg-renace-soft dark:bg-sky-900" />
                {lang === "es" ? "Sinergia media" : "Medium"}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded bg-slate-200 dark:bg-slate-700" />
                {lang === "es" ? "Soporte estructural" : "Structural"}
              </span>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] border-separate border-spacing-1.5 text-left">
              <thead>
                <tr>
                  <th className="p-2 text-xs font-bold text-slateSubtle dark:text-slate-400">
                    7T \ Renace
                  </th>
                  {RENACE_PILLARS.map((pillar) => (
                    <th
                      key={pillar.id}
                      className="rounded-xl bg-renace-soft/75 p-2 text-center text-xs font-extrabold text-renace dark:bg-sky-950/50 dark:text-sky-300"
                    >
                      <div>{pillar.code}</div>
                      <div className="truncate text-[10px] font-medium opacity-80">
                        {pillar.id === "P1"
                          ? lang === "es"
                            ? "Crecimiento"
                            : "Growth"
                          : pillar.id === "P2"
                            ? "Fiscal"
                            : pillar.id === "P3"
                              ? lang === "es"
                                ? "Monetario"
                                : "Monetary"
                              : lang === "es"
                                ? "Gobernanza"
                                : "Governance"}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TRANSFORMATIONS_7T.map((t) => (
                  <tr key={t.id}>
                    <th className="rounded-xl bg-plan7t-soft/75 px-3 py-2 text-xs font-extrabold text-plan7t dark:bg-rose-950/45 dark:text-rose-300">
                      <span className="kpi-num">{t.code}</span>
                      <span className="ml-1.5 hidden font-semibold sm:inline">
                        {t.id === "1T"
                          ? lang === "es"
                            ? "Económica"
                            : "Economic"
                          : t.id === "2T"
                            ? lang === "es"
                              ? "Ciudades"
                              : "Cities"
                            : t.id === "3T"
                              ? lang === "es"
                                ? "Seguridad"
                                : "Security"
                              : t.id === "4T"
                                ? "Social"
                                : t.id === "5T"
                                  ? lang === "es"
                                    ? "Política"
                                    : "Politics"
                                  : t.id === "6T"
                                    ? lang === "es"
                                      ? "Ecología"
                                      : "Ecology"
                                    : "Geopolítica"}
                      </span>
                    </th>
                    {RENACE_PILLARS.map((p) => {
                      const cell = getCell(t.id, p.id);
                      if (!cell) return <td key={p.id} />;
                      const isSelected = selectedCell.id === cell.id;
                      return (
                        <td key={p.id}>
                          <button
                            type="button"
                            onClick={() => setSelectedCell(cell)}
                            aria-pressed={isSelected}
                            className={`flex w-full flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-center transition focus:outline-none focus-visible:ring-2 focus-visible:ring-renace ${getIntensityClasses(
                              cell,
                              isSelected
                            )}`}
                          >
                            <span className="kpi-num text-sm font-extrabold">{cell.score}%</span>
                            <span className="mt-0.5 line-clamp-1 text-[10px] font-semibold">
                              {cell.transformationId}×{cell.pillarId}
                            </span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Cell Inspector Panel */}
        <aside
          aria-live="polite"
          className="bento-glass flex flex-col justify-between rounded-3xl p-5 shadow-sm lg:col-span-4 sm:p-6"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="kpi-num rounded-full bg-synergy px-3 py-0.5 text-xs font-extrabold text-white dark:bg-emerald-500 dark:text-slate-950">
                {selectedCell.transformationId} × {selectedCell.pillarId} · {selectedCell.score}%
              </span>
              <span className="text-[11px] font-bold uppercase text-slateSubtle dark:text-slate-400">
                {lang === "es" ? "Detalle del cruce" : "Crossing detail"}
              </span>
            </div>

            <h4 className="mt-3 font-display text-lg font-extrabold leading-snug text-slateInk dark:text-white">
              {lang === "es" ? selectedCell.titleEs : selectedCell.titleEn}
            </h4>

            <div className="mt-4 space-y-3">
              <div className="rounded-2xl border border-plan7t-border bg-plan7t-soft/55 p-3.5 dark:border-rose-500/30 dark:bg-rose-950/25">
                <div className="text-[11px] font-bold uppercase tracking-wide text-plan7t dark:text-rose-300">
                  {lang === "es" ? "Aporte Plan de la Patria 7T" : "Plan de la Patria 7T Role"}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slateInk dark:text-slate-200">
                  {lang === "es" ? selectedCell.contribution7tEs : selectedCell.contribution7tEn}
                </p>
              </div>

              <div className="rounded-2xl border border-renace-border bg-renace-soft/55 p-3.5 dark:border-sky-500/30 dark:bg-sky-950/25">
                <div className="text-[11px] font-bold uppercase tracking-wide text-renace dark:text-sky-300">
                  {lang === "es" ? "Instrumento Venezuela Renace" : "Venezuela Renace Instrument"}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slateInk dark:text-slate-200">
                  {lang === "es" ? selectedCell.mechanismRenaceEs : selectedCell.mechanismRenaceEn}
                </p>
              </div>

              <div className="rounded-2xl border border-synergy-border bg-synergy-soft/65 p-3.5 dark:border-emerald-500/30 dark:bg-emerald-950/30">
                <div className="text-[11px] font-bold uppercase tracking-wide text-synergy dark:text-emerald-300">
                  {lang === "es" ? "Meta Conjunta Verificable" : "Joint Verifiable Target"}
                </div>
                <p className="mt-1 text-xs font-semibold leading-relaxed text-slateInk dark:text-slate-100">
                  {lang === "es" ? selectedCell.jointTargetEs : selectedCell.jointTargetEn}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-[11px] text-slateSubtle dark:border-slate-700 dark:text-slate-400">
            <span>
              {lang === "es"
                ? "Haz clic en otra celda de la matriz para comparar."
                : "Click another matrix cell to inspect."}
            </span>
            <X className="h-3.5 w-3.5 opacity-0" aria-hidden="true" />
          </div>
        </aside>
      </div>

      {/* 7 Synergies */}
      <div className="bento-glass rounded-3xl p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-synergy dark:text-emerald-400" aria-hidden="true" />
          <h3 className="font-display text-lg font-extrabold text-slateInk dark:text-white">
            {lang === "es"
              ? "7 Sinergias Estructurales entre Ambos Planes"
              : "7 Structural Synergies Across Both Plans"}
          </h3>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {STRATEGIC_SYNERGIES.map((syn) => {
            const match =
              selectedAudience === "all" || syn.audiences.includes(selectedAudience);
            return (
              <article
                key={syn.id}
                className={`rounded-2xl border border-synergy-border/80 bg-synergy-soft/45 p-4 transition dark:border-emerald-500/30 dark:bg-emerald-950/20 ${
                  match ? "opacity-100" : "opacity-45 hover:opacity-95"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="kpi-num rounded-md bg-synergy px-2 py-0.5 text-[11px] font-extrabold text-white dark:bg-emerald-500 dark:text-slate-950">
                    {syn.code}
                  </span>
                  <span className="text-[10px] font-bold text-slateSubtle dark:text-slate-300">
                    {syn.tag7t} + {syn.tagRenace}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-sm font-extrabold text-slateInk dark:text-white">
                  {lang === "es" ? syn.titleEs : syn.titleEn}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slateSubtle dark:text-slate-300">
                  {lang === "es" ? syn.summaryEs : syn.summaryEn}
                </p>
                <div className="mt-2.5 border-t border-synergy-border/60 pt-2 text-[11px] font-bold text-synergy dark:border-emerald-500/20 dark:text-emerald-300">
                  {lang === "es" ? syn.impactEs : syn.impactEn}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* 3 Strategic Governance Tensions & Resolution Bridges */}
      <div className="bento-glass rounded-3xl p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-2">
          <Scale className="h-4 w-4 text-amberAlert dark:text-amber-400" aria-hidden="true" />
          <h3 className="font-display text-lg font-extrabold text-slateInk dark:text-white">
            {lang === "es"
              ? "3 Tensiones Estratégicas de Gobernanza y Puentes de Resolución"
              : "3 Strategic Governance Tensions & Resolution Bridges"}
          </h3>
        </div>
        <p className="mt-1 text-xs text-slateSubtle dark:text-slate-300">
          {lang === "es"
            ? "Análisis objetivo de las fricciones reales de política pública que requiere armonizar la ejecución conjunta 2026–2031."
            : "Objective analysis of real policy trade-offs that joint 2026–2031 execution must harmonize."}
        </p>

        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {STRATEGIC_TENSIONS.map((ten) => (
            <article
              key={ten.id}
              className="flex flex-col justify-between rounded-2xl border border-amberAlert-border bg-white/85 p-4 dark:border-amber-500/35 dark:bg-slate-900/75"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="kpi-num rounded-md bg-amberAlert px-2 py-0.5 text-[11px] font-extrabold text-white dark:bg-amber-400 dark:text-slate-950">
                    {ten.code}
                  </span>
                  <span className="text-[11px] font-bold text-amberAlert dark:text-amber-300">
                    {lang === "es" ? ten.axisEs : ten.axisEn}
                  </span>
                </div>
                <h4 className="mt-2 font-display text-sm font-extrabold text-slateInk dark:text-white">
                  {lang === "es" ? ten.titleEs : ten.titleEn}
                </h4>

                <div className="mt-3 space-y-2 text-xs">
                  <div className="rounded-xl bg-plan7t-soft/65 p-2.5 dark:bg-rose-950/30">
                    <span className="font-bold text-plan7t dark:text-rose-300">7T: </span>
                    <span className="text-slateInk dark:text-slate-200">
                      {lang === "es" ? ten.plan7tPositionEs : ten.plan7tPositionEn}
                    </span>
                  </div>
                  <div className="rounded-xl bg-renace-soft/65 p-2.5 dark:bg-sky-950/30">
                    <span className="font-bold text-renace dark:text-sky-300">Renace: </span>
                    <span className="text-slateInk dark:text-slate-200">
                      {lang === "es" ? ten.renacePositionEs : ten.renacePositionEn}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3 rounded-xl border border-synergy-border bg-synergy-soft/60 p-3 text-xs dark:border-emerald-500/30 dark:bg-emerald-950/25">
                <span className="font-bold text-synergy dark:text-emerald-300">
                  {lang === "es" ? "Puente de convergencia: " : "Convergence bridge: "}
                </span>
                <span className="text-slateInk dark:text-slate-100">
                  {lang === "es" ? ten.resolutionBridgeEs : ten.resolutionBridgeEn}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
