export type GlossaryCategory = "acronym" | "term" | "vocab";
export type GlossaryPlanScope = "7T" | "Renace" | "Dual";

export interface GlossaryItem {
  id: string;
  termEs: string;
  termEn: string;
  subtitleEs: string;
  subtitleEn: string;
  category: GlossaryCategory;
  plan: GlossaryPlanScope;
  definitionEs: string;
  definitionEn: string;
  contextEs: string;
  contextEn: string;
  relatedIds: string[];
}

export const GLOSSARY_ENTRIES: GlossaryItem[] = [
  // ACRÓNIMOS Y SIGLAS
  {
    id: "aca",
    termEs: "ACA",
    termEn: "ACA",
    subtitleEs: "Agenda Concreta de Acción",
    subtitleEn: "Concrete Action Agenda",
    category: "acronym",
    plan: "7T",
    definitionEs:
      "Instrumento operativo de planificación participativa desde las comunidades y comunas que ordena prioridades, responsables, cronogramas y recursos territoriales.",
    definitionEn:
      "Operational grassroots planning instrument built by communities and communes to sequence local priorities, owners, timelines, and resources.",
    contextEs: "Articula las 10.000 comunidades con Mapas de Soluciones dentro de las 7T.",
    contextEn: "Links the 10,000 communities with Solution Maps across the 7T framework.",
    relatedIds: ["mapa-soluciones", "3rnets", "estado-comunal"],
  },
  {
    id: "3rnets",
    termEs: "3R.NETS",
    termEn: "3R.NETS",
    subtitleEs: "Resistencia, Renacimiento y Revolución · Nueva Época",
    subtitleEn: "Resistance, Rebirth & Revolution · New Era",
    category: "acronym",
    plan: "7T",
    definitionEs:
      "Metodología política y organizativa para la Nueva Época de Transición al Socialismo que orienta la rectificación, eficacia institucional y conexión con el territorio.",
    definitionEn:
      "Political and organizational methodology guiding institutional rectification, resilience, and grassroots governance during the New Era of Transition.",
    contextEs: "Eje metodológico de la 5T y de la cascada de objetivos del Plan 7T.",
    contextEn: "Methodological backbone of 5T and the 7T cascading objectives architecture.",
    relatedIds: ["aca", "7t", "contraloria-social"],
  },
  {
    id: "cpp",
    termEs: "CPP",
    termEn: "CPP",
    subtitleEs: "Contratos de Participación Productiva",
    subtitleEn: "Productive Participation Contracts",
    category: "acronym",
    plan: "Renace",
    definitionEs:
      "Modalidad contractual introducida en la reforma de la Ley de Hidrocarburos de enero 2026 para atraer inversión y tecnología operadora reduciendo la carga máxima combinada del 45% al 35%.",
    definitionEn:
      "Contractual framework introduced under the January 2026 Hydrocarbons Law reform to attract operator capital and technology while lowering combined top take from 45% to 35%.",
    contextEs: "Pieza clave del Pilar 1 para escalar el crudo de 1,12 a 2,91 Mbd hacia 2036.",
    contextEn: "Cornerstone of Pillar 1 to scale crude oil output from 1.12 to 2.91 Mb/d by 2036.",
    relatedIds: ["nabep", "capex-energetico", "pdvsa"],
  },
  {
    id: "nabep",
    termEs: "NABEP",
    termEn: "NABEP",
    subtitleEs: "Acuerdo Energético Bilateral EE.UU.–Venezuela",
    subtitleEn: "U.S.–Venezuela Bilateral Energy Partnership",
    category: "acronym",
    plan: "Renace",
    definitionEs:
      "Acuerdo estratégico suscrito el 28 de agosto de 2026 con horizonte de 25 años sobre 17 campos petroleros (~65 MMM de barriles) proyectado en más de USD 200 MMM en ingresos.",
    definitionEn:
      "25-year strategic agreement signed August 28, 2026 covering 17 oil fields (~65B barrels) projected to generate over USD 200B in cumulative revenues.",
    contextEs: "Opera junto a convenios con Chevron, Shell, Eni, Repsol, BP y ExxonMobil.",
    contextEn: "Complements joint projects with Chevron, Shell, Eni, Repsol, BP, and ExxonMobil.",
    relatedIds: ["cpp", "capex-energetico", "mundo-pluripolar"],
  },
  {
    id: "spnf",
    termEs: "SPNF",
    termEn: "NFPS (SPNF)",
    subtitleEs: "Sector Público No Financiero",
    subtitleEn: "Non-Financial Public Sector",
    category: "acronym",
    plan: "Renace",
    definitionEs:
      "Perímetro fiscal consolidado que agrupa al gobierno central, entes descentralizados y empresas públicas no bancarias (incluida PDVSA).",
    definitionEn:
      "Consolidated fiscal perimeter encompassing the central government, decentralized agencies, and non-financial state enterprises including PDVSA.",
    contextEs: "Meta ancla del Pilar 2: saldo primario de -4,0% (2025) a 0,0% (2031) y +1,0% (2036).",
    contextEn: "Pillar 2 fiscal anchor: primary balance from -4.0% (2025) to 0.0% (2031) and +1.0% (2036).",
    relatedIds: ["saldo-primario", "gasto-cuasifiscal", "bcv"],
  },
  {
    id: "grade",
    termEs: "GRADE",
    termEn: "GRADE",
    subtitleEs: "Evaluación Global Rápida de Daños Post-Desastre",
    subtitleEn: "Global Rapid Post-Disaster Damage Estimation",
    category: "acronym",
    plan: "Renace",
    definitionEs:
      "Metodología técnica del Banco Mundial aplicada tras los sismos del 24 de junio de 2026 (magnitudes 7,2 y 7,5), cuantificando daños totales en USD 19,6 MMM.",
    definitionEn:
      "World Bank rapid damage methodology applied after the June 24, 2026 earthquakes (7.2 & 7.5 magnitude), estimating USD 19.6B in total damages.",
    contextEs: "Sustenta el programa de reconstrucción pública de USD 10,0 MMM en 5 años.",
    contextEn: "Underpins the 5-year USD 10.0B public resilient reconstruction plan.",
    relatedIds: ["multilaterales", "ecosocialismo", "fondo-soberano"],
  },
  {
    id: "eiti",
    termEs: "EITI",
    termEn: "EITI",
    subtitleEs: "Iniciativa para la Transparencia de Industrias Extractivas",
    subtitleEn: "Extractive Industries Transparency Initiative",
    category: "acronym",
    plan: "Dual",
    definitionEs:
      "Estándar global independiente que exige divulgar pagos tributarios, regalías, contratos petroleros y mineros, y beneficiarios reales de concesiones.",
    definitionEn:
      "Independent global transparency standard requiring public reconciliation of taxes, royalties, oil/mining contracts, and beneficial ownership.",
    contextEs: "Iniciativa del Pilar 4 que protege ambiental y fiscalmente los ejes 1T, 6T y 7T.",
    contextEn: "Pillar 4 anchor reinforcing environmental and fiscal accountability across 1T, 6T, and 7T.",
    relatedIds: ["beps", "pdvsa", "ecosocialismo"],
  },
  {
    id: "beps",
    termEs: "BEPS",
    termEn: "BEPS",
    subtitleEs: "Marco Inclusivo OCDE/G20 contra Erosión Fiscal",
    subtitleEn: "OECD/G20 Base Erosion & Profit Shifting Framework",
    category: "acronym",
    plan: "Renace",
    definitionEs:
      "Conjunto de normas tributarias internacionales para evitar el desvío artificial de utilidades empresariales hacia jurisdicciones de baja o nula tributación.",
    definitionEn:
      "International tax rules designed to curb artificial profit shifting and tax base erosion by multinational enterprises.",
    contextEs: "Integrado al Pilar 2 junto con la facturación digital del SENIAT.",
    contextEn: "Embedded in Pillar 2 alongside SENIAT real-time digital invoicing.",
    relatedIds: ["seniat", "eiti", "spnf"],
  },
  {
    id: "sen",
    termEs: "SEN",
    termEn: "SEN",
    subtitleEs: "Sistema Eléctrico Nacional",
    subtitleEn: "National Power Grid",
    category: "acronym",
    plan: "Dual",
    definitionEs:
      "Red integrada de generación hidroeléctrica (Caroní/Guri), térmica, transmisión y distribución operada en transformación bajo la reforma de Ley Eléctrica (junio 2026).",
    definitionEn:
      "Integrated hydro (Caroní/Guri), thermal, transmission, and distribution network undergoing modernization under the June 2026 Electricity Law reform.",
    contextEs: "Crucial para la 2T (servicios públicos), manufactura e infraestructura digital.",
    contextEn: "Critical enabler for 2T urban services, manufacturing recovery, and digital rails.",
    relatedIds: ["pdvsa", "zee", "bancarizacion"],
  },
  {
    id: "zee",
    termEs: "ZEE",
    termEn: "SEZ (ZEE)",
    subtitleEs: "Zonas Económicas Especiales",
    subtitleEn: "Special Economic Zones",
    category: "acronym",
    plan: "7T",
    definitionEs:
      "Áreas territoriales delimitadas con incentivos aduaneros, tributarios y logísticos para atraer industria exportadora, tecnología y encadenamientos productivos.",
    definitionEn:
      "Designated geographic zones offering customs, tax, and logistics incentives for export-oriented industry and technology.",
    contextEs: "Eje de la 1T conectado con la logística portuaria del Pilar 1 de Renace.",
    contextEn: "Core 1T tool aligned with Pillar 1 port logistics and non-oil export growth.",
    relatedIds: ["motores-productivos", "modelo-postrentista", "cpp"],
  },
  {
    id: "seniat",
    termEs: "SENIAT",
    termEn: "SENIAT",
    subtitleEs: "Administración Aduanera y Tributaria Nacional",
    subtitleEn: "National Customs & Tax Administration",
    category: "acronym",
    plan: "Dual",
    definitionEs:
      "Organismo encargado de la recaudación aduanera y tributaria interna, clave para elevar los ingresos no petroleros del 10,7% (2026) al 15,4% del PIB (2036).",
    definitionEn:
      "National tax and customs authority modernizing digital invoicing to lift non-oil revenues from 10.7% (2026) to 15.4% of GDP (2036).",
    contextEs: "Combina facturación electrónica (7T 1T) y protocolo de pagos digitales (Renace P2).",
    contextEn: "Combines 7T e-invoicing with Renace Pillar 2 digital tax compliance.",
    relatedIds: ["beps", "bancarizacion", "spnf"],
  },
  {
    id: "bcv",
    termEs: "BCV",
    termEn: "BCV (Central Bank)",
    subtitleEs: "Banco Central de Venezuela",
    subtitleEn: "Central Bank of Venezuela",
    category: "acronym",
    plan: "Renace",
    definitionEs:
      "Autoridad monetaria responsable de conducir la política antiinflacionaria (458% en 2026 → 24% desde 2031), unificación cambiaria y gestión de reservas internacionales.",
    definitionEn:
      "Monetary authority steering disinflation (458% in 2026 → 24% from 2031), FX unification, and international reserve management.",
    contextEs: "Pilar 3 refuerza su autonomía operativa y divulgación bajo estándares FMI.",
    contextEn: "Pillar 3 strengthens operational independence and IMF statistical transparency.",
    relatedIds: ["unificacion-cambiaria", "spnf", "corresponsalia"],
  },
  {
    id: "pdvsa",
    termEs: "PDVSA",
    termEn: "PDVSA",
    subtitleEs: "Petróleos de Venezuela, S.A.",
    subtitleEn: "Venezuela State Oil Company",
    category: "acronym",
    plan: "Dual",
    definitionEs:
      "Empresa estatal de hidrocarburos reenfocada estrictamente en exploración, producción, gas y refinación, con auditoría financiera y eliminación de gastos cuasifiscales.",
    definitionEn:
      "National oil company refocused strictly on core E&P, gas, and refining with audited accounts and zero quasi-fiscal spending.",
    contextEs: "Eje compartido entre 'Revolución interna de PDVSA' (1T) y Pilar 4 de Renace.",
    contextEn: "Shared focus of 7T 'PDVSA overhaul' (1T) and Renace Pillar 4 SOE governance.",
    relatedIds: ["gasto-cuasifiscal", "cpp", "eiti"],
  },
  {
    id: "multilaterales",
    termEs: "FMI · BM · BID · CAF",
    termEn: "IMF · WB · IDB · CAF",
    subtitleEs: "Organismos Financieros Multilaterales",
    subtitleEn: "Multilateral Financial Institutions",
    category: "acronym",
    plan: "Renace",
    definitionEs:
      "Instituciones de cooperación financiera y técnica que proveen asistencia de emergencia y financiamiento concesional de largo plazo (incluyendo ~USD 346M FMI jul 2026).",
    definitionEn:
      "International financial institutions supplying emergency support and concessional long-term loans (including ~USD 346M IMF reserve tranche in Jul 2026).",
    contextEs: "Su deuda multilateral base en 2025 representa USD 4,2 MMM (1,8% del total).",
    contextEn: "Multilateral debt represents USD 4.2B (1.8% of total year-end 2025 public debt).",
    relatedIds: ["grade", "reestructuracion-deuda", "mundo-pluripolar"],
  },
  {
    id: "aml-cft",
    termEs: "AML / CFT",
    termEn: "AML / CFT",
    subtitleEs: "Prevención de Lavado de Activos y Financiamiento Ilícito",
    subtitleEn: "Anti-Money Laundering & Counter-Terrorist Financing",
    category: "acronym",
    plan: "Dual",
    definitionEs:
      "Estándares internacionales de cumplimiento bancario y trazabilidad financiera indispensables para reactivar corresponsalía bancaria y transferencias globales.",
    definitionEn:
      "Global banking compliance and anti-illicit-flow standards essential for restoring correspondent banking and international transfers.",
    contextEs: "Conecta la 3T (justicia e integridad) con el Pilar 3 (reinserción financiera).",
    contextEn: "Bridges 3T judicial/security integrity with Pillar 3 financial reintegration.",
    relatedIds: ["corresponsalia", "swift-euroclear", "bcv"],
  },
  {
    id: "swift-euroclear",
    termEs: "SWIFT · Euroclear",
    termEn: "SWIFT · Euroclear",
    subtitleEs: "Mensajería Bancaria y Custodia Global de Valores",
    subtitleEn: "Global Banking Messaging & Securities Clearing",
    category: "acronym",
    plan: "Renace",
    definitionEs:
      "Infraestructura financiera internacional necesaria para ejecutar pagos de comercio exterior, remesas formales y liquidación de bonos soberanos reestructurados.",
    definitionEn:
      "Core international payment and clearing infrastructure required for trade finance, formal remittances, and restructured bond settlement.",
    contextEs: "Iniciativas I-3.6 y I-3.7 del Pilar 3 hacia normalización financiera global.",
    contextEn: "Core Pillar 3 milestones (I-3.6 & I-3.7) for global capital-market normalization.",
    relatedIds: ["corresponsalia", "reestructuracion-deuda", "aml-cft"],
  },

  // TÉRMINOS TÉCNICOS Y ECONÓMICOS
  {
    id: "saldo-primario",
    termEs: "Saldo Primario Fiscal",
    termEn: "Primary Fiscal Balance",
    subtitleEs: "Ingresos menos gastos antes del pago de intereses",
    subtitleEn: "Revenues minus spending before interest payments",
    category: "term",
    plan: "Renace",
    definitionEs:
      "Indicador clave de disciplina presupuestaria que mide si el Estado logra financiar sus operaciones e inversión pública sin contar los intereses de la deuda.",
    definitionEn:
      "Core fiscal indicator measuring whether public revenues cover non-interest expenditures and public investment.",
    contextEs: "Pasa de -4,0% del PIB (2025) a equilibrio exacto 0,0% en 2031 y +1,0% en 2036.",
    contextEn: "Moves from -4.0% of GDP (2025) to zero balance in 2031 and +1.0% in 2036.",
    relatedIds: ["spnf", "fondo-soberano", "reestructuracion-deuda"],
  },
  {
    id: "unificacion-cambiaria",
    termEs: "Unificación Cambiaria",
    termEn: "Exchange-Rate Unification",
    subtitleEs: "Convergencia a un mercado interbancario único",
    subtitleEn: "Convergence to a single interbank FX market",
    category: "term",
    plan: "Renace",
    definitionEs:
      "Eliminación progresiva de brechas entre cotizaciones múltiples mediante oferta privada, flujos energéticos y subastas electrónicas transparentes en el BCV.",
    definitionEn:
      "Progressive closing of multiple FX spreads via private supply participation, energy inflows, and rule-based BCV clearing.",
    contextEs: "Mitiga el Riesgo 8 y facilita el cálculo de costos de PyMEs e inversionistas.",
    contextEn: "Mitigates Risk 8 and restores pricing predictability for SMEs and investors.",
    relatedIds: ["bcv", "corresponsalia", "bancarizacion"],
  },
  {
    id: "reestructuracion-deuda",
    termEs: "Reestructuración Integral de Deuda",
    termEn: "Comprehensive Debt Restructuring",
    subtitleEs: "Normalización ordenada de USD 237,5 MMM",
    subtitleEn: "Orderly resolution of USD 237.5B claims",
    category: "term",
    plan: "Renace",
    definitionEs:
      "Proceso de negociación con tenedores de bonos comerciales (49,1%), acreedores de PDVSA (28,3%), laudos (11,1%), bilaterales (9,8%) y multilaterales (1,8%).",
    definitionEn:
      "Negotiated workout across commercial bonds (49.1%), PDVSA non-financial claims (28.3%), arbitral awards (11.1%), bilateral (9.8%), and multilateral (1.8%).",
    contextEs: "Guiada por 4 principios: Sostenibilidad, Integralidad, Buena Fe y Celeridad.",
    contextEn: "Guided by 4 principles: Sustainability, Comprehensiveness, Good Faith, and Speed.",
    relatedIds: ["laudos-arbitrales", "swift-euroclear", "multilaterales"],
  },
  {
    id: "gasto-cuasifiscal",
    termEs: "Gasto Cuasifiscal",
    termEn: "Quasi-Fiscal Spending",
    subtitleEs: "Transferencias públicas fuera del presupuesto nacional",
    subtitleEn: "Off-budget public outlays via state firms",
    category: "term",
    plan: "Renace",
    definitionEs:
      "Erogaciones o subsidios asumidos directamente por empresas estatales o el banco central en lugar de ser aprobados y auditados dentro del presupuesto fiscal del SPNF.",
    definitionEn:
      "Public subsidies or social outlays borne directly by state-owned firms or central banks outside the audited government budget.",
    contextEs: "El Pilar 4 fija meta de 'cero gastos cuasifiscales' en PDVSA.",
    contextEn: "Pillar 4 mandates zero off-budget quasi-fiscal spending by PDVSA.",
    relatedIds: ["pdvsa", "spnf", "racionalizacion-subsidios"],
  },
  {
    id: "fondo-soberano",
    termEs: "Fondo Soberano de Riqueza",
    termEn: "Sovereign Wealth Fund",
    subtitleEs: "Ahorro intergeneracional y estabilización contracíclica",
    subtitleEn: "Intergenerational savings & stabilization fund",
    category: "term",
    plan: "Dual",
    definitionEs:
      "Instrumento institucional previsto en la Fase 3 (2031–2036) para ahorrar excedentes petroleros tras lograr el equilibrio fiscal y blindar el gasto social ante caídas del crudo.",
    definitionEn:
      "Institutional vehicle activated in Phase 3 (2031–2036) to save hydrocarbon surpluses post-2031 balance and cushion future oil downturns.",
    contextEs: "Resuelve la tensión entre renta petrolera volátil y derechos sociales futuros.",
    contextEn: "Bridges volatile oil rents with long-term intergenerational social funding.",
    relatedIds: ["saldo-primario", "eiti", "modelo-postrentista"],
  },
  {
    id: "capex-energetico",
    termEs: "Capex Energético",
    termEn: "Energy Capex",
    subtitleEs: "Inversión de capital en petróleo y gas natural",
    subtitleEn: "Capital expenditure in oil & natural gas",
    category: "term",
    plan: "Renace",
    definitionEs:
      "Desembolso de inversión fija requerido para rehabilitar campos, mejoradores e infraestructura gasífera: estimado en USD 160 MMM para petróleo y USD 15 MMM para gas.",
    definitionEn:
      "Fixed capital investment required to rehabilitate fields, upgraders, and gas plants: USD 160B in oil plus USD 15B in natural gas.",
    contextEs: "Financiado mayormente mediante alianzas CPP, NABEP y operadores globales.",
    contextEn: "Anchored primarily via CPP, NABEP, and international operator joint projects.",
    relatedIds: ["cpp", "nabep", "pdvsa"],
  },
  {
    id: "laudos-arbitrales",
    termEs: "Laudos Arbitrales",
    termEn: "Arbitral Awards",
    subtitleEs: "Sentencias de arbitraje internacional por USD 26,3 MMM",
    subtitleEn: "International arbitration awards totaling USD 26.3B",
    category: "term",
    plan: "Renace",
    definitionEs:
      "Compromisos derivados de litigios internacionales (11,1% de la deuda pública 2025), incluyendo ConocoPhillips, Agroinsumos, Rusoro, Crystallex y Gold Reserve.",
    definitionEn:
      "Binding international arbitration obligations (11.1% of 2025 public debt), including ConocoPhillips, Agroinsumos, Rusoro, Crystallex, and Gold Reserve.",
    contextEs: "Su tratamiento ordenado evita embargos sobre activos externos como CITGO.",
    contextEn: "Orderly settlement safeguards foreign assets such as CITGO from attachment.",
    relatedIds: ["reestructuracion-deuda", "multilaterales", "swift-euroclear"],
  },
  {
    id: "racionalizacion-subsidios",
    termEs: "Racionalización de Subsidios",
    termEn: "Subsidy Rationalization",
    subtitleEs: "Transición de subsidio generalizado (5,3%) a focalizado (0,8%)",
    subtitleEn: "Shift from blanket fuel subsidies (5.3%) to targeted aid (0.8%)",
    category: "term",
    plan: "Dual",
    definitionEs:
      "Ajuste gradual de subsidios indirectos a combustibles sustituyéndolos por transferencias monetarias directas vía Plataforma Patria y piso salarial de USD 240.",
    definitionEn:
      "Gradual phase-down of blanket fuel subsidies paired with targeted cash transfers via Patria and a USD 240 minimum income floor.",
    contextEs: "Tema central de la Tensión Estratégica T-03 entre Pilar 2 y 4T.",
    contextEn: "Core trade-off managed under Strategic Tension T-03 between Pillar 2 and 4T.",
    relatedIds: ["gasto-cuasifiscal", "spnf", "estado-comunal"],
  },
  {
    id: "corresponsalia",
    termEs: "Corresponsalía Bancaria",
    termEn: "Correspondent Banking",
    subtitleEs: "Puente operativo entre banca nacional y exterior",
    subtitleEn: "Operational bridge between domestic and foreign banks",
    category: "term",
    plan: "Renace",
    definitionEs:
      "Acuerdos mediante los cuales bancos internacionales liquidan cartas de crédito, pagos comerciales y remesas en nombre de entidades financieras venezolanas.",
    definitionEn:
      "Banking agreements enabling foreign institutions to clear trade letters of credit, wires, and remittances for Venezuelan banks.",
    contextEs: "Iniciativa I-3.6 de Pilar 3 vinculada a cumplimiento AML/CFT.",
    contextEn: "Pillar 3 Initiative I-3.6 anchored on international AML/CFT compliance.",
    relatedIds: ["aml-cft", "swift-euroclear", "bcv"],
  },
  {
    id: "bancarizacion",
    termEs: "Bancarización y Rieles Digitales",
    termEn: "Banking Inclusion & Digital Rails",
    subtitleEs: "95% de bancarización y 98% de pagos digitales",
    subtitleEn: "95% banking inclusion & 98% digital transactions",
    category: "term",
    plan: "Dual",
    definitionEs:
      "Infraestructura financiera electrónica alcanzada por Venezuela en el punto de partida 2025–2026 (con apenas 11% de efectivo), palanca para inclusión y formalización fiscal.",
    definitionEn:
      "High digital payment adoption baseline (95% banked, 98% digital transactions, 11% cash) serving as a catalyst for credit and tax formalization.",
    contextEs: "Impulsa las compras comunales, el SENIAT digital y la banca bajo normas Basilea.",
    contextEn: "Supports communal commerce, SENIAT e-billing, and Basel banking modernization.",
    relatedIds: ["seniat", "unificacion-cambiaria", "motores-productivos"],
  },

  // VOCABLOS POLÍTICOS, TERRITORIALES Y SOCIALES
  {
    id: "7t",
    termEs: "7 Grandes Transformaciones (7T)",
    termEn: "7 Great Transformations (7T)",
    subtitleEs: "Arquitectura orgánica constitucional 2025–2031",
    subtitleEn: "Constitutional organic framework 2025–2031",
    category: "vocab",
    plan: "7T",
    definitionEs:
      "Siete ejes estratégicos promulgados en G.O. N.° 6.907 Ext. (24 mayo 2025): Económica (1T), Ciudades Humanas (2T), Seguridad y Paz (3T), Social (4T), Política (5T), Ecosocialismo (6T) y Geopolítica (7T).",
    definitionEn:
      "Seven statutory pillars enacted May 24, 2025: Economic (1T), Human Cities (2T), Peace & Security (3T), Social (4T), Politics (5T), Ecosocialism (6T), and Geopolitics (7T).",
    contextEs: "Constituye el marco normativo rector que converge con los 4 Pilares de Renace.",
    contextEn: "Forms the statutory compass converging with Renace's 4 technical pillars.",
    relatedIds: ["aca", "3rnets", "motores-productivos"],
  },
  {
    id: "estado-comunal",
    termEs: "Estado Comunal y Poder Popular",
    termEn: "Communal State & Popular Power",
    subtitleEs: "Autogobierno territorial y democracia participativa",
    subtitleEn: "Territorial self-government & direct democracy",
    category: "vocab",
    plan: "7T",
    definitionEs:
      "Red de consejos comunales, comunas y circuitos económicos locales que ejercen planificación participativa, consultas populares y ejecución directa de proyectos comunitarios.",
    definitionEn:
      "Network of communal councils, communes, and grassroots economic circuits exercising participatory planning, ballots, and project execution.",
    contextEs: "Núcleo de la 5T articulado con el presupuesto por resultados del SPNF.",
    contextEn: "Core of 5T linked to transparent SPNF results-based public budgeting.",
    relatedIds: ["aca", "mapa-soluciones", "contraloria-social"],
  },
  {
    id: "mapa-soluciones",
    termEs: "Mapa de Soluciones y Cartografía Social",
    termEn: "Solution Maps & Social Cartography",
    subtitleEs: "Diagnóstico geo-territorial desde 25.000 comunidades",
    subtitleEn: "Grassroots geo-mapping across 25,000 communities",
    category: "vocab",
    plan: "7T",
    definitionEs:
      "Herramientas de levantamiento comunitario de necesidades de agua, electricidad, salud, vivienda y vialidad conectadas con la priorización de obras del Estado.",
    definitionEn:
      "Community-led diagnostic tools mapping water, grid, clinic, housing, and road priorities directly into public investment pipelines.",
    contextEs: "Escala territorial: 25.000 Cartografías Sociales y >2,5M casos 1x10 integrados.",
    contextEn: "Territorial reach: 25,000 Social Maps and 2.5M+ integrated 1x10 citizen reports.",
    relatedIds: ["aca", "estado-comunal", "contraloria-social"],
  },
  {
    id: "motores-productivos",
    termEs: "15 Motores Productivos",
    termEn: "15 Productive Engines",
    subtitleEs: "Sectores tractores de la Primera Transformación (1T)",
    subtitleEn: "Priority real-economy drivers under 1T",
    category: "vocab",
    plan: "7T",
    definitionEs:
      "Agenda sectorial de crecimiento real que abarca Hidrocarburos, Agroalimentario, Exportaciones, Minería, Industria, Farmacéutico, Turismo, Telecomunicaciones, Banca y Economía Comunal.",
    definitionEn:
      "Sectoral diversification agenda covering Hydrocarbons, Agri-Food, Non-Oil Exports, Mining, Industry, Pharma, Tourism, Telecom, Banking, and Communal Economy.",
    contextEs: "Converge con el objetivo de USD 235,9 MMM de PIB no petrolero en 2036.",
    contextEn: "Converges with the USD 235.9B non-hydrocarbon GDP target by 2036.",
    relatedIds: ["modelo-postrentista", "zee", "conuco-azul"],
  },
  {
    id: "modelo-postrentista",
    termEs: "Modelo Post-Rentista",
    termEn: "Post-Rentier Economic Model",
    subtitleEs: "Superación de la dependencia exclusiva del petróleo",
    subtitleEn: "Transition beyond pure oil-rent dependence",
    category: "vocab",
    plan: "Dual",
    definitionEs:
      "Estrategia que utiliza los ingresos de hidrocarburos como plataforma de capitalización para diversificar exportaciones, industria y recaudación interna no petrolera (81% del PIB en 2036).",
    definitionEn:
      "Strategy using hydrocarbon inflows as a bridge to expand non-oil industry, exports, and domestic taxes until non-oil output reaches 81% of GDP by 2036.",
    contextEs: "Primer Consenso del Plan 7T y meta final del Pilar 1 de Venezuela Renace.",
    contextEn: "First Consensus of 7T and culmination goal of Renace Pillar 1.",
    relatedIds: ["motores-productivos", "fondo-soberano", "zee"],
  },
  {
    id: "conuco-azul",
    termEs: "Conuco Productivo y Venezuela Azul",
    termEn: "Productive Conuco & Blue Venezuela",
    subtitleEs: "Soberanía alimentaria agraria, pesquera y acuícola",
    subtitleEn: "Agrarian, fisheries & aquaculture food sovereignty",
    category: "vocab",
    plan: "7T",
    definitionEs:
      "Programas estratégicos de la 1T orientados a fortalecer la agricultura familiar/comunal sustentable y el aprovechamiento pesquero marítimo y fluvial.",
    definitionEn:
      "Flagship 1T initiatives scaling sustainable family/communal agriculture alongside maritime and riverine fisheries.",
    contextEs: "Se enlaza con los complejos agroalimentarios y créditos rurales del Pilar 1.",
    contextEn: "Pairs with Pillar 1 agri-food value chains and working-capital credit.",
    relatedIds: ["motores-productivos", "estado-comunal", "ecosocialismo"],
  },
  {
    id: "ecosocialismo",
    termEs: "Ecosocialismo",
    termEn: "Ecosocialism",
    subtitleEs: "Desarrollo humano en equilibrio ecológico y climático (6T)",
    subtitleEn: "Ecological & climate-resilient human development (6T)",
    category: "vocab",
    plan: "7T",
    definitionEs:
      "Enfoque de política pública que supedita la actividad económica a la preservación de cuencas, la Amazonía/Orinoco, la mitigación climática y la gestión sísmica de riesgos.",
    definitionEn:
      "Policy doctrine aligning economic recovery with watershed protection, Amazon/Orinoco stewardship, climate adaptation, and disaster resilience.",
    contextEs: "Conecta la 6T con expansión de gas natural, hidroelectricidad del Guri y norma EITI.",
    contextEn: "Links 6T with natural gas substitution, Guri hydro restoration, and EITI rules.",
    relatedIds: ["eiti", "grade", "7t"],
  },
  {
    id: "contraloria-social",
    termEs: "Contraloría Social y Gobierno Obediente",
    termEn: "Social Oversight & Responsive Governance",
    subtitleEs: "Vigilancia ciudadana sobre recursos y obras públicas",
    subtitleEn: "Citizen auditing over public funds & works",
    category: "vocab",
    plan: "Dual",
    definitionEs:
      "Ejercicio directo de seguimiento, auditoría y rendición de cuentas comunitaria sobre presupuestos, contrataciones públicas y ejecución de infraestructura.",
    definitionEn:
      "Direct community monitoring, auditing, and accountability over public procurement, local budgets, and infrastructure delivery.",
    contextEs: "Se potencia en 2026–2036 mediante datos abiertos bilingües y licitación digital.",
    contextEn: "Reinforced in 2026–2036 by bilingual open data and electronic tendering.",
    relatedIds: ["estado-comunal", "aca", "eiti"],
  },
  {
    id: "mundo-pluripolar",
    termEs: "Mundo Pluripolar y Multicéntrico",
    termEn: "Multipolar & Multicentric World",
    subtitleEs: "Diplomacia soberana e inserción global diversificada (7T)",
    subtitleEn: "Sovereign diplomacy & diversified global integration (7T)",
    category: "vocab",
    plan: "Dual",
    definitionEs:
      "Principio geopolítico de la 7T orientado a establecer relaciones económicas, energéticas y tecnológicas equilibradas con América Latina, Norteamérica, Europa, Asia y BRICS.",
    definitionEn:
      "Geopolitical principle of 7T cultivating balanced energy, trade, and technological ties across Latin America, North America, Europe, Asia, and BRICS.",
    contextEs: "Se refleja en acuerdos paralelos con socios de EE.UU., Europa, China, Rusia y Brasil.",
    contextEn: "Reflected in parallel accords spanning U.S., European, Chinese, Russian, and Brazilian partners.",
    relatedIds: ["nabep", "multilaterales", "7t"],
  },
  {
    id: "diaspora-vuelta",
    termEs: "Diáspora y Vuelta a la Patria",
    termEn: "Diaspora & Return to Homeland",
    subtitleEs: "Retorno de talento humano y capital productivo",
    subtitleEn: "Repatriation of skilled talent & productive capital",
    category: "vocab",
    plan: "Dual",
    definitionEs:
      "Política dual que combina apoyo humano y comunitario al reencuentro familiar (4T) con homologación profesional rápida, incentivos migratorios y Ley de Repatriación de Capital.",
    definitionEn:
      "Dual policy pairing community family reunification (4T) with fast credential recognition and a Productive Capital Repatriation Law.",
    contextEs: "Ataca el déficit de capacidad técnica estatal y dinamiza PyMEs e innovación.",
    contextEn: "Addresses public technical staffing gaps while energizing SMEs and R&D.",
    relatedIds: ["unificacion-cambiaria", "bancarizacion", "modelo-postrentista"],
  },
];
