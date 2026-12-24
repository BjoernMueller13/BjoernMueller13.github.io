/* =========================================================
   Inhalte: Arsenal und Stats
   - window.BM_CONTENT.arsenal : Sektion „Arsenal“ (Kompetenz-Karten).
   - window.BM_CONTENT.stats   : Balken „Stats“ mit Selbsteinschätzung
     (name {de,en,es}, v = Wert 0–10, c = Balkenfarbe). Werte bitte prüfen.
   Reine Daten, keine Funktionen. Jeder Text ist ein Objekt { de, en, es }:
   alle drei Sprachen pflegen.
   Ladereihenfolge: i18n.js -> content/*.js -> v2.js (siehe README.md, „Inhalte pflegen“).
   ========================================================= */
window.BM_CONTENT = window.BM_CONTENT || {};

window.BM_CONTENT.arsenal = [
  { eye: { de: "Kernkompetenz", en: "Core skill", es: "Competencia principal" }, title: { de: "Product Ownership & Agile Delivery", en: "Product Ownership & Agile Delivery", es: "Product Ownership y entrega ágil" },
    img: "img/v3/arsenal-agile-1141.jpg", widths: [480, 960, 1141], alt: { de: "Zettel mit To Do, Doing und Done", en: "Notes reading To Do, Doing and Done", es: "Notas con To Do, Doing y Done" },
    art: { pal: "miami", motif: "people", mx: 400, my: 170, ms: 1.1, sunX: 400, city: true },
    tags: {
      de: ["Product Ownership", "Requirements Engineering (IREB)", "Backlog & Roadmap", "Stakeholder-Management", "SAFe", "Scrum (PSM I)", "Kanban"],
      en: ["Product Ownership", "Requirements Engineering (IREB)", "Backlog & Roadmap", "Stakeholder Management", "SAFe", "Scrum (PSM I)", "Kanban"],
      es: ["Product Ownership", "Requirements Engineering (IREB)", "Backlog y roadmap", "Gestión de stakeholders", "SAFe", "Scrum (PSM I)", "Kanban"]
    } },
  { eye: { de: "Spezialgebiet", en: "Specialty", es: "Especialidad" }, title: { de: "Workflow-Automatisierung & KI", en: "Workflow Automation & AI", es: "Automatización de flujos e IA" },
    img: "img/v3/arsenal-workflow-1200.jpg", widths: [480, 960, 1200], alt: { de: "Wand mit Haftnotizen zu einem Ablauf", en: "Wall of sticky notes mapping a process", es: "Pared con notas adhesivas de un proceso" },
    art: { pal: "neon", motif: "nodes", mx: 400, my: 170, ms: 1, sunX: 400, city: true },
    tags: {
      de: ["n8n", "Power Automate", "Microsoft Copilot", "Agentenbasierte Systeme", "Prompt Engineering", "Enterprise-KI-Architektur", "Wissensmanagement"],
      en: ["n8n", "Power Automate", "Microsoft Copilot", "Agent-based systems", "Prompt engineering", "Enterprise AI architecture", "Knowledge management"],
      es: ["n8n", "Power Automate", "Microsoft Copilot", "Sistemas basados en agentes", "Prompt engineering", "Arquitectura de IA empresarial", "Gestión del conocimiento"]
    } },
  { eye: { de: "Zusatzkompetenz", en: "Supporting skill", es: "Competencia adicional" }, title: { de: "Daten & Programmierung", en: "Data & Programming", es: "Datos y programación" },
    img: "img/v3/arsenal-data-1200.jpg", widths: [480, 960, 1200], alt: { de: "Programmcode auf einem Bildschirm", en: "Source code on a screen", es: "Código fuente en una pantalla" },
    art: { pal: "night", motif: "code", mx: 400, my: 170, ms: 1.1, stars: true, sunX: 400, sunR: 90, city: true },
    tags: {
      de: ["Python (PCEP)", "SQL / NoSQL", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Jupyter"],
      en: ["Python (PCEP)", "SQL / NoSQL", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Jupyter"],
      es: ["Python (PCEP)", "SQL / NoSQL", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Jupyter"]
    } },
  { eye: { de: "Ausrüstung", en: "Utility", es: "Utilidad" }, title: { de: "Enterprise-Systeme & Tools", en: "Enterprise Systems & Tools", es: "Sistemas y herramientas empresariales" },
    img: "img/v3/arsenal-tools-1200.jpg", widths: [480, 960, 1200], alt: { de: "Team mit Laptops am Tisch, von oben", en: "Team with laptops at a table, seen from above", es: "Equipo con portátiles en una mesa, visto desde arriba" },
    art: { pal: "teal", motif: "chart", mx: 400, my: 170, ms: 1.1, sunX: 400, city: true },
    tags: {
      de: ["JIRA", "Confluence", "DOORS", "SharePoint", "Microsoft 365", "Entra ID", "SAP", "HubSpot", "MS Project", "Miro"],
      en: ["JIRA", "Confluence", "DOORS", "SharePoint", "Microsoft 365", "Entra ID", "SAP", "HubSpot", "MS Project", "Miro"],
      es: ["JIRA", "Confluence", "DOORS", "SharePoint", "Microsoft 365", "Entra ID", "SAP", "HubSpot", "MS Project", "Miro"]
    } },
  { eye: { de: "Branchenwissen", en: "Industry know-how", es: "Conocimiento del sector" }, title: { de: "Fachexpertise: Automotive & ADAS", en: "Domain Expertise: Automotive & ADAS", es: "Experiencia de dominio: automoción y ADAS" }, wide: true,
    img: "img/v3/arsenal-domain-1200.jpg", widths: [480, 960, 1200], alt: { de: "Dachsensorik eines weißen Testfahrzeugs im Abendlicht: Kameras und LiDAR-Kuppel", en: "Roof sensor suite of a white test vehicle in evening light: cameras and LiDAR dome", es: "Sensores en el techo de un vehículo de pruebas blanco con luz de atardecer: cámaras y cúpula LiDAR" },
    tags: {
      de: ["Computer Vision & Objekterkennung", "Automatisiertes Fahren L2–L3", "Funktionale Sicherheit nach ISO 26262", "SOTIF", "CAN / FlexRay / Ethernet", "V-Modell"],
      en: ["Computer vision & object detection", "Automated driving L2–L3", "ISO 26262 functional safety", "SOTIF", "CAN / FlexRay / Ethernet", "V-model"],
      es: ["Visión por computador y detección de objetos", "Conducción automatizada L2–L3", "Seguridad funcional ISO 26262", "SOTIF", "CAN / FlexRay / Ethernet", "Modelo en V"]
    } }
];

/* Self-assessment, 0–10. Adjust freely.
   wheel (optional, Skill-Rad): segment = eindeutiger Schluessel, level 1–5 = Math.round(v / 2),
   from + tags = Werkzeuge aus arsenal[from].tags (Indizes, sprachneutral); beide weglassen, wenn es keine gibt.
   proof (optional) = Missionsnummern (missions[].no), die den Skill belegen; im Panel als Knopf zum Briefing.
   Das Rad zeichnet alle Stats mit wheel, in dieser Reihenfolge (6 bis 8). */
window.BM_CONTENT.stats = [
  { name: { de: "Product Ownership", en: "Product Ownership", es: "Product Ownership" }, v: 9, c: "#e77fc0",
    wheel: { segment: "product-ownership", level: 5, proof: ["05", "04"], from: 0, tags: [0, 1, 2] } },
  { name: { de: "Stakeholder-Management", en: "Stakeholder Management", es: "Gestión de stakeholders" }, v: 9, c: "#e77fc0",
    wheel: { segment: "stakeholder", level: 5, proof: ["07", "05", "04"], from: 0, tags: [3] } },
  { name: { de: "Agile Coaching / Scrum", en: "Agile Coaching / Scrum", es: "Agile Coaching / Scrum" }, v: 8.5, c: "#f39bb3",
    wheel: { segment: "agile", level: 4, proof: ["07", "05", "04"], from: 0, tags: [4, 5, 6] } },
  { name: { de: "Workflow-Automatisierung", en: "Workflow Automation", es: "Automatización de flujos" }, v: 8, c: "#f39bb3",
    wheel: { segment: "workflow", level: 4, proof: ["07"], from: 1, tags: [0, 1, 2, 3, 4, 5, 6] } },
  { name: { de: "Automotive / ADAS", en: "Automotive / ADAS", es: "Automoción / ADAS" }, v: 8.5, c: "#f7c8a0",
    wheel: { segment: "automotive", level: 4, proof: ["04", "03", "02"], from: 4, tags: [0, 1, 2, 3, 4, 5] } },
  { name: { de: "Python & Daten", en: "Python & Data", es: "Python y datos" }, v: 7, c: "#f7c8a0",
    wheel: { segment: "python", level: 4, proof: ["06", "04", "02"], from: 2, tags: [0, 1, 2, 3, 4, 5, 6] } },
  { name: { de: "Englisch · C1", en: "English · C1", es: "Inglés · C1" }, v: 8.5, c: "#d7f27a",
    wheel: { segment: "english", level: 4, proof: ["02"], note: {
      de: "Arbeitssprache in Shanghai und im Beruf. Dokumentation, Präsentationen und Kundentermine auf Englisch.",
      en: "Working language in Shanghai and on the job. Documentation, presentations and client meetings in English.",
      es: "Idioma de trabajo en Shanghái y en el día a día profesional. Documentación, presentaciones y reuniones con clientes en inglés."
    } } },
  { name: { de: "Spanisch · A2", en: "Spanish · A2", es: "Español · A2" }, v: 3, c: "#d7f27a",
    wheel: { segment: "spanish", level: 2, note: {
      de: "Gelernt in Kolumbien (Medellín, Bogotá). Alltagsgespräche, wird weiter ausgebaut.",
      en: "Learned in Colombia (Medellín, Bogotá). Everyday conversation, still being built up.",
      es: "Aprendido en Colombia (Medellín, Bogotá). Conversación cotidiana, en continuo desarrollo."
    } } }
];
