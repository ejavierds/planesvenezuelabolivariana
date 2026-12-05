"use client";

import { GLOSSARY_ENTRIES } from "@/data/glossary";
import { DICTIONARY, type Language, type ViewMode } from "@/data/i18n";
import { CONVERGENCE_MATRIX_7X4, STRATEGIC_SYNERGIES, STRATEGIC_TENSIONS } from "@/data/integration";
import { MOTORES_PRODUCTIVOS, TRANSFORMATIONS_7T } from "@/data/plan7t";
import { RENACE_PILLARS, RENACE_RISKS, STRATEGIC_ASSETS } from "@/data/venezuelaRenace";
import { ArrowRight, BookOpen, Compass, GitMerge, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

interface SearchResultItem {
  id: string;
  targetView: ViewMode;
  glossaryTerm?: string;
  badgeEs: string;
  badgeEn: string;
  titleEs: string;
  titleEn: string;
  snippetEs: string;
  snippetEn: string;
}

interface GlobalSearchModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
  onSelectView: (view: ViewMode) => void;
  onOpenGlossary: (term?: string) => void;
}

export function GlobalSearchModal({
  isOpen,
  lang,
  onClose,
  onSelectView,
  onOpenGlossary,
}: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dict = DICTIONARY[lang];

  useEffect(() => {
    if (!isOpen) return;
    setQuery("");
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  const indexItems = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [];

    for (const t of TRANSFORMATIONS_7T) {
      items.push({
        id: `7t-${t.id}`,
        targetView: "plan7t",
        badgeEs: `Plan 7T · ${t.code}`,
        badgeEn: `7T Plan · ${t.code}`,
        titleEs: t.titleEs,
        titleEn: t.titleEn,
        snippetEs: `${t.summaryEs} (${t.keyProgramsEs.join(", ")})`,
        snippetEn: `${t.summaryEn} (${t.keyProgramsEn.join(", ")})`,
      });
    }

    for (const motor of MOTORES_PRODUCTIVOS) {
      items.push({
        id: `motor-${motor}`,
        targetView: "plan7t",
        badgeEs: "1T · Motor Productivo",
        badgeEn: "1T · Productive Motor",
        titleEs: motor,
        titleEn: motor,
        snippetEs: "Parte de los 15 Motores Productivos de la Primera Transformación Económica.",
        snippetEn: "Part of the 15 Productive Motors under the First Economic Transformation.",
      });
    }

    for (const pillar of RENACE_PILLARS) {
      items.push({
        id: `pillar-${pillar.id}`,
        targetView: "renace",
        badgeEs: `Renace · ${pillar.code}`,
        badgeEn: `Renace · Pillar ${pillar.id}`,
        titleEs: pillar.titleEs,
        titleEn: pillar.titleEn,
        snippetEs: `${pillar.summaryEs} ${pillar.targetKpiEs}`,
        snippetEn: `${pillar.summaryEn} ${pillar.targetKpiEn}`,
      });
      for (const init of pillar.initiatives) {
        items.push({
          id: `init-${init.id}`,
          targetView: "renace",
          badgeEs: `Renace · ${init.code}`,
          badgeEn: `Renace · ${init.code}`,
          titleEs: init.titleEs,
          titleEn: init.titleEn,
          snippetEs: init.summaryEs,
          snippetEn: init.summaryEn,
        });
      }
    }

    for (const asset of STRATEGIC_ASSETS) {
      items.push({
        id: `asset-${asset.id}`,
        targetView: "renace",
        badgeEs: "Activo Estratégico",
        badgeEn: "Strategic Asset",
        titleEs: `${asset.name} — ${asset.sectorEs}`,
        titleEn: `${asset.name} — ${asset.sectorEn}`,
        snippetEs: asset.roleEs,
        snippetEn: asset.roleEn,
      });
    }

    for (const risk of RENACE_RISKS) {
      items.push({
        id: `risk-${risk.id}`,
        targetView: "renace",
        badgeEs: `Riesgo · ${risk.categoryLabelEs}`,
        badgeEn: `Risk · ${risk.categoryLabelEn}`,
        titleEs: risk.titleEs,
        titleEn: risk.titleEn,
        snippetEs: `${risk.descriptionEs} Mitigación: ${risk.mitigationEs}`,
        snippetEn: `${risk.descriptionEn} Mitigation: ${risk.mitigationEn}`,
      });
    }

    for (const syn of STRATEGIC_SYNERGIES) {
      items.push({
        id: `syn-${syn.id}`,
        targetView: "integration",
        badgeEs: `Sinergia ${syn.code}`,
        badgeEn: `Synergy ${syn.code}`,
        titleEs: syn.titleEs,
        titleEn: syn.titleEn,
        snippetEs: `${syn.summaryEs} Impacto: ${syn.impactEs}`,
        snippetEn: `${syn.summaryEn} Impact: ${syn.impactEn}`,
      });
    }

    for (const ten of STRATEGIC_TENSIONS) {
      items.push({
        id: `ten-${ten.id}`,
        targetView: "integration",
        badgeEs: `Tensión ${ten.code}`,
        badgeEn: `Tension ${ten.code}`,
        titleEs: ten.titleEs,
        titleEn: ten.titleEn,
        snippetEs: ten.resolutionBridgeEs,
        snippetEn: ten.resolutionBridgeEn,
      });
    }

    for (const cell of CONVERGENCE_MATRIX_7X4) {
      items.push({
        id: `cell-${cell.id}`,
        targetView: "integration",
        badgeEs: `Matriz ${cell.transformationId} × ${cell.pillarId}`,
        badgeEn: `Matrix ${cell.transformationId} × ${cell.pillarId}`,
        titleEs: cell.titleEs,
        titleEn: cell.titleEn,
        snippetEs: cell.jointTargetEs,
        snippetEn: cell.jointTargetEn,
      });
    }

    for (const entry of GLOSSARY_ENTRIES) {
      items.push({
        id: `gloss-${entry.id}`,
        targetView: "dual",
        glossaryTerm: lang === "es" ? entry.termEs : entry.termEn,
        badgeEs:
          entry.category === "acronym"
            ? "Glosario · Acrónimo"
            : entry.category === "term"
              ? "Glosario · Término Técnico"
              : "Glosario · Vocablo",
        badgeEn:
          entry.category === "acronym"
            ? "Glossary · Acronym"
            : entry.category === "term"
              ? "Glossary · Technical Term"
              : "Glossary · Civic Term",
        titleEs: `${entry.termEs} — ${entry.subtitleEs}`,
        titleEn: `${entry.termEn} — ${entry.subtitleEn}`,
        snippetEs: entry.definitionEs,
        snippetEn: entry.definitionEn,
      });
    }

    return items;
  }, [lang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return indexItems.slice(0, 10);
    return indexItems
      .filter((item) => {
        const haystack = `${item.badgeEs} ${item.badgeEn} ${item.titleEs} ${item.titleEn} ${item.snippetEs} ${item.snippetEn}`.toLowerCase();
        return haystack.includes(q);
      })
      .slice(0, 18);
  }, [indexItems, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-3 pt-14 backdrop-blur-sm sm:p-6 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label={dict.searchButton}
      onClick={onClose}
    >
      <div
        className="bento-glass w-full max-w-2xl overflow-hidden rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-700">
          <Search className="h-5 w-5 shrink-0 text-renace dark:text-sky-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.searchPlaceholder}
            aria-label={dict.searchPlaceholder}
            className="w-full bg-transparent text-sm text-slateInk placeholder:text-slateSubtle focus:outline-none dark:text-white dark:placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.closeLabel}
            className="rounded-lg border border-slate-200 p-1.5 text-slateSubtle hover:text-slateInk dark:border-slate-700 dark:text-slate-300"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-slateSubtle dark:text-slate-400">
              {lang === "es"
                ? "No se encontraron coincidencias. Prueba con 'NABEP', 'ACA', 'EITI', 'deuda', 'gas' o 'pensiones'."
                : "No matches found. Try 'NABEP', 'ACA', 'EITI', 'debt', 'gas', or 'pensions'."}
            </div>
          ) : (
            <ul className="space-y-1.5">
              {filtered.map((item) => {
                const Icon =
                  item.targetView === "plan7t"
                    ? BookOpen
                    : item.targetView === "renace"
                      ? Compass
                      : GitMerge;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (item.glossaryTerm) {
                          onClose();
                          onOpenGlossary(item.glossaryTerm);
                        } else {
                          onSelectView(item.targetView);
                          onClose();
                        }
                      }}
                      className="flex w-full items-start justify-between gap-3 rounded-xl border border-transparent p-3 text-left transition hover:border-slate-200 hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-renace dark:hover:border-slate-700 dark:hover:bg-slate-800/80"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <Icon className="h-3.5 w-3.5 shrink-0 text-slateSubtle dark:text-slate-400" aria-hidden="true" />
                          <span className="text-[11px] font-bold uppercase tracking-wide text-renace dark:text-sky-400">
                            {lang === "es" ? item.badgeEs : item.badgeEn}
                          </span>
                        </div>
                        <div className="mt-0.5 font-display text-sm font-bold text-slateInk dark:text-white">
                          {lang === "es" ? item.titleEs : item.titleEn}
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-xs text-slateSubtle dark:text-slate-300">
                          {lang === "es" ? item.snippetEs : item.snippetEn}
                        </p>
                      </div>
                      <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-slateSubtle dark:text-slate-400" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
