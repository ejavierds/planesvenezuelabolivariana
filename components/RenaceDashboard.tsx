"use client";

import type { AudienceProfile, Language } from "@/data/i18n";
import {
  DEBT_BREAKDOWN_2025,
  MACRO_PROJECTIONS_2025_2036,
  RENACE_DIAGNOSIS_METRICS,
  RENACE_PILLARS,
  RENACE_RISKS,
  STRATEGIC_ASSETS,
  type RenacePillar,
  type RenaceRisk,
} from "@/data/venezuelaRenace";
import { AlertTriangle, Building2, Compass, FileText, ShieldAlert, TrendingUp } from "lucide-react";
import { useState } from "react";
import { GlossaryTooltip } from "./GlossaryTooltip";

interface RenaceDashboardProps {
  lang: Language;
  selectedAudience: AudienceProfile;
  onOpenDocs: () => void;
}

export function RenaceDashboard({ lang, selectedAudience, onOpenDocs }: RenaceDashboardProps) {
  const [activePillarId, setActivePillarId] = useState<RenacePillar["id"]>("P1");
  const [riskFilter, setRiskFilter] = useState<"all" | RenaceRisk["category"]>("all");
  const [hoveredYear, setHoveredYear] = useState<number>(2036);

  const activePillar =
    RENACE_PILLARS.find((p) => p.id === activePillarId) ?? RENACE_PILLARS[0];

  const hoveredRow =
    MACRO_PROJECTIONS_2025_2036.find((r) => r.year === hoveredYear) ??
    MACRO_PROJECTIONS_2025_2036[MACRO_PROJECTIONS_2025_2036.length - 1];

  const filteredRisks =
    riskFilter === "all"
      ? RENACE_RISKS
      : RENACE_RISKS.filter((r) => r.category === riskFilter);

  // SVG Donut Geometry for USD 237.5B Debt Breakdown
  const donutRadius = 62;
  const donutCircumference = 2 * Math.PI * donutRadius;
  let accumulatedPct = 0;
  const donutSegments = DEBT_BREAKDOWN_2025.map((cat) => {
    const dashLength = (cat.sharePercent / 100) * donutCircumference;
    const dashOffset = -(accumulatedPct / 100) * donutCircumference;
    accumulatedPct += cat.sharePercent;
    return { ...cat, dashLength, dashOffset };
  });

  // SVG Chart 1: GDP Stacked Bars (2025–2036)
  const gdpChartMax = 310;

  // SVG Chart 2: Crude Mbd + SPNF Fiscal Path
  const crudeChartMax = 3.2;

  return (
    <section aria-labelledby="renace-heading" className="space-y-6">
      {/* Header Banner */}
      <div className="bento-glass rounded-3xl border-renace-border/80 p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-renace-soft px-3 py-1 text-xs font-bold text-renace dark:bg-sky-950/70 dark:text-sky-300">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === "es"
                  ? "República Bolivariana de Venezuela · Noviembre 2026 (97 págs.)"
                  : "Bolivarian Republic of Venezuela · November 2026 (97 pp.)"}
              </span>
            </div>

            <h2
              id="renace-heading"
              className="mt-3 font-display text-2xl font-extrabold text-slateInk dark:text-white sm:text-3xl"
            >
              {lang === "es"
                ? "Plan Venezuela Renace: Recuperación y Prosperidad (2026–2036)"
                : "Venezuela Renace Plan: Recovery & Prosperity (2026–2036)"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slateSubtle dark:text-slate-300">
              {lang === "es"
                ? "Programa decenal en 4 Pilares y 44 iniciativas verificables para reconstruir el país tras los sismos de junio 2026 ("
                : "Ten-year program spanning 4 Pillars and 44 verifiable initiatives to rebuild after the June 2026 earthquakes ("}
              <GlossaryTooltip termKey="GRADE" lang={lang} />
              {lang === "es" ? "), estabilizar el " : "), balance "}
              <GlossaryTooltip termKey="SPNF" lang={lang} />
              {lang === "es" ? ", reestructurar USD 237,5 MMM de deuda y adherirse a " : ", restructure USD 237.5B in debt, and adopt "}
              <GlossaryTooltip termKey="EITI" lang={lang} />
              {" / "}
              <GlossaryTooltip termKey="BEPS" lang={lang} />
              {"."}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenDocs}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-renace-border bg-renace-soft px-4 py-2.5 text-xs font-bold text-renace transition hover:bg-sky-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-renace dark:border-sky-500/40 dark:bg-sky-950/60 dark:text-sky-300"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>{lang === "es" ? "Leer Renace (97 págs.)" : "Read Renace (97 pp.)"}</span>
          </button>
        </div>

        {/* Starting Diagnosis Grid */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {RENACE_DIAGNOSIS_METRICS.map((m) => {
            const pillColor =
              m.tone === "amber"
                ? "text-amberAlert dark:text-amber-400"
                : m.tone === "synergy"
                  ? "text-synergy dark:text-emerald-400"
                  : "text-renace dark:text-sky-400";
            return (
              <div
                key={m.id}
                className="rounded-2xl border border-slate-200/90 bg-white/85 p-4 dark:border-slate-700 dark:bg-slate-900/75"
              >
                <div className="text-xs font-semibold text-slateSubtle dark:text-slate-300">
                  {lang === "es" ? m.labelEs : m.labelEn}
                </div>
                <div className={`kpi-num mt-1 text-xl font-extrabold ${pillColor}`}>{m.value}</div>
                <p className="mt-1 text-xs leading-relaxed text-slateSubtle dark:text-slate-400">
                  {lang === "es" ? m.detailEs : m.detailEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Native SVG Charts Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* SVG Chart 1: Nominal GDP Stacked (Non-Oil vs Oil) 2025-2036 */}
        <div className="bento-glass rounded-3xl p-5 shadow-sm lg:col-span-7 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-renace dark:text-sky-400">
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{lang === "es" ? "Trayectoria Macro 2025–2036 (SVG)" : "Macro Trajectory 2025–2036 (SVG)"}</span>
              </div>
              <h3 className="mt-0.5 font-display text-base font-extrabold text-slateInk dark:text-white sm:text-lg">
                {lang === "es"
                  ? "PIB Nominal: No Petrolero vs. Hidrocarburos (USD MMM)"
                  : "Nominal GDP: Non-Oil vs. Hydrocarbons (USD Billions)"}
              </h3>
            </div>

            <div className="flex items-center gap-3 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1.5 text-slateInk dark:text-slate-200">
                <span className="h-2.5 w-2.5 rounded-sm bg-synergy dark:bg-emerald-400" />
                {lang === "es" ? "No Petrolero" : "Non-Oil"}
              </span>
              <span className="inline-flex items-center gap-1.5 text-slateInk dark:text-slate-200">
                <span className="h-2.5 w-2.5 rounded-sm bg-renace dark:bg-sky-400" />
                {lang === "es" ? "Hidrocarburos" : "Hydrocarbons"}
              </span>
            </div>
          </div>

          {hoveredRow ? (
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 rounded-2xl border border-slate-200 bg-slate-50/90 px-4 py-2 text-xs dark:border-slate-700 dark:bg-slate-900/80">
              <span className="kpi-num font-extrabold text-renace dark:text-sky-400">
                {hoveredRow.year}
              </span>
              <span>
                {lang === "es" ? "Total:" : "Total:"}{" "}
                <strong className="kpi-num">${hoveredRow.nominalGdpUsdB.toFixed(1)}B</strong>
              </span>
              <span>
                {lang === "es" ? "No Petrolero:" : "Non-Oil:"}{" "}
                <strong className="kpi-num text-synergy dark:text-emerald-400">
                  ${hoveredRow.nonOilGdpUsdB.toFixed(1)}B
                </strong>
              </span>
              <span>
                {lang === "es" ? "Hidrocarburos:" : "Oil/Gas:"}{" "}
                <strong className="kpi-num text-renace dark:text-sky-400">
                  ${hoveredRow.oilGdpUsdB.toFixed(1)}B
                </strong>
              </span>
              <span>
                {lang === "es" ? "Per cápita:" : "Per capita:"}{" "}
                <strong className="kpi-num">${hoveredRow.gdpPerCapitaUsd.toLocaleString("en-US")}</strong>
              </span>
            </div>
          ) : null}

          <div className="mt-4 w-full overflow-x-auto">
            <svg
              viewBox="0 0 680 250"
              role="img"
              aria-label={
                lang === "es"
                  ? "Gráfico de barras apiladas del PIB nominal de Venezuela de 2025 a 2036"
                  : "Stacked bar chart of Venezuela nominal GDP from 2025 to 2036"
              }
              className="h-auto w-full min-w-[460px]"
            >
              {/* Horizontal Grid Lines */}
              {[0, 100, 200, 300].map((val) => {
                const y = 210 - (val / gdpChartMax) * 180;
                return (
                  <g key={val}>
                    <line
                      x1={42}
                      y1={y}
                      x2={668}
                      y2={y}
                      stroke="currentColor"
                      className="text-slate-200 dark:text-slate-700"
                      strokeDasharray={val === 0 ? undefined : "3 3"}
                    />
                    <text
                      x={36}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-500 text-[10px] font-semibold dark:fill-slate-400"
                    >
                      ${val}B
                    </text>
                  </g>
                );
              })}

              {MACRO_PROJECTIONS_2025_2036.map((row, idx) => {
                const x = 52 + idx * 51;
                const barWidth = 34;
                const nonOilH = (row.nonOilGdpUsdB / gdpChartMax) * 180;
                const oilH = (row.oilGdpUsdB / gdpChartMax) * 180;
                const yNonOil = 210 - nonOilH;
                const yOil = yNonOil - oilH;
                const isActive = hoveredYear === row.year;

                return (
                  <g
                    key={row.year}
                    onMouseEnter={() => setHoveredYear(row.year)}
                    onClick={() => setHoveredYear(row.year)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={x - 3}
                      y={22}
                      width={barWidth + 6}
                      height={194}
                      rx={8}
                      fill={isActive ? "rgba(3, 105, 161, 0.08)" : "transparent"}
                    />
                    <rect
                      x={x}
                      y={yNonOil}
                      width={barWidth}
                      height={nonOilH}
                      rx={4}
                      className="fill-synergy dark:fill-emerald-400"
                    />
                    <rect
                      x={x}
                      y={yOil}
                      width={barWidth}
                      height={oilH}
                      rx={4}
                      className="fill-renace dark:fill-sky-400"
                    />
                    <text
                      x={x + barWidth / 2}
                      y={yOil - 6}
                      textAnchor="middle"
                      className="fill-slate-700 text-[9.5px] font-bold dark:fill-slate-200"
                    >
                      {row.nominalGdpUsdB.toFixed(0)}
                    </text>
                    <text
                      x={x + barWidth / 2}
                      y={228}
                      textAnchor="middle"
                      className={`text-[10px] font-bold ${
                        isActive
                          ? "fill-renace dark:fill-sky-300"
                          : "fill-slate-500 dark:fill-slate-400"
                      }`}
                    >
                      {row.year}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* SVG Chart 2: Debt Breakdown Donut (USD 237.5B) */}
        <div className="bento-glass rounded-3xl p-5 shadow-sm lg:col-span-5 sm:p-6">
          <div className="text-xs font-bold uppercase tracking-wider text-amberAlert dark:text-amber-400">
            {lang === "es" ? "Tabla 3 Oficial · Cierre 2025" : "Official Table 3 · Year-End 2025"}
          </div>
          <h3 className="mt-0.5 font-display text-base font-extrabold text-slateInk dark:text-white sm:text-lg">
            {lang === "es"
              ? "Deuda Pública por Acreedor (USD 237,5 MMM)"
              : "Public Debt by Creditor (USD 237.5B)"}
          </h3>

          <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row lg:flex-col xl:flex-row">
            <svg
              viewBox="0 0 160 160"
              role="img"
              aria-label={
                lang === "es"
                  ? "Gráfico circular de deuda pública total USD 237,5 mil millones"
                  : "Donut chart of USD 237.5B total public debt breakdown"
              }
              className="h-40 w-40 shrink-0"
            >
              <g transform="rotate(-90 80 80)">
                {donutSegments.map((seg) => (
                  <circle
                    key={seg.id}
                    cx={80}
                    cy={80}
                    r={donutRadius}
                    fill="transparent"
                    stroke={seg.colorHex}
                    strokeWidth={22}
                    strokeDasharray={`${seg.dashLength} ${donutCircumference}`}
                    strokeDashoffset={seg.dashOffset}
                  />
                ))}
              </g>
              <text
                x={80}
                y={74}
                textAnchor="middle"
                className="fill-slate-900 font-display text-[15px] font-extrabold dark:fill-white"
              >
                $237,5B
              </text>
              <text
                x={80}
                y={92}
                textAnchor="middle"
                className="fill-slate-500 text-[9.5px] font-semibold dark:fill-slate-400"
              >
                ~242% PIB
              </text>
            </svg>

            <div className="w-full space-y-2">
              {DEBT_BREAKDOWN_2025.map((cat) => (
                <div key={cat.id} className="text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-bold text-slateInk dark:text-slate-100">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: cat.colorHex }}
                      />
                      <span>{lang === "es" ? cat.nameEs : cat.nameEn}</span>
                    </span>
                    <span className="kpi-num font-bold text-slateInk dark:text-slate-200">
                      ${cat.amountBillions.toFixed(1)}B ({cat.sharePercent}%)
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] leading-snug text-slateSubtle dark:text-slate-400">
                    {lang === "es" ? cat.breakdownEs : cat.breakdownEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SVG Chart 3: Energy Production & Fiscal/Inflation Path */}
      <div className="bento-glass rounded-3xl p-5 shadow-sm sm:p-6">
        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-base font-extrabold text-slateInk dark:text-white">
              {lang === "es"
                ? "Producción de Crudo (Mbd) y Gas Comercializable (MMCF/d)"
                : "Crude Oil Output (Mb/d) & Marketable Gas (MMCF/d)"}
            </h3>
            <p className="text-xs text-slateSubtle dark:text-slate-300">
              {lang === "es"
                ? "Crudo sube de 1,12 a 2,91 Mbd (+160%) y gas de 1.696 a 3.744 MMCF/d (+121%)."
                : "Crude grows from 1.12 to 2.91 Mb/d (+160%) and gas from 1,696 to 3,744 MMCF/d (+121%)."}
            </p>
            <div className="mt-3 overflow-x-auto">
              <svg viewBox="0 0 560 190" className="h-auto w-full min-w-[400px]" role="img" aria-label="Producción petrolera 2025-2036">
                {[0, 1, 2, 3].map((v) => {
                  const y = 158 - (v / crudeChartMax) * 130;
                  return (
                    <g key={v}>
                      <line
                        x1={38}
                        y1={y}
                        x2={548}
                        y2={y}
                        stroke="currentColor"
                        className="text-slate-200 dark:text-slate-700"
                        strokeDasharray="3 3"
                      />
                      <text x={32} y={y + 3} textAnchor="end" className="fill-slate-500 text-[10px] dark:fill-slate-400">
                        {v}.0
                      </text>
                    </g>
                  );
                })}
                <polyline
                  fill="none"
                  stroke="#0369A1"
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={MACRO_PROJECTIONS_2025_2036.map((row, idx) => {
                    const x = 52 + idx * 44;
                    const y = 158 - (row.crudeMbd / crudeChartMax) * 130;
                    return `${x},${y}`;
                  }).join(" ")}
                />
                {MACRO_PROJECTIONS_2025_2036.map((row, idx) => {
                  const x = 52 + idx * 44;
                  const y = 158 - (row.crudeMbd / crudeChartMax) * 130;
                  return (
                    <g key={row.year}>
                      <circle cx={x} cy={y} r={4.5} className="fill-renace stroke-white stroke-2 dark:fill-sky-400 dark:stroke-slate-900" />
                      <text x={x} y={y - 9} textAnchor="middle" className="fill-slate-700 text-[9px] font-bold dark:fill-slate-200">
                        {row.crudeMbd.toFixed(2)}
                      </text>
                      <text x={x} y={176} textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold dark:fill-slate-400">
                        {String(row.year).slice(2)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <div>
            <h3 className="font-display text-base font-extrabold text-slateInk dark:text-white">
              {lang === "es"
                ? "Consolidación Fiscal SPNF (% PIB) vs. Desinflación (%)"
                : "SPNF Fiscal Balance (% GDP) vs. Disinflation (%)"}
            </h3>
            <p className="text-xs text-slateSubtle dark:text-slate-300">
              {lang === "es"
                ? "El déficit primario (-4,0% en 2025) alcanza equilibrio en 2031 (0,0%) y superávit +1,0% en 2036."
                : "Primary balance (-4.0% in 2025) reaches zero balance by 2031 and +1.0% surplus in 2036."}
            </p>
            <div className="mt-3 overflow-x-auto">
              <svg viewBox="0 0 560 190" className="h-auto w-full min-w-[400px]" role="img" aria-label="Saldo fiscal SPNF 2025-2036">
                {[-4, -2, 0, 1].map((v) => {
                  const y = 155 - ((v + 4.5) / 6.0) * 130;
                  return (
                    <g key={v}>
                      <line
                        x1={38}
                        y1={y}
                        x2={548}
                        y2={y}
                        stroke="currentColor"
                        className={v === 0 ? "text-slate-400 dark:text-slate-500" : "text-slate-200 dark:text-slate-700"}
                        strokeDasharray={v === 0 ? undefined : "3 3"}
                      />
                      <text x={32} y={y + 3} textAnchor="end" className="fill-slate-500 text-[10px] dark:fill-slate-400">
                        {v > 0 ? `+${v}%` : `${v}%`}
                      </text>
                    </g>
                  );
                })}
                {MACRO_PROJECTIONS_2025_2036.map((row, idx) => {
                  const x = 44 + idx * 44;
                  const zeroY = 155 - (4.5 / 6.0) * 130;
                  const valY = 155 - ((row.spnfPrimaryBalancePctGdp + 4.5) / 6.0) * 130;
                  const barY = Math.min(zeroY, valY);
                  const barH = Math.max(3, Math.abs(valY - zeroY));
                  const positive = row.spnfPrimaryBalancePctGdp >= 0;
                  return (
                    <g key={row.year}>
                      <rect
                        x={x}
                        y={barY}
                        width={22}
                        height={barH}
                        rx={3}
                        className={
                          positive
                            ? "fill-synergy dark:fill-emerald-400"
                            : "fill-amberAlert/85 dark:fill-amber-400"
                        }
                      />
                      <text
                        x={x + 11}
                        y={positive ? barY - 5 : barY + barH + 11}
                        textAnchor="middle"
                        className="fill-slate-700 text-[8.5px] font-bold dark:fill-slate-200"
                      >
                        {row.spnfPrimaryBalancePctGdp > 0 ? "+" : ""}
                        {row.spnfPrimaryBalancePctGdp.toFixed(1)}
                      </text>
                      <text x={x + 11} y={178} textAnchor="middle" className="fill-slate-500 text-[9.5px] font-semibold dark:fill-slate-400">
                        {String(row.year).slice(2)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Pillars & 44 Initiatives Explorer */}
      <div className="bento-glass rounded-3xl p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="font-display text-lg font-extrabold text-slateInk dark:text-white">
              {lang === "es"
                ? "4 Pilares Estratégicos · 44 Iniciativas Verificables"
                : "4 Strategic Pillars · 44 Verifiable Initiatives"}
            </h3>
            <p className="text-xs text-slateSubtle dark:text-slate-300">
              {lang === "es"
                ? "Selecciona un pilar para explorar cada iniciativa por fase de implementación y audiencia."
                : "Select a pillar to inspect each initiative by implementation phase and stakeholder impact."}
            </p>
          </div>

          <div role="tablist" className="flex flex-wrap gap-1.5">
            {RENACE_PILLARS.map((pillar) => {
              const active = activePillarId === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-renace ${
                    active
                      ? "bg-renace text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
                      : "border border-slate-200 bg-white text-slateSubtle hover:text-slateInk dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  }`}
                >
                  {pillar.code} ({pillar.initiativeCount})
                </button>
              );
            })}
          </div>
        </div>

        {activePillar ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-renace-border bg-renace-soft/65 p-4 dark:border-sky-500/35 dark:bg-sky-950/30">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-base font-extrabold text-slateInk dark:text-white">
                  {activePillar.code}: {lang === "es" ? activePillar.titleEs : activePillar.titleEn}
                </h4>
                <span className="kpi-num rounded-full bg-white px-3 py-0.5 text-xs font-bold text-renace dark:bg-slate-900 dark:text-sky-300">
                  {lang === "es" ? activePillar.targetKpiEs : activePillar.targetKpiEn}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slateSubtle dark:text-slate-300 sm:text-sm">
                {lang === "es" ? activePillar.summaryEs : activePillar.summaryEn}
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {activePillar.initiatives.map((init) => {
                const match =
                  selectedAudience === "all" || init.audiences.includes(selectedAudience);
                return (
                  <article
                    key={init.id}
                    className={`rounded-2xl border border-slate-200 bg-white/85 p-4 transition dark:border-slate-700 dark:bg-slate-900/75 ${
                      match ? "opacity-100" : "opacity-45 hover:opacity-90"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="kpi-num rounded-md bg-renace-soft px-2 py-0.5 text-[11px] font-extrabold text-renace dark:bg-sky-950/70 dark:text-sky-300">
                        {init.code}
                      </span>
                      <span className="text-[11px] font-semibold text-slateSubtle dark:text-slate-400">
                        {init.phase}
                      </span>
                    </div>
                    <h5 className="mt-2 font-display text-sm font-bold text-slateInk dark:text-white">
                      {lang === "es" ? init.titleEs : init.titleEn}
                    </h5>
                    <p className="mt-1 text-xs leading-relaxed text-slateSubtle dark:text-slate-300">
                      {lang === "es" ? init.summaryEs : init.summaryEn}
                    </p>
                    {init.metricsEs ? (
                      <div className="mt-2 border-t border-slate-200/70 pt-2 text-[11px] font-bold text-synergy dark:border-slate-800 dark:text-emerald-400">
                        {lang === "es" ? init.metricsEs : init.metricsEn}
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>

      {/* 7 Strategic Public Assets */}
      <div className="bento-glass rounded-3xl p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-renace dark:text-sky-400" aria-hidden="true" />
          <h3 className="font-display text-base font-extrabold text-slateInk dark:text-white">
            {lang === "es"
              ? "Gobernanza de los 7 Activos Estratégicos Públicos (Pilar 4)"
              : "Governance Across 7 Strategic Public Assets (Pillar 4)"}
          </h3>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STRATEGIC_ASSETS.map((asset) => (
            <div
              key={asset.id}
              className="rounded-2xl border border-slate-200 bg-white/85 p-3.5 dark:border-slate-700 dark:bg-slate-900/75"
            >
              <div className="font-display text-sm font-extrabold text-slateInk dark:text-white">
                {asset.name}
              </div>
              <div className="text-[11px] font-semibold text-renace dark:text-sky-400">
                {lang === "es" ? asset.sectorEs : asset.sectorEn}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slateSubtle dark:text-slate-300">
                {lang === "es" ? asset.roleEs : asset.roleEn}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 12 Official Risks Matrix (Table 4) */}
      <div className="bento-glass rounded-3xl p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amberAlert dark:text-amber-400">
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === "es" ? "Tabla 4 Oficial · Matriz de Riesgos" : "Official Table 4 · Risk Radar"}</span>
            </div>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slateInk dark:text-white">
              {lang === "es"
                ? "12 Riesgos Oficiales de Ejecución y Mitigantes"
                : "12 Official Execution Risks & Mitigations"}
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "all", es: "Todos (12)", en: "All (12)" },
                { id: "production", es: "Producción (3)", en: "Production (3)" },
                { id: "financing", es: "Financiamiento (3)", en: "Financing (3)" },
                { id: "monetary", es: "Monetario (2)", en: "Monetary (2)" },
                { id: "political", es: "Político (4)", en: "Political (4)" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setRiskFilter(f.id)}
                className={`rounded-xl px-3 py-1 text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-amberAlert ${
                  riskFilter === f.id
                    ? "bg-amberAlert text-white dark:bg-amber-400 dark:text-slate-950"
                    : "border border-slate-200 bg-white text-slateSubtle hover:text-slateInk dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {lang === "es" ? f.es : f.en}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {filteredRisks.map((risk) => (
            <article
              key={risk.id}
              className="rounded-2xl border border-amberAlert-border/80 bg-amberAlert-soft/45 p-4 dark:border-amber-500/30 dark:bg-amber-950/20"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wide text-amberAlert dark:text-amber-300">
                  {lang === "es" ? risk.categoryLabelEs : risk.categoryLabelEn}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-extrabold text-amberAlert dark:bg-slate-900 dark:text-amber-300">
                  <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                  {lang === "es" ? risk.severity : risk.severityEn}
                </span>
              </div>
              <h4 className="mt-2 font-display text-sm font-bold text-slateInk dark:text-white">
                {lang === "es" ? risk.titleEs : risk.titleEn}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-slateSubtle dark:text-slate-300">
                {lang === "es" ? risk.descriptionEs : risk.descriptionEn}
              </p>
              <div className="mt-2.5 border-t border-amberAlert-border/60 pt-2 text-xs text-slateInk dark:border-amber-500/20 dark:text-slate-200">
                <span className="font-bold text-synergy dark:text-emerald-400">
                  {lang === "es" ? "Mitigante: " : "Mitigation: "}
                </span>
                {lang === "es" ? risk.mitigationEs : risk.mitigationEn}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
