"use client";

import type { Language } from "@/data/i18n";
import { Contrast, Moon, Sun } from "lucide-react";

export type FontScale = "sm" | "md" | "lg";

interface AccessibilityBarProps {
  lang: Language;
  isDark: boolean;
  onToggleDark: () => void;
  fontScale: FontScale;
  onChangeFontScale: (scale: FontScale) => void;
  highContrast: boolean;
  onToggleHighContrast: () => void;
}

export function AccessibilityBar({
  lang,
  isDark,
  onToggleDark,
  fontScale,
  onChangeFontScale,
  highContrast,
  onToggleHighContrast,
}: AccessibilityBarProps) {
  const scales: { id: FontScale; label: string; ariaEs: string; ariaEn: string }[] = [
    { id: "sm", label: "A-", ariaEs: "Reducir tamaño de texto", ariaEn: "Decrease text size" },
    { id: "md", label: "A", ariaEs: "Tamaño de texto estándar", ariaEn: "Standard text size" },
    { id: "lg", label: "A+", ariaEs: "Aumentar tamaño de texto", ariaEn: "Increase text size" },
  ];

  return (
    <div
      className="border-b border-slate-200/80 bg-white/75 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/75"
      role="region"
      aria-label={lang === "es" ? "Controles de accesibilidad" : "Accessibility controls"}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 py-1.5 text-xs sm:px-6">
        <div className="flex items-center gap-2 text-slateSubtle dark:text-slate-400">
          <span className="inline-block h-2 w-2 rounded-full bg-synergy dark:bg-emerald-400" aria-hidden="true" />
          <span className="font-medium">
            {lang === "es"
              ? "Atlas Cívico WCAG 2.1 AAA · Lectura universal sin fatiga"
              : "WCAG 2.1 AAA Civic Atlas · Low-strain universal reading"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {/* Font Scale Selector */}
          <div
            className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50/90 p-0.5 dark:border-slate-700 dark:bg-slate-900"
            role="group"
            aria-label={lang === "es" ? "Tamaño de tipografía" : "Font size"}
          >
            {scales.map((item) => {
              const active = fontScale === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeFontScale(item.id)}
                  aria-pressed={active}
                  aria-label={lang === "es" ? item.ariaEs : item.ariaEn}
                  className={`rounded-md px-2 py-0.5 font-display font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-renace ${
                    active
                      ? "bg-slateInk text-white dark:bg-sky-500 dark:text-slate-950"
                      : "text-slateSubtle hover:text-slateInk dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* High Contrast Toggle */}
          <button
            type="button"
            onClick={onToggleHighContrast}
            aria-pressed={highContrast}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-renace ${
              highContrast
                ? "border-slateInk bg-slateInk text-white dark:border-white dark:bg-white dark:text-slate-950"
                : "border-slate-200 bg-white text-slateSubtle hover:text-slateInk dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            }`}
          >
            <Contrast className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{lang === "es" ? "Alto Contraste" : "High Contrast"}</span>
          </button>

          {/* Light / Dark Toggle */}
          <button
            type="button"
            onClick={onToggleDark}
            aria-pressed={isDark}
            aria-label={
              lang === "es"
                ? isDark
                  ? "Cambiar a modo claro"
                  : "Cambiar a modo oscuro"
                : isDark
                  ? "Switch to light mode"
                  : "Switch to dark mode"
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slateInk transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-renace dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>{lang === "es" ? "Claro" : "Light"}</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-renace" aria-hidden="true" />
                <span>{lang === "es" ? "Oscuro" : "Dark"}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
