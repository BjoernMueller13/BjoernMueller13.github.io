/* =========================================================
   Inhalte: Missions und Featured-Karten
   - window.BM_CONTENT.missions : Sektion „Missions“ (Briefings mit CV-Bullets,
     Tech-Stack). Ein Eintrag pro Station.
   - window.BM_CONTENT.featured : die drei Feature-Karten oben.
   Reine Daten, keine Funktionen. Jeder Text ist ein Objekt { de, en, es }:
   alle drei Sprachen pflegen. Bildpfade relativ zu gta-site/ (img/v2/...).
   Ladereihenfolge: i18n.js -> content/*.js -> v2.js (siehe README.md, „Inhalte pflegen“).
   ========================================================= */
window.BM_CONTENT = window.BM_CONTENT || {};

window.BM_CONTENT.missions = [
  {
    no: "07", dates: "11/2025 – Now",
    size: "lead", win: { de: "n8n · Copilot · Power Platform", en: "n8n · Copilot · Power Platform", es: "n8n · Copilot · Power Platform" },
    place: { de: "Essen, Deutschland", en: "Essen, Germany", es: "Essen, Alemania" },
    title: { de: "Senior Consultant", en: "Senior Consultant", es: "Senior Consultant" },
    sub: { de: "Exxeta · Business Process Automation", en: "Exxeta · Business Process Automation", es: "Exxeta · Business Process Automation" },
    desc: {
      de: "Prozessexperte und Agile Coach im unternehmensweiten Automatisierungs- und KI-Programm. Baut n8n- und Power-Platform-Workflows über JIRA, SAP, SharePoint und Microsoft 365 hinweg.",
      en: "Process expert and agile coach in the company-wide automation and AI program. Builds n8n and Power Platform workflows across JIRA, SAP, SharePoint and Microsoft 365.",
      es: "Experto en procesos y agile coach en el programa corporativo de automatización e IA. Desarrolla flujos de trabajo con n8n y Power Platform integrando JIRA, SAP, SharePoint y Microsoft 365."
    },
    reward: { de: "Agentic AI freigeschaltet", en: "Agentic AI unlocked", es: "IA agéntica desbloqueada" },
    art: { pal: "neon", motif: "nodes", mx: 640, my: 210, ms: .8, city: true, sunX: 610, sunR: 110 },
    img: "img/v3/exxeta-buero-960.jpg", widths: [480, 960, 1344], pos: "50% 55%", posM: "70% 50%", posS: "61%",
    pill: "pink",
    bullets: {
      de: [
        "Analysiert und optimiert End-to-End-Geschäftsprozesse als Schnittstelle zwischen Fachbereich, IT und Management; gestaltet Zielprozesse inklusive Governance- und Rollenmodellen",
        "Konzipiert und implementiert Workflow-Automatisierungen mit n8n und Microsoft Power Platform und integriert JIRA, SAP, SharePoint, Microsoft 365 und Entra ID",
        "Identifiziert Potenziale für KI-gestützte Prozesse und entwirft agentenbasierte Copilot- und Wissensplattform-Lösungen inklusive Daten-, Prozess- und Berechtigungskonzepten",
        "Berät Fachbereiche und Führungskräfte, moderiert Workshops und coacht Teams in agilem Arbeiten, Prozessmanagement und Automatisierung",
        "Verantwortet als Process Expert & Agile Coach die Priorisierung von Use Cases und den Aufbau einer skalierbaren Automatisierungs- und KI-Plattform",
        "Definiert KPIs zur Erfolgsmessung von Automatisierungsinitiativen und begleitet Rollout und Adoption"
      ],
      en: [
        "Analyzes and optimizes end-to-end business processes as the interface between business, IT and management; designs target processes including governance and role models",
        "Designs and implements workflow automations with n8n and Microsoft Power Platform, integrating JIRA, SAP, SharePoint, Microsoft 365 and Entra ID",
        "Identifies opportunities for AI-driven processes and designs agent-based, Copilot and knowledge-platform solutions, including data, process and access-rights concepts",
        "Advises business units and executives, facilitates workshops and coaches teams on agile working, process management and automation",
        "Owns use-case prioritization and the build-out of a scalable automation and AI platform as Process Expert & Agile Coach",
        "Defines KPIs to measure the success of automation initiatives and supports rollout and adoption"
      ],
      es: [
        "Analiza y optimiza procesos de negocio de principio a fin como interfaz entre negocio, TI y dirección; diseña procesos objetivo incluyendo modelos de gobernanza y roles",
        "Diseña e implementa automatizaciones de flujos de trabajo con n8n y Microsoft Power Platform, integrando JIRA, SAP, SharePoint, Microsoft 365 y Entra ID",
        "Identifica oportunidades para procesos impulsados por IA y diseña soluciones basadas en agentes, Copilot y plataformas de conocimiento, incluyendo conceptos de datos, procesos y permisos",
        "Asesora a áreas de negocio y directivos, facilita talleres y forma a equipos en trabajo ágil, gestión de procesos y automatización",
        "Como Process Expert & Agile Coach, lidera la priorización de casos de uso y la construcción de una plataforma escalable de automatización e IA",
        "Define KPIs para medir el éxito de las iniciativas de automatización y acompaña el despliegue y la adopción"
      ]
    },
    stack: ["n8n", "Power Platform", "Microsoft Copilot", "JIRA", "Confluence", "SharePoint", "Microsoft 365", "Entra ID", "SAP", "HubSpot", "APIs"]
  },
  {
    no: "06", dates: "10/2024 – 05/2025",
    size: "slim", win: { de: "Python, KI und Scrum", en: "Python, AI and Scrum", es: "Python, IA y Scrum" },
    place: { de: "Kolumbien & Deutschland", en: "Colombia & Germany", es: "Colombia y Alemania" },
    title: { de: "Data Science & IT-Projektmanagement", en: "Data Science & IT Project Management", es: "Data Science y gestión de proyectos TI" },
    sub: { de: "cimdata Bildungsakademie · Weiterbildung", en: "cimdata Bildungsakademie · Continuing education", es: "cimdata Bildungsakademie · Formación continua" },
    desc: {
      de: "Mehrmonatige Weiterbildung in Data Science und IT-Projektmanagement. Dazu Spanisch lernen in Kolumbien (Medellín, Bogotá).",
      en: "Several months of continuing education in data science and IT project management, plus learning Spanish in Colombia (Medellín, Bogotá).",
      es: "Varios meses de formación continua en ciencia de datos y gestión de proyectos TI, además de aprender español en Colombia (Medellín, Bogotá)."
    },
    reward: { de: "Neue Skills: Python, KI, Spanisch", en: "New skills: Python, AI, Spanish", es: "Nuevas habilidades: Python, IA, español" },
    art: { pal: "teal", motif: "grad", mx: 560, my: 220, ms: 1, city: false, sunX: 240 },
    img: "img/v3/cimdata-workation-960.jpg", widths: [480, 960, 1344], pos: "50% 55%", posM: "40% 50%", posS: "48%",
    pill: "pink", left: true,
    bullets: {
      de: [
        "Weiterbildung zu Data Science und IT-Projektmanagement bei der cimdata Bildungsakademie: Python, KI, SQL/NoSQL und Scrum",
        "Spanisch gelernt in Kolumbien (Medellín, Bogotá), parallel zur Weiterbildung"
      ],
      en: [
        "Continuing education in data science and IT project management at cimdata Bildungsakademie: Python, AI, SQL/NoSQL and Scrum",
        "Learned Spanish in Colombia (Medellín, Bogotá) alongside the course"
      ],
      es: [
        "Formación continua en ciencia de datos y gestión de proyectos TI en cimdata Bildungsakademie: Python, IA, SQL/NoSQL y Scrum",
        "Aprendió español en Colombia (Medellín, Bogotá) en paralelo al curso"
      ]
    },
    stack: ["Python", "SQL", "NoSQL", "Scrum", "AI"]
  },
  {
    no: "05", dates: "04/2023 – 10/2024",
    size: "lead", win: { de: "12 Wochen → unter 4 Tage", en: "12 weeks → under 4 days", es: "12 semanas → menos de 4 días" },
    place: { de: "Remote · für CARIAD / Volkswagen", en: "Remote · for CARIAD / Volkswagen", es: "Remoto · para CARIAD / Volkswagen" },
    title: { de: "Product Owner", en: "Product Owner", es: "Product Owner" },
    sub: { de: "itemis AG · für CARIAD", en: "itemis AG · for CARIAD", es: "itemis AG · para CARIAD" },
    desc: {
      de: "Leitete ein 7-köpfiges SAFe-Team beim Aufbau eines Architektur-Modellierungstools für CARIAD. Wirkte maßgeblich an einer neuen Toolchain mit, die Codegenerierung und Integration von durchschnittlich 12 Wochen auf unter 4 Tage verkürzte.",
      en: "Led a 7-person SAFe team building an architecture modeling tool for CARIAD. Played a key role in a new toolchain that cut code generation and integration from an average of 12 weeks to under 4 days.",
      es: "Lideró un equipo SAFe de 7 personas que construyó una herramienta de modelado de arquitectura para CARIAD. Desempeñó un papel clave en una nueva cadena de herramientas que redujo la generación e integración de código de una media de 12 semanas a menos de 4 días."
    },
    reward: { de: "12 Wochen → 4 Tage", en: "12 weeks → 4 days", es: "12 semanas → 4 días" },
    img: "img/v3/cariad-bordnetz-960.jpg", widths: [480, 960, 1344], pos: "50% 45%", posM: "55% 50%", posS: "43%",
    pill: "peach",
    bullets: {
      de: [
        "Leitete ein funktionsübergreifendes, 7-köpfiges agiles Team (5 Softwareentwickler, 1 Requirements Engineer, 1 Scrum Master) nach SAFe-Prinzipien",
        "Trug maßgeblich zur Einführung einer neuen Toolchain bei, die CARIADs Codegenerierungs- und Integrationsprozess von durchschnittlich 12 Wochen auf unter 4 Tage verkürzte",
        "Entwickelte 4 Junior-Engineers innerhalb von rund einem Jahr durch wöchentliche Team-Meetings und individuelles Feedback zu Mid-Level-Niveau",
        "Verantwortete Backlog-Erstellung, -Pflege und -Priorisierung sowie (Pre-)PI-Planning, Story-Breakdown, Abhängigkeitsklärung und Aufwandsschätzung",
        "Primärer Ansprechpartner für CARIAD; stimmte sich wöchentlich mit Product Manager, System-Architekt und Release Train Engineer ab und präsentierte neue Features in System-Demos"
      ],
      en: [
        "Led a cross-functional, 7-person agile team (5 software engineers, 1 requirements engineer, 1 Scrum Master) under SAFe principles",
        "Played a key role in introducing a new toolchain that cut CARIAD’s code generation and integration process from an average of 12 weeks to under 4 days",
        "Developed 4 junior engineers to mid-level proficiency within about one year through weekly team meetings and individual feedback",
        "Owned backlog creation, grooming and prioritization as well as (pre-)PI planning, story breakdown, dependency clarification and estimation",
        "Primary point of contact for CARIAD; aligned weekly with product manager, system architect and release train engineer and presented features in system demos"
      ],
      es: [
        "Lideró un equipo ágil multidisciplinar de 7 personas (5 ingenieros de software, 1 requirements engineer, 1 Scrum Master) bajo principios SAFe",
        "Desempeñó un papel clave en la introducción de una nueva cadena de herramientas que redujo el proceso de generación e integración de código de CARIAD de una media de 12 semanas a menos de 4 días",
        "Formó a 4 ingenieros junior hasta nivel medio en aproximadamente un año mediante reuniones semanales de equipo y feedback individual",
        "Responsable de la creación, refinamiento y priorización del backlog, así como de la planificación (pre-)PI, el desglose de historias, la clarificación de dependencias y la estimación",
        "Punto de contacto principal para CARIAD; se coordinó semanalmente con el product manager, el arquitecto de sistemas y el release train engineer, y presentó nuevas funcionalidades en las demos del sistema"
      ]
    },
    stack: ["JIRA", "Confluence", "Miro", "MPS", "Notion", "Google Workspace", "SAFe"]
  },
  {
    no: "04", dates: "02/2020 – 03/2023",
    size: "std", win: { de: "Automatisiertes Fahren bis Level 3", en: "Automated driving up to Level 3", es: "Conducción automatizada hasta nivel 3" },
    place: { de: "München / Wuppertal", en: "Munich / Wuppertal", es: "Múnich / Wuppertal" },
    title: { de: "Sensing Function Owner", en: "Sensing Function Owner", es: "Sensing Function Owner" },
    sub: { de: "Aptiv · ab 11/2021 zusätzlich Product Owner & Cluster Lead", en: "Aptiv · Product Owner & Cluster Lead from 11/2021", es: "Aptiv · Product Owner y Cluster Lead desde 11/2021" },
    desc: {
      de: "Verantwortete die kamerabasierte Objekterkennung für BMWs automatisiertes Fahren von Level 2+ bis Level 3, zugeliefert von Mobileye. Baute einen Cluster von bis zu 6 Function Ownern und 4 Masterstudierenden auf.",
      en: "Owned camera-based object detection for BMW’s Level 2+ to Level 3 automated driving, supplied by Mobileye. Grew a cluster of up to 6 function owners and 4 master’s students.",
      es: "Responsable de la detección de objetos basada en cámara para la conducción automatizada de BMW (Nivel 2+ a Nivel 3), suministrada por Mobileye. Hizo crecer un cluster de hasta 6 function owners y 4 estudiantes de máster."
    },
    reward: { de: "Cluster Lead dazu", en: "Cluster Lead added", es: "Cluster Lead añadido" },
    img: "img/v3/mission-aptiv-1440.jpg", widths: [480, 960, 1440], pos: "50% 85%", posM: "80% 50%", posS: "70%",
    pill: "lime", left: true,
    bullets: {
      de: [
        "End-to-End-Verantwortung für die oberen V-Modell-Ebenen (Sys1, Sys2, teilweise Sys3) der kamerabasierten Objekterkennungs-Software für das BMW Service Pack 2021 (iNext, 5er, 7er) für automatisiertes Fahren Level 2+ bis Level 3",
        "Übernahm ab November 2021 zusätzlich die Produktverantwortung für einen auf bis zu 6 Function Owner und 4 Masterstudierende gewachsenen Cluster (Road Marking Detection, Visual Landmarks)",
        "Moderierte zentrale agile Zeremonien (Daily Scrums, Sprint Plannings, Refinements, Retrospektiven) und trieb Backlog-Management sowie PI-Planning voran",
        "Erster Ansprechpartner für Problemtickets mit Gesamtverantwortung gegenüber Kunde BMW; koordinierte Testdatenanalysen (HIL/SIL, Realfahrten) und Homologationsanalysen nach SOTIF",
        "Vertrat Aptiv in Workshops mit OEMs und Tier-2-Zulieferern"
      ],
      en: [
        "End-to-end responsibility for the upper V-model levels (Sys1, Sys2, partially Sys3) of the camera-based object detection software for BMW Service Pack 2021 (iNext, 5 Series, 7 Series)",
        "Took on product ownership from November 2021 for a cluster of up to 6 function owners and 4 master’s students (Road Marking Detection, Visual Landmarks)",
        "Facilitated daily scrums, sprint plannings, refinements and retrospectives; drove backlog management and PI planning",
        "First point of contact for problem tickets toward BMW; coordinated HIL/SIL and real-world test data analysis and SOTIF homologation analyses",
        "Represented Aptiv in workshops with OEMs and Tier-2 suppliers"
      ],
      es: [
        "Responsabilidad de extremo a extremo de los niveles superiores del modelo en V (Sys1, Sys2, parcialmente Sys3) del software de detección de objetos basado en cámara para el BMW Service Pack 2021 (iNext, Serie 5, Serie 7), para conducción automatizada de Nivel 2+ a Nivel 3",
        "Asumió desde noviembre de 2021 la responsabilidad de producto de un cluster que creció hasta 6 function owners y 4 estudiantes de máster (Road Marking Detection, Visual Landmarks)",
        "Facilitó las ceremonias ágiles principales (dailies, sprint plannings, refinements, retrospectivas) e impulsó la gestión del backlog y el PI planning",
        "Primer punto de contacto para incidencias con responsabilidad de extremo a extremo frente al cliente BMW; coordinó el análisis de datos de pruebas (HIL/SIL, conducción real) y los análisis de homologación según SOTIF",
        "Representó a Aptiv en talleres con fabricantes (OEM) y proveedores de nivel 2"
      ]
    },
    stack: ["DOORS", "Confluence", "JIRA", "MS Project", "Python", "SOTIF", "Mobileye"]
  },
  {
    no: "03", dates: "12/2018 – 01/2020",
    size: "slim", win: { de: "Zulieferer Valeo gesteuert", en: "Directed supplier Valeo", es: "Dirección del proveedor Valeo" },
    place: { de: "München · im Auftrag der BMW Group", en: "Munich · for the BMW Group", es: "Múnich · por encargo del Grupo BMW" },
    title: { de: "Chief Engineer ADAS", en: "Chief Engineer ADAS", es: "Chief Engineer ADAS" },
    sub: { de: "EDAG Engineering · für BMW", en: "EDAG Engineering · for BMW", es: "EDAG Engineering · para BMW" },
    desc: {
      de: "Technisches Pendant zum BMW-Teilprojektleiter, steuerte Zulieferer Valeo beim Steuergerät für automatisiertes Parken: Architektur-Reviews, Degradationskonzepte, Ethernet-Analyse.",
      en: "Technical counterpart to BMW’s sub-project lead, steering supplier Valeo on the automated parking ECU: architecture reviews, degradation concepts, Ethernet analysis.",
      es: "Contraparte técnica del responsable de subproyecto de BMW, dirigiendo al proveedor Valeo en la unidad de control de aparcamiento automatizado: revisiones de arquitectura, conceptos de degradación, análisis Ethernet."
    },
    reward: { de: "Lieferantensteuerung", en: "Supplier steering", es: "Dirección de proveedores" },
    img: "img/v3/mission-edag-1200.jpg", widths: [480, 960, 1200], pos: "60% 30%", posM: "62% 30%", posS: "64%",
    pill: "lilac",
    bullets: {
      de: [
        "Steuerte Zulieferer Valeo für das Steuergerät für automatisiertes Parken des BMW Service Pack 2021; reviewte Hardware-, Software- und Systemarchitektur",
        "Erstellte Degradations- und Fehlerbehandlungskonzepte",
        "Leitete Hardware-Design-Reviews zu elektrischer/elektromagnetischer Robustheit sowie Basissoftware-Reviews zum Bootverhalten der Steuergeräte",
        "Analysierte die Ethernet-Buskommunikation mit Wireshark"
      ],
      en: [
        "Directed supplier Valeo for the automated parking control unit of BMW Service Pack 2021; reviewed hardware, software and system architecture",
        "Created degradation and error-handling concepts",
        "Led hardware design reviews on electrical/electromagnetic robustness and base software reviews on ECU boot behavior",
        "Analyzed Ethernet bus communication using Wireshark"
      ],
      es: [
        "Dirigió al proveedor Valeo para la unidad de control de aparcamiento automatizado del BMW Service Pack 2021; revisó la arquitectura de hardware, software y sistema",
        "Creó conceptos de degradación y gestión de errores",
        "Lideró revisiones de diseño de hardware sobre robustez eléctrica/electromagnética y revisiones de software base sobre el comportamiento de arranque de las unidades de control",
        "Analizó la comunicación del bus Ethernet con Wireshark"
      ]
    },
    stack: ["DOORS", "JIRA", "Confluence", "Wireshark", "E-Sys", "Ediabas"]
  },
  {
    no: "02", dates: "10/2017 – 07/2018",
    size: "slim", win: { de: "202 Arbeitstage, 0 Krankheitstage", en: "202 working days, 0 sick days", es: "202 días de trabajo, 0 días de baja" },
    place: { de: "Shanghai, China", en: "Shanghai, China", es: "Shanghái, China" },
    title: { de: "Customer Data Analytics", en: "Customer Data Analytics", es: "Customer Data Analytics" },
    sub: { de: "BMW Technology Office China · Werkstudent / Praktikant", en: "BMW Technology Office China · Working Student / Intern", es: "BMW Technology Office China · Estudiante en prácticas / becario" },
    desc: {
      de: "Baute Python-Pipelines auf einem Hadoop-Cluster für reale Kundenfahrzeugdaten aus dem chinesischen Straßenverkehr auf und organisierte Datenerhebungsfahrten in Peking, Shanghai und Guangzhou.",
      en: "Built Python pipelines on a Hadoop cluster for real customer vehicle data from Chinese traffic and ran data-collection drives in Beijing, Shanghai and Guangzhou.",
      es: "Desarrolló pipelines en Python sobre un cluster Hadoop para datos reales de vehículos de clientes del tráfico chino y organizó viajes de recogida de datos en Pekín, Shanghái y Cantón."
    },
    reward: { de: "„Übertrifft die Anforderungen deutlich“", en: "“Far exceeds requirements”", es: "«Supera ampliamente los requisitos»" },
    img: "img/v3/mission-bmwchina-1440.jpg", widths: [480, 960, 1440], pos: "50% 40%", posM: "5% 50%", posS: "21%",
    pill: "pink", left: true,
    bullets: {
      de: [
        "Entwickelte Algorithmen zur Vorprüfung und Zeitreihenauswertung von Kundenfahrzeugdaten (Hadoop, Python/Pandas/Matplotlib) für das Projekt „Customer Data Analytics China“",
        "Organisierte Datenerhebungsfahrten in Peking, Shanghai und Guangzhou und protokollierte CAN- und FlexRay-Busdaten von BMW 3er, 5er und X1",
        "Erzielte Bestbewertungen für Zuverlässigkeit, Belastbarkeit und Eigeninitiative über 202 Arbeitstage bei null Krankheitstagen",
        "Schrieb in dieser Station für BMW die Masterarbeit zur Parkmanöver-Erkennung aus CAN-/FlexRay-Daten"
      ],
      en: [
        "Developed algorithms to pre-check and evaluate time-series customer vehicle data (Hadoop, Python/Pandas/Matplotlib) for “Customer Data Analytics China”",
        "Organized data-collection drives in Beijing, Shanghai and Guangzhou and logged CAN and FlexRay bus data from BMW 3 Series, 5 Series and X1",
        "Top ratings for reliability, resilience and initiative across 202 working days with zero sick days",
        "Wrote the master’s thesis on parking-maneuver detection from CAN/FlexRay data during this role, for BMW"
      ],
      es: [
        "Desarrolló algoritmos para la verificación previa y evaluación de series temporales de datos de vehículos de clientes (Hadoop, Python/Pandas/Matplotlib) para el proyecto «Customer Data Analytics China»",
        "Organizó viajes de recogida de datos en Pekín, Shanghái y Cantón y registró datos de bus CAN y FlexRay de BMW Serie 3, Serie 5 y X1",
        "Obtuvo las máximas valoraciones en fiabilidad, resiliencia e iniciativa durante 202 días laborables sin ninguna baja por enfermedad",
        "Escribió en esta etapa, para BMW, el trabajo de fin de máster sobre detección de maniobras de aparcamiento a partir de datos CAN/FlexRay"
      ]
    },
    stack: ["Python", "Pandas", "Matplotlib", "Hadoop", "Microsoft Azure", "CAN", "FlexRay"]
  },
  {
    no: "01", dates: "09/2011 – 10/2017",
    size: "slim", win: { de: "Prüfstand von −40 bis +85 °C", en: "Test rig from −40 to +85 °C", es: "Banco de pruebas de −40 a +85 °C" },
    place: { de: "Heiligenhaus, Deutschland", en: "Heiligenhaus, Germany", es: "Heiligenhaus, Alemania" },
    title: { de: "Von der Werkstatt in die Entwicklung", en: "From Workshop to Engineering", es: "Del taller a la ingeniería" },
    sub: { de: "Kiekert AG · Azubi, Praktikant, Werkstudent", en: "Kiekert AG · Apprentice, Intern, Working Student", es: "Kiekert AG · Aprendiz, becario, estudiante en prácticas" },
    desc: {
      de: "Ausbildung zum Industriemechaniker im Rahmen eines dualen Ingenieurstudiums. Konstruierte Prüfstände für Autotürschlösser in CATIA V5, darunter einen Pneumatik-Prüfstand von −40 °C bis +85 °C.",
      en: "Industrial mechanic apprenticeship inside a cooperative engineering degree. Designed test rigs for automotive door locks in CATIA V5, including a pneumatic rig from −40 °C to +85 °C.",
      es: "Formación como mecánico industrial dentro de un grado dual en ingeniería. Diseñó bancos de pruebas para cerraduras de puertas de automóviles en CATIA V5, incluido un banco neumático de −40 °C a +85 °C."
    },
    reward: { de: "Ursprungsgeschichte", en: "Origin story", es: "Historia de origen" },
    art: { pal: "jade", motif: "gear", mx: 260, my: 230, ms: 1.2, city: false, sunX: 560 },
    img: "img/v3/kiekert-tuerschloss-960.jpg", widths: [480, 960, 1344], pos: "50% 50%", posM: "48% 50%", posS: "47%",
    pill: "peach",
    bullets: {
      de: [
        "Ausbildung zum Industriemechaniker (Fachrichtung Instandhaltung), IHK Düsseldorf, im Rahmen eines dualen Ingenieurstudiums",
        "Konstruierte Prüfstände und Vorrichtungen für Autotürschlösser in CATIA V5",
        "Entwarf und programmierte einen pneumatischen Dauerlauf-Prüfstand für −40 °C bis +85 °C (Mechanik und Elektrik) sowie eine Platine zur Signalwandlung",
        "Bachelorarbeit zur pneumatischen Aktuierung für Dauerlauf-Prüfstände"
      ],
      en: [
        "Vocational qualification as industrial mechanic (maintenance), IHK Düsseldorf, as part of a cooperative engineering degree",
        "Designed test rigs and fixtures for automotive door locks in CATIA V5",
        "Designed and programmed a pneumatic durability test rig for −40 °C to +85 °C (mechanics and electronics) and a PCB for signal conversion",
        "Bachelor’s thesis on pneumatic actuation for durability test rigs"
      ],
      es: [
        "Formación profesional como mecánico industrial (mantenimiento), IHK Düsseldorf, dentro de un grado dual en ingeniería",
        "Diseñó bancos de pruebas y utillajes para cerraduras de puertas de automóviles en CATIA V5",
        "Diseñó y programó un banco de pruebas de durabilidad neumático para −40 °C a +85 °C (mecánica y electrónica) y una placa de circuito para conversión de señal",
        "Trabajo de fin de grado sobre accionamiento neumático para bancos de pruebas de durabilidad"
      ]
    },
    stack: ["CATIA V5", "PLC / Simatic S7", "Pneumatics", "PCB design"]
  }
];

window.BM_CONTENT.featured = [
  { eye: { de: "Läuft gerade", en: "Now playing", es: "Sonando ahora" }, title: { de: "Agentic AI\n@ Exxeta", en: "Agentic AI\n@ Exxeta", es: "IA Agéntica\n@ Exxeta" }, img: "img/v3/card-exxeta-630.jpg", widths: [480, 630], alt: { de: "Björn in einer futuristischen Glashalle mit holografischen Modellen", en: "Björn in a futuristic glass hall with holographic models", es: "Björn en una sala futurista de cristal con modelos holográficos" }, m: 0 },
  { eye: { de: "Bosskampf", en: "Boss fight", es: "Combate final" }, title: { de: "Level 3\nfür BMW", en: "Level 3\nfor BMW", es: "Nivel 3\npara BMW" }, img: "img/v3/card-aptiv-630.jpg", widths: [480, 630], alt: { de: "Illustration: weißes Testfahrzeug mit Dachsensorik vor Skyline im Neon-Sonnenuntergang", en: "Illustration: white test vehicle with roof sensors in front of a skyline at a neon sunset", es: "Ilustración: vehículo de pruebas blanco con sensores en el techo frente a un horizonte urbano en un atardecer de neón" }, m: 3 },
  { eye: { de: "Freigeschaltet", en: "Unlocked", es: "Desbloqueado" }, title: { de: "Shanghai\n2017", en: "Shanghai\n2017", es: "Shanghái\n2017" }, img: "img/v3/shanghai-card-jacky-yu-831.jpg", widths: [480, 831], alt: { de: "Illustration: Shanghai, Skyline von Pudong im Neon-Abendrot", en: "Illustration: Shanghai, Pudong skyline in a neon sunset", es: "Ilustración: Shanghái, horizonte de Pudong en un atardecer de neón" }, m: 5 }
];
