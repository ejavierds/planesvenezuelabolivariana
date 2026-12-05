"use client";

import { OFFICIAL_DOCUMENTS } from "@/data/documents";
import { DICTIONARY, type Language } from "@/data/i18n";
import { GITHUB_REPO_URL } from "@/lib/siteUrl";
import { ExternalLink, FileText, GitBranch, ShieldCheck } from "lucide-react";

interface FooterProps {
  lang: Language;
  onOpenDocs: () => void;
}

export function Footer({ lang, onOpenDocs }: FooterProps) {
  const dict = DICTIONARY[lang];

  return (
    <footer className="mt-14 border-t border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="space-y-2">
            <div className="font-display text-base font-extrabold text-slateInk dark:text-white">
              {dict.portalTitle}
            </div>
            <p className="text-xs leading-relaxed text-slateSubtle dark:text-slate-300">
              {dict.footerSources}
            </p>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-synergy-soft px-2.5 py-1 text-[11px] font-bold text-synergy dark:bg-emerald-950/60 dark:text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WCAG 2.1 AAA · SVG Nativo · Next.js Edge SSG</span>
            </div>
          </div>

          <div className="space-y-2 md:col-span-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slateSubtle dark:text-slate-400">
                {lang === "es"
                  ? "Documentos Oficiales de Referencia (Google Drive)"
                  : "Official Reference Documents (Google Drive)"}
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
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-renace hover:underline dark:text-sky-400"
            >
              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slateInk dark:text-slate-200">{dict.footerCredit}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
