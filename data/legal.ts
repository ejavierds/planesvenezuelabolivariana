export type LegalSectionId = "terms" | "privacy" | "legalBasis";

export interface LegalClause {
  code: string;
  titleEs: string;
  titleEn: string;
  bodyEs: string;
  bodyEn: string;
  referenceEs?: string;
  referenceEn?: string;
}

export interface LegalSection {
  id: LegalSectionId;
  labelEs: string;
  labelEn: string;
  badgeEs: string;
  badgeEn: string;
  headingEs: string;
  headingEn: string;
  introEs: string;
  introEn: string;
  clauses: LegalClause[];
}

export const LEGAL_LAST_UPDATED_ES = "Diciembre de 2026";
export const LEGAL_LAST_UPDATED_EN = "December 2026";

export const LEGAL_SECTIONS: LegalSection[] = [
  {
    id: "terms",
    labelEs: "Términos de Uso",
    labelEn: "Terms of Use",
    badgeEs: "Condiciones de Acceso y Uso Cívico",
    badgeEn: "Civic Access & Usage Terms",
    headingEs: "Términos de Uso del Portal",
    headingEn: "Portal Terms of Use",
    introEs:
      "Al navegar o consultar Venezuela Planificada en Revolución, aceptas las presentes condiciones diseñadas para garantizar la divulgación transparente, fiel y abierta de los planes estratégicos nacionales.",
    introEn:
      "By browsing or consulting Venezuela Planificada en Revolución, you agree to these terms designed to ensure transparent, accurate, and open dissemination of national strategic plans.",
    clauses: [
      {
        code: "1.1",
        titleEs: "Naturaleza informativa y carácter no sustitutivo",
        titleEn: "Informational nature & non-substitutive scope",
        bodyEs:
          "Este portal cumple una función estrictamente informativa, educativa y de visualización de datos públicos. Las fichas, matrices, gráficos y resúmenes no sustituyen los textos jurídicos íntegros ni las publicaciones oficiales en Gaceta Oficial.",
        bodyEn:
          "This portal serves a strictly informational, educational, and public data visualization purpose. Cards, matrices, charts, and summaries do not replace official legal texts or Official Gazette publications.",
      },
      {
        code: "1.2",
        titleEs: "Exclusión de asesoría jurídica, fiscal o de inversión",
        titleEn: "No legal, tax, or investment advice",
        bodyEs:
          "Las cifras macroeconómicas (2025–2036), esquemas de deuda, reformas sectoriales y metas presentadas provienen de los documentos fuente oficiales y tienen carácter referencial. Su contenido no constituye asesoría financiera, legal, tributaria ni recomendación de inversión.",
        bodyEn:
          "Macroeconomic projections (2025–2036), debt tables, sector reforms, and targets reflect primary source documents for reference purposes only and do not constitute legal, tax, or investment advice.",
      },
      {
        code: "1.3",
        titleEs: "Licencia abierta CC BY-NC-SA 4.0",
        titleEn: "CC BY-NC-SA 4.0 Open License",
        bodyEs:
          "La arquitectura de visualización, textos explicativos y material pedagógico del portal se publican bajo licencia Creative Commons Atribución-NoComercial-CompartirIgual 4.0 Internacional. Se permite compartir y adaptar citando la fuente y sin fines comerciales.",
        bodyEn:
          "Portal visualizations, explanatory synthesis, and educational material are licensed under Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International, allowing non-commercial sharing and adaptation with proper attribution.",
      },
      {
        code: "1.4",
        titleEs: "Uso responsable e integridad de las cifras",
        titleEn: "Responsible use & data integrity",
        bodyEs:
          "Se prohíbe alterar el sentido técnico de los indicadores oficiales al citar capturas o extractos del portal, así como atribuir al diseñador o al sitio web posturas institucionales distintas a las contenidas en los documentos originales.",
        bodyEn:
          "Distorting official indicators when citing portal excerpts or misattributing institutional positions beyond the primary documents is strictly prohibited.",
      },
    ],
  },
  {
    id: "privacy",
    labelEs: "Política de Privacidad",
    labelEn: "Privacy Policy",
    badgeEs: "Privacidad por Diseño · Cero Rastreo",
    badgeEn: "Privacy by Design · Zero Tracking",
    headingEs: "Política de Privacidad y Protección de Datos",
    headingEn: "Privacy & Data Protection Policy",
    introEs:
      "Venezuela Planificada en Revolución opera bajo el principio de minimización absoluta de datos: puedes explorar todo su contenido de forma anónima, sin registros ni perfiles comerciales.",
    introEn:
      "Venezuela Planificada en Revolución operates under strict data minimization: you can explore all content anonymously without accounts, registration forms, or commercial profiling.",
    clauses: [
      {
        code: "2.1",
        titleEs: "Ausencia de recolección de datos personales",
        titleEn: "Zero personal data collection",
        bodyEs:
          "El portal no solicita nombres, correos electrónicos, documentos de identidad, contraseñas ni información financiera. Tampoco almacena bases de datos de visitantes ni historial individual de búsquedas.",
        bodyEn:
          "The portal never requests names, emails, ID numbers, passwords, or financial information, and maintains no visitor databases or individual search history.",
      },
      {
        code: "2.2",
        titleEs: "Preferencias técnicas locales (localStorage)",
        titleEn: "Strictly functional local preferences (localStorage)",
        bodyEs:
          "Únicamente se guardan en el almacenamiento local de tu propio navegador tres ajustes de visualización: tema claro/oscuro ('vp_theme'), tamaño tipográfico ('vp_font_scale') y alto contraste ('vp_high_contrast'). Puedes borrarlos en cualquier momento desde tu navegador.",
        bodyEn:
          "Only three display preferences are stored locally in your own browser: light/dark theme ('vp_theme'), font scale ('vp_font_scale'), and high contrast ('vp_high_contrast'). You may clear them anytime in browser settings.",
      },
      {
        code: "2.3",
        titleEs: "Sin cookies publicitarias ni analítica invasiva",
        titleEn: "No advertising cookies or invasive trackers",
        bodyEs:
          "No utilizamos cookies de seguimiento publicitario, píxeles de redes sociales ni venta o cesión de datos de navegación a terceros.",
        bodyEn:
          "We do not deploy advertising cookies, social tracking pixels, or sell/share browsing telemetry with third parties.",
      },
      {
        code: "2.4",
        titleEs: "Conexiones externas al activar el visor documental",
        titleEn: "External requests when opening the PDF viewer",
        bodyEs:
          "Al pulsar voluntariamente 'Leer aquí (Visor rápido)' o abrir un documento PDF oficial, tu navegador establece una conexión directa con el servidor externo donde reposa el archivo, sujeta a la transmisión HTTP estándar de red.",
        bodyEn:
          "Only when you voluntarily click 'Read here (Quick Viewer)' or open an official PDF link does your browser connect directly to the external document host via standard HTTPS transmission.",
      },
    ],
  },
  {
    id: "legalBasis",
    labelEs: "Bases Legales",
    labelEn: "Legal Basis",
    badgeEs: "Marco Constitucional, Orgánico y Programático",
    badgeEn: "Constitutional, Statutory & Programmatic Framework",
    headingEs: "Bases Legales y Documentales",
    headingEn: "Legal & Documentary Basis",
    introEs:
      "La estructura analítica, terminología, metas y proyecciones de este portal se sustentan exclusivamente en instrumentos normativos y programáticos públicos de la República Bolivariana de Venezuela.",
    introEn:
      "The analytical structure, terminology, targets, and projections presented in this portal rely exclusively on public legal and programmatic instruments of the Bolivarian Republic of Venezuela.",
    clauses: [
      {
        code: "3.1",
        titleEs: "Constitución de la República Bolivariana de Venezuela (CRBV)",
        titleEn: "Constitution of the Bolivarian Republic of Venezuela",
        bodyEs:
          "Sustenta el derecho ciudadano a recibir información oportuna, veraz e imparcial (art. 58), el acceso a documentos e información pública administrativa (art. 143) y los principios de planificación estratégica, democrática, participativa y de consulta abierta (arts. 299–300).",
        bodyEn:
          "Establishes citizens' right to timely and truthful information (Art. 58), access to public records (Art. 143), and democratic, participatory strategic economic planning (Arts. 299–300).",
        referenceEs: "CRBV · G.O. N.° 5.908 Ext. (Enmienda N.° 1)",
        referenceEn: "Constitution of the Bolivarian Republic of Venezuela",
      },
      {
        code: "3.2",
        titleEs: "Ley Orgánica del Plan de la Patria de las 7 Grandes Transformaciones (2025–2031)",
        titleEn: "Organic Law of the Plan of the Homeland 7T (2025–2031)",
        bodyEs:
          "Instrumento jurídico de rango orgánico que establece las siete líneas estratégicas nacionales, los 15 Motores Productivos, los 5 Consensos y la planificación territorial vinculante (método ACA, 3R.NETS y Mapas de Soluciones) para el período constitucional 2025–2031.",
        bodyEn:
          "Organic statutory instrument defining the seven national transformation pillars, 15 Productive Engines, 5 Consensuses, and binding territorial planning (ACA, 3R.NETS, Solution Maps) for 2025–2031.",
        referenceEs: "Gaceta Oficial N.° 6.907 Extraordinario · 24 de mayo de 2025 (280 págs.)",
        referenceEn: "Official Gazette No. 6,907 Ext. · May 24, 2025 (280 pp.)",
      },
      {
        code: "3.3",
        titleEs: "Sistema Nacional de Planificación Pública y Popular",
        titleEn: "Public & Popular Planning System",
        bodyEs:
          "Articula la Ley Orgánica de Planificación Pública y Popular y los antecedentes de la Ley Constitucional del Plan de la Patria (G.O. N.° 6.442 Ext., abril 2019), integrando más de 2,5 millones de casos del 1x10, 10.000 Mapas de Soluciones y 25.000 Cartografías Sociales.",
        bodyEn:
          "Connects the Organic Law of Public and Popular Planning and constitutional antecedents (G.O. No. 6,442 Ext., April 2019), integrating 2.5M+ 1x10 cases, 10,000 Solution Maps, and 25,000 Social Cartographies.",
        referenceEs: "Ley Orgánica de Planificación Pública y Popular · G.O. N.° 6.442 Ext.",
        referenceEn: "Organic Planning Law · Official Gazette No. 6,442 Ext.",
      },
      {
        code: "3.4",
        titleEs: "Plan Venezuela Renace (2026–2036) y Reformas Sectoriales Asociadas",
        titleEn: "Venezuela Renace Plan (2026–2036) & Sector Reforms",
        bodyEs:
          "Programa Nacional para la Recuperación y la Prosperidad (noviembre 2026, 97 págs.) y su arquitectura legislativa y financiera asociada: reformas a la Ley de Hidrocarburos (ene 2026), Ley Orgánica de Minas (abr 2026), Ley Eléctrica (jun 2026), programa de reconstrucción sísmica GRADE, reglas del SPNF y estándares EITI y OCDE/G20 BEPS.",
        bodyEn:
          "National Program for Recovery and Prosperity (November 2026, 97 pp.) and its supporting legislative reforms: Hydrocarbons Law (Jan 2026), Organic Mining Law (Apr 2026), Electricity Law (Jun 2026), GRADE seismic rebuilding, SPNF rules, and EITI / OECD-G20 BEPS standards.",
        referenceEs: "República Bolivariana de Venezuela · Noviembre 2026 (97 págs.)",
        referenceEn: "Bolivarian Republic of Venezuela · November 2026 (97 pp.)",
      },
    ],
  },
];
