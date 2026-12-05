import type { AudienceProfile } from "./i18n";

export interface Plan7TStat {
  value: string;
  labelEs: string;
  labelEn: string;
}

export const PLAN_7T_LEGAL_STATS: Plan7TStat[] = [
  {
    value: "G.O. 6.907 Ext.",
    labelEs: "Promulgada 24 mayo 2025 (280 págs.)",
    labelEn: "Enacted May 24, 2025 (280 pp.)",
  },
  {
    value: ">2,5M",
    labelEs: "Casos integrados del 1x10",
    labelEn: "Integrated 1x10 citizen cases",
  },
  {
    value: "10.000",
    labelEs: "Comunidades con Mapas de Soluciones",
    labelEn: "Communities with Solution Maps",
  },
  {
    value: "25.000",
    labelEs: "Comunidades con Cartografía Social",
    labelEn: "Communities with Social Mapping",
  },
];

export interface DoctrineTabItem {
  titleEs: string;
  titleEn: string;
  detailEs: string;
  detailEn: string;
}

export interface DoctrineTab {
  id: "consensos" | "dimensiones" | "cascada" | "metodos";
  labelEs: string;
  labelEn: string;
  introEs: string;
  introEn: string;
  items: DoctrineTabItem[];
}

export const DOCTRINE_TABS: DoctrineTab[] = [
  {
    id: "consensos",
    labelEs: "5 Consensos",
    labelEn: "5 Consensuses",
    introEs:
      "Hoja de ruta de unidad nacional definida para sanar las heridas de la agresión económica y alinear los intereses superiores de la República:",
    introEn:
      "National unity roadmap established to heal economic aggression impacts and align the Republic's higher interests:",
    items: [
      {
        titleEs: "1. Nuevo modelo económico",
        titleEn: "1. New economic model",
        detailEs: "Construcción de una economía productiva, diversificada y post-rentista con esfuerzo propio.",
        detailEn: "Building a productive, diversified, post-rentier economy through domestic effort.",
      },
      {
        titleEs: "2. Condena al bloqueo y MCU",
        titleEn: "2. Rejection of blockade & UCM",
        detailEs: "Rechazo unánime a las Medidas Coercitivas Unilaterales y defensa de las libertades económicas.",
        detailEn: "Unanimous rejection of Unilateral Coercive Measures and defense of economic freedoms.",
      },
      {
        titleEs: "3. Defensa de la paz",
        titleEn: "3. Defense of peace",
        detailEs: "Preservación de la estabilidad democrática, constitucional y convivencia ciudadana frente a toda injerencia.",
        detailEn: "Preserving democratic, constitutional stability and peaceful coexistence against foreign interference.",
      },
      {
        titleEs: "4. Recuperación del bienestar social",
        titleEn: "4. Social welfare recovery",
        detailEs: "Reconstrucción progresiva de salarios, servicios públicos, salud, educación y sistema de Misiones.",
        detailEn: "Progressive recovery of wages, public services, health, education, and the Missions system.",
      },
      {
        titleEs: "5. Recuperación de la Guayana Esequiba",
        titleEn: "5. Guayana Esequiba recovery",
        detailEs: "Defensa histórica, diplomática y territorial del mandato del referéndum de diciembre de 2023 y el Acuerdo de Ginebra.",
        detailEn: "Historical, diplomatic, and territorial defense of the Dec 2023 referendum mandate and Geneva Agreement.",
      },
    ],
  },
  {
    id: "dimensiones",
    labelEs: "5 Dimensiones",
    labelEn: "5 Dimensions",
    introEs:
      "La Ley Constitucional del Plan de la Patria (G.O. 6.442 Ext., abril 2019) articula la transformación integral de la sociedad en cinco esferas inseparables:",
    introEn:
      "The Constitutional Law of the Plan of the Homeland (G.O. 6,442 Ext., Apr 2019) articulates societal transformation across five inseparable spheres:",
    items: [
      {
        titleEs: "Dimensión Espacial",
        titleEn: "Spatial Dimension",
        detailEs: "Descolonización del territorio, sistema urbano-regional policéntrico, Distritos Motores, ZEE y renta justa de la tierra.",
        detailEn: "Territorial decolonization, polycentric urban-regional system, Motor Districts, SEZs, and fair land rent.",
      },
      {
        titleEs: "Dimensión Social",
        titleEn: "Social Dimension",
        detailEs: "Derechos humanos plenos, Misiones de Nueva Generación, Plataforma Patria y optimización del bono demográfico (2010–2045).",
        detailEn: "Full human rights, New Generation Missions, Patria Platform, and demographic bonus optimization (2010–2045).",
      },
      {
        titleEs: "Dimensión Ético-Cultural",
        titleEn: "Ethical-Cultural Dimension",
        detailEs: "Descolonización cognitiva, cultura del trabajo, bolivarianismo con raíces indigenistas, feministas, afrodescendientes y ecosocialistas.",
        detailEn: "Cognitive decolonization, work ethic, Bolivarianism rooted in indigenous, feminist, Afro-descendant, and ecosocialist values.",
      },
      {
        titleEs: "Dimensión Política",
        titleEn: "Political Dimension",
        detailEs: "Democracia directa, Comunas, Circuitos Comunales, Gobierno Obediencial y lucha frontal contra burocracia y corrupción.",
        detailEn: "Direct democracy, Communes, Communal Circuits, Obediential Government, and anti-bureaucracy/anti-corruption drive.",
      },
      {
        titleEs: "Dimensión Económica",
        titleEn: "Economic Dimension",
        detailEs: "Nuevas bases materiales y financieras, sustitución de importaciones, 15 Motores Productivos y economía del mantenimiento.",
        detailEn: "New material and financial foundations, import substitution, 15 Productive Engines, and maintenance economy.",
      },
    ],
  },
  {
    id: "cascada",
    labelEs: "Cascada Metodológica",
    labelEn: "Methodological Cascade",
    introEs:
      "Arquitectura jerárquica que conecta los grandes fines constitucionales (correlacionados con los ODS 2030 de la ONU) con la ejecución medible en territorio:",
    introEn:
      "Hierarchical architecture linking constitutional long-term objectives (aligned with UN 2030 SDGs) to measurable territorial execution:",
    items: [
      {
        titleEs: "1. 5 Objetivos Históricos",
        titleEn: "1. 5 Historical Objectives",
        detailEs: "Carta fundacional de largo aliento heredada de la Ley Constitucional del Plan de la Patria.",
        detailEn: "Long-term foundational charter inherited from the Constitutional Law of the Plan of the Homeland.",
      },
      {
        titleEs: "2. Objetivos Nacionales",
        titleEn: "2. National Objectives",
        detailEs: "Lineamientos estructurales que traducen los principios constitucionales en metas de Nación.",
        detailEn: "Structural guidelines translating constitutional principles into national goals.",
      },
      {
        titleEs: "3. Eje de Alineación Histórica",
        titleEn: "3. Historical Alignment Axis",
        detailEs: "Enlace orgánico de cada una de las 7T con su Objetivo Nacional de largo plazo.",
        detailEn: "Organic linkage of each 7T Transformation with its long-term National Objective.",
      },
      {
        titleEs: "4. Línea de Impulso Estratégica",
        titleEn: "4. Strategic Impulse Line",
        detailEs: "Vectores sectoriales y territoriales específicos (p. ej., los 15 Motores, Cuadrantes de Paz o ASIC).",
        detailEn: "Specific sectoral and territorial vectors (e.g., 15 Engines, Peace Quadrants, or ASICs).",
      },
      {
        titleEs: "5. Foco de Acción",
        titleEn: "5. Action Focus",
        detailEs: "Metas concretas de corto, mediano y largo plazo ejecutables por entes públicos y Poder Popular.",
        detailEn: "Concrete short-, medium-, and long-term targets executed by public agencies and Grassroots Power.",
      },
      {
        titleEs: "6. Sistema Estadístico y Geográfico Nacional",
        titleEn: "6. National Statistical & Geographic System",
        detailEs: "Red de nodos, API del Diccionario Nacional de Comunidades e indicadores científicos para seguimiento.",
        detailEn: "Node network, National Community Dictionary API, and scientific tracking indicators.",
      },
    ],
  },
  {
    id: "metodos",
    labelEs: "Métodos de Gestión",
    labelEn: "Management Methods",
    introEs:
      "Herramientas de planificación-acción popular que convierten al pueblo en sujeto planificador y contralor de la gestión pública:",
    introEn:
      "Grassroots planning-action tools turning citizens into planners and overseers of public management:",
    items: [
      {
        titleEs: "3R.NETS",
        titleEn: "3R.NETS",
        detailEs: "Resistencia, Renacimiento y Revolución para la Nueva Etapa de Transición al Socialismo y economía del mantenimiento ('hacer más con menos').",
        detailEn: "Resistance, Rebirth, and Revolution for the New Transition Stage and maintenance economy ('doing more with less').",
      },
      {
        titleEs: "1x10 del Buen Gobierno",
        titleEn: "1x10 Good Governance",
        detailEs: "Sistema directo de reporte y resolución temprana de fallas en agua, electricidad, salud, educación y telecomunicaciones (>2,5M casos).",
        detailEn: "Direct reporting and rapid resolution system for water, power, health, education, and telecom issues (>2.5M cases).",
      },
      {
        titleEs: "Mapas de Soluciones y ACA",
        titleEn: "Solution Maps & ACA",
        detailEs: "Cartografía social participativa y Agendas Concretas de Acción vinculantes para la formulación del presupuesto público.",
        detailEn: "Participatory social mapping and binding Concrete Action Agendas guiding public budget formulation.",
      },
      {
        titleEs: "BRICOMILES",
        titleEn: "BRICOMILES",
        detailEs: "Brigadas Comunales Militares para la rehabilitación y mantenimiento de escuelas, centros de salud y urbanismos GMVV.",
        detailEn: "Communal Military Brigades rehabilitating and maintaining schools, clinics, and GMVV housing complexes.",
      },
      {
        titleEs: "Gobierno Obediencial y C.D.A.",
        titleEn: "Obediential Gov & C.D.A.",
        detailEs: "Método Consulta, Debate y Acción (C.D.A.) y mandato vinculante de asambleas comunales sobre todos los niveles de gobierno.",
        detailEn: "Consultation, Debate, and Action (C.D.A.) method and binding communal assembly mandates across government tiers.",
      },
    ],
  },
];

export const MOTORES_PRODUCTIVOS: string[] = [
  "1. Hidrocarburos",
  "2. Agroalimentario, Pesquero y Acuícola",
  "3. Exportaciones no Petroleras",
  "4. Minero y las Industrias Básicas",
  "5. Industrial (Civil y Militar)",
  "6. Sector Forestal",
  "7. Sector Cemento",
  "8. Farmacéutico",
  "9. Turismo Nacional e Internacional",
  "10. Construcción",
  "11. Economía Comunal, Socialista y Solidaria",
  "12. Emprendimiento",
  "13. Telecomunicaciones y Nuevas Tecnologías",
  "14. Bolívar Digital",
  "15. Banca y Mercado de Valores",
];

export interface Transformation7T {
  id: "1T" | "2T" | "3T" | "4T" | "5T" | "6T" | "7T";
  code: string;
  titleEs: string;
  titleEn: string;
  subtitleEs: string;
  subtitleEn: string;
  summaryEs: string;
  summaryEn: string;
  audiences: AudienceProfile[];
  axesEs: string[];
  axesEn: string[];
  actionFocusesEs: string[];
  actionFocusesEn: string[];
  keyProgramsEs: string[];
  keyProgramsEn: string[];
}

export const TRANSFORMATIONS_7T: Transformation7T[] = [
  {
    id: "1T",
    code: "1T",
    titleEs: "Económica: El Nuevo Modelo Económico Nacional",
    titleEn: "Economic: New National Economic Model",
    subtitleEs: "Economía post-rentista, diversificada y soberana",
    subtitleEn: "Post-rentier, diversified, and sovereign economy",
    summaryEs:
      "Superar el rentismo petrolero mediante soberanía hidrocarburífera, minera e hídrica, revolución de PDVSA, soberanía alimentaria y despliegue territorial de 15 Motores Productivos.",
    summaryEn:
      "Overcome oil rentierism via hydrocarbon, mining, and water sovereignty, PDVSA overhaul, food sovereignty, and territorial deployment of 15 Productive Engines.",
    audiences: ["entrepreneurs", "investors", "communes", "citizens"],
    axesEs: [
      "Soberanía y control estatal de hidrocarburos, minería y agua (FPOHC y Arco Minero ecosocialista).",
      "Revolución interna de PDVSA, cinturón gasífero costa afuera y petroquímica (Ana María Campos, Morón, José).",
      "Blindaje contra delitos de guerra económica, nuevo sistema comercial/logístico y revolución tributaria (evasión cero).",
      "Soberanía alimentaria: Conuco productivo, Venezuela Azul (pesca y acuicultura), nueva etapa de los CLAP y fin del latifundio.",
      "Reorganización productiva a través de 15 Motores, Zonas Económicas Especiales (ZEE), Distritos Motores y parques industriales.",
    ],
    axesEn: [
      "Sovereignty and state control over hydrocarbons, mining, and water (FPOHC and ecosocialist Orinoco Mining Arc).",
      "PDVSA internal overhaul, offshore gas belt development, and petrochemicals.",
      "Shielding against economic warfare, new trade/logistics system, and progressive tax revolution (zero evasion).",
      "Food sovereignty: Productive Conuco, Blue Venezuela (fisheries/aquaculture), new CLAP stage, and elimination of latifundia.",
      "Productive reorganization via 15 Engines, Special Economic Zones (SEZs), Motor Districts, and industrial parks.",
    ],
    actionFocusesEs: [
      "Facturación electrónica y justicia tributaria progresiva ('a mayor ganancia, mayores impuestos').",
      "Banco de la Comuna, compras públicas hacia PyMEs/economía comunal e impulso al Motor Bolívar Digital y Mercado de Valores.",
      "Recuperación de industrias básicas de Guayana (hierro, acero, aluminio) y sustitución de importaciones.",
    ],
    actionFocusesEn: [
      "Electronic invoicing and progressive tax justice.",
      "Commune Bank, public procurement directed to SMEs/communal economy, and Digital Bolívar & Capital Markets Engine.",
      "Recovery of Guayana basic industries (iron, steel, aluminum) and import substitution.",
    ],
    keyProgramsEs: [
      "15 Motores Productivos",
      "Conuco Productivo",
      "Venezuela Azul",
      "Nueva etapa CLAP",
      "Zonas Económicas Especiales",
      "Revolución Tributaria",
    ],
    keyProgramsEn: [
      "15 Productive Engines",
      "Productive Conuco",
      "Blue Venezuela",
      "New CLAP Stage",
      "Special Economic Zones",
      "Tax Revolution",
    ],
  },
  {
    id: "2T",
    code: "2T",
    titleEs: "Ciudad Humana para el Buen Vivir, Servicios Públicos e Infraestructura",
    titleEn: "Human City for Good Living, Public Services & Infrastructure",
    subtitleEs: "Derecho a la ciudad, servicios resilientes y movilidad intermodal",
    subtitleEn: "Right to the city, resilient utilities, and intermodal mobility",
    summaryEs:
      "Democratización de la renta de la tierra, vivienda como derecho humano (GMVV y Barrio Tricolor), estabilización integral de electricidad/agua/gas/telecom y Sistema Nacional de Movimiento.",
    summaryEn:
      "Democratization of land rent, housing as a human right (GMVV & Barrio Tricolor), stabilization of power/water/gas/telecom, and National Movement System.",
    audiences: ["citizens", "communes", "investors"],
    axesEs: [
      "Derecho a la ciudad, ciudades ecosocialistas, reordenamiento urbano y mitigación de riesgos ante eventos naturales.",
      "Vivienda y hábitat como unidad indivisible (GMVV, Barrio Tricolor, autoconstrucción, diseño bioclimático y techos verdes).",
      "Ofensiva en servicios públicos: Sistema Eléctrico Nacional (Bajo Caroní, termoeléctricas, energía solar), agua potable (Mesas Técnicas y desalinización), gas directo, desechos sólidos y telecomunicaciones.",
      "Sistema Nacional de Movimiento: transporte intermodal, vialidad, puentes, cabotaje, ferrocarriles, corredores urbanos y puertos secos.",
    ],
    axesEn: [
      "Right to the city, ecosocialist cities, urban reordering, and natural disaster risk mitigation.",
      "Housing and habitat as an indivisible unit (GMVV, Barrio Tricolor, self-construction, bioclimatic design, green roofs).",
      "Public utilities offensive: National Power Grid, potable water (Technical Water Boards & desalination), direct gas, solid waste, and telecom.",
      "National Movement System: intermodal transport, roads, bridges, coastal shipping, rail, urban corridors, and dry ports.",
    ],
    actionFocusesEs: [
      "Reemplazo de transformadores eléctricos, alumbrado público y redes de agua vinculados a las ACA y 1x10.",
      "Nodos multimodales (puertos, aeropuertos, terminales) y puertos secos para cadenas productivas.",
      "Plan Nacional de Puentes y bacheo urbano en corredores populares.",
    ],
    actionFocusesEn: [
      "Transformer replacement, street lighting, and water networks linked to ACA and 1x10.",
      "Multimodal hubs (ports, airports, terminals) and dry ports for productive chains.",
      "National Bridges Plan and urban paving in popular corridors.",
    ],
    keyProgramsEs: [
      "Gran Misión Vivienda Venezuela",
      "Barrio Nuevo-Barrio Tricolor",
      "Mesas Técnicas de Agua",
      "Sistema Nacional de Movimiento",
      "Ciudades y Techos Verdes",
    ],
    keyProgramsEn: [
      "Great Housing Mission (GMVV)",
      "Barrio Tricolor",
      "Technical Water Boards",
      "National Movement System",
      "Green Cities & Roofs",
    ],
  },
  {
    id: "3T",
    code: "3T",
    titleEs: "Seguridad Ciudadana y Defensa, Unidad e Integridad Territorial",
    titleEn: "Citizen Security & Defense, Unity & Territorial Integrity",
    subtitleEs: "Unión Popular-Militar-Policial, Guayana Esequiba y Justicia de Paz",
    subtitleEn: "Popular-Military-Police Union, Guayana Esequiba & Peace Justice",
    summaryEs:
      "Modernización de la FANB e industria militar, defensa soberana de la Guayana Esequiba y Fachada Atlántica, Cuadrantes de Paz articulados a Comunas, Jueces de Paz y respuesta ante desastres.",
    summaryEn:
      "FANB and military industry modernization, sovereign defense of Guayana Esequiba and Atlantic Facade, Peace Quadrants linked to Communes, Peace Judges, and disaster response.",
    audiences: ["citizens", "communes"],
    axesEs: [
      "Unión Popular-Militar-Policial, Milicia Nacional Bolivariana e industria militar nacional.",
      "Defensa integral de la Guayana Esequiba y Fachada Atlántica conforme al referéndum de diciembre de 2023.",
      "Cuadrantes de Paz alineados territorialmente con las Comunas y Circuitos Comunales.",
      "Justicia de Paz Comunal (Casas de Justicia y Paz y elección popular de Jueces de Paz), reforma judicial y sistema penitenciario garante de DD.HH.",
      "Capacidad de respuesta ante desastres naturales y contingencias (Mapas de Riesgo Comunitario y SALTE).",
    ],
    axesEn: [
      "Popular-Military-Police Union, Bolivarian National Militia, and national defense industry.",
      "Integral defense of Guayana Esequiba and Atlantic Facade per the Dec 2023 referendum.",
      "Peace Quadrants territorially aligned with Communes and Communal Circuits.",
      "Communal Peace Justice (popular election of Peace Judges), judicial reform, and human-rights penitentiary system.",
      "Natural disaster and emergency response capacity (Community Risk Maps and SALTE).",
    ],
    actionFocusesEs: [
      "Prevención integral del delito, desarme, policía comunal y UNES.",
      "Celeridad procesal penal y reinserción productiva de personas privadas de libertad.",
      "Protocolos de contingencia física-natural integrados al Sistema Estadístico y Geográfico.",
    ],
    actionFocusesEn: [
      "Comprehensive crime prevention, disarmament, community policing, and UNES.",
      "Criminal procedural speed and productive reintegration of inmates.",
      "Natural disaster contingency protocols integrated into the National Statistical & Geographic System.",
    ],
    keyProgramsEs: [
      "Cuadrantes de Paz",
      "Justicia de Paz Comunal",
      "Defensa Guayana Esequiba",
      "Mapas de Riesgo Comunitario",
      "Sistema Popular de Protección para la Paz (SP3)",
    ],
    keyProgramsEn: [
      "Peace Quadrants",
      "Communal Peace Justice",
      "Guayana Esequiba Defense",
      "Community Risk Maps",
      "Popular Protection System for Peace (SP3)",
    ],
  },
  {
    id: "4T",
    code: "4T",
    titleEs: "Social: La Protección y Desarrollo Social",
    titleEn: "Social: Social Protection & Development",
    subtitleEs: "Misiones de Nueva Generación, Sistema Patria y bono demográfico",
    subtitleEn: "New Generation Missions, Patria System & demographic bonus",
    summaryEs:
      "Territorialización del Sistema de Misiones, Grandes Misiones y Misiones de Nueva Generación, fortalecimiento del Sistema Patria, salud preventiva ASIC, educación liberadora e inclusión plena.",
    summaryEn:
      "Territorialization of Missions, Great Missions, and New Generation Missions, Patria System expansion, preventive ASIC health, liberating education, and full inclusion.",
    audiences: ["citizens", "communes", "academia"],
    axesEs: [
      "Misiones de Nueva Generación: Venezuela Joven, Igualdad y Justicia Social, Venezuela Mujer, Viva Venezuela, Abuelos y Abuelas.",
      "Sistema Patria y Carnet de la Patria como plataforma de transferencias directas y pobreza cero.",
      "Salud pública territorializada vía Áreas de Salud Integral Comunitaria (ASIC), Barrio Adentro y producción nacional de medicamentos.",
      "Educación liberadora, conectividad escolar, Universidades Politécnicas Territoriales e INCES sincronizados con los Motores Productivos.",
      "Inclusión plena (pueblos indígenas, afrodescendientes, personas con discapacidad, equidad de género, antirracismo), cultura, deporte y soberanía comunicacional.",
    ],
    axesEn: [
      "New Generation Missions: Venezuela Joven, Equality & Social Justice, Venezuela Mujer, Viva Venezuela, Grandparents.",
      "Patria System and Carnet de la Patria as direct-transfer platform targeting zero poverty.",
      "Territorial public health via ASICs, Barrio Adentro, and domestic medicine production.",
      "Liberating education, school connectivity, Territorial Polytechnic Universities, and INCES aligned with Productive Engines.",
      "Full inclusion (indigenous peoples, Afro-descendants, disabilities, gender parity, anti-racism), culture, sports, and communication sovereignty.",
    ],
    actionFocusesEs: [
      "Soberanía alimentaria nutricional, lactancia materna exclusiva, PAE y Casas de Alimentación.",
      "Aprovechamiento del bono demográfico (2010–2045) con inserción laboral juvenil.",
      "Educación intercultural bilingüe, lenguaje de señas y braille en todo el sistema educativo.",
    ],
    actionFocusesEn: [
      "Nutritional food sovereignty, exclusive breastfeeding, school meal programs (PAE), and Food Houses.",
      "Demographic bonus (2010–2045) optimization through youth job placement.",
      "Intercultural bilingual education, sign language, and Braille across the school system.",
    ],
    keyProgramsEs: [
      "Sistema Patria",
      "Misiones de Nueva Generación",
      "ASIC / Barrio Adentro",
      "Gran Misión Venezuela Joven",
      "Gran Misión Igualdad y Justicia Social",
    ],
    keyProgramsEn: [
      "Patria System",
      "New Generation Missions",
      "ASIC / Barrio Adentro",
      "Great Mission Venezuela Joven",
      "Great Mission Equality & Social Justice",
    ],
  },
  {
    id: "5T",
    code: "5T",
    titleEs: "Política: Transformación Política y Poder Popular",
    titleEn: "Political: Political Transformation & Grassroots Power",
    subtitleEs: "Democracia directa, Comunas y nuevos métodos de gobierno",
    subtitleEn: "Direct democracy, Communes, and new governance methods",
    summaryEs:
      "Reconfiguración territorial del Estado desde Comunas y Circuitos Comunales, consultas populares vinculantes, transferencia de competencias, gobierno digital Papel Cero y presupuesto obediencial.",
    summaryEn:
      "Territorial reconfiguration of the State from Communes and Communal Circuits, binding popular consultations, competency transfers, Paper-Zero e-gov, and obedient budgeting.",
    audiences: ["communes", "citizens", "academia"],
    axesEs: [
      "Comunas y Circuitos Comunales como nueva territorialidad del Estado y Salas de Autogobierno Comunal.",
      "Expansión de las consultas populares nacionales de proyectos y transferencia de competencias y recursos.",
      "Modernización socialista del Estado: Papel Cero, interoperabilidad obligatoria, eliminación de trámites redundantes y lucha anticorrupción.",
      "Presupuesto obediencial alineado a Mapas de Soluciones y ACA, más Sistema de Escuelas de Gobierno.",
      "Plan Territorial de Desarrollo: regionalización funcional, Zonas de Desarrollo Estratégico, Distritos Motores y Ciudad-Región.",
    ],
    axesEn: [
      "Communes and Communal Circuits as new State territoriality and Communal Self-Government Rooms.",
      "Expansion of national popular project consultations and transfer of competencies and resources.",
      "Socialist State modernization: Paper-Zero e-gov, mandatory interoperability, elimination of redundant bureaucracy, and anti-corruption.",
      "Obedient budget aligned with Solution Maps and ACAs, plus National Schools of Government.",
      "Territorial Development Plan: functional regionalization, Strategic Development Zones, Motor Districts, and City-Regions.",
    ],
    actionFocusesEs: [
      "Contraloría digital y social en tiempo real con indicadores científicos del Sistema Estadístico y Geográfico.",
      "Doctrina de la Economía del Mantenimiento como filosofía institucional del Estado.",
      "API del Diccionario Nacional de Comunidades como identificador territorial único.",
    ],
    actionFocusesEn: [
      "Real-time digital and social oversight with scientific indicators from the National Statistical & Geographic System.",
      "Maintenance Economy doctrine as an institutional philosophy of the State.",
      "National Community Dictionary API as unified territorial identifier.",
    ],
    keyProgramsEs: [
      "Consultas Populares",
      "Gobierno Obediencial",
      "Papel Cero e Interoperabilidad",
      "Escuelas de Gobierno",
      "Plan Territorial de Desarrollo",
    ],
    keyProgramsEn: [
      "Popular Consultations",
      "Obediential Government",
      "Paper-Zero & Interoperability",
      "Schools of Government",
      "Territorial Development Plan",
    ],
  },
  {
    id: "6T",
    code: "6T",
    titleEs: "Ecosocialismo, Ciencia y Tecnología",
    titleEn: "Ecosocialism, Science & Technology",
    subtitleEs: "Adaptación climática, innovación productiva e IA soberana",
    subtitleEn: "Climate adaptation, productive innovation & sovereign AI",
    summaryEs:
      "Ofensiva contra la crisis climática, protección de cuencas y mapas de riesgo, Banco Nacional de Innovación Productiva, Semilleros Científicos, tecnologías libres, ciberseguridad y política de Estado en IA.",
    summaryEn:
      "Climate crisis offensive, watershed protection and risk maps, National Productive Innovation Bank, Scientific Seedbeds, open tech, cybersecurity, and national AI policy.",
    audiences: ["academia", "entrepreneurs", "communes"],
    axesEs: [
      "Ofensiva civilizatoria contra el cambio climático, Plan Nacional de Adaptación y contabilidad de deuda ecológica.",
      "Modelo productivo ecosocialista: normativa de diseño bioclimático, manejo de cuencas (Andes, Amazonía, Macizo Guayanés, Esequibo) y mapas de riesgo comunitario.",
      "Banco Nacional de Innovación Productiva, Red de Innovadores e ingeniería de reversa para sustituir importaciones.",
      "Programa Nacional Semilleros Científicos y parques tecnológicos vinculados a empresas y Misiones.",
      "Tecnologías libres en el Estado, anillo de internet nacional, blindaje de ciberseguridad y Política de Estado en Inteligencia Artificial ética y transparente.",
    ],
    axesEn: [
      "Civilizational offensive against climate change, National Adaptation Plan, and ecological debt accounting.",
      "Ecosocialist production model: bioclimatic design standards, watershed protection, and community risk maps.",
      "National Productive Innovation Bank, Innovators Network, and reverse engineering for import substitution.",
      "National Scientific Seedbeds Program and tech parks linked to enterprises and Missions.",
      "Open-source technologies in government, national internet ring, cybersecurity shield, and ethical AI State Policy.",
    ],
    actionFocusesEs: [
      "Regulación de IA contra sesgos algorítmicos y centros de excelencia en aprendizaje automático y robótica.",
      "Monitoreo interinstitucional de variables climáticas mediante sensores remotos y bioindicadores.",
      "Investigación aplicada a enfermedades emergentes vinculadas al cambio climático.",
    ],
    actionFocusesEn: [
      "AI governance against algorithmic bias and centers of excellence in machine learning and robotics.",
      "Inter-institutional climate monitoring via remote sensors and bio-indicators.",
      "Applied research on climate-related emerging diseases.",
    ],
    keyProgramsEs: [
      "Banco Nacional de Innovación Productiva",
      "Semilleros Científicos",
      "Política de Estado en IA",
      "Consejo Nacional de Ciberseguridad",
      "Plan Nacional de Cuencas",
    ],
    keyProgramsEn: [
      "National Productive Innovation Bank",
      "Scientific Seedbeds",
      "State Policy on AI",
      "National Cybersecurity Council",
      "National Watershed Plan",
    ],
  },
  {
    id: "7T",
    code: "7T",
    titleEs: "Geopolítica: La Geopolítica de Paz e Integración",
    titleEn: "Geopolitics: Geopolitics of Peace & Integration",
    subtitleEs: "Unión regional, mundo pluripolar y protección de migrantes",
    subtitleEn: "Regional union, multipolar world & migrant protection",
    summaryEs:
      "Integración latinoamericana y caribeña (ALBA-TCP, CELAC, Petrocaribe, AgroAlba), alianza con los BRICS y polos emergentes, Plan Vuelta a la Patria, arquitectura financiera alternativa y defensa del Esequibo.",
    summaryEn:
      "Latin American & Caribbean integration (ALBA-TCP, CELAC, Petrocaribe, AgroAlba), BRICS and emerging-pole alliances, Back to the Homeland Plan, alternative financial architecture, and Esequibo defense.",
    audiences: ["diaspora", "academia", "investors", "citizens"],
    axesEs: [
      "Protagonismo en la unión regional: ALBA-TCP, CELAC, UNASUR, Petrocaribe, Ecoalba, AgroAlba y planes binacionales fronterizos (Colombia y Brasil).",
      "Mundo multicéntrico y pluripolar: articulación con BRICS, China, Rusia, India, Sudáfrica, Türkiye, Belarús, Irán y bloques de Asia/África.",
      "Protección de derechos humanos de migrantes venezolanos y expansión del Plan Vuelta a la Patria (reinserción laboral, educativa y de vivienda).",
      "Nueva arquitectura financiera, comercial y logística alternativa al dólar (SUCRE, Banco del ALBA, diversificación de reservas y cables submarinos/satélites).",
      "Defensa diplomática e histórica de la Guayana Esequiba bajo el Acuerdo de Ginebra y denuncia de Medidas Coercitivas Unilaterales.",
    ],
    axesEn: [
      "Regional union leadership: ALBA-TCP, CELAC, UNASUR, Petrocaribe, Ecoalba, AgroAlba, and border plans (Colombia & Brazil).",
      "Multicentric & multipolar world: engagement with BRICS, China, Russia, India, South Africa, Türkiye, Belarus, Iran, and Asian/African blocs.",
      "Human rights protection for Venezuelan migrants and expansion of Back to the Homeland Plan (job, school, housing reintegration).",
      "Alternative non-dollar financial, trade, and logistics architecture (SUCRE, ALBA Bank, reserve diversification, subsea cables/satellites).",
      "Diplomatic defense of Guayana Esequiba under the Geneva Agreement and denunciation of Unilateral Coercive Measures.",
    ],
    actionFocusesEs: [
      "Creación de la Academia Internacional de Ciencia y Tecnología (AITEC) y red de becas del Sur.",
      "Fortalecimiento consular digital y red de defensa jurídica contra xenofobia y sanciones.",
      "Reestructuración del servicio exterior con Mesas Técnicas Internacionales de energía, ciencia y comercio.",
    ],
    actionFocusesEn: [
      "Creation of the International Academy of Science & Technology (AITEC) and Global South scholarships.",
      "Digital consular network and legal defense against xenophobia and sanctions.",
      "Foreign service restructuring with International Technical Tables on energy, science, and trade.",
    ],
    keyProgramsEs: [
      "Plan Vuelta a la Patria",
      "ALBA-TCP / Petrocaribe / AgroAlba",
      "Alianza BRICS",
      "Acuerdo de Ginebra (Esequibo)",
      "AITEC",
    ],
    keyProgramsEn: [
      "Back to the Homeland Plan",
      "ALBA-TCP / Petrocaribe / AgroAlba",
      "BRICS Alliance",
      "Geneva Agreement (Esequibo)",
      "AITEC",
    ],
  },
];
