export type Language = "es" | "en";

export type ViewMode = "dual" | "plan7t" | "renace" | "integration";

export type AudienceProfile =
  | "all"
  | "citizens"
  | "communes"
  | "entrepreneurs"
  | "investors"
  | "diaspora"
  | "academia";

export interface AudienceOption {
  id: AudienceProfile;
  labelEs: string;
  labelEn: string;
  summaryEs: string;
  summaryEn: string;
}

export const AUDIENCE_OPTIONS: AudienceOption[] = [
  {
    id: "all",
    labelEs: "Todos",
    labelEn: "All",
    summaryEs:
      "Vista integral de ambos planes estratégicos, metas nacionales e instrumentos de política pública.",
    summaryEn:
      "Comprehensive view of both strategic plans, national goals, and public policy instruments.",
  },
  {
    id: "citizens",
    labelEs: "Ciudadanía y Familia",
    labelEn: "Citizens & Family",
    summaryEs:
      "Recuperación salarial (ingreso mínimo integral USD 240, pensiones USD 70), Plataforma Patria (14M/mes), vivienda, salud, educación y reconstrucción post-sismo.",
    summaryEn:
      "Wage recovery (USD 240 minimum integral income, USD 70 pensions), Patria Platform (14M/mo), housing, healthcare, education, and post-quake reconstruction.",
  },
  {
    id: "communes",
    labelEs: "Comunas y Poder Popular",
    labelEn: "Communes & Grassroots",
    summaryEs:
      "Transferencia de competencias, consultas populares, Mapas de Soluciones, ACA, Banco de la Comuna, Jueces de Paz y 1x10 del Buen Gobierno.",
    summaryEn:
      "Transfer of competencies, popular consultations, Solution Maps, ACA, Commune Bank, Peace Judges, and 1x10 Good Governance.",
  },
  {
    id: "entrepreneurs",
    labelEs: "Emprendedores y PyMEs",
    labelEn: "Entrepreneurs & SMEs",
    summaryEs:
      "Formalización tributaria simplificada, facturación digital SENIAT, 15 Motores Productivos, compras públicas, ZEE y conectividad (265 ISP).",
    summaryEn:
      "Simplified tax formalization, SENIAT e-invoicing, 15 Productive Engines, public procurement, SEZs, and connectivity (265 ISPs).",
  },
  {
    id: "investors",
    labelEs: "Inversionistas y Acreedores",
    labelEn: "Investors & Creditors",
    summaryEs:
      "Reforma Ley Hidrocarburos (45%→35%), CPP, NABEP (USD 200 MMM), Ley de Minas, reestructuración de USD 237,5 MMM de deuda, EITI y arbitraje.",
    summaryEn:
      "Hydrocarbons Law reform (45%→35%), CPP, NABEP (USD 200B), Mining Law, USD 237.5B debt restructuring, EITI, and arbitration.",
  },
  {
    id: "diaspora",
    labelEs: "Diáspora",
    labelEn: "Diaspora",
    summaryEs:
      "Plan Vuelta a la Patria (7T), Ley de Repatriación de Capital Productivo e incentivos de empleo, vivienda y tributación para el retorno (Renace).",
    summaryEn:
      "Back to the Homeland Plan (7T), Productive Capital Repatriation Law, and employment, housing, and tax return incentives (Renace).",
  },
  {
    id: "academia",
    labelEs: "Academia y Cooperación",
    labelEn: "Academia & Cooperation",
    summaryEs:
      "Semilleros Científicos, IA ética, EITI, BEPS OCDE/G20, publicación bilingüe de cuentas nacionales y cooperación técnica FMI/BM/BID/CAF.",
    summaryEn:
      "Scientific Seedbeds, ethical AI, EITI, OECD/G20 BEPS, bilingual national accounts publication, and IMF/WB/IDB/CAF technical cooperation.",
  },
];

export interface GlossaryEntry {
  term: string;
  fullEs: string;
  fullEn: string;
  descEs: string;
  descEn: string;
}

export const GLOSSARY: Record<string, GlossaryEntry> = {
  ACA: {
    term: "ACA",
    fullEs: "Agendas Concretas de Acción",
    fullEn: "Concrete Action Agendas",
    descEs:
      "Instrumento vinculante de planificación-acción comunitaria del Plan 7T que prioriza proyectos junto al Mapa de Soluciones y el presupuesto obediencial.",
    descEn:
      "Binding community planning-action instrument of Plan 7T prioritizing projects alongside Solution Maps and obedient budgeting.",
  },
  CPP: {
    term: "CPP",
    fullEs: "Convenios de Participación Productiva",
    fullEn: "Productive Participation Agreements",
    descEs:
      "Contratos petroleros mediante los cuales empresas privadas financian y operan campos por su cuenta y riesgo sin adquirir participación accionaria, recibiendo remuneración sobre producción o ingresos.",
    descEn:
      "Oil contracts through which private firms finance and operate fields at their own risk without equity ownership, compensated via production or revenue share.",
  },
  SPNF: {
    term: "SPNF",
    fullEs: "Sector Público No Financiero",
    fullEn: "Non-Financial Public Sector",
    descEs:
      "Perímetro fiscal consolidado que suma al Gobierno Central y a las empresas estatales no financieras (como PDVSA) para reflejar subsidios implícitos y saldo fiscal global.",
    descEn:
      "Consolidated fiscal perimeter combining the Central Government and non-financial state enterprises (such as PDVSA) to capture implicit subsidies and overall fiscal balance.",
  },
  GRADE: {
    term: "GRADE",
    fullEs: "Global Rapid Post-Disaster Damage Estimation",
    fullEn: "Global Rapid Post-Disaster Damage Estimation",
    descEs:
      "Metodología del Grupo Banco Mundial que estimó en USD 19,6 mil millones los daños físicos directos de los terremotos del 24 de junio de 2026 en Venezuela.",
    descEn:
      "World Bank Group methodology that estimated USD 19.6 billion in direct physical damages from the June 24, 2026 earthquakes in Venezuela.",
  },
  EITI: {
    term: "EITI",
    fullEs: "Iniciativa para la Transparencia de las Industrias Extractivas",
    fullEn: "Extractive Industries Transparency Initiative",
    descEs:
      "Estándar global de rendición de cuentas sobre ingresos petroleros, gasíferos y mineros al que Venezuela proyecta adherirse bajo el Pilar 4 de Venezuela Renace.",
    descEn:
      "Global accountability standard for oil, gas, and mining revenues that Venezuela aims to join under Pillar 4 of Venezuela Renace.",
  },
  BEPS: {
    term: "BEPS",
    fullEs: "Base Erosion and Profit Shifting (OCDE/G20)",
    fullEn: "Base Erosion and Profit Shifting (OECD/G20)",
    descEs:
      "Marco Inclusivo de la OCDE y el G20 para prevenir la erosión de la base imponible y el traslado artificial de beneficios tributarios entre jurisdicciones.",
    descEn:
      "OECD/G20 Inclusive Framework to prevent tax base erosion and artificial profit shifting across jurisdictions.",
  },
  "3R.NETS": {
    term: "3R.NETS",
    fullEs: "Resistencia, Renacimiento y Revolución · Nueva Etapa de Transición al Socialismo",
    fullEn: "Resistance, Rebirth & Revolution · New Stage of Transition to Socialism",
    descEs:
      "Método de gestión y dirección colectiva del Plan de la Patria 7T orientado a la eficiencia estatal, la economía del mantenimiento y el gobierno popular.",
    descEn:
      "Management and collective leadership method of the 7T Plan focused on state efficiency, maintenance economy, and popular governance.",
  },
  NABEP: {
    term: "NABEP",
    fullEs: "North American Blue Energy Partners",
    fullEn: "North American Blue Energy Partners",
    descEs:
      "Consorcio del acuerdo petrolero bilateral EE.UU.–Venezuela (agosto 2026) a 25 años sobre 17 campos estratégicos (~65 MMM barriles) bajo esquema CPP.",
    descEn:
      "Consortium under the 25-year US–Venezuela bilateral oil agreement (Aug 2026) covering 17 strategic fields (~65B barrels) under the CPP framework.",
  },
};

export interface Dictionary {
  portalTitle: string;
  portalSubtitle: string;
  navViews: Record<ViewMode, string>;
  docsButton: string;
  searchPlaceholder: string;
  searchButton: string;
  heroBadge: string;
  heroSummary: string;
  heroAction7T: string;
  heroActionRenace: string;
  heroActionLab: string;
  heroActionDocs: string;
  audienceTitle: string;
  audienceSubtitle: string;
  timelineTitle: string;
  timelineSubtitle: string;
  kpisTitle: string;
  footerRights: string;
  footerCredit: string;
  footerSources: string;
  closeLabel: string;
  readHere: string;
  openDrive: string;
}

export const DICTIONARY: Record<Language, Dictionary> = {
  es: {
    portalTitle: "Venezuela Planificada en Revolución",
    portalSubtitle:
      "Atlas Estratégico Dual: Ley Orgánica del Plan de la Patria 7T (2025–2031) & Plan Venezuela Renace (2026–2036)",
    navViews: {
      dual: "Visión Dual (Inicio)",
      plan7t: "Plan de la Patria 7T (2025–2031)",
      renace: "Venezuela Renace (2026–2036)",
      integration: "Laboratorio Integrador (7T × Renace)",
    },
    docsButton: "Documentos Oficiales (PDF)",
    searchPlaceholder: "Buscar metas, cifras, pilares, transformaciones o siglas...",
    searchButton: "Buscar",
    heroBadge: "Atlas Cívico Bento-Glass · Datos Oficiales Verificados",
    heroSummary:
      "Explora de forma interactiva la arquitectura constitucional, territorial y social de la Ley Orgánica del Plan de la Patria 7T (2025–2031) en diálogo directo con el programa macroeconómico, fiscal y de reconstrucción del Plan Venezuela Renace (2026–2036).",
    heroAction7T: "Explorar Plan 7T",
    heroActionRenace: "Explorar Venezuela Renace",
    heroActionLab: "Abrir Laboratorio 7T × Renace",
    heroActionDocs: "Consultar PDFs Oficiales",
    audienceTitle: "¿Cómo te impacta?",
    audienceSubtitle:
      "Filtra metas, reformas e iniciativas según tu perfil ciudadano o sectorial:",
    timelineTitle: "Línea de Tiempo Sincronizada (2025 → 2036)",
    timelineSubtitle:
      "Desliza por los hitos estratégicos para contrastar en vivo el sexenio constitucional 7T con las 3 fases de Venezuela Renace.",
    kpisTitle: "Pulso Estratégico Dual (6 Indicadores Clave)",
    footerRights: "Licencia abierta CC BY-NC-SA 4.0 (2026) · Portal informativo de datos públicos verificados.",
    footerCredit: "Diseñado por @ejavierds y potenciado con IA",
    footerSources: "Fuentes Oficiales Primarias",
    closeLabel: "Cerrar",
    readHere: "Leer aquí (Visor rápido)",
    openDrive: "Abrir / Descargar en Google Drive",
  },
  en: {
    portalTitle: "Venezuela Planificada en Revolución",
    portalSubtitle:
      "Dual Strategic Atlas: Organic Law of the Plan of the Homeland 7T (2025–2031) & Venezuela Renace Plan (2026–2036)",
    navViews: {
      dual: "Dual Vision (Home)",
      plan7t: "Plan of the Homeland 7T (2025–2031)",
      renace: "Venezuela Renace (2026–2036)",
      integration: "Integration Lab (7T × Renace)",
    },
    docsButton: "Official Documents (PDF)",
    searchPlaceholder: "Search goals, metrics, pillars, transformations or acronyms...",
    searchButton: "Search",
    heroBadge: "Bento-Glass Civic Atlas · Verified Official Data",
    heroSummary:
      "Interactively explore the constitutional, territorial, and social architecture of the Organic Law of the Plan of the Homeland 7T (2025–2031) alongside the macroeconomic, fiscal, and reconstruction program of the Venezuela Renace Plan (2026–2036).",
    heroAction7T: "Explore 7T Plan",
    heroActionRenace: "Explore Venezuela Renace",
    heroActionLab: "Open 7T × Renace Lab",
    heroActionDocs: "View Official PDFs",
    audienceTitle: "How does it impact you?",
    audienceSubtitle:
      "Filter goals, reforms, and initiatives by citizen or stakeholder profile:",
    timelineTitle: "Synchronized Timeline (2025 → 2036)",
    timelineSubtitle:
      "Scrub across strategic milestones to compare live the 7T constitutional term with Venezuela Renace's 3 phases.",
    kpisTitle: "Dual Strategic Pulse (6 Key Indicators)",
    footerRights: "Open License CC BY-NC-SA 4.0 (2026) · Civic portal of verified public data.",
    footerCredit: "Designed by @ejavierds and powered by AI",
    footerSources: "Primary Official Sources",
    closeLabel: "Close",
    readHere: "Read here (Quick Viewer)",
    openDrive: "Open / Download in Google Drive",
  },
};

export interface HeroKpi {
  id: string;
  value: string;
  labelEs: string;
  labelEn: string;
  detailEs: string;
  detailEn: string;
  source: "7T" | "Renace" | "Dual";
}

export const HERO_KPIS: HeroKpi[] = [
  {
    id: "assemblies",
    value: "166.000+",
    labelEs: "Asambleas y 3,4M participantes",
    labelEn: "Assemblies & 3.4M participants",
    detailEs: "Construcción colectiva en dos jornadas nacionales de debate del Plan 7T.",
    detailEn: "Collective drafting across two national debate rounds of the 7T Plan.",
    source: "7T",
  },
  {
    id: "architecture",
    value: "7T + 4 Pilares",
    labelEs: "44 iniciativas en 3 fases",
    labelEn: "44 initiatives in 3 phases",
    detailEs: "7 Grandes Transformaciones (2025–2031) y 4 Pilares de Renace (2026–2036).",
    detailEn: "7 Great Transformations (2025–2031) and 4 Renace Pillars (2026–2036).",
    source: "Dual",
  },
  {
    id: "real-gdp-growth",
    value: "+6,3%",
    labelEs: "Crecimiento PIB real anual (2026–2036)",
    labelEn: "Avg. real GDP growth (2026–2036)",
    detailEs: "5,0% proyectado en 2026; actividad no petrolera +5,6% promedio anual.",
    detailEn: "5.0% projected in 2026; non-oil activity +5.6% annual average.",
    source: "Renace",
  },
  {
    id: "nominal-gdp",
    value: "USD 290,6 MMM",
    labelEs: "PIB nominal a 2036 (desde 98,1 MMM)",
    labelEn: "2036 nominal GDP (from 98.1B)",
    detailEs: "USD 98,1 MMM (2025) → USD 200,9 MMM (2031) → USD 290,6 MMM (2036).",
    detailEn: "USD 98.1B (2025) → USD 200.9B (2031) → USD 290.6B (2036).",
    source: "Renace",
  },
  {
    id: "oil-target",
    value: "2,91 Mbd",
    labelEs: "Meta petrolera 2036 (>300 MMM brls)",
    labelEn: "2036 oil target (>300B bbl reserves)",
    detailEs: "19% de las reservas probadas mundiales; 1,12 Mbd (2025) → 2,27 (2031) → 2,91 (2036).",
    detailEn: "19% of global proven reserves; 1.12 Mbpd (2025) → 2.27 (2031) → 2.91 (2036).",
    source: "Renace",
  },
  {
    id: "fiscal-balance",
    value: "0,0% → +1,0%",
    labelEs: "Equilibrio SPNF 2031 y superávit 2036",
    labelEn: "2031 NFPS balance & 2036 surplus",
    detailEs: "Desde -4,0% del PIB (2025) y -3,2% (2026) hacia superávit primario sostenible.",
    detailEn: "From -4.0% of GDP (2025) and -3.2% (2026) toward sustainable primary surplus.",
    source: "Renace",
  },
];
