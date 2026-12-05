"use client";

import { DICTIONARY, type Language, type ViewMode } from "@/data/i18n";
import { BookA, BookOpen, Compass, FileText, GitMerge, Globe, Layers, Search } from "lucide-react";

interface NavbarDualProps {
  lang: Language;
  onToggleLang: () => void;
  activeView: ViewMode;
  onChangeView: (view: ViewMode) => void;
  onOpenDocs: () => void;
  onOpenSearch: () => void;
  onOpenGlossary: () => void;
}

export function NavbarDual({
  lang,
  onToggleLang,
  activeView,
  onChangeView,
  onOpenDocs,
  onOpenSearch,
  onOpenGlossary,
}: NavbarDualProps) {
  const dict = DICTIONARY[lang];

  const tabs: { id: ViewMode; label: string; icon: typeof Compass; activeStyle: string }[] = [
    {
      id: "dual",
      label: dict.navViews.dual,
      icon: Layers,
      activeStyle: "bg-slateInk text-white dark:bg-slate-100 dark:text-slate-950 shadow-sm",
    },
    {
      id: "plan7t",
      label: dict.navViews.plan7t,
      icon: BookOpen,
      activeStyle: "bg-plan7t text-white dark:bg-rose-500 dark:text-slate-950 shadow-sm",
    },
    {
      id: "renace",
      label: dict.navViews.renace,
      icon: Compass,
      activeStyle: "bg-renace text-white dark:bg-sky-500 dark:text-slate-950 shadow-sm",
    },
    {
      id: "integration",
      label: dict.navViews.integration,
      icon: GitMerge,
      activeStyle: "bg-synergy text-white dark:bg-emerald-500 dark:text-slate-950 shadow-sm",
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-canvas/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-3 py-2.5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onChangeView("dual")}
            className="flex min-w-0 items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-renace rounded-lg"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-plan7t via-slateInk to-renace text-white shadow-sm">
              <span className="font-display text-sm font-extrabold tracking-tight">VE</span>
            </div>
            <div className="min-w-0">
              <div className="truncate font-display text-sm font-extrabold tracking-tight text-slateInk dark:text-slate-100 sm:text-base">
                {dict.portalTitle}
              </div>
              <div className="hidden truncate text-xs text-slateSubtle dark:text-slate-400 md:block">
                {dict.portalSubtitle}
              </div>
            </div>
          </button>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Instant Search Button (Ctrl+K) */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slateSubtle shadow-sm transition hover:border-slate-300 hover:text-slateInk focus:outline-none focus-visible:ring-2 focus-visible:ring-renace dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
              aria-label={dict.searchButton}
            >
              <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{dict.searchButton}</span>
              <kbd className="hidden rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slateSubtle dark:bg-slate-800 dark:text-slate-400 md:inline">
                Ctrl K
              </kbd>
            </button>

            {/* Glossary Button */}
            <button
              type="button"
              onClick={onOpenGlossary}
              className="inline-flex items-center gap-1.5 rounded-xl border border-synergy-border bg-synergy-soft px-2.5 py-1.5 text-xs font-bold text-synergy shadow-sm transition hover:bg-emerald-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-synergy dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
            >
              <BookA className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{lang === "es" ? "Glosario" : "Glossary"}</span>
            </button>

            {/* Persistent Official PDFs Button */}
            <button
              type="button"
              onClick={onOpenDocs}
              className="inline-flex items-center gap-1.5 rounded-xl border border-plan7t-border bg-plan7t-soft px-2.5 py-1.5 text-xs font-bold text-plan7t shadow-sm transition hover:bg-rose-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-plan7t dark:border-rose-500/40 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-900/60"
            >
              <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{dict.docsButton}</span>
            </button>

            {/* ES / EN Toggle */}
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === "es" ? "Switch language to English" : "Cambiar idioma a Español"}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slateInk shadow-sm transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-renace dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <Globe className="h-3.5 w-3.5 text-renace dark:text-sky-400" aria-hidden="true" />
              <span>{lang === "es" ? "ES / EN" : "EN / ES"}</span>
            </button>
          </div>
        </div>

        {/* Sticky Pill View Switcher */}
        <nav
          aria-label={lang === "es" ? "Conmutador de enfoque estratégico" : "Strategic view switcher"}
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeView(tab.id)}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-renace sm:text-sm ${
                  isActive
                    ? tab.activeStyle
                    : "border border-slate-200/90 bg-white/80 text-slateSubtle hover:bg-slate-100 hover:text-slateInk dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
