import type { AudienceProfile } from "./i18n";

export interface DiagnosisMetric {
  id: string;
  labelEs: string;
  labelEn: string;
  value: string;
  detailEs: string;
  detailEn: string;
  tone: "renace" | "amber" | "synergy";
}

export interface DebtCategory {
  id: string;
  nameEs: string;
  nameEn: string;
  amountBillions: number;
  sharePercent: number;
  colorHex: string;
  breakdownEs: string;
  breakdownEn: string;
}

export type RenacePhase = "Fase 1 (2026–2027)" | "Fase 2 (2028–2030)" | "Fase 3 (2031–2036)";

export interface RenaceInitiative {
  id: string;
  code: string;
  titleEs: string;
  titleEn: string;
  summaryEs: string;
  summaryEn: string;
  phase: RenacePhase;
  audiences: AudienceProfile[];
  metricsEs?: string;
  metricsEn?: string;
}

export interface RenacePillar {
  id: "P1" | "P2" | "P3" | "P4";
  code: string;
  titleEs: string;
  titleEn: string;
  subtitleEs: string;
  subtitleEn: string;
  summaryEs: string;
  summaryEn: string;
  initiativeCount: number;
  targetKpiEs: string;
  targetKpiEn: string;
  audiences: AudienceProfile[];
  initiatives: RenaceInitiative[];
}

export interface MacroYearRow {
  year: number;
  nominalGdpUsdB: number;
  nonOilGdpUsdB: number;
  oilGdpUsdB: number;
  gdpPerCapitaUsd: number;
  crudeMbd: number;
  gasMmcfd: number;
  inflationAvgPct: number;
  spnfPrimaryBalancePctGdp: number;
  nonOilRevenuePctGdp: number;
  nonOilPublicInvPctGdp: number;
  hydrocarbonSubsidyPctGdp: number;
}

export interface StrategicAsset {
  id: string;
  name: string;
  sectorEs: string;
  sectorEn: string;
  roleEs: string;
  roleEn: string;
}

export interface RenaceRisk {
  id: string;
  category: "production" | "financing" | "monetary" | "political";
  categoryLabelEs: string;
  categoryLabelEn: string;
  severity: "Alta" | "Media-Alta" | "Media";
  severityEn: "High" | "Medium-High" | "Medium";
  titleEs: string;
  titleEn: string;
  descriptionEs: string;
  descriptionEn: string;
  mitigationEs: string;
  mitigationEn: string;
}

export interface TimelineMilestone {
  year: number;
  tagEs: string;
  tagEn: string;
  titleEs: string;
  titleEn: string;
  plan7tNoteEs: string;
  plan7tNoteEn: string;
  renaceNoteEs: string;
  renaceNoteEn: string;
}

export const RENACE_DIAGNOSIS_METRICS: DiagnosisMetric[] = [
  {
    id: "contraction",
    labelEs: "Punto de partida real (2025 vs. 2012)",
    labelEn: "Real starting baseline (2025 vs. 2012)",
    value: "36,3%",
    detailEs: "PIB real de 2025 equivalente al 36,3% del nivel de 2012; actividad petrolera -60% y exportaciones -80%.",
    detailEn: "2025 real GDP stood at 36.3% of 2012 levels; oil activity -60% and exports -80%.",
    tone: "renace",
  },
  {
    id: "earthquakes",
    labelEs: "Sismos del 24 de junio de 2026",
    labelEn: "June 24, 2026 Earthquakes",
    value: "7,2 y 7,5",
    detailEs: "Más de 6.000 fallecidos y ~18.000 personas sin vivienda; ~50% de los daños concentrados en La Guaira y Distrito Capital.",
    detailEn: "Over 6,000 fatalities and ~18,000 displaced; ~50% of damage concentrated in La Guaira and Capital District.",
    tone: "amber",
  },
  {
    id: "grade",
    labelEs: "Evaluación de daños GRADE (Banco Mundial)",
    labelEn: "GRADE Damage Assessment (World Bank)",
    value: "USD 19,6 MMM",
    detailEs: "47% residencial, 27% infraestructura y 26% no residencial. Plan de reconstrucción pública: USD 10,0 MMM (USD 2,0 MMM/año en 2026–2030).",
    detailEn: "47% residential, 27% infrastructure, 26% non-residential. Public reconstruction: USD 10.0B over 5 years (USD 2.0B/yr in 2026–2030).",
    tone: "amber",
  },
  {
    id: "emergency-aid",
    labelEs: "Respuesta multilateral y humanitaria 2026",
    labelEn: "2026 Multilateral & Humanitarian Support",
    value: "USD 732M+",
    detailEs: "EE.UU. >USD 386M en asistencia humanitaria, FMI ~USD 346M en tramo de reserva (jul 2026), más coordinación con BM, BID y CAF.",
    detailEn: "U.S. >USD 386M humanitarian aid, IMF ~USD 346M reserve tranche (Jul 2026), plus WB, IDB, and CAF coordination.",
    tone: "synergy",
  },
  {
    id: "reserves",
    labelEs: "Dotación energética y minera estratégica",
    labelEn: "Strategic Energy & Mineral Endowment",
    value: ">300 MMM brls",
    detailEs: "19% de las reservas globales de crudo (86% extrapesado, vida útil ~735 años), >190 billones pc de gas (>80% sin desarrollar) y ~2.300 TM de oro.",
    detailEn: "19% of global crude reserves (86% extra-heavy, ~735-year horizon), >190 Tcf natural gas (>80% undeveloped), and ~2,300 MT gold.",
    tone: "renace",
  },
  {
    id: "digital-rails",
    labelEs: "Rieles digitales financieros de partida",
    labelEn: "Baseline Digital Financial Rails",
    value: "95% / 98%",
    detailEs: "95% de bancarización y 98% de transacciones digitales (uso de efectivo reducido al 11%), base clave para formalización SENIAT.",
    detailEn: "95% banking inclusion and 98% digital transactions (cash down to 11%), enabling rapid SENIAT digital formalization.",
    tone: "synergy",
  },
];

export const DEBT_BREAKDOWN_2025: DebtCategory[] = [
  {
    id: "commercial",
    nameEs: "Deuda Comercial",
    nameEn: "Commercial Debt",
    amountBillions: 116.5,
    sharePercent: 49.1,
    colorHex: "#0369A1",
    breakdownEs: "Eurobonos USD 110,1 MMM (República 65,0 · PDVSA 44,1 · ELECAR 1,1) + Préstamos y facilidades USD 6,4 MMM.",
    breakdownEn: "Eurobonds USD 110.1B (Republic 65.0 · PDVSA 44.1 · ELECAR 1.1) + Loans & facilities USD 6.4B.",
  },
  {
    id: "pdvsa-nonfin",
    nameEs: "No Financiera PDVSA",
    nameEn: "PDVSA Non-Financial",
    amountBillions: 67.3,
    sharePercent: 28.3,
    colorHex: "#0EA5E9",
    breakdownEs: "Pagarés 25,3 MMM · Proveedores 17,1 MMM · Empresas mixtas 10,8 MMM · Pensiones 6,2 MMM · Notas promisorias 4,3 MMM · Cert. inversión 3,5 MMM.",
    breakdownEn: "Promissory notes 25.3B · Suppliers 17.1B · Joint ventures 10.8B · Pensions 6.2B · Notes 4.3B · Investment certs 3.5B.",
  },
  {
    id: "arbitral",
    nameEs: "Laudos Arbitrales",
    nameEn: "Arbitral Awards",
    amountBillions: 26.3,
    sharePercent: 11.1,
    colorHex: "#B45309",
    breakdownEs: "ConocoPhillips CP-1 (11.414M), Agroinsumos (3.836M), Rusoro (1.553M), CP-3 (1.511M), Crystallex (1.262M), Gold Reserve (1.177M) y otros.",
    breakdownEn: "ConocoPhillips CP-1 (11,414M), Agroinsumos (3,836M), Rusoro (1,553M), CP-3 (1,511M), Crystallex (1,262M), Gold Reserve (1,177M) & others.",
  },
  {
    id: "bilateral",
    nameEs: "Deuda Bilateral",
    nameEn: "Bilateral Debt",
    amountBillions: 23.3,
    sharePercent: 9.8,
    colorHex: "#9F1239",
    breakdownEs: "China/CDB vía BANDES (16.866M / 16,9 MMM) · Rusia/Vnesheconombank (5.080M / 5,1 MMM) · Brasil/BNDES (1.128M / 1,1 MMM) · Otros (187M).",
    breakdownEn: "China/CDB via BANDES (16,866M / 16.9B) · Russia/VEB (5,080M / 5.1B) · Brazil/BNDES (1,128M / 1.1B) · Others (187M).",
  },
  {
    id: "multilateral",
    nameEs: "Multilateral",
    nameEn: "Multilateral",
    amountBillions: 4.2,
    sharePercent: 1.8,
    colorHex: "#047857",
    breakdownEs: "BID (2.735M) · CAF (1.423M) · Otros multilaterales (5M).",
    breakdownEn: "IDB (2,735M) · CAF (1,423M) · Other multilaterals (5M).",
  },
];

export const RENACE_PILLARS: RenacePillar[] = [
  {
    id: "P1",
    code: "Pilar 1",
    titleEs: "Crecimiento Sostenible, Infraestructura y Reconstrucción",
    titleEn: "Sustainable Growth, Infrastructure & Reconstruction",
    subtitleEs: "13 iniciativas · Reactivación energética, reconstrucción post-sismo y retorno productivo",
    subtitleEn: "13 initiatives · Energy reactivation, post-quake rebuilding & productive return",
    summaryEs:
      "Duplica la economía en diez años combinando reforma petrolera/gasífera, alianzas energéticas internacionales (NABEP), reconstrucción resiliente tras los sismos de 2026 y modernización eléctrica, minera, manufacturera y digital.",
    summaryEn:
      "More than doubles nominal GDP over a decade by combining hydrocarbon/gas reforms, international energy partnerships (NABEP), resilient post-2026 reconstruction, and power, mining, manufacturing, and telecom upgrades.",
    initiativeCount: 13,
    targetKpiEs: "2,91 Mbd crudo · 3.744 MMCF/d gas · Capex USD 175 MMM",
    targetKpiEn: "2.91 Mb/d crude · 3,744 MMCF/d gas · USD 175B Capex",
    audiences: ["entrepreneurs", "investors", "diaspora", "citizens"],
    initiatives: [
      {
        id: "P1-01",
        code: "I-1.1",
        titleEs: "Reforma de la Ley de Hidrocarburos y Contratos CPP",
        titleEn: "Hydrocarbons Law Reform & CPP Contracts",
        summaryEs: "Reforma aprobada en enero de 2026 que reduce la carga máxima combinada de regalía e impuesto del 45% al 35% y habilita Contratos de Participación Productiva (CPP).",
        summaryEn: "January 2026 reform cutting maximum combined royalty + tax take from 45% to 35% and enabling Productive Participation Contracts (CPP).",
        phase: "Fase 1 (2026–2027)",
        audiences: ["investors"],
        metricsEs: "Capex estimado: USD 160 MMM en petróleo",
        metricsEn: "Estimated Capex: USD 160B in oil",
      },
      {
        id: "P1-02",
        code: "I-1.2",
        titleEs: "Acuerdo Energético EE.UU.–Venezuela (NABEP)",
        titleEn: "U.S.–Venezuela Energy Agreement (NABEP)",
        summaryEs: "Acuerdo del 28 de agosto de 2026 a 25 años que abarca 17 campos estratégicos (~65 MMM brls) con proyección superior a USD 200 MMM en ingresos fiscales y productivos.",
        summaryEn: "August 28, 2026 25-year framework covering 17 strategic fields (~65B bbl) projected to generate over USD 200B in revenues.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["investors"],
      },
      {
        id: "P1-03",
        code: "I-1.3",
        titleEs: "Alianzas con Operadores Internacionales y Gas Natural",
        titleEn: "International Operator Alliances & Natural Gas",
        summaryEs: "Despliegue conjunto con Chevron, Shell (Campo Loran ~7 BPC), Eni y Repsol (Cardón IV rumbo a GNL 2031), BP/UCC/XRG y MoU ExxonMobil (nov 2026).",
        summaryEn: "Joint execution with Chevron, Shell (Loran field ~7 Tcf), Eni & Repsol (Cardón IV toward 2031 LNG), BP/UCC/XRG, and ExxonMobil MoU (Nov 2026).",
        phase: "Fase 2 (2028–2030)",
        audiences: ["investors", "entrepreneurs"],
        metricsEs: "Capex gas: USD 15 MMM · 3.744 MMCF/d en 2036",
        metricsEn: "Gas Capex: USD 15B · 3,744 MMCF/d by 2036",
      },
      {
        id: "P1-04",
        code: "I-1.4",
        titleEs: "Plan de Reconstrucción Resiliente Post-Sismos (GRADE)",
        titleEn: "Resilient Post-Earthquake Reconstruction Plan (GRADE)",
        summaryEs: "Inversión pública de USD 10,0 MMM en cinco años (USD 2,0 MMM/año 2026–2030) para reponer vivienda, vialidad y servicios tras daños por USD 19,6 MMM.",
        summaryEn: "USD 10.0B public reconstruction over five years (USD 2.0B/yr in 2026–2030) restoring housing and lifelines after USD 19.6B damages.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["citizens", "communes", "academia"],
      },
      {
        id: "P1-05",
        code: "I-1.5",
        titleEs: "Reforma de la Ley Orgánica de Minas (Abril 2026)",
        titleEn: "Organic Mining Law Reform (April 2026)",
        summaryEs: "Formalización y trazabilidad de ~2.300 TM de reservas auríferas (hoy <10 TM/año formal), minerales críticos y estándares socioambientales.",
        summaryEn: "Formalization and traceability for ~2,300 MT gold reserves (currently <10 MT/yr formal), critical minerals, and environmental safeguards.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["investors", "entrepreneurs"],
      },
      {
        id: "P1-06",
        code: "I-1.6",
        titleEs: "Reforma de la Ley Eléctrica (Junio 2026) y Rehabilitación del SEN",
        titleEn: "Electricity Law Reform (June 2026) & Grid Rehabilitation",
        summaryEs: "Recuperación de generación térmica, hidroeléctrica (Guri/Caroní) y transmisión industrial bajo esquemas mixtos de concesión y eficiencia tarifaria.",
        summaryEn: "Thermal, hydro (Caroní/Guri), and transmission rehabilitation via mixed concession and tariff-efficiency frameworks.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["citizens", "entrepreneurs", "investors"],
      },
      {
        id: "P1-07",
        code: "I-1.7",
        titleEs: "Reindustrialización y Utilización de Capacidad Manufacturera",
        titleEn: "Reindustrialization & Manufacturing Capacity Recovery",
        summaryEs: "Elevación desde el 48,4% de capacidad utilizada (T1-2026; 52,7% T4-2025) mediante crédito productivo, insumos petroquímicos y sustitución competitiva.",
        summaryEn: "Scaling up from 48.4% utilization (Q1-2026; 52.7% Q4-2025) via productive credit, petrochemical inputs, and competitive import substitution.",
        phase: "Fase 2 (2028–2030)",
        audiences: ["entrepreneurs"],
      },
      {
        id: "P1-08",
        code: "I-1.8",
        titleEs: "Conectividad Digital y Red de Telecomunicaciones",
        titleEn: "Digital Connectivity & Telecom Backbone",
        summaryEs: "Expansión sobre el ecosistema actual (62% penetración internet y 265 ISP) hacia fibra óptica nacional, 5G y servicios de nube pública.",
        summaryEn: "Expanding from 62% internet penetration and 265 ISPs toward nationwide fiber, 5G corridors, and public cloud infrastructure.",
        phase: "Fase 2 (2028–2030)",
        audiences: ["entrepreneurs", "citizens", "academia"],
      },
      {
        id: "P1-09",
        code: "I-1.9",
        titleEs: "Complejo Agroalimentario y Agroexportador",
        titleEn: "Agri-Food & Agro-Export Complex",
        summaryEs: "Modernización de cadenas cárnica, láctea, cereales y café/cacao con acceso a puertos y financiamiento de capital de trabajo.",
        summaryEn: "Modernization of grain, livestock, dairy, and cocoa/coffee value chains linked to ports and working-capital credit.",
        phase: "Fase 2 (2028–2030)",
        audiences: ["entrepreneurs", "communes", "citizens"],
      },
      {
        id: "P1-10",
        code: "I-1.10",
        titleEs: "Logística Portuaria, Transporte y Zonas Económicas",
        titleEn: "Port Logistics, Transport & Special Economic Zones",
        summaryEs: "Rehabilitación multimodal de puertos, aduanas electrónicas y corredores industriales exportadores en el Caribe y el Orinoco.",
        summaryEn: "Multimodal port modernization, electronic customs, and export-oriented industrial corridors across the Caribbean and Orinoco.",
        phase: "Fase 2 (2028–2030)",
        audiences: ["entrepreneurs", "investors"],
      },
      {
        id: "P1-11",
        code: "I-1.11",
        titleEs: "Turismo Sostenible y Conectividad Aérea Internacional",
        titleEn: "Sustainable Tourism & International Air Connectivity",
        summaryEs: "Apertura de rutas aéreas, certificación de polos turísticos caribeños-andinos y facilidades de inversión hotelera.",
        summaryEn: "Expansion of international air routes, certification of Caribbean-Andean poles, and hospitality investment incentives.",
        phase: "Fase 2 (2028–2030)",
        audiences: ["entrepreneurs", "diaspora"],
      },
      {
        id: "P1-12",
        code: "I-1.12",
        titleEs: "Plan de Retorno Productivo y Vinculación de la Diáspora",
        titleEn: "Productive Diaspora Return & Talent Linkage Plan",
        summaryEs: "Incentivos migratorios, homologación rápida de credenciales, fondos de inversión de diáspora y puentes científicos/técnicos.",
        summaryEn: "Fast-track credential recognition, diaspora investment vehicles, and technical/scientific repatriation bridges.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["diaspora", "academia", "entrepreneurs"],
      },
      {
        id: "P1-13",
        code: "I-1.13",
        titleEs: "Diversificación Exportadora No Petrolera hacia 2036",
        titleEn: "Non-Oil Export Diversification Toward 2036",
        summaryEs: "Meta estructural de alcanzar USD 235,9 MMM de PIB no hidrocarburos (81% del PIB total) al cierre del horizonte 2036.",
        summaryEn: "Structural target reaching USD 235.9B in non-hydrocarbon GDP (81% of total GDP) by 2036.",
        phase: "Fase 3 (2031–2036)",
        audiences: ["entrepreneurs", "investors", "academia"],
      },
    ],
  },
  {
    id: "P2",
    code: "Pilar 2",
    titleEs: "Consolidación Fiscal, Protección Social y Reestructuración de Deuda",
    titleEn: "Fiscal Consolidation, Social Protection & Debt Restructuring",
    subtitleEs: "12 iniciativas · Equilibrio primario en 2031 y resolución integral de USD 237,5 MMM",
    subtitleEn: "12 initiatives · Primary fiscal balance by 2031 & USD 237.5B debt resolution",
    summaryEs:
      "Combina modernización tributaria progresiva, recuperación real del ingreso y pensiones, focalización de subsidios energéticos y una reestructuración ordenada de deuda en cuatro pilares jurídicos.",
    summaryEn:
      "Combines progressive tax modernization, real recovery of wages and pensions, rationalized energy subsidies, and orderly sovereign/PDVSA debt restructuring under four legal principles.",
    initiativeCount: 12,
    targetKpiEs: "Saldo SPNF 0,0% (2031) → +1,0% (2036) · Ingresos no petroleros 15,4% PIB",
    targetKpiEn: "SPNF primary 0.0% (2031) → +1.0% (2036) · Non-oil rev 15.4% GDP",
    audiences: ["citizens", "investors", "communes", "entrepreneurs"],
    initiatives: [
      {
        id: "P2-01",
        code: "I-2.1",
        titleEs: "Reforma Tributaria Progresiva y Ampliación de Base",
        titleEn: "Progressive Tax Reform & Base Broadening",
        summaryEs: "Elevación de ingresos fiscales no petroleros del 10,7% (2026) al 15,4% del PIB (2036) con simplificación para PyMEs y progresividad.",
        summaryEn: "Raising non-oil fiscal revenues from 10.7% (2026) to 15.4% of GDP (2036) via SME simplification and progressive rate design.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["entrepreneurs", "investors"],
      },
      {
        id: "P2-02",
        code: "I-2.2",
        titleEs: "Facturación Digital SENIAT y Protocolo de Pagos Digitales",
        titleEn: "SENIAT Digital Invoicing & Electronic Payment Protocol",
        summaryEs: "Aprovecha el 98% de transacciones digitales para cerrar evasión de IVA/ISLR en tiempo real y reducir trámites presenciales.",
        summaryEn: "Leverages 98% digital payment penetration for real-time VAT/income compliance and streamlined e-filing.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["entrepreneurs"],
      },
      {
        id: "P2-03",
        code: "I-2.3",
        titleEs: "Adhesión al Marco Inclusivo OCDE / G20 BEPS",
        titleEn: "OECD / G20 BEPS Inclusive Framework Accession",
        summaryEs: "Prevención de erosión de la base imponible, precios de transferencia e intercambio automático de información tributaria.",
        summaryEn: "Anti-base-erosion safeguards, transfer-pricing enforcement, and international tax cooperation standards.",
        phase: "Fase 2 (2028–2030)",
        audiences: ["investors", "academia"],
      },
      {
        id: "P2-04",
        code: "I-2.4",
        titleEs: "Recuperación de Ingreso Mínimo Integral y Pensiones",
        titleEn: "Minimum Comprehensive Income & Pension Recovery",
        summaryEs: "Piso de ingreso mínimo integral llevado a USD 240 y pensiones a USD 70 desde 2026; salario medio público proyectado de USD 200 a USD 561 hacia 2032.",
        summaryEn: "Minimum comprehensive income raised to USD 240 and pensions to USD 70 in 2026; average public wage projected from USD 200 to USD 561 by 2032.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["citizens"],
      },
      {
        id: "P2-05",
        code: "I-2.5",
        titleEs: "Racionalización de Subsidios a Hidrocarburos (5,3% → 0,8% PIB)",
        titleEn: "Hydrocarbon Subsidy Rationalization (5.3% → 0.8% GDP)",
        summaryEs: "Transición gradual de subsidios regresivos generalizados hacia transferencias directas focalizadas a hogares vulnerables.",
        summaryEn: "Phasing out blanket fuel subsidies in favor of targeted cash and transport transfers for vulnerable households.",
        phase: "Fase 2 (2028–2030)",
        audiences: ["citizens", "investors"],
      },
      {
        id: "P2-06",
        code: "I-2.6",
        titleEs: "Focalización Social Digital vía Plataforma Patria",
        titleEn: "Digital Social Targeting via Patria Platform",
        summaryEs: "Registro unificado (23 millones de inscritos, 14 millones de beneficiarios mensuales) auditado para transparencia y eficiencia social.",
        summaryEn: "Unified digital registry (23M registered, 14M monthly beneficiaries) audited for leakage reduction and shock response.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["citizens", "communes"],
      },
      {
        id: "P2-07",
        code: "I-2.7",
        titleEs: "Reestructuración Integral de Deuda (USD 237,5 MMM)",
        titleEn: "Comprehensive Debt Restructuring (USD 237.5B)",
        summaryEs: "Negociación bajo 4 principios rectores: Sostenibilidad, Integralidad, Buena Fe/Transparencia y Celeridad para resolver deuda comercial, PDVSA, arbitral y bilateral.",
        summaryEn: "Built on 4 core principles: Sustainability, Comprehensiveness, Good Faith/Transparency, and Speed across bond, PDVSA, arbitral, and bilateral claims.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["investors"],
      },
      {
        id: "P2-08",
        code: "I-2.8",
        titleEs: "Reglas Fiscales Contraríclicas y Techo de Gasto",
        titleEn: "Counter-Cyclical Fiscal Rules & Expenditure Framework",
        summaryEs: "Reglas estructurales que desvinculan el gasto corriente del ciclo petrolero y garantizan inversión pública no petrolera del 3,0%–3,5% del PIB.",
        summaryEn: "Structural fiscal anchors insulating current spending from oil swings and locking in 3.0%–3.5% GDP non-oil public investment.",
        phase: "Fase 2 (2028–2030)",
        audiences: ["investors", "academia"],
      },
      {
        id: "P2-09",
        code: "I-2.9",
        titleEs: "Financiamiento Concesional Multilateral para Reconstrucción",
        titleEn: "Concessional Multilateral Financing for Reconstruction",
        summaryEs: "Desbloqueo progresivo de líneas de largo plazo con BM, BID, CAF y FMI en apoyo al programa GRADE post-terremoto.",
        summaryEn: "Progressive unlocking of long-maturity concessional windows with WB, IDB, CAF, and IMF supporting GRADE rebuilding.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["investors", "citizens"],
      },
      {
        id: "P2-10",
        code: "I-2.10",
        titleEs: "Presupuesto Plurianual por Resultados y Auditoría del SPNF",
        titleEn: "Multi-Year Results Budgeting & SPNF Accounting",
        summaryEs: "Consolidación estadística del Sector Público No Financiero con metas trimestrales verificables y eliminación de desfases presupuestarios.",
        summaryEn: "Consolidated Non-Financial Public Sector reporting with quarterly fiscal benchmarks and arrears elimination.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["investors", "academia"],
      },
      {
        id: "P2-11",
        code: "I-2.11",
        titleEs: "Financiamiento Sustentable de Salud, Educación y Seguridad Social",
        titleEn: "Sustainable Funding for Health, Education & Social Security",
        summaryEs: "Blindaje presupuestario real para escuelas, hospitales y seguridad social a medida que se expande el PIB no petrolero.",
        summaryEn: "Protected real-term budget allocations for hospitals, schools, and pension sustainability as non-oil tax base expands.",
        phase: "Fase 2 (2028–2030)",
        audiences: ["citizens", "communes"],
      },
      {
        id: "P2-12",
        code: "I-2.12",
        titleEs: "Normalización del Mercado de Deuda Interna y Letras del Tesoro",
        titleEn: "Domestic Sovereign Bond & Treasury Bill Market Normalization",
        summaryEs: "Creación de una curva soberana local en bolívares y divisas para gestionar liquidez estatal sin financiamiento monetario.",
        summaryEn: "Building a credible domestic sovereign yield curve to finance treasury cash needs without monetary printing.",
        phase: "Fase 3 (2031–2036)",
        audiences: ["investors"],
      },
    ],
  },
  {
    id: "P3",
    code: "Pilar 3",
    titleEs: "Estabilización Monetaria, Cambiaria y Recuperación Financiera",
    titleEn: "Monetary Stabilization, FX Unification & Financial Recovery",
    subtitleEs: "9 iniciativas · Inflación del 458% (2026) a 24% (desde 2031) y reinserción financiera global",
    subtitleEn: "9 initiatives · Inflation 458% (2026) down to 24% (from 2031) & global banking reintegration",
    summaryEs:
      "Restaura el ancla nominal eliminando el financiamiento monetario del déficit, unifica el tipo de cambio, recompone reservas internacionales y normaliza la corresponsalía bancaria internacional.",
    summaryEn:
      "Restores nominal stability by halting monetary deficit financing, unifying exchange markets, rebuilding foreign reserves, and restoring correspondent banking and Euroclear/Clearstream rails.",
    initiativeCount: 9,
    targetKpiEs: "Inflación 24% estable (2031+) · Reservas base USD 12,8 MMM (jul 2026)",
    targetKpiEn: "24% stable inflation (2031+) · Reserves baseline USD 12.8B (Jul 2026)",
    audiences: ["entrepreneurs", "investors", "citizens", "diaspora"],
    initiatives: [
      {
        id: "P3-01",
        code: "I-3.1",
        titleEs: "Programa Antiinflacionario del BCV (Meta 24% desde 2031)",
        titleEn: "BCV Disinflation Program (24% Target from 2031)",
        summaryEs: "Senda descendente desde el choque promedio de 458% en 2026 a 119% (2027), 45% (2028), 30% (2029), 26% (2030) y 24% desde 2031.",
        summaryEn: "Disinflation glide path from 458% average in 2026 down to 119% (2027), 45% (2028), 30% (2029), 26% (2030), and 24% from 2031.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["citizens", "entrepreneurs", "investors"],
      },
      {
        id: "P3-02",
        code: "I-3.2",
        titleEs: "Unificación Cambiaria y Mercado Interbancario Transparente",
        titleEn: "Exchange-Rate Unification & Transparent Interbank Market",
        summaryEs: "Eliminación gradual de brechas cambiarias mediante mesas electrónicas de oferta privada, flujos petroleros y subastas reguladas.",
        summaryEn: "Closing parallel FX spreads through private supply participation, hydrocarbon inflows, and rule-based interbank clearing.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["entrepreneurs", "investors", "diaspora"],
      },
      {
        id: "P3-03",
        code: "I-3.3",
        titleEs: "Recomposición de Reservas Internacionales y Custodia del Oro",
        titleEn: "International Reserves Rebuilding & Gold Custody Resolution",
        summaryEs: "Parte de USD 12,8 MMM en reservas brutas (jul 2026) e incluye el acuerdo sobre oro depositado en Reino Unido (sep 2026) para blindar liquidez externa.",
        summaryEn: "Builds on USD 12.8B gross reserves (Jul 2026) and the September 2026 U.K. gold custody settlement to strengthen external buffers.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["investors"],
      },
      {
        id: "P3-04",
        code: "I-3.4",
        titleEs: "Autonomía Operativa y Transparencia Estadística del BCV",
        titleEn: "BCV Operational Autonomy & Statistical Transparency",
        summaryEs: "Publicación oportuna de balanza de pagos, agregados monetarios, inflación y reservas bajo estándares FMI (SDDS/GDDS).",
        summaryEn: "Timely publication of balance of payments, monetary aggregates, CPI, and reserve templates aligned with IMF data standards.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["investors", "academia"],
      },
      {
        id: "P3-05",
        code: "I-3.5",
        titleEs: "Ley de Repatriación de Capital Productivo",
        titleEn: "Productive Capital Repatriation Law",
        summaryEs: "Régimen de seguridad jurídica e incentivos fiscales para el retorno de ahorros y capitales venezolanos hacia inversión real y deuda productiva.",
        summaryEn: "Legal-certainty regime and tax incentives channeling Venezuelan-owned foreign capital back into domestic real investment.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["diaspora", "entrepreneurs", "investors"],
      },
      {
        id: "P3-06",
        code: "I-3.6",
        titleEs: "Normalización de Corresponsalía Bancaria Internacional",
        titleEn: "Global Correspondent Banking Restoration",
        summaryEs: "Cumplimiento AML/CFT y acuerdos regulatorios para restablecer transferencias SWIFT, cartas de crédito comerciales y remesas formales.",
        summaryEn: "AML/CFT compliance upgrades restoring SWIFT correspondent accounts, trade-finance letters of credit, and formal remittances.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["entrepreneurs", "diaspora", "investors"],
      },
      {
        id: "P3-07",
        code: "I-3.7",
        titleEs: "Reconexión con Euroclear, Clearstream y Custodios Globales",
        titleEn: "Reconnection with Euroclear, Clearstream & Global Custodians",
        summaryEs: "Infraestructura operativa indispensable para ejecutar canjes de bonos reestructurados y liquidar inversiones de cartera.",
        summaryEn: "Essential clearing infrastructure to execute restructured bond exchanges and normalize secondary-market settlement.",
        phase: "Fase 2 (2028–2030)",
        audiences: ["investors"],
      },
      {
        id: "P3-08",
        code: "I-3.8",
        titleEs: "Saneamiento Bancario y Adopción de Estándares Basilea",
        titleEn: "Banking Recapitalization & Basel Standards Adoption",
        summaryEs: "Reconstrucción de solvencia patrimonial, reducción progresiva de encaje legal excesivo y reapertura del crédito hipotecario y PyME.",
        summaryEn: "Capital adequacy strengthening, calibrated reserve-requirement easing, and revival of SME and mortgage lending.",
        phase: "Fase 2 (2028–2030)",
        audiences: ["entrepreneurs", "citizens", "investors"],
      },
      {
        id: "P3-09",
        code: "I-3.9",
        titleEs: "Modernización del Mercado de Valores e Inclusión Financiera Digital",
        titleEn: "Capital Markets Modernization & Digital Financial Inclusion",
        summaryEs: "Expansión de emisores privados, financiamiento verde/sostenible y consolidación del ecosistema de pagos instantáneos sin efectivo.",
        summaryEn: "Expanding private bond/equity issuance, green finance, and universal instant digital payments.",
        phase: "Fase 3 (2031–2036)",
        audiences: ["entrepreneurs", "citizens"],
      },
    ],
  },
  {
    id: "P4",
    code: "Pilar 4",
    titleEs: "Gobernanza Económica, Transparencia e Institucionalidad",
    titleEn: "Economic Governance, Transparency & Institutions",
    subtitleEs: "10 iniciativas · Adhesión EITI, cero gastos cuasifiscales de PDVSA y Fondo Soberano",
    subtitleEn: "10 initiatives · EITI accession, zero PDVSA quasi-fiscal spending & Sovereign Wealth Fund",
    summaryEs:
      "Rediseña las reglas de control y rendición de cuentas en empresas estratégicas del Estado, contrataciones públicas y estadísticas nacionales para blindar la sostenibilidad de largo plazo.",
    summaryEn:
      "Overhauls accountability, public procurement, bilingual statistical disclosure, and SOE governance while establishing a rules-based Sovereign Wealth Fund.",
    initiativeCount: 10,
    targetKpiEs: "EITI · Bilingüe ES/EN · 7 activos estratégicos · Fondo Soberano 2031+",
    targetKpiEn: "EITI · Bilingual ES/EN · 7 strategic assets · Sovereign Wealth Fund 2031+",
    audiences: ["investors", "academia", "citizens", "communes"],
    initiatives: [
      {
        id: "P4-01",
        code: "I-4.1",
        titleEs: "Adhesión a la Iniciativa para la Transparencia de Industrias Extractivas (EITI)",
        titleEn: "Extractive Industries Transparency Initiative (EITI) Accession",
        summaryEs: "Auditoría independiente de pagos, regalías, contratos petroleros/mineros y beneficiarios finales ante estándares internacionales.",
        summaryEn: "Independent reconciliation of royalties, contracts, and beneficial ownership in oil, gas, and mining.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["investors", "academia", "citizens"],
      },
      {
        id: "P4-02",
        code: "I-4.2",
        titleEs: "Publicación Bilingüe (ES/EN) de Estadísticas y Legislación",
        titleEn: "Bilingual (ES/EN) Publication of Statistics & Legislation",
        summaryEs: "Gaceta financiera, cuentas nacionales, ejecución presupuestaria y marcos regulatorios accesibles en datos abiertos en español e inglés.",
        summaryEn: "Open-data publication of national accounts, budget execution, and laws in both Spanish and English.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["academia", "investors", "diaspora"],
      },
      {
        id: "P4-03",
        code: "I-4.3",
        titleEs: "Ley de Transparencia Pública y Datos Abiertos",
        titleEn: "Public Transparency & Open Data Law",
        summaryEs: "Obligación legal de trazabilidad presupuestaria, declaración patrimonial pública de altos funcionarios y portales de seguimiento ciudadano.",
        summaryEn: "Statutory budget traceability, asset-disclosure enforcement, and citizen monitoring portals.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["citizens", "communes", "academia"],
      },
      {
        id: "P4-04",
        code: "I-4.4",
        titleEs: "Reforma de Contrataciones Públicas y Licitación Electrónica",
        titleEn: "Public Procurement Reform & E-Tendering",
        summaryEs: "Subastas digitales abiertas, pliegos estandarizados y auditoría en tiempo real para obras de reconstrucción e infraestructura.",
        summaryEn: "Competitive digital auctions, standardized tenders, and real-time oversight for reconstruction and public works.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["entrepreneurs", "citizens"],
      },
      {
        id: "P4-05",
        code: "I-4.5",
        titleEs: "Reorganización Administrativa y Servicio Civil Profesional",
        titleEn: "Administrative Reorganization & Professional Civil Service",
        summaryEs: "Simplificación de ministerios/entes, interoperabilidad digital y carrera administrativa basada en mérito técnico.",
        summaryEn: "Streamlining state agencies, digital interoperability, and merit-based technical civil service capacity.",
        phase: "Fase 2 (2028–2030)",
        audiences: ["citizens", "academia"],
      },
      {
        id: "P4-06",
        code: "I-4.6",
        titleEs: "Gobernanza Corporativa de PDVSA (Cero Gastos Cuasifiscales)",
        titleEn: "PDVSA Corporate Governance (Zero Quasi-Fiscal Spending)",
        summaryEs: "Enfoque estricto de PDVSA en su negocio medular de hidrocarburos, estados financieros auditados y eliminación de subsidios fuera de presupuesto.",
        summaryEn: "Refocusing PDVSA strictly on core hydrocarbon operations with audited accounts and zero off-budget quasi-fiscal transfers.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["investors", "citizens"],
      },
      {
        id: "P4-07",
        code: "I-4.7",
        titleEs: "Reestructuración de Cartera de Activos Estratégicos Públicos",
        titleEn: "Governance & Turnaround of 7 Strategic State Assets",
        summaryEs: "Planes operativos, valoración y participación privada minoritaria/alianzas para PDVSA, CITGO, CANTV/Movilnet, BDV, CVM, CORPOELEC y BANDES.",
        summaryEn: "Audited turnaround, valuation, and strategic partnerships for PDVSA, CITGO, CANTV/Movilnet, BDV, CVM, CORPOELEC, and BANDES.",
        phase: "Fase 2 (2028–2030)",
        audiences: ["investors", "entrepreneurs"],
      },
      {
        id: "P4-08",
        code: "I-4.8",
        titleEs: "Seguridad Jurídica de Contratos y Mecanismos de Solución de Controversias",
        titleEn: "Contract Certainty & Dispute Resolution Frameworks",
        summaryEs: "Previsibilidad regulatoria, respeto a la propiedad productiva y cláusulas claras de mediación y arbitraje institucional.",
        summaryEn: "Regulatory predictability, protection of productive property, and institutional mediation/arbitration rules.",
        phase: "Fase 1 (2026–2027)",
        audiences: ["investors", "entrepreneurs"],
      },
      {
        id: "P4-09",
        code: "I-4.9",
        titleEs: "Fortalecimiento Estadístico del INE y Cuentas Nacionales",
        titleEn: "INE Statistical Modernization & National Accounts",
        summaryEs: "Actualización de censos económicos/demográficos y encuestas de hogares trimestrales para guiar políticas sociales y macroeconómicas.",
        summaryEn: "Updating demographic/economic censuses and quarterly household surveys to anchor evidence-based policy.",
        phase: "Fase 2 (2028–2030)",
        audiences: ["academia", "citizens"],
      },
      {
        id: "P4-10",
        code: "I-4.10",
        titleEs: "Creación del Fondo Soberano de Riqueza de Venezuela",
        titleEn: "Creation of the Venezuelan Sovereign Wealth Fund",
        summaryEs: "Ahorro intergeneracional y estabilización contracíclica de excedentes petroleros una vez alcanzado el equilibrio fiscal en 2031.",
        summaryEn: "Intergenerational savings and counter-cyclical stabilization vehicle funded from hydrocarbon surpluses post-2031 fiscal balance.",
        phase: "Fase 3 (2031–2036)",
        audiences: ["citizens", "investors", "academia"],
      },
    ],
  },
];

export const MACRO_PROJECTIONS_2025_2036: MacroYearRow[] = [
  { year: 2025, nominalGdpUsdB: 98.1, nonOilGdpUsdB: 77.8, oilGdpUsdB: 20.3, gdpPerCapitaUsd: 3445, crudeMbd: 1.12, gasMmcfd: 1696, inflationAvgPct: 252, spnfPrimaryBalancePctGdp: -4.0, nonOilRevenuePctGdp: 11.1, nonOilPublicInvPctGdp: 1.2, hydrocarbonSubsidyPctGdp: 5.1 },
  { year: 2026, nominalGdpUsdB: 122.5, nonOilGdpUsdB: 94.0, oilGdpUsdB: 28.4, gdpPerCapitaUsd: 4286, crudeMbd: 1.21, gasMmcfd: 1720, inflationAvgPct: 458, spnfPrimaryBalancePctGdp: -3.2, nonOilRevenuePctGdp: 10.7, nonOilPublicInvPctGdp: 2.0, hydrocarbonSubsidyPctGdp: 5.3 },
  { year: 2027, nominalGdpUsdB: 137.2, nonOilGdpUsdB: 106.3, oilGdpUsdB: 30.9, gdpPerCapitaUsd: 4782, crudeMbd: 1.4, gasMmcfd: 1810, inflationAvgPct: 119, spnfPrimaryBalancePctGdp: -3.3, nonOilRevenuePctGdp: 11.8, nonOilPublicInvPctGdp: 2.5, hydrocarbonSubsidyPctGdp: 4.0 },
  { year: 2028, nominalGdpUsdB: 150.4, nonOilGdpUsdB: 117.3, oilGdpUsdB: 33.1, gdpPerCapitaUsd: 5217, crudeMbd: 1.59, gasMmcfd: 2160, inflationAvgPct: 45, spnfPrimaryBalancePctGdp: -3.0, nonOilRevenuePctGdp: 12.7, nonOilPublicInvPctGdp: 3.0, hydrocarbonSubsidyPctGdp: 1.3 },
  { year: 2029, nominalGdpUsdB: 167.3, nonOilGdpUsdB: 129.7, oilGdpUsdB: 37.5, gdpPerCapitaUsd: 5778, crudeMbd: 1.81, gasMmcfd: 2881, inflationAvgPct: 30, spnfPrimaryBalancePctGdp: -1.9, nonOilRevenuePctGdp: 13.4, nonOilPublicInvPctGdp: 3.0, hydrocarbonSubsidyPctGdp: 1.2 },
  { year: 2030, nominalGdpUsdB: 182.5, nonOilGdpUsdB: 142.8, oilGdpUsdB: 39.7, gdpPerCapitaUsd: 6277, crudeMbd: 2.03, gasMmcfd: 2772, inflationAvgPct: 26, spnfPrimaryBalancePctGdp: -1.7, nonOilRevenuePctGdp: 14.4, nonOilPublicInvPctGdp: 3.0, hydrocarbonSubsidyPctGdp: 1.1 },
  { year: 2031, nominalGdpUsdB: 200.9, nonOilGdpUsdB: 156.9, oilGdpUsdB: 44.0, gdpPerCapitaUsd: 6877, crudeMbd: 2.27, gasMmcfd: 3364, inflationAvgPct: 24, spnfPrimaryBalancePctGdp: 0.0, nonOilRevenuePctGdp: 15.2, nonOilPublicInvPctGdp: 3.0, hydrocarbonSubsidyPctGdp: 1.0 },
  { year: 2032, nominalGdpUsdB: 217.8, nonOilGdpUsdB: 170.8, oilGdpUsdB: 47.0, gdpPerCapitaUsd: 7415, crudeMbd: 2.44, gasMmcfd: 3476, inflationAvgPct: 24, spnfPrimaryBalancePctGdp: 0.2, nonOilRevenuePctGdp: 15.3, nonOilPublicInvPctGdp: 3.0, hydrocarbonSubsidyPctGdp: 1.0 },
  { year: 2033, nominalGdpUsdB: 235.0, nonOilGdpUsdB: 185.5, oilGdpUsdB: 49.5, gdpPerCapitaUsd: 7962, crudeMbd: 2.59, gasMmcfd: 3530, inflationAvgPct: 24, spnfPrimaryBalancePctGdp: 0.3, nonOilRevenuePctGdp: 15.3, nonOilPublicInvPctGdp: 3.0, hydrocarbonSubsidyPctGdp: 0.9 },
  { year: 2034, nominalGdpUsdB: 253.4, nonOilGdpUsdB: 201.5, oilGdpUsdB: 52.0, gdpPerCapitaUsd: 8545, crudeMbd: 2.72, gasMmcfd: 3737, inflationAvgPct: 24, spnfPrimaryBalancePctGdp: 0.7, nonOilRevenuePctGdp: 15.3, nonOilPublicInvPctGdp: 3.0, hydrocarbonSubsidyPctGdp: 0.9 },
  { year: 2035, nominalGdpUsdB: 271.7, nonOilGdpUsdB: 218.1, oilGdpUsdB: 53.5, gdpPerCapitaUsd: 9112, crudeMbd: 2.83, gasMmcfd: 3727, inflationAvgPct: 24, spnfPrimaryBalancePctGdp: 0.8, nonOilRevenuePctGdp: 15.3, nonOilPublicInvPctGdp: 3.0, hydrocarbonSubsidyPctGdp: 0.9 },
  { year: 2036, nominalGdpUsdB: 290.6, nonOilGdpUsdB: 235.9, oilGdpUsdB: 54.7, gdpPerCapitaUsd: 9702, crudeMbd: 2.91, gasMmcfd: 3744, inflationAvgPct: 24, spnfPrimaryBalancePctGdp: 1.0, nonOilRevenuePctGdp: 15.4, nonOilPublicInvPctGdp: 3.5, hydrocarbonSubsidyPctGdp: 0.8 },
];

export const STRATEGIC_ASSETS: StrategicAsset[] = [
  {
    id: "pdvsa",
    name: "PDVSA",
    sectorEs: "Hidrocarburos y Gas",
    sectorEn: "Hydrocarbons & Gas",
    roleEs: "Foco exclusivo en E&P y refinación sin gastos cuasifiscales; socio ancla de contratos CPP y NABEP.",
    roleEn: "Strict E&P and refining mandate with zero quasi-fiscal outlays; anchor partner in CPP and NABEP projects.",
  },
  {
    id: "citgo",
    name: "CITGO",
    sectorEs: "Refinación Internacional",
    sectorEn: "International Refining",
    roleEs: "Resguardo patrimonial y resolución jurídica integrada al acuerdo de reestructuración de acreedores.",
    roleEn: "Asset preservation and legal settlement integrated into the comprehensive creditor restructuring.",
  },
  {
    id: "cantv",
    name: "CANTV / Movilnet",
    sectorEs: "Telecomunicaciones",
    sectorEn: "Telecommunications",
    roleEs: "Modernización de red troncal de fibra y banda ancha junto a 265 ISP privados.",
    roleEn: "Backbone fiber and mobile broadband upgrade operating alongside 265 private ISPs.",
  },
  {
    id: "bdv",
    name: "Banco de Venezuela (BDV)",
    sectorEs: "Banca Pública Digital",
    sectorEn: "Digital Public Banking",
    roleEs: "Liderazgo en pagos digitales, crédito PyME e inclusión financiera bajo supervisión Basilea.",
    roleEn: "Digital payments leader scaling SME credit and financial inclusion under Basel prudential standards.",
  },
  {
    id: "cvm",
    name: "CVM / Minería",
    sectorEs: "Minería Estratégica",
    sectorEn: "Strategic Mining",
    roleEs: "Regulación y formalización aurífera y de minerales críticos tras reforma de Ley de Minas 2026.",
    roleEn: "Formalizing gold (~2,300 MT reserves) and critical minerals under the April 2026 Mining Law.",
  },
  {
    id: "corpoelec",
    name: "CORPOELEC",
    sectorEs: "Sistema Eléctrico Nacional",
    sectorEn: "National Power Grid",
    roleEs: "Estabilización del Guri y generación distribuida tras reforma de Ley Eléctrica (junio 2026).",
    roleEn: "Guri hydro stabilization and distributed power expansion enabled by the June 2026 Electricity Law.",
  },
  {
    id: "bandes",
    name: "BANDES",
    sectorEs: "Banca de Desarrollo",
    sectorEn: "Development Banking",
    roleEs: "Canalización de líneas bilaterales/multilaterales hacia reconstrucción GRADE e infraestructura productiva.",
    roleEn: "Channeling bilateral and multilateral lines toward GRADE reconstruction and productive infrastructure.",
  },
];

export const RENACE_RISKS: RenaceRisk[] = [
  {
    id: "r1",
    category: "production",
    categoryLabelEs: "Producción",
    categoryLabelEn: "Production",
    severity: "Alta",
    severityEn: "High",
    titleEs: "Recuperación lenta del sector petrolero",
    titleEn: "Slow oil-sector production recovery",
    descriptionEs: "Cuellos de botella en servicios de taladros, mejoradores de crudo extrapesado o demoras en despliegue de Capex.",
    descriptionEn: "Rig availability, extra-heavy upgrader bottlenecks, or delayed private Capex deployment.",
    mitigationEs: "Contratos CPP (carga 35%), marco NABEP 25 años y alianzas multi-operador (Chevron, Shell, Eni, Repsol).",
    mitigationEn: "CPP contracts (35% take), 25-year NABEP accord, and multi-operator execution.",
  },
  {
    id: "r2",
    category: "production",
    categoryLabelEs: "Producción",
    categoryLabelEn: "Production",
    severity: "Media-Alta",
    severityEn: "Medium-High",
    titleEs: "Choque económico global y volatilidad del crudo",
    titleEn: "Global economic shock & oil price volatility",
    descriptionEs: "Caídas abruptas en precios internacionales de energía que comprimen ingresos fiscales y de exportación.",
    descriptionEn: "Sharp global energy downturns compressing fiscal and export receipts.",
    mitigationEs: "Aumento de recaudación no petrolera a 15,4% del PIB, expansión gasífera y Fondo Soberano.",
    mitigationEn: "Non-oil revenues rising to 15.4% of GDP, gas diversification, and Sovereign Wealth Fund.",
  },
  {
    id: "r3",
    category: "production",
    categoryLabelEs: "Producción",
    categoryLabelEn: "Production",
    severity: "Media-Alta",
    severityEn: "Medium-High",
    titleEs: "Choques ambientales y desastres naturales",
    titleEn: "Environmental shocks & natural disasters",
    descriptionEs: "Nuevos eventos sísmicos, climáticos o de degradación ambiental que afecten infraestructura crítica.",
    descriptionEn: "Recurrent seismic, climate, or ecological shocks disrupting critical infrastructure.",
    mitigationEs: "Reconstrucción antisísmica GRADE (USD 10 MMM), gestión ecosocialista 6T y reservas de contingencia.",
    mitigationEn: "Resilient GRADE building codes (USD 10B), 6T ecosocialist adaptation, and fiscal buffers.",
  },
  {
    id: "r4",
    category: "financing",
    categoryLabelEs: "Financiamiento",
    categoryLabelEn: "Financing",
    severity: "Alta",
    severityEn: "High",
    titleEs: "Déficit de financiamiento externo",
    titleEn: "External financing shortfall",
    descriptionEs: "Brecha entre necesidades de reconstrucción/importación y desembolsos concesionales efectivos.",
    descriptionEn: "Gap between reconstruction import requirements and timely multilateral/private disbursements.",
    mitigationEs: "Ventanillas FMI/BM/BID/CAF, Ley de Repatriación de Capital y acuerdos bilaterales.",
    mitigationEn: "IMF/WB/IDB/CAF concessional tranches, Capital Repatriation Law, and bilateral accords.",
  },
  {
    id: "r5",
    category: "financing",
    categoryLabelEs: "Financiamiento",
    categoryLabelEn: "Financing",
    severity: "Media",
    severityEn: "Medium",
    titleEs: "Fragilidad del sector bancario nacional",
    titleEn: "Domestic banking sector fragility",
    descriptionEs: "Base patrimonial reducida frente a la rápida expansión demandada de cartera crediticia comercial y pyme.",
    descriptionEn: "Thin capital base relative to rapid recovery demand for SME and mortgage credit.",
    mitigationEs: "Recapitalización progresiva, estándares Basilea y normalización gradual del encaje.",
    mitigationEn: "Phased recapitalization, Basel oversight, and calibrated reserve-requirement easing.",
  },
  {
    id: "r6",
    category: "financing",
    categoryLabelEs: "Financiamiento",
    categoryLabelEn: "Financing",
    severity: "Alta",
    severityEn: "High",
    titleEs: "Retraso en la reestructuración integral de deuda",
    titleEn: "Delays in comprehensive debt restructuring",
    descriptionEs: "Litigios de holdouts o fricciones inter-acreedores sobre USD 237,5 MMM de deuda y laudos.",
    descriptionEn: "Holdout litigation or inter-creditor coordination frictions across USD 237.5B in claims.",
    mitigationEs: "Marco de 4 principios, diálogo temprano con comités de bonistas y reconexión Euroclear/Clearstream.",
    mitigationEn: "Four-principle framework, early bondholder engagement, and Euroclear/Clearstream clearing.",
  },
  {
    id: "r7",
    category: "monetary",
    categoryLabelEs: "Monetario",
    categoryLabelEn: "Monetary",
    severity: "Alta",
    severityEn: "High",
    titleEs: "Persistencia inflacionaria (458% en 2026)",
    titleEn: "Inflation persistence (458% in 2026)",
    descriptionEs: "Inercia de expectativas tras el choque de 2026 que erosiona salario real y poder adquisitivo.",
    descriptionEn: "Sticky expectations after the 2026 spike eroding real household purchasing power.",
    mitigationEs: "Cero financiamiento monetario al déficit, ancla fiscal SPNF 2031 y transparencia mensual BCV.",
    mitigationEn: "Zero monetary deficit financing, 2031 SPNF anchor, and monthly BCV transparency.",
  },
  {
    id: "r8",
    category: "monetary",
    categoryLabelEs: "Monetario",
    categoryLabelEn: "Monetary",
    severity: "Media-Alta",
    severityEn: "Medium-High",
    titleEs: "Fragmentación cambiaria y brechas paralelas",
    titleEn: "FX market fragmentation & parallel spreads",
    descriptionEs: "Desvíos entre cotización oficial y mercados paralelos ante choques de liquidez o demanda importadora.",
    descriptionEn: "Divergence between official and parallel rates during import surges or liquidity shocks.",
    mitigationEs: "Unificación cambiaria, ingreso de divisas CPP/NABEP y reservas internacionales fortalecidas.",
    mitigationEn: "Unified FX clearing, CPP/NABEP FX inflows, and replenished international reserves.",
  },
  {
    id: "r9",
    category: "political",
    categoryLabelEs: "Político / Institucional",
    categoryLabelEn: "Political / Institutional",
    severity: "Media-Alta",
    severityEn: "Medium-High",
    titleEs: "Inestabilidad política o ruptura de consensos",
    titleEn: "Political instability or consensus breakdown",
    descriptionEs: "Polarización interna que frene la continuidad legislativa y de contratos estratégicos de largo plazo.",
    descriptionEn: "Domestic polarization stalling legislative execution or long-horizon investment treaties.",
    mitigationEs: "Diálogo territorial vía ACA y consejos productivos con reglas transparentes (EITI).",
    mitigationEn: "Territorial dialogue via ACA and productive councils anchored by EITI transparency.",
  },
  {
    id: "r10",
    category: "political",
    categoryLabelEs: "Político / Institucional",
    categoryLabelEn: "Political / Institutional",
    severity: "Media-Alta",
    severityEn: "Medium-High",
    titleEs: "Aceptación social insuficiente de reformas fiscales/tarifarias",
    titleEn: "Insufficient public acceptance of fiscal/tariff reforms",
    descriptionEs: "Resistencia ciudadana si la reducción de subsidios (5,3% → 0,8%) precede mejoras visibles en ingresos y servicios.",
    descriptionEn: "Public backlash if subsidy phase-down outpaces visible gains in wages and public services.",
    mitigationEs: "Piso ingreso USD 240, Plataforma Patria focalizada y mejora paralela en electricidad y salud.",
    mitigationEn: "USD 240 income floor, targeted Patria transfers, and visible grid/healthcare improvements.",
  },
  {
    id: "r11",
    category: "political",
    categoryLabelEs: "Político / Institucional",
    categoryLabelEn: "Political / Institutional",
    severity: "Media",
    severityEn: "Medium",
    titleEs: "Capacidad administrativa y técnica limitada",
    titleEn: "Limited administrative & implementation capacity",
    descriptionEs: "Déficit de talento técnico estatal tras años de emigración para gestionar USD 10 MMM en obras y reformas.",
    descriptionEn: "Public-sector technical staffing gaps for executing USD 10B reconstruction and complex reforms.",
    mitigationEs: "Reorganización civil, asistencia técnica multilateral y Plan de Retorno de la Diáspora.",
    mitigationEn: "Civil-service modernization, multilateral technical assistance, and Diaspora Return Plan.",
  },
  {
    id: "r12",
    category: "political",
    categoryLabelEs: "Político / Institucional",
    categoryLabelEn: "Political / Institutional",
    severity: "Alta",
    severityEn: "High",
    titleEs: "Persistencia o reversión de sanciones externas",
    titleEn: "Persistence or snap-back of external sanctions",
    descriptionEs: "Restricciones financieras o licencias revocables que limiten acceso a banca corresponsal y financiamiento.",
    descriptionEn: "Revocable licenses or financial restrictions constraining SWIFT banking and debt workouts.",
    mitigationEs: "Cumplimiento verificable EITI/BEPS, acuerdos bilaterales estables (NABEP) y diplomacia multilateral.",
    mitigationEn: "Verifiable EITI/BEPS compliance, durable bilateral accords (NABEP), and multilateral engagement.",
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: 2025,
    tagEs: "Promulgación 7T",
    tagEn: "7T Enactment",
    titleEs: "Ley Orgánica 7T y Línea Base Macro",
    titleEn: "7T Organic Law & Macro Baseline",
    plan7tNoteEs: "G.O. N.° 6.907 Ext. (24 mayo 2025): se promulgan las 7 Grandes Transformaciones con 15 Motores Productivos y método ACA.",
    plan7tNoteEn: "Official Gazette No. 6,907 Ext. (May 24, 2025) enacts the 7 Great Transformations, 15 Motors, and ACA territorial method.",
    renaceNoteEs: "Línea base 2025: PIB USD 98,1 MMM (36,3% de 2012), crudo 1,12 Mbd y deuda pública total de USD 237,5 MMM.",
    renaceNoteEn: "2025 baseline: USD 98.1B GDP (36.3% of 2012), 1.12 Mb/d crude, and USD 237.5B total public debt.",
  },
  {
    year: 2026,
    tagEs: "Sismos y Fase 1",
    tagEn: "Quakes & Phase 1",
    titleEs: "Choque Sísmico, Reformas Legales y Lanzamiento Renace",
    titleEn: "Earthquake Shock, Legal Reforms & Renace Launch",
    plan7tNoteEs: "Activación de redes comunales, brigadas de reconstrucción social 4T y ordenamiento urbano 6T en zonas afectadas.",
    plan7tNoteEn: "Activation of communal networks, 4T social brigades, and 6T resilient urban reconstruction in affected areas.",
    renaceNoteEs: "Sismos 24 jun (7,2 y 7,5; daños USD 19,6 MMM). Reformas Hidrocarburos (ene), Minas (abr), Eléctrica (jun), NABEP (ago). Inflación pico 458%.",
    renaceNoteEn: "Jun 24 quakes (7.2 & 7.5; USD 19.6B damages). Hydrocarbons (Jan), Mining (Apr), Electricity (Jun) laws & NABEP (Aug). Peak 458% inflation.",
  },
  {
    year: 2028,
    tagEs: "Gas y Fase 2",
    tagEn: "Gas & Phase 2",
    titleEs: "Expansión Gasífera Lorán-Dragón e Inflexión Inflacionaria",
    titleEn: "Lorán-Dragón Gas Expansion & Disinflation Pivot",
    plan7tNoteEs: "Consolidación de corredores productivos comunales y primera evaluación intermedia de los 15 Motores Productivos.",
    plan7tNoteEn: "Consolidation of communal productive corridors and mid-term review of the 15 Productive Motors.",
    renaceNoteEs: "Fase 2: inflación desciende a 45%, crudo a 1,59 Mbd, gas sube a 2.160 MMCF/d y la inversión pública no petrolera alcanza el 3,0% del PIB.",
    renaceNoteEn: "Phase 2: inflation drops to 45%, crude hits 1.59 Mb/d, gas climbs to 2,160 MMCF/d, and non-oil public investment hits 3.0% of GDP.",
  },
  {
    year: 2030,
    tagEs: "Bicentenario",
    tagEn: "Bicentennial",
    titleEs: "Bicentenario de Bolívar y Cierre Reconstrucción GRADE",
    titleEn: "Bolívar Bicentennial & GRADE Rebuilding Completion",
    plan7tNoteEs: "Hito político-histórico 5T/7T: evaluación del Estado Comunal, integración bolivariana y metas sociales del Bicentenario.",
    plan7tNoteEn: "5T/7T historical milestone: review of Communal State consolidation, Bolivarian integration, and Bicentennial social goals.",
    renaceNoteEs: "Culmina el ciclo quinquenal GRADE (USD 10,0 MMM invertidos), crudo supera 2,03 Mbd y el salario público medio avanza hacia USD 561.",
    renaceNoteEn: "Completion of the 5-year USD 10.0B GRADE program, crude exceeds 2.03 Mb/d, and public wages converge toward USD 561.",
  },
  {
    year: 2031,
    tagEs: "Equilibrio y Cierre 7T",
    tagEn: "Balance & 7T Close",
    titleEs: "Equilibrio Fiscal SPNF (0,0%) y Culminación del Plan 7T",
    titleEn: "SPNF Fiscal Balance (0.0%) & 7T Cycle Culmination",
    plan7tNoteEs: "Cierre formal del sexenio constitucional 2025–2031 de la Ley Orgánica del Plan de la Patria 7T y rendición de cuentas nacional.",
    plan7tNoteEn: "Formal close of the 2025–2031 constitutional cycle of the 7T Homeland Plan with national accountability reporting.",
    renaceNoteEs: "Inicio de Fase 3: PIB supera USD 200,9 MMM, inflación se estabiliza en 24%, SPNF logra saldo primario 0,0% y arranca Cardón IV GNL.",
    renaceNoteEn: "Phase 3 begins: GDP tops USD 200.9B, inflation anchors at 24%, SPNF reaches 0.0% primary balance, and Cardón IV LNG starts.",
  },
  {
    year: 2036,
    tagEs: "Diversificación Plena",
    tagEn: "Full Diversification",
    titleEs: "Economía No Petrolera 81% y Fondo Soberano Activo",
    titleEn: "81% Non-Oil Economy & Active Sovereign Wealth Fund",
    plan7tNoteEs: "Proyección histórica de la soberanía productiva, científica y ecosocialista heredada del ciclo fundador 2025–2031.",
    plan7tNoteEn: "Long-term consolidation of productive, scientific, and ecosocialist sovereignty seeded during 2025–2031.",
    renaceNoteEs: "PIB USD 290,6 MMM (USD 9.702 per cápita), PIB no petrolero USD 235,9 MMM (81%), superávit primario +1,0% y Fondo Soberano operativo.",
    renaceNoteEn: "GDP hits USD 290.6B (USD 9,702 per capita), non-oil GDP USD 235.9B (81%), +1.0% primary surplus, and active Sovereign Wealth Fund.",
  },
];
