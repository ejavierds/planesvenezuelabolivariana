"use client";

import { DICTIONARY, type Language } from "@/data/i18n";
import {
  LEGAL_LAST_UPDATED_EN,
  LEGAL_LAST_UPDATED_ES,
  LEGAL_SECTIONS,
  type LegalSectionId,
} from "@/data/legal";
import { BookMarked, FileText, Lock, Scale, ShieldCheck, X } from "lucide-react";
import { useEffect, useState } from "react";

interface LegalModalProps {
  isOpen: boolean;
  initialTab: LegalSectionId;
  lang: Language;
  onClose: () => void;
  onOpenDocs: () => void;
}

export function LegalModal({
  isOpen,
  initialTab,
  lang,
  onClose,
  onOpenDocs,
}: LegalModalProps) {
  const [activeTab, setActiveTab] = useState<LegalSectionId>(initialTab);
  const dict = DICTIONARY[lang];

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeSection =
    LEGAL_SECTIONS.find((s) => s.id === activeTab) ?? LEGAL_SECTIONS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="bento-glass relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-700 sm:px-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-renace-soft px-2.5 py-0.5 text-xs font-bold text-renace dark:bg-sky-950/70 dark:text-sky-300">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === "es"
                  ? "Marco Legal, Privacidad y Condiciones"
                  : "Legal Framework, Privacy & Terms"}
              </span>
            </div>
            <h2
              id="legal-modal-title"
              className="mt-1.5 font-display text-lg font-extrabold text-slateInk dark:text-white sm:text-xl"
            >
              {activeSection
                ? lang === "es"
                  ? activeSection.headingEs
                  : activeSection.headingEn
                : ""}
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

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label={lang === "es" ? "Secciones legales" : "Legal sections"}
          className="flex flex-wrap gap-2 border-b border-slate-200 bg-slate-50/80 px-5 py-3 dark:border-slate-800 dark:bg-slate-900/70 sm:px-6"
        >
          {LEGAL_SECTIONS.map((sec) => {
            const active = activeTab === sec.id;
            const Icon =
              sec.id === "terms" ? Scale : sec.id === "privacy" ? Lock : BookMarked;
            return (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(sec.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-renace ${
                  active
                    ? "bg-slateInk text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
                    : "border border-slate-200 bg-white text-slateSubtle hover:text-slateInk dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === "es" ? sec.labelEs : sec.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Section Body */}
        {activeSection ? (
          <div role="tabpanel" className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
            <div className="rounded-2xl border border-slate-200 bg-white/85 p-4 dark:border-slate-700 dark:bg-slate-900/75">
              <div className="text-[11px] font-bold uppercase tracking-wider text-renace dark:text-sky-400">
                {lang === "es" ? activeSection.badgeEs : activeSection.badgeEn}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slateSubtle dark:text-slate-300 sm:text-sm">
                {lang === "es" ? activeSection.introEs : activeSection.introEn}
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {activeSection.clauses.map((clause) => (
                <article
                  key={clause.code}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white/90 p-4 dark:border-slate-700 dark:bg-slate-900/80"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="kpi-num rounded-md bg-slateInk px-2 py-0.5 text-[11px] font-extrabold text-white dark:bg-sky-500 dark:text-slate-950">
                        {clause.code}
                      </span>
                      <h3 className="font-display text-sm font-extrabold text-slateInk dark:text-white">
                        {lang === "es" ? clause.titleEs : clause.titleEn}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slateSubtle dark:text-slate-300">
                      {lang === "es" ? clause.bodyEs : clause.bodyEn}
                    </p>
                  </div>

                  {clause.referenceEs ? (
                    <div className="mt-3 border-t border-slate-200/70 pt-2 text-[11px] font-bold text-synergy dark:border-slate-800 dark:text-emerald-400">
                      {lang === "es" ? clause.referenceEs : clause.referenceEn}
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {/* Footer Bar inside Modal */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/90 px-5 py-3 text-xs dark:border-slate-800 dark:bg-slate-950/80 sm:px-6">
          <span className="text-slateSubtle dark:text-slate-400">
            {lang === "es" ? "Última actualización: " : "Last updated: "}
            <strong className="text-slateInk dark:text-slate-200">
              {lang === "es" ? LEGAL_LAST_UPDATED_ES : LEGAL_LAST_UPDATED_EN}
            </strong>{" "}
            · CC BY-NC-SA 4.0
          </span>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenDocs();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-plan7t-border bg-plan7t-soft px-3 py-1.5 text-xs font-bold text-plan7t transition hover:bg-rose-100 dark:border-rose-500/40 dark:bg-rose-950/60 dark:text-rose-300"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {lang === "es" ? "Consultar Documentos Oficiales" : "View Official Documents"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
