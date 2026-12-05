"use client";

import { OFFICIAL_DOCUMENTS, toDrivePreviewUrl, type OfficialDocument } from "@/data/documents";
import { DICTIONARY, type Language } from "@/data/i18n";
import { CheckCircle2, ExternalLink, Eye, FileText, Info, X } from "lucide-react";
import { useEffect, useState } from "react";

interface DocumentHubModalProps {
  isOpen: boolean;
  initialDocId?: OfficialDocument["id"];
  lang: Language;
  onClose: () => void;
}

export function DocumentHubModal({ isOpen, initialDocId, lang, onClose }: DocumentHubModalProps) {
  const [activePreviewId, setActivePreviewId] = useState<OfficialDocument["id"] | null>(
    initialDocId ?? null
  );
  const [iframeLoading, setIframeLoading] = useState(false);

  const dict = DICTIONARY[lang];

  useEffect(() => {
    if (isOpen && initialDocId) {
      setActivePreviewId(initialDocId);
      setIframeLoading(true);
    }
  }, [isOpen, initialDocId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeDoc = OFFICIAL_DOCUMENTS.find((d) => d.id === activePreviewId) ?? null;

  const handleActivatePreview = (docId: OfficialDocument["id"]) => {
    setActivePreviewId(docId);
    setIframeLoading(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-hub-title"
      onClick={onClose}
    >
      <div
        className="bento-glass relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-slate-700 sm:px-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-synergy-soft px-2.5 py-0.5 text-xs font-bold text-synergy dark:bg-emerald-950/70 dark:text-emerald-300">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === "es" ? "Fuentes Primarias Verificadas" : "Verified Primary Sources"}</span>
            </div>
            <h2
              id="doc-hub-title"
              className="mt-1.5 font-display text-lg font-extrabold text-slateInk dark:text-white sm:text-xl"
            >
              {lang === "es"
                ? "Centro Documental Oficial (Google Drive PDF)"
                : "Official Document Hub (Google Drive PDF)"}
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

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6">
          <div className="grid gap-4 md:grid-cols-2">
            {OFFICIAL_DOCUMENTS.map((doc) => {
              const is7T = doc.accent === "plan7t";
              const isPreviewing = activePreviewId === doc.id;
              return (
                <article
                  key={doc.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 transition sm:p-5 ${
                    is7T
                      ? "border-plan7t-border bg-plan7t-soft/65 dark:border-rose-500/35 dark:bg-rose-950/25"
                      : "border-renace-border bg-renace-soft/65 dark:border-sky-500/35 dark:bg-sky-950/25"
                  } ${isPreviewing ? "ring-2 ring-slateInk dark:ring-sky-400" : ""}`}
                >
                  <div>
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        is7T
                          ? "bg-plan7t text-white dark:bg-rose-500 dark:text-slate-950"
                          : "bg-renace text-white dark:bg-sky-500 dark:text-slate-950"
                      }`}
                    >
                      {lang === "es" ? doc.badgeEs : doc.badgeEn}
                    </span>
                    <h3 className="mt-2.5 font-display text-base font-extrabold leading-snug text-slateInk dark:text-white">
                      {lang === "es" ? doc.titleEs : doc.titleEn}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-slateSubtle dark:text-slate-300">
                      {lang === "es" ? doc.metadataEs : doc.metadataEn}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slateSubtle dark:text-slate-300">
                      {lang === "es" ? doc.subtitleEs : doc.subtitleEn}
                    </p>

                    <ul className="mt-3 space-y-1">
                      {(lang === "es" ? doc.highlightsEs : doc.highlightsEn).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-1.5 text-xs text-slateInk dark:text-slate-200"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              is7T ? "text-plan7t dark:text-rose-400" : "text-renace dark:text-sky-400"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-slate-200/70 dark:border-slate-700/70">
                    <button
                      type="button"
                      onClick={() => handleActivatePreview(doc.id)}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition focus:outline-none focus-visible:ring-2 ${
                        is7T
                          ? "bg-plan7t text-white hover:bg-rose-900 focus-visible:ring-plan7t dark:bg-rose-500 dark:text-slate-950 dark:hover:bg-rose-400"
                          : "bg-renace text-white hover:bg-sky-800 focus-visible:ring-renace dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                      }`}
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{dict.readHere}</span>
                    </button>

                    <a
                      href={doc.driveViewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slateInk transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-renace dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{dict.openDrive}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Embedded PDF Viewer (/preview) */}
          {activeDoc ? (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900 sm:p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slateSubtle dark:text-slate-400">
                    {lang === "es" ? "Visor embebido (/preview)" : "Embedded viewer (/preview)"}
                  </span>
                  <h4 className="font-display text-sm font-bold text-slateInk dark:text-white">
                    {lang === "es" ? activeDoc.shortTitleEs : activeDoc.shortTitleEn}
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={activeDoc.driveViewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-renace hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-400"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === "es" ? "Abrir en pestaña nueva" : "Open in new tab"}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActivePreviewId(null)}
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slateSubtle hover:text-slateInk dark:border-slate-700 dark:text-slate-300"
                  >
                    {lang === "es" ? "Ocultar visor" : "Hide viewer"}
                  </button>
                </div>
              </div>

              <div className="mb-3 flex items-start gap-2 rounded-xl border border-amberAlert-border bg-amberAlert-soft px-3 py-2 text-xs text-amberAlert dark:border-amber-500/30 dark:bg-amber-950/40 dark:text-amber-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === "es"
                    ? "Si tu navegador o extensión bloquea iframes de terceros, utiliza el botón 'Abrir / Descargar en Google Drive' para leer el documento completo."
                    : "If your browser or privacy extension blocks third-party iframes, use 'Open / Download on Google Drive' to inspect the full PDF."}
                </span>
              </div>

              <div className="relative h-[60vh] min-h-[380px] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-950">
                {iframeLoading ? (
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-100/95 p-6 text-center dark:bg-slate-950/95"
                    aria-live="polite"
                  >
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-renace dark:border-slate-700 dark:border-t-sky-400" />
                    <p className="text-xs font-semibold text-slateSubtle dark:text-slate-300">
                      {lang === "es"
                        ? "Cargando vista previa segura desde Google Drive..."
                        : "Loading secure preview from Google Drive..."}
                    </p>
                  </div>
                ) : null}

                <iframe
                  key={activeDoc.id}
                  src={toDrivePreviewUrl(activeDoc.driveViewUrl)}
                  title={lang === "es" ? activeDoc.titleEs : activeDoc.titleEn}
                  loading="lazy"
                  allow="autoplay"
                  onLoad={() => setIframeLoading(false)}
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
