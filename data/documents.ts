export interface OfficialDocument {
  id: "plan-7t" | "venezuela-renace";
  badgeEs: string;
  badgeEn: string;
  titleEs: string;
  titleEn: string;
  shortTitleEs: string;
  shortTitleEn: string;
  subtitleEs: string;
  subtitleEn: string;
  metadataEs: string;
  metadataEn: string;
  pages: number;
  fileSize: string;
  publishedDateEs: string;
  publishedDateEn: string;
  driveViewUrl: string;
  accent: "plan7t" | "renace";
  highlightsEs: string[];
  highlightsEn: string[];
}

export function toDrivePreviewUrl(viewUrl: string): string {
  const match = viewUrl.match(/\/file\/d\/([^/]+)/);
  if (match && match[1]) {
    return `https://drive.google.com/file/d/${match[1]}/preview`;
  }
  return viewUrl.replace(/\/view(\?.*)?$/, "/preview");
}

export const OFFICIAL_DOCUMENTS: OfficialDocument[] = [
  {
    id: "plan-7t",
    badgeEs: "Marco Constitucional y Territorial",
    badgeEn: "Constitutional & Territorial Framework",
    titleEs:
      "Ley Orgánica del Plan de la Patria de las 7 Grandes Transformaciones 2025–2031",
    titleEn:
      "Organic Law of the Plan of the Homeland of the 7 Great Transformations 2025–2031",
    shortTitleEs: "Ley Orgánica Plan de la Patria 7T",
    shortTitleEn: "Plan of the Homeland 7T Law",
    subtitleEs:
      "Marco constitucional, territorial, comunal y social de obligatorio cumplimiento en toda la República.",
    subtitleEn:
      "Constitutional, territorial, communal, and social framework of mandatory compliance across the Republic.",
    metadataEs:
      "Gaceta Oficial N.° 6.907 Extraordinario · 24 de mayo de 2025 · 280 páginas · ~6,9 MB",
    metadataEn:
      "Official Gazette No. 6,907 Extraordinary · May 24, 2025 · 280 pages · ~6.9 MB",
    pages: 280,
    fileSize: "~6,9 MB",
    publishedDateEs: "24 de mayo de 2025",
    publishedDateEn: "May 24, 2025",
    driveViewUrl:
      "https://drive.google.com/file/d/1VYBR5Xqf0Di-dPzZVyByxTPn79PX5l4z/view?usp=drive_link",
    accent: "plan7t",
    highlightsEs: [
      "Construida en más de 166.000 asambleas con 3,4 millones de participantes.",
      "Integra >2,5 millones de casos 1x10, 10.000 Mapas de Soluciones y 25.000 comunidades.",
      "Articula 5 Consensos, 5 Dimensiones, 15 Motores Productivos y 7 Transformaciones.",
    ],
    highlightsEn: [
      "Built across 166,000+ assemblies with 3.4 million participants.",
      "Integrates >2.5M 1x10 cases, 10,000 Solution Maps, and 25,000 communities.",
      "Articulates 5 Consensuses, 5 Dimensions, 15 Productive Engines, and 7 Transformations.",
    ],
  },
  {
    id: "venezuela-renace",
    badgeEs: "Programa Macroeconómico y Fiscal",
    badgeEn: "Macroeconomic & Fiscal Program",
    titleEs:
      "Plan Venezuela Renace: Programa Nacional para la Recuperación y la Prosperidad (2026–2036)",
    titleEn:
      "Venezuela Renace Plan: National Program for Recovery and Prosperity (2026–2036)",
    shortTitleEs: "Plan Venezuela Renace (2026–2036)",
    shortTitleEn: "Venezuela Renace Plan (2026–2036)",
    subtitleEs:
      "Programa macroeconómico, fiscal, monetario, de reestructuración de deuda y reconstrucción nacional.",
    subtitleEn:
      "Macroeconomic, fiscal, monetary, debt restructuring, and national reconstruction program.",
    metadataEs:
      "República Bolivariana de Venezuela · Noviembre de 2026 · 97 páginas · ~3,2 MB",
    metadataEn:
      "Bolivarian Republic of Venezuela · November 2026 · 97 pages · ~3.2 MB",
    pages: 97,
    fileSize: "~3,2 MB",
    publishedDateEs: "Noviembre de 2026",
    publishedDateEn: "November 2026",
    driveViewUrl:
      "https://drive.google.com/file/d/1U9CRRDY5ehZt6GhMIs3u-ShajhD3faj9/view?usp=drive_link",
    accent: "renace",
    highlightsEs: [
      "4 Pilares, 44 iniciativas en 3 fases (Normalización, Recuperación y Diversificación).",
      "Marco macroeconómico 2025–2036: PIB nominal a USD 290,6 MMM y crudo a 2,91 Mbd.",
      "Evaluación GRADE post-sismos de junio 2026 (USD 19,6 MMM) y desglose de deuda (USD 237,5 MMM).",
    ],
    highlightsEn: [
      "4 Pillars, 44 initiatives across 3 phases (Normalization, Recovery, and Diversification).",
      "2025–2036 macro framework: nominal GDP to USD 290.6B and crude oil to 2.91 Mbpd.",
      "Post-June 2026 earthquake GRADE assessment (USD 19.6B) and debt breakdown (USD 237.5B).",
    ],
  },
];
