"use client";

import {
  GLOSSARY_ENTRIES,
  type GlossaryCategory,
  type GlossaryItem,
  type GlossaryPlanScope,
} from "@/data/glossary";
import { DICTIONARY, type Language } from "@/data/i18n";
import { BookA, RotateCcw, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

interface GlossaryModalProps {
  isOpen: boolean;
  initialSearch?: string;
  lang: Language;
  onClose: () => void;
}

export function GlossaryModal({
  isOpen,
  initialSearch = "",
  lang,
  onClose,
}: GlossaryModalProps) {
  const [query, setQuery] = useState(initialSearch);
  const [categoryFilter, setCategoryFilter] = useState<"all" | GlossaryCategory>("all");
  const [planFilter, setPlanFilter] = useState<"all" | GlossaryPlanScope>("all");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dict = DICTIONARY[lang];

  useEffect(() => {
    if (!isOpen) return;
    setQuery(initialSearch);
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, initialSearch, onClose]);

  const countsByCategory = useMemo(() => {
    return {
      all: GLOSSARY_ENTRIES.length,
      acronym: GLOSSARY_ENTRIES.filter((e) => e.category === "acronym").length,
      term: GLOSSARY_ENTRIES.filter((e) => e.category === "term").length,
      vocab: GLOSSARY_ENTRIES.filter((e) => e.category === "vocab").length,
    };
  }, []);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((item) => {
      if (categoryFilter !== "all" && item.category !== categoryFilter) return false;
      if (planFilter !== "all" && item.plan !== planFilter) return false;
      if (!q) return true;
      const haystack = `${item.termEs} ${item.termEn} ${item.subtitleEs} ${item.subtitleEn} ${item.definitionEs} ${item.definitionEn} ${item.contextEs} ${item.contextEn}`.toLowerCase();
      return haystack.includes(q);
    }).sort((a, b) => {
      const termA = lang === "es" ? a.termEs : a.termEn;
      const termB = lang === "es" ? b.termEs : b.termEn;
      return termA.localeCompare(termB, lang);
    });
  }, [query, categoryFilter, planFilter, lang]);

  const entryById = useMemo(() => {
    const map = new Map<string, GlossaryItem>();
    for (const item of GLOSSARY_ENTRIES) {
      map.set(item.id, item);
    }
    return map;
  }, []);

  if (!isOpen) return null;

  const getCategoryLabel = (cat: GlossaryCategory) => {
    if (cat === "acronym") return lang === "es" ? "Acrónimo / Sigla" : "Acronym";
    if (cat === "term") return lang === "es" ? "Término Técnico" : "Technical Term";
    return lang === "es" ? "Vocablo Político-Territorial" : "Policy / Civic Term";
  };

  const getCategoryStyles = (cat: GlossaryCategory) => {
    if (cat === "acronym") {
      return "bg-renace-soft text-renace border-renace-border dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-500/35";
    }
    if (cat === "term") {
      return "bg-amberAlert-soft text-amberAlert border-amberAlert-border dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-500/35";
    }
    return "bg-plan7t-soft text-plan7t border-plan7t-border dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-500/35";
  };

  const getPlanBadgeStyles = (plan: GlossaryPlanScope) => {
    if (plan === "7T") return "bg-plan7t text-white dark:bg-rose-500 dark:text-slate-950";
    if (plan === "Renace") return "bg-renace text-white dark:bg-sky-500 dark:text-slate-950";
    return "bg-synergy text-white dark:bg-emerald-500 dark:text-slate-950";
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-modal-title"
      onClick={onClose}
    >
      <div
        className="bento-glass relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-700 sm:px-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-synergy-soft px-2.5 py-0.5 text-xs font-bold text-synergy dark:bg-emerald-950/70 dark:text-emerald-300">
              <BookA className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === "es"
                  ? `Glosario Unificado · ${GLOSSARY_ENTRIES.length} Entradas Verificadas`
                  : `Unified Glossary · ${GLOSSARY_ENTRIES.length} Verified Entries`}
              </span>
            </div>
            <h2
              id="glossary-modal-title"
              className="mt-1.5 font-display text-lg font-extrabold text-slateInk dark:text-white sm:text-xl"
            >
              {lang === "es"
                ? "Glosario de Términos, Acrónimos y Vocablos"
                : "Glossary of Terms, Acronyms & Civic Vocabulary"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={dict.closeLabel}
            className="rounded-xl border border-slate-200 bg-white p-2 text-slateSubtle transition hover:bg-slate-100 hover:text-slateInk focus:outline-none focus-visible:ring-2 focus-visible:ring-renace dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Search & Filter Controls */}
        <div className="space-y-3 border-b border-slate-200 bg-slate-50/80 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/70 sm:px-6">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slateSubtle dark:text-slate-400"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "es"
                    ? "Buscar acrónimo, término o vocablo (ej. ACA, CPP, SPNF, Ecosocialismo)..."
                    : "Search acronym, technical or civic term (e.g. ACA, CPP, NFPS, Ecosocialism)..."
                }
                aria-label={
                  lang === "es" ? "Filtrar entradas del glosario" : "Filter glossary entries"
                }
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slateInk placeholder:text-slateSubtle focus:border-renace focus:outline-none focus-visible:ring-2 focus-visible:ring-renace dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-400"
              />
            </div>

            {query || categoryFilter !== "all" || planFilter !== "all" ? (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategoryFilter("all");
                  setPlanFilter("all");
                }}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slateSubtle transition hover:text-slateInk dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === "es" ? "Restablecer" : "Reset"}</span>
              </button>
            ) : null}
          </div>

          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Categorías">
              {(
                [
                  {
                    id: "all",
                    es: `Todos (${countsByCategory.all})`,
                    en: `All (${countsByCategory.all})`,
                  },
                  {
                    id: "acronym",
                    es: `Acrónimos y Siglas (${countsByCategory.acronym})`,
                    en: `Acronyms (${countsByCategory.acronym})`,
                  },
                  {
                    id: "term",
                    es: `Términos Técnicos (${countsByCategory.term})`,
                    en: `Technical Terms (${countsByCategory.term})`,
                  },
                  {
                    id: "vocab",
                    es: `Vocablos Políticos y Territoriales (${countsByCategory.vocab})`,
                    en: `Civic Vocabulary (${countsByCategory.vocab})`,
                  },
                ] as const
              ).map((cat) => {
                const active = categoryFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryFilter(cat.id)}
                    aria-pressed={active}
                    className={`rounded-xl px-3 py-1 text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-renace ${
                      active
                        ? "bg-slateInk text-white dark:bg-sky-500 dark:text-slate-950"
                        : "border border-slate-200 bg-white text-slateSubtle hover:text-slateInk dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    }`}
                  >
                    {lang === "es" ? cat.es : cat.en}
                  </button>
                );
              })}
            </div>

            {/* Plan Scope Filter */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Plan">
              {(
                [
                  { id: "all", es: "Ambos planes", en: "All plans" },
                  { id: "7T", es: "Plan 7T", en: "7T Plan" },
                  { id: "Renace", es: "Renace", en: "Renace" },
                  { id: "Dual", es: "Dual", en: "Dual" },
                ] as const
              ).map((p) => {
                const active = planFilter === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPlanFilter(p.id)}
                    aria-pressed={active}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-renace ${
                      active
                        ? "bg-synergy text-white dark:bg-emerald-500 dark:text-slate-950"
                        : "border border-slate-200 bg-white text-slateSubtle hover:text-slateInk dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    }`}
                  >
                    {lang === "es" ? p.es : p.en}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Entries Grid */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          {filteredEntries.length === 0 ? (
            <div className="py-12 text-center text-sm text-slateSubtle dark:text-slate-400">
              {lang === "es"
                ? "No hay entradas que coincidan con tu búsqueda o filtros actuales."
                : "No glossary entries match your current search or filters."}
            </div>
          ) : (
            <div className="grid gap-3.5 md:grid-cols-2">
              {filteredEntries.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/80"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${getCategoryStyles(
                          item.category
                        )}`}
                      >
                        {getCategoryLabel(item.category)}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${getPlanBadgeStyles(
                          item.plan
                        )}`}
                      >
                        {item.plan}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-base font-extrabold text-slateInk dark:text-white">
                      {lang === "es" ? item.termEs : item.termEn}
                    </h3>
                    <div className="text-xs font-semibold text-renace dark:text-sky-400">
                      {lang === "es" ? item.subtitleEs : item.subtitleEn}
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-slateSubtle dark:text-slate-300">
                      {lang === "es" ? item.definitionEs : item.definitionEn}
                    </p>

                    <div className="mt-2.5 rounded-xl bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slateInk dark:bg-slate-950/70 dark:text-slate-200">
                      <span className="font-bold text-synergy dark:text-emerald-400">
                        {lang === "es" ? "Aplicación práctica: " : "Practical role: "}
                      </span>
                      {lang === "es" ? item.contextEs : item.contextEn}
                    </div>
                  </div>

                  {item.relatedIds.length > 0 ? (
                    <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-200/70 pt-2.5 dark:border-slate-800">
                      <span className="text-[10px] font-bold uppercase tracking-wide text-slateSubtle dark:text-slate-400">
                        {lang === "es" ? "Relacionados:" : "Related:"}
                      </span>
                      {item.relatedIds.map((relId) => {
                        const rel = entryById.get(relId);
                        if (!rel) return null;
                        return (
                          <button
                            key={rel.id}
                            type="button"
                            onClick={() => {
                              setCategoryFilter("all");
                              setPlanFilter("all");
                              setQuery(lang === "es" ? rel.termEs : rel.termEn);
                            }}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slateInk transition hover:border-renace hover:text-renace dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-sky-300"
                          >
                            {lang === "es" ? rel.termEs : rel.termEn}
                          </button>
                        );
                      })}
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
