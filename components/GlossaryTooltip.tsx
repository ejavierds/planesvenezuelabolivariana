"use client";

import { GLOSSARY, type Language } from "@/data/i18n";
import { HelpCircle } from "lucide-react";
import { useId, useState } from "react";

interface GlossaryTooltipProps {
  termKey: keyof typeof GLOSSARY | string;
  lang: Language;
  label?: string;
}

export function GlossaryTooltip({ termKey, lang, label }: GlossaryTooltipProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();
  const entry = GLOSSARY[termKey];

  if (!entry) {
    return <span className="font-semibold">{label ?? termKey}</span>;
  }

  const fullTitle = lang === "es" ? entry.fullEs : entry.fullEn;
  const description = lang === "es" ? entry.descEs : entry.descEn;

  return (
    <span
      className="relative inline-flex items-center gap-0.5 align-baseline"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onBlur={() => setOpen(false)}
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        className="inline-flex items-center gap-1 rounded px-1 py-0.5 font-semibold text-renace underline decoration-renace/40 decoration-dotted underline-offset-4 transition hover:bg-renace-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-renace dark:text-sky-400 dark:decoration-sky-400/50 dark:hover:bg-sky-950/60"
      >
        <span>{label ?? entry.term}</span>
        <HelpCircle className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
      </button>

      {open ? (
        <span
          id={tooltipId}
          role="tooltip"
          className="bento-glass absolute bottom-full left-1/2 z-50 mb-2 w-72 -translate-x-1/2 rounded-xl p-3 text-left text-xs shadow-xl"
        >
          <span className="block font-display font-bold text-slateInk dark:text-slate-100">
            {entry.term} — {fullTitle}
          </span>
          <span className="mt-1 block leading-relaxed text-slateSubtle dark:text-slate-300">
            {description}
          </span>
        </span>
      ) : null}
    </span>
  );
}
