"use client";

import { OFFICIAL_DOCUMENTS, type OfficialDocument } from "@/data/documents";
import { GLOSSARY_ENTRIES } from "@/data/glossary";
import { DICTIONARY, HERO_KPIS, type Language, type ViewMode } from "@/data/i18n";
import { ArrowUpRight, BookA, BookOpen, Compass, ExternalLink, Eye, FileText, GitMerge } from "lucide-react";
import { GlossaryTooltip } from "./GlossaryTooltip";

interface HeroBentoProps {
  lang: Language;
  onSelectView: (view: ViewMode) => void;
  onOpenDoc: (docId?: OfficialDocument["id"]) => void;
  onOpenGlossary: () => void;
}

export function HeroBento({ lang, onSelectView, onOpenDoc, onOpenGlossary }: HeroBentoProps) {
  const dict = DICTIONARY[lang];

  return (
    <section aria-labelledby="hero-title" className="space-y-6">
      {/* Main Bento Dual Hero */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="bento-glass relative overflow-hidden rounded-3xl p-6 shadow-sm lg:col-span-8 sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3 py-1 text-xs font-bold text-slateInk shadow-sm dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-plan7t dark:bg-rose-400" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-renace dark:bg-sky-400" aria-hidden="true" />
            <span>{dict.heroBadge}</span>
          </div>

          <h1
            id="hero-title"
            className="mt-4 font-display text-2xl font-extrabold tracking-tight text-slateInk dark:text-white sm:text-4xl lg:text-[2.5rem] lg:leading-[1.12]"
          >
            {dict.portalTitle}
          </h1>
          <p className="mt-2 font-display text-sm font-semibold text-renace dark:text-sky-400 sm:text-base">
            {dict.portalSubtitle}
          </p>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slateSubtle dark:text-slate-300 sm:text-base">
            {dict.heroSummary}
          </p>

          {/* Interactive Acronym Strip */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs text-slateSubtle dark:text-slate-400">
            <span className="font-semibold text-slateInk dark:text-slate-200">
              {lang === "es" ? "Siglas clave:" : "Key terms:"}
            </span>
            <GlossaryTooltip termKey="ACA" lang={lang} />
            <GlossaryTooltip termKey="CPP" lang={lang} />
            <GlossaryTooltip termKey="SPNF" lang={lang} />
            <GlossaryTooltip termKey="GRADE" lang={lang} />
            <GlossaryTooltip termKey="EITI" lang={lang} />
            <GlossaryTooltip termKey="BEPS" lang={lang} />
            <button
              type="button"
              onClick={onOpenGlossary}
              className="ml-1 inline-flex items-center gap-1 rounded-full border border-synergy-border bg-synergy-soft px-2.5 py-0.5 text-[11px] font-bold text-synergy transition hover:bg-emerald-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-synergy dark:border-emerald-500/35 dark:bg-emerald-950/60 dark:text-emerald-300"
            >
              <BookA className="h-3 w-3" aria-hidden="true" />
              <span>
                {lang === "es"
                  ? `Glosario completo (${GLOSSARY_ENTRIES.length})`
                  : `Full glossary (${GLOSSARY_ENTRIES.length})`}
              </span>
            </button>
          </div>

          {/* Primary Action CTAs */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onSelectView("plan7t")}
              className="inline-flex items-center gap-2 rounded-xl bg-plan7t px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-rose-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-plan7t dark:bg-rose-500 dark:text-slate-950 dark:hover:bg-rose-400 sm:text-sm"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{dict.heroAction7T}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectView("renace")}
              className="inline-flex items-center gap-2 rounded-xl bg-renace px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-renace dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 sm:text-sm"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>{dict.heroActionRenace}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectView("integration")}
              className="inline-flex items-center gap-2 rounded-xl bg-synergy px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-synergy dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 sm:text-sm"
            >
              <GitMerge className="h-4 w-4" aria-hidden="true" />
              <span>{dict.heroActionLab}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenDoc()}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slateInk shadow-sm transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-renace dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 sm:text-sm"
            >
              <FileText className="h-4 w-4 text-plan7t dark:text-rose-400" aria-hidden="true" />
              <span>{dict.heroActionDocs}</span>
            </button>
          </div>
        </div>

        {/* Right Bento Column: Direct Official PDF Cards */}
        <div className="flex flex-col gap-4 lg:col-span-4">
          {OFFICIAL_DOCUMENTS.map((doc) => {
            const is7T = doc.accent === "plan7t";
            return (
              <div
                key={doc.id}
                className={`flex flex-1 flex-col justify-between rounded-3xl border p-5 shadow-sm backdrop-blur-md transition ${
                  is7T
                    ? "border-plan7t-border bg-plan7t-soft/80 dark:border-rose-500/35 dark:bg-rose-950/30"
                    : "border-renace-border bg-renace-soft/80 dark:border-sky-500/35 dark:bg-sky-950/30"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        is7T
                          ? "bg-plan7t text-white dark:bg-rose-500 dark:text-slate-950"
                          : "bg-renace text-white dark:bg-sky-500 dark:text-slate-950"
                      }`}
                    >
                      {lang === "es" ? doc.badgeEs : doc.badgeEn}
                    </span>
                    <span className="text-[11px] font-bold text-slateSubtle dark:text-slate-300">
                      {doc.pages} págs · {doc.fileSize}
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-display text-sm font-extrabold leading-snug text-slateInk dark:text-white sm:text-base">
                    {lang === "es" ? doc.shortTitleEs : doc.shortTitleEn}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slateSubtle dark:text-slate-300">
                    {lang === "es" ? doc.subtitleEs : doc.subtitleEn}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 pt-3 border-t border-slate-200/70 dark:border-slate-700/60">
                  <button
                    type="button"
                    onClick={() => onOpenDoc(doc.id)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition focus:outline-none focus-visible:ring-2 ${
                      is7T
                        ? "bg-white text-plan7t hover:bg-rose-50 dark:bg-slate-900 dark:text-rose-300"
                        : "bg-white text-renace hover:bg-sky-50 dark:bg-slate-900 dark:text-sky-300"
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{dict.readHere}</span>
                  </button>

                  <a
                    href={doc.driveViewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold text-slateSubtle hover:text-slateInk dark:text-slate-300 dark:hover:text-white"
                  >
                    <span>{lang === "es" ? "Abrir / Descargar PDF" : "Open / Download PDF"}</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6 Verified Dual KPIs */}
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slateSubtle dark:text-slate-400">
            {dict.kpisTitle}
          </h2>
          <button
            type="button"
            onClick={() => onSelectView("integration")}
            className="inline-flex items-center gap-1 text-xs font-bold text-synergy hover:underline dark:text-emerald-400"
          >
            <span>{lang === "es" ? "Ver Matriz 7×4" : "Explore 7×4 Matrix"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {HERO_KPIS.map((kpi) => {
            const badgeStyle =
              kpi.source === "7T"
                ? "bg-plan7t-soft text-plan7t border-plan7t-border dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-500/40"
                : kpi.source === "Renace"
                  ? "bg-renace-soft text-renace border-renace-border dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-500/40"
                  : "bg-synergy-soft text-synergy border-synergy-border dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-500/40";

            return (
              <div
                key={kpi.id}
                className="bento-glass flex flex-col justify-between rounded-2xl p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold text-slateSubtle dark:text-slate-300">
                    {lang === "es" ? kpi.labelEs : kpi.labelEn}
                  </span>
                  <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${badgeStyle}`}>
                    {kpi.source}
                  </span>
                </div>
                <div className="kpi-num mt-2 text-2xl font-extrabold text-slateInk dark:text-white sm:text-[1.65rem]">
                  {kpi.value}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slateSubtle dark:text-slate-400">
                  {lang === "es" ? kpi.detailEs : kpi.detailEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
