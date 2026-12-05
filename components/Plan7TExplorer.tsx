"use client";

import type { AudienceProfile, Language } from "@/data/i18n";
import {
  DOCTRINE_TABS,
  MOTORES_PRODUCTIVOS,
  PLAN_7T_LEGAL_STATS,
  TRANSFORMATIONS_7T,
  type DoctrineTab,
  type Transformation7T,
} from "@/data/plan7t";
import { ArrowRight, BookOpen, CheckCircle2, FileText, Layers, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { GlossaryTooltip } from "./GlossaryTooltip";

interface Plan7TExplorerProps {
  lang: Language;
  selectedAudience: AudienceProfile;
  onOpenDocs: () => void;
}

export function Plan7TExplorer({ lang, selectedAudience, onOpenDocs }: Plan7TExplorerProps) {
  const [activeTabId, setActiveTabId] = useState<DoctrineTab["id"]>("consensos");
  const [drawerItem, setDrawerItem] = useState<Transformation7T | null>(null);

  useEffect(() => {
    if (!drawerItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerItem(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [drawerItem]);

  const activeDoctrineTab =
    DOCTRINE_TABS.find((t) => t.id === activeTabId) ?? DOCTRINE_TABS[0];

  return (
    <section aria-labelledby="plan7t-heading" className="space-y-6">
      {/* Header Banner */}
      <div className="bento-glass rounded-3xl border-plan7t-border/80 p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-plan7t-soft px-3 py-1 text-xs font-bold text-plan7t dark:bg-rose-950/70 dark:text-rose-300">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === "es"
                  ? "Ley Orgánica · Gaceta Oficial N.° 6.907 Ext. (24 mayo 2025)"
                  : "Organic Law · Official Gazette No. 6,907 Ext. (May 24, 2025)"}
              </span>
            </div>

            <h2
              id="plan7t-heading"
              className="mt-3 font-display text-2xl font-extrabold text-slateInk dark:text-white sm:text-3xl"
            >
              {lang === "es"
                ? "Plan de la Patria de las 7 Grandes Transformaciones (2025–2031)"
                : "Homeland Plan of the 7 Great Transformations (2025–2031)"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slateSubtle dark:text-slate-300">
              {lang === "es"
                ? "Marco constitucional, territorial, social y geopolítico construido desde asambleas populares con el método "
                : "Constitutional, territorial, social, and geopolitical framework built from grassroots assemblies via "}
              <GlossaryTooltip termKey="ACA" lang={lang} />
              {lang === "es" ? " y la metodología " : " and "}
              <GlossaryTooltip termKey="3R.NETS" lang={lang} />
              {lang === "es"
                ? " para consolidar una Venezuela soberana, diversificada y justa."
                : " methodology toward a sovereign, diversified, and socially protected Venezuela."}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenDocs}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-plan7t-border bg-plan7t-soft px-4 py-2.5 text-xs font-bold text-plan7t transition hover:bg-rose-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-plan7t dark:border-rose-500/40 dark:bg-rose-950/60 dark:text-rose-300"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>{lang === "es" ? "Leer Ley 7T (280 págs.)" : "Read 7T Law (280 pp.)"}</span>
          </button>
        </div>

        {/* 4 Popular / Legal Stats */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {PLAN_7T_LEGAL_STATS.map((stat) => (
            <div
              key={stat.value}
              className="rounded-2xl border border-plan7t-border/70 bg-white/85 p-3.5 dark:border-rose-500/25 dark:bg-slate-900/75"
            >
              <div className="kpi-num text-xl font-extrabold text-plan7t dark:text-rose-400">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium text-slateSubtle dark:text-slate-300">
                {lang === "es" ? stat.labelEs : stat.labelEn}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture & Doctrine Tabs */}
      <div className="bento-glass rounded-3xl p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-plan7t dark:text-rose-400">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === "es" ? "Arquitectura Doctrinal" : "Doctrinal Architecture"}</span>
            </div>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slateInk dark:text-white">
              {lang === "es"
                ? "Consensos, Dimensiones, Cascada y Métodos de Acción"
                : "Consensuses, Dimensions, Cascade & Action Methods"}
            </h3>
          </div>

          <div role="tablist" className="flex flex-wrap gap-1.5">
            {DOCTRINE_TABS.map((tab) => {
              const active = activeTabId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-plan7t ${
                    active
                      ? "bg-plan7t text-white shadow-sm dark:bg-rose-500 dark:text-slate-950"
                      : "border border-slate-200 bg-white text-slateSubtle hover:text-slateInk dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  }`}
                >
                  {lang === "es" ? tab.labelEs : tab.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {activeDoctrineTab ? (
          <div role="tabpanel" className="mt-4 space-y-3">
            <p className="text-xs leading-relaxed text-slateSubtle dark:text-slate-300 sm:text-sm">
              {lang === "es" ? activeDoctrineTab.introEs : activeDoctrineTab.introEn}
            </p>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {activeDoctrineTab.items.map((item) => (
                <div
                  key={item.titleEs}
                  className="rounded-2xl border border-slate-200 bg-white/85 p-4 dark:border-slate-700 dark:bg-slate-900/75"
                >
                  <div className="font-display text-sm font-bold text-slateInk dark:text-white">
                    {lang === "es" ? item.titleEs : item.titleEn}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slateSubtle dark:text-slate-300">
                    {lang === "es" ? item.detailEs : item.detailEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* 15 Motores Productivos Strip */}
      <div className="bento-glass rounded-3xl p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-plan7t dark:text-rose-400" aria-hidden="true" />
          <h3 className="font-display text-base font-extrabold text-slateInk dark:text-white">
            {lang === "es"
              ? "Los 15 Motores Productivos de la Economía Real (1T)"
              : "The 15 Productive Engines of the Real Economy (1T)"}
          </h3>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {MOTORES_PRODUCTIVOS.map((motor, idx) => (
            <span
              key={motor}
              className="inline-flex items-center gap-1.5 rounded-full border border-plan7t-border bg-plan7t-soft/75 px-3 py-1 text-xs font-semibold text-plan7t dark:border-rose-500/35 dark:bg-rose-950/40 dark:text-rose-200"
            >
              <span className="kpi-num font-extrabold opacity-75">{idx + 1}.</span>
              <span>{motor}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 7 Transformaciones Bento Grid */}
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-extrabold text-slateInk dark:text-white">
            {lang === "es"
              ? "Explorador de las 7 Grandes Transformaciones"
              : "Explorer of the 7 Great Transformations"}
          </h3>
          <span className="text-xs text-slateSubtle dark:text-slate-400">
            {lang === "es"
              ? "Haz clic en cualquier tarjeta para abrir el panel detallado"
              : "Click any card to open the detailed side drawer"}
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TRANSFORMATIONS_7T.map((item) => {
            const matchesAudience =
              selectedAudience === "all" || item.audiences.includes(selectedAudience);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setDrawerItem(item)}
                className={`bento-glass group flex flex-col justify-between rounded-3xl p-5 text-left transition hover:-translate-y-0.5 hover:border-plan7t/60 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-plan7t ${
                  matchesAudience ? "opacity-100" : "opacity-45 hover:opacity-90"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="kpi-num inline-flex h-8 min-w-[2.5rem] items-center justify-center rounded-xl bg-plan7t px-2.5 text-sm font-extrabold text-white dark:bg-rose-500 dark:text-slate-950">
                      {item.code}
                    </span>
                    {selectedAudience !== "all" && matchesAudience ? (
                      <span className="rounded-full bg-synergy-soft px-2.5 py-0.5 text-[10px] font-bold text-synergy dark:bg-emerald-950/70 dark:text-emerald-300">
                        {lang === "es" ? "Alto impacto para tu perfil" : "High relevance"}
                      </span>
                    ) : null}
                  </div>

                  <h4 className="mt-3 font-display text-base font-extrabold leading-snug text-slateInk group-hover:text-plan7t dark:text-white dark:group-hover:text-rose-300">
                    {lang === "es" ? item.titleEs : item.titleEn}
                  </h4>
                  <p className="mt-1 text-xs font-semibold text-plan7t dark:text-rose-400">
                    {lang === "es" ? item.subtitleEs : item.subtitleEn}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slateSubtle dark:text-slate-300">
                    {lang === "es" ? item.summaryEs : item.summaryEn}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-200/80 pt-3 text-xs font-bold text-plan7t dark:border-slate-700/80 dark:text-rose-300">
                  <span>
                    {(lang === "es" ? item.axesEs : item.axesEn).length}{" "}
                    {lang === "es" ? "ejes estratégicos" : "strategic axes"}
                  </span>
                  <span className="inline-flex items-center gap-1 transition group-hover:translate-x-0.5">
                    <span>{lang === "es" ? "Ver detalle" : "Inspect"}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Slide-over Drawer */}
      {drawerItem ? (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-7t-title"
          onClick={() => setDrawerItem(null)}
        >
          <div
            className="flex h-full w-full max-w-xl flex-col overflow-hidden border-l border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-plan7t-soft/70 px-6 py-5 dark:border-slate-700 dark:bg-rose-950/35">
              <div>
                <span className="kpi-num inline-block rounded-lg bg-plan7t px-2.5 py-0.5 text-xs font-extrabold text-white dark:bg-rose-500 dark:text-slate-950">
                  {drawerItem.code} · Plan de la Patria 2025–2031
                </span>
                <h3
                  id="drawer-7t-title"
                  className="mt-2 font-display text-lg font-extrabold text-slateInk dark:text-white"
                >
                  {lang === "es" ? drawerItem.titleEs : drawerItem.titleEn}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-plan7t dark:text-rose-300">
                  {lang === "es" ? drawerItem.subtitleEs : drawerItem.subtitleEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerItem(null)}
                aria-label={lang === "es" ? "Cerrar panel" : "Close drawer"}
                className="rounded-xl border border-slate-200 bg-white p-2 text-slateSubtle hover:text-slateInk focus:outline-none focus-visible:ring-2 focus-visible:ring-plan7t dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-6">
              <p className="text-sm leading-relaxed text-slateInk dark:text-slate-200">
                {lang === "es" ? drawerItem.summaryEs : drawerItem.summaryEn}
              </p>

              <div>
                <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slateSubtle dark:text-slate-400">
                  {lang === "es" ? "Ejes Estratégicos de Transformación" : "Strategic Transformation Axes"}
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {(lang === "es" ? drawerItem.axesEs : drawerItem.axesEn).map((axis) => (
                    <li
                      key={axis}
                      className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs leading-relaxed text-slateInk dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-plan7t dark:text-rose-400"
                        aria-hidden="true"
                      />
                      <span>{axis}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slateSubtle dark:text-slate-400">
                  {lang === "es" ? "Focos de Acción Prioritarios" : "Priority Action Focuses"}
                </h4>
                <ul className="mt-2 space-y-2">
                  {(lang === "es" ? drawerItem.actionFocusesEs : drawerItem.actionFocusesEn).map(
                    (focus) => (
                      <li
                        key={focus}
                        className="rounded-xl border border-plan7t-border/60 bg-plan7t-soft/45 px-3.5 py-2.5 text-xs leading-relaxed text-slateInk dark:border-rose-500/25 dark:bg-rose-950/25 dark:text-slate-200"
                      >
                        {focus}
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-xs font-bold uppercase tracking-wider text-slateSubtle dark:text-slate-400">
                  {lang === "es" ? "Programas y Misiones Emblemáticas" : "Flagship Programs"}
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {(lang === "es" ? drawerItem.keyProgramsEs : drawerItem.keyProgramsEn).map(
                    (prog) => (
                      <span
                        key={prog}
                        className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slateInk dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        {prog}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
