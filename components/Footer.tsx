"use client";

import { OFFICIAL_DOCUMENTS } from "@/data/documents";
import { DICTIONARY, type Language } from "@/data/i18n";
import type { LegalSectionId } from "@/data/legal";
import { CREATOR_LINKTREE_URL } from "@/lib/siteUrl";
import { ExternalLink, FileText } from "lucide-react";

interface FooterProps {
  lang: Language;
  onOpenDocs: () => void;
  onOpenLegal: (tab: LegalSectionId) => void;
  onOpenGlossary: () => void;
}

export function Footer({ lang, onOpenDocs, onOpenLegal, onOpenGlossary }: FooterProps) {
  const dict = DICTIONARY[lang];

  return (
    <footer className="mt-14 border-t border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="space-y-2.5">
            <div className="font-display text-base font-extrabold text-slateInk dark:text-white">
              {dict.portalTitle}
            </div>
            <p className="text-xs leading-relaxed text-slateSubtle dark:text-slate-300">
              {dict.footerSources}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1 text-xs font-semibold text-renace dark:text-sky-400">
              <button
                type="button"
                onClick={() => onOpenLegal("terms")}
                className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-renace rounded"
              >
                {lang === "es" ? "Términos de Uso" : "Terms of Use"}
              </button>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={() => onOpenLegal("privacy")}
                className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-renace rounded"
              >
                {lang === "es" ? "Política de Privacidad" : "Privacy Policy"}
              </button>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={() => onOpenLegal("legalBasis")}
                className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-renace rounded"
              >
                {lang === "es" ? "Bases Legales" : "Legal Basis"}
              </button>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={onOpenGlossary}
                className="hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-synergy rounded text-synergy dark:text-emerald-400"
              >
                {lang === "es" ? "Glosario de Términos" : "Glossary"}
              </button>
            </div>
          </div>

          <div className="space-y-2 md:col-span-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slateSubtle dark:text-slate-400">
                {lang === "es"
                  ? "Documentos Oficiales de Referencia (PDF)"
                  : "Official Reference Documents (PDF)"}
              </h3>
              <button
                type="button"
                onClick={onOpenDocs}
                className="inline-flex items-center gap-1 text-xs font-bold text-renace hover:underline dark:text-sky-400"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === "es" ? "Abrir Centro Documental" : "Open Document Hub"}</span>
              </button>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {OFFICIAL_DOCUMENTS.map((doc) => (
                <a
                  key={doc.id}
                  href={doc.driveViewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs transition hover:border-renace/50 hover:bg-white dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-sky-500/40"
                >
                  <div>
                    <div className="font-display font-bold text-slateInk dark:text-slate-100">
                      {lang === "es" ? doc.shortTitleEs : doc.shortTitleEn}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slateSubtle dark:text-slate-400">
                      {lang === "es" ? doc.metadataEs : doc.metadataEn}
                    </div>
                  </div>
                  <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-renace dark:text-sky-400" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slateSubtle dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center">
          <span>{dict.footerRights}</span>
          <span className="font-semibold text-slateInk dark:text-slate-200">
            {lang === "es" ? "Diseñado por " : "Designed by "}
            <a
              href={CREATOR_LINKTREE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-renace underline decoration-renace/40 underline-offset-4 transition hover:text-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-renace rounded dark:text-sky-400 dark:hover:text-sky-300"
            >
              @ejavierds
            </a>
            {lang === "es" ? " y potenciado con IA" : " and powered by AI"}
          </span>
        </div>
      </div>
    </footer>
  );
}
