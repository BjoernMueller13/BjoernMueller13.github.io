/* =========================================================
   Björn Müller – portfolio v2 · i18n + radio engine
   The radio IS the language switcher: picking a station picks
   the UI language. Stations also play a CC-BY 4.0 synthwave
   loop by Tomasz Kucza (opengameart.org/content/retro-synthwave-loops),
   credited in the footer.
   ========================================================= */
(function () {
  "use strict";

  const SUPPORTED = ["de", "en", "es"];

  const STATIONS = [
    { id: "en", freq: "98.6", name: "FLASH FM", file: "station-en",
      lang: { de: "Englisch", en: "English", es: "Inglés" } },
    { id: "de", freq: "107.9", name: "K108 ESSEN", file: "station-de",
      lang: { de: "Deutsch", en: "German", es: "Alemán" } },
    { id: "es", freq: "95.4", name: "RADIO VIAJE", file: "station-es",
      lang: { de: "Spanisch", en: "Spanish", es: "Español" } }
  ];

  /* ---------- static UI strings ---------- */
  const UI = {
    "topstrip": { de: "Mission 07 läuft gerade", en: "Mission 07 now playing", es: "Misión 07 sonando ahora" },
    "nav.hire": { de: "Kontakt", en: "Hire Me", es: "Contactar" },
    "nav.menuOpen": { de: "Menü öffnen", en: "Open menu", es: "Abrir menú" },
    "nav.menuClose": { de: "Menü schließen", en: "Close menu", es: "Cerrar menú" },
    "nav.backToTop": { de: "Björn Müller – nach oben", en: "Björn Müller – back to top", es: "Björn Müller – volver arriba" },

    /* ---------- v4: Unterseiten, Startseite, CV-Knopf ---------- */
    "cv.request": { de: "CV anfragen", en: "Request CV", es: "Solicitar CV" },
    "cv.download": { de: "CV herunterladen", en: "Download CV", es: "Descargar CV" },
    "nav.main": { de: "Hauptnavigation", en: "Main navigation", es: "Navegación principal" },
    "nav.home": { de: "Björn Müller – zur Startseite", en: "Björn Müller – home", es: "Björn Müller – inicio" },
    "menu.home": { de: "Start", en: "Home", es: "Inicio" },
    "menu.offduty": { de: "Off Duty", en: "Off Duty", es: "Tiempo libre" },
    "page.missions.title": { de: "Missionen – Björn Müller", en: "Missions – Björn Müller", es: "Misiones – Björn Müller" },
    "page.missions.lede": { de: "Sieben Stationen seit 2011, von der Werkstatt bis zur Agentic AI. Jedes Briefing zeigt Aufgaben, Ergebnisse und Werkzeuge.", en: "Seven stations since 2011, from the workshop floor to agentic AI. Each briefing shows tasks, results and tools.", es: "Siete etapas desde 2011, del taller a la IA agéntica. Cada informe muestra tareas, resultados y herramientas." },
    "page.arsenal.title": { de: "Arsenal & Training – Björn Müller", en: "Arsenal & Training – Björn Müller", es: "Arsenal y formación – Björn Müller" },
    "page.arsenal.lede": { de: "Skills, Werkzeuge, Ausbildung und Zertifikate auf einen Blick.", en: "Skills, tools, education and certifications at a glance.", es: "Habilidades, herramientas, formación y certificados de un vistazo." },
    "page.offduty.title": { de: "Off Duty – Björn Müller", en: "Off Duty – Björn Müller", es: "Tiempo libre – Björn Müller" },
    "page.offduty.lede": { de: "Was außerhalb der Arbeit zählt: Sport, Küche, Sprachen und Reisen.", en: "What counts outside of work: sports, cooking, languages and travel.", es: "Lo que cuenta fuera del trabajo: deporte, cocina, idiomas y viajes." },
    "hero.offer": { de: "Ich bringe Fachbereich, IT und KI zusammen: Agentic AI und Workflow-Automatisierung, die im Alltag wirklich läuft.", en: "I bring business, IT and AI together: agentic AI and workflow automation that actually works day to day.", es: "Uno negocio, TI e IA: IA agéntica y automatización de flujos que de verdad funcionan en el día a día." },
    "hero.ctaMissions": { de: "Missionen ansehen", en: "View missions", es: "Ver misiones" },
    "hero.kpi.aria": { de: "Kennzahlen", en: "Key figures", es: "Cifras clave" },
    "hero.kpi1.v": { de: "12 Wochen → 4 Tage", en: "12 weeks → 4 days", es: "12 semanas → 4 días" },
    "hero.kpi1.t": { de: "Codegenerierung und Integration bei CARIAD, neue Toolchain maßgeblich mit eingeführt (im Schnitt, jetzt unter 4 Tage)", en: "Code generation and integration at CARIAD, key role in introducing the new toolchain (on average, now under 4 days)", es: "Generación e integración de código en CARIAD, papel clave en la introducción de la nueva toolchain (de media, ahora menos de 4 días)" },
    "hero.kpi2.v": { de: "7 Personen", en: "7 people", es: "7 personas" },
    "hero.kpi2.t": { de: "SAFe-Team als Product Owner geführt, 4 Juniors in rund einem Jahr auf Mid-Level gebracht", en: "SAFe team led as product owner, 4 juniors brought to mid-level in about a year", es: "Equipo SAFe liderado como Product Owner, 4 júniors llevados a nivel intermedio en alrededor de un año" },
    "hero.kpi3.v": { de: "Level 2+ bis 3", en: "Level 2+ to 3", es: "Nivel 2+ a 3" },
    "hero.kpi3.t": { de: "Kamerabasierte Objekterkennung für automatisiertes Fahren verantwortet, Kunde BMW", en: "Owned camera-based object detection for automated driving, customer BMW", es: "Responsable de la detección de objetos por cámara para conducción automatizada, cliente BMW" },
    "home.allMissions": { de: "Alle 7 Missionen", en: "All 7 missions", es: "Las 7 misiones" },
    "home.pickerAria": { de: "Mission auswählen", en: "Choose a mission", es: "Elegir una misión" },
    "home.allArsenal": { de: "Ganzes Arsenal", en: "Full arsenal", es: "Arsenal completo" },
    "home.more": { de: "Mehr entdecken", en: "Explore more", es: "Descubre más" },
    "home.t1.title": { de: "Training", en: "Training", es: "Formación" },
    "home.t1.text": { de: "Vom Industriemechaniker zum M.Sc. Mechatronik, dazu PSM I, ISO 26262 und Data Science.", en: "From industrial mechanic to M.Sc. in mechatronics, plus PSM I, ISO 26262 and data science.", es: "De mecánico industrial a máster en mecatrónica, además de PSM I, ISO 26262 y data science." },
    "home.t1.cta": { de: "Ausbildung & Zertifikate", en: "Education & certifications", es: "Educación y certificaciones" },
    "home.t2.title": { de: "Off Duty", en: "Off Duty", es: "Tiempo libre" },
    "home.t2.text": { de: "Padel, Tauchen, Kochen als Souvenir und eine Weltkarte mit allen Reisen.", en: "Padel, scuba diving, cooking as a souvenir and a world map of every trip.", es: "Pádel, buceo, cocinar como recuerdo y un mapamundi con todos los viajes." },
    "home.t2.cta": { de: "Hobbys & Reisen", en: "Hobbies & travels", es: "Aficiones y viajes" },
    "mission.now": { de: "heute", en: "now", es: "hoy" },

    "menu.missions": { de: "Missionen", en: "Missions", es: "Misiones" },
    "menu.arsenal": { de: "Arsenal & Training", en: "Arsenal & Training", es: "Arsenal y formación" },
    "menu.contact": { de: "Kontakt", en: "Contact", es: "Contacto" },

    "hero.tag": { de: "Product Owner & Senior Consultant", en: "Product Owner & Senior Consultant", es: "Product Owner y Senior Consultant" },
    "hero.cta": { de: "Karrieremodus starten", en: "Start Career Mode", es: "Iniciar modo carrera" },
    "hero.poster.alt": {
      de: "Illustriertes Porträt von Björn Müller im Anzug, verschränkte Arme, vor einem Palmenstrand im Sonnenuntergang",
      en: "Illustrated portrait of Björn Müller in a suit, arms crossed, on a palm-lined beach at sunset",
      es: "Retrato ilustrado de Björn Müller con traje, brazos cruzados, en una playa con palmeras al atardecer"
    },

    "section.story": { de: "Story", en: "Story", es: "Historia" },
    "section.missions": { de: "Missionen", en: "Missions", es: "Misiones" },
    "section.arsenal": { de: "Arsenal", en: "Arsenal", es: "Arsenal" },
    "section.arsenalSub": { de: "Skills & Werkzeuge", en: "Skills & tools", es: "Habilidades y herramientas" },
    "section.quests": { de: "Sidequests", en: "Side Quests", es: "Misiones secundarias" },
    "section.questsSub": { de: "Hobbys & Crews", en: "Hobbies & crews", es: "Aficiones y equipos" },
    "section.travels": { de: "Reisen", en: "Travels", es: "Viajes" },
    "section.travelsSub": { de: "Kontinente & Länder", en: "Continents & countries", es: "Continentes y países" },
    "section.training": { de: "Training", en: "Training", es: "Formación" },
    "section.trainingSub": { de: "Ausbildung & Zertifikate", en: "Education & certifications", es: "Educación y certificaciones" },
    "section.contact": { de: "Kontakt", en: "Contact", es: "Contacto" },

    "edition.kicker": { de: "Karriere-Edition", en: "Career Edition", es: "Edición de carrera" },
    "edition.title": { de: "Karriere-\nEdition", en: "Career\nEdition", es: "Edición de\ncarrera" },
    "edition.alt": { de: "Illustriertes Nahporträt von Björn Müller", en: "Illustrated close-up portrait of Björn Müller", es: "Retrato ilustrado en primer plano de Björn Müller" },
    "edition.desc": {
      de: "Eine exklusive Sammlung von Missionen, die sich durch jedes Kapitel von Björns Karriere ziehen – vom Werkstattboden bis zur Agentic AI.",
      en: "An exclusive collection of missions threaded across every chapter of Björn’s career, from the workshop floor to agentic AI.",
      es: "Una colección exclusiva de misiones que recorre cada capítulo de la carrera de Björn, desde el taller hasta la IA agéntica."
    },

    "story.h": { de: "Essen, Deutschland.", en: "Essen, Germany.", es: "Essen, Alemania." },
    "story.p": {
      de: "Björn arbeitet seit jeher auf dem horizontalen Balken des T: Mechanik, Elektronik, Software, Menschen. Von der Werkstatt-Ausbildung bei Kiekert über die Objekterkennung für BMW bis zum Backlog bei CARIAD und zur Agentic AI bei Exxeta – er geht dorthin, wo die Arbeit wirklich gemacht wird. Wird ein einfacher Job kompliziert, gräbt er sich rein, holt das Team mit ins Boot und kommt mit einem Prozess raus, der statt durchschnittlich 12 Wochen unter 4 Tage braucht.",
      en: "Björn has always worked the horizontal bar of the T: mechanics, electronics, software, people. From a workshop apprenticeship at Kiekert to object detection for BMW, from a backlog at CARIAD to agentic AI at Exxeta, he goes where the work is actually done. When an easy job gets complicated, he digs in, brings the team with him and makes it out with a process that takes under 4 days instead of an average of 12 weeks.",
      es: "Björn siempre ha trabajado en la barra horizontal de la T: mecánica, electrónica, software, personas. Desde una formación como aprendiz en el taller de Kiekert hasta la detección de objetos para BMW, desde un backlog en CARIAD hasta la IA agéntica en Exxeta, va allí donde realmente se hace el trabajo. Cuando un encargo sencillo se complica, se involucra a fondo, se lleva al equipo con él y sale adelante con un proceso que tarda menos de 4 días en lugar de una media de 12 semanas."
    },
    "story.fact.class.k": { de: "Klasse", en: "Class", es: "Clase" },
    "story.fact.class.v": { de: "T-shaped Generalist", en: "T-shaped generalist", es: "Generalista en forma de T" },
    "story.fact.base.k": { de: "Standort", en: "Home base", es: "Base" },
    "story.fact.base.v": { de: "Essen · umzugsbereit", en: "Essen · open to relocation", es: "Essen · disponible para reubicación" },
    "story.fact.lang.k": { de: "Sprachen", en: "Languages", es: "Idiomas" },
    "story.fact.lang.v": { de: "Deutsch · Englisch C1 · Spanisch A2", en: "German · English C1 · Spanish A2", es: "Alemán · inglés C1 · español A2" },
    "story.fact.motto.k": { de: "Motto", en: "Motto", es: "Lema" },
    "story.fact.motto.v": { de: "„Geh dahin, wo die Arbeit gemacht wird.“", en: "“Go where the work is done.”", es: "«Ve allí donde se hace el trabajo.»" },

    "mission.label": { de: "Mission", en: "Mission", es: "Misión" },
    "mission.reward": { de: "BELOHNUNG", en: "REWARD", es: "RECOMPENSA" },
    "mission.briefing": { de: "Missionsbriefing", en: "Mission Briefing", es: "Informe de misión" },

    "stats.title": { de: "Spielerwerte", en: "Player Stats", es: "Estadísticas del jugador" },
    "stats.sub": { de: "Selbsteinschätzung · aktualisiert 10/2026", en: "Self-assessed · updated 10/2026", es: "Autoevaluación · actualizado 10/2026" },

    "lifeline.aria": { de: "Zeitstrahl der Missionen, älteste Station links", en: "Mission timeline, oldest station on the left", es: "Cronología de misiones, la estación más antigua a la izquierda" },

    "wheel.title": { de: "Skill-Rad", en: "Skill Wheel", es: "Rueda de habilidades" },
    "wheel.sub": { de: "1 Block = 1 Stufe · Selbsteinschätzung", en: "1 block = 1 level · self-assessed", es: "1 bloque = 1 nivel · autoevaluación" },
    "wheel.count": { de: "Skill {n} von {m}", en: "Skill {n} of {m}", es: "Habilidad {n} de {m}" },
    "wheel.short": { de: "von 5", en: "of 5", es: "de 5" },
    "wheel.proof": { de: "Im Einsatz bei", en: "Proven in", es: "Aplicado en" },
    "wheel.keys": { de: "Klick hält einen Skill fest. Tastatur: Pfeiltasten wechseln, Eingabe hält fest, Esc löst.", en: "Click to lock a skill. Keyboard: arrow keys switch, Enter locks, Esc releases.", es: "Clic para fijar una habilidad. Teclado: las flechas cambian, Intro fija, Esc suelta." },
    "wheel.level": { de: "Stufe {n} von 5", en: "Level {n} of 5", es: "Nivel {n} de 5" },
    "wheel.tools": { de: "Werkzeuge", en: "Tools", es: "Herramientas" },
    "wheel.noTools": { de: "Hier sind keine Werkzeuge hinterlegt.", en: "No tools listed here.", es: "Aquí no hay herramientas indicadas." },

    "travel.eyebrow": { de: "Menschen & Orte", en: "People & Places", es: "Gente y lugares" },
    "travel.title": { de: "Nur auf dem Planeten Erde", en: "Only on Planet Earth", es: "Solo en el planeta Tierra" },
    "travel.countries": { de: "Länder", en: "Countries", es: "Países" },
    "travel.mapTitle": { de: "Weltkarte", en: "World map", es: "Mapa mundial" },
    "travel.total": { de: "{n} Länder", en: "{n} countries", es: "{n} países" },
    "travel.mapLabel": {
      de: "Weltkarte mit {n} besuchten Ländern, nach Kontinent eingefärbt. Die Länderlisten darunter sind per Tastatur bedienbar.",
      en: "World map with {n} visited countries, colored by continent. The country lists below work with the keyboard.",
      es: "Mapa mundial con {n} países visitados, coloreados por continente. Las listas de países de abajo se manejan con el teclado."
    },
    "travel.hint": { de: "Land auf der Karte oder in der Liste wählen.", en: "Pick a country on the map or in the list.", es: "Elige un país en el mapa o en la lista." },
    "travel.twice": { de: "Länder auf zwei Kontinenten stehen in beiden Listen, zählen aber einmal.", en: "Countries on two continents appear in both lists but count once.", es: "Los países en dos continentes aparecen en ambas listas, pero cuentan una vez." },
    "travel.c.europe": { de: "Europa", en: "Europe", es: "Europa" },
    "travel.c.asia": { de: "Asien", en: "Asia", es: "Asia" },
    "travel.c.north-america": { de: "Nordamerika", en: "North America", es: "Norteamérica" },
    "travel.c.south-america": { de: "Südamerika", en: "South America", es: "Sudamérica" },
    "travel.c.africa": { de: "Afrika", en: "Africa", es: "África" },
    "travel.c.oceania": { de: "Ozeanien", en: "Oceania", es: "Oceanía" },
    "travel.desc": {
      de: "Es begann in Shanghai: die Erkenntnis, dass man es auch auf der anderen Seite der Welt schafft. Seitdem verschieben sich die Grenzen immer weiter – von Hostels in Kyoto bis zu vier Monaten in Kolumbien.",
      en: "It started in Shanghai: realizing you can make it on the other side of the world. Since then, the limits keep moving, from Kyoto hostels to four months in Colombia.",
      es: "Todo empezó en Shanghái: darse cuenta de que también se puede triunfar al otro lado del mundo. Desde entonces, los límites no dejan de moverse, desde hostales en Kioto hasta cuatro meses en Colombia."
    },

    "brief.close": { de: "Schließen", en: "Close", es: "Cerrar" },

    "foot.cta.title": { de: "Kontakt aufnehmen", en: "Get in touch", es: "Ponte en contacto" },
    "foot.cta.desc": {
      de: "Product Ownership, Workflow-Automatisierung oder Agentic AI auf deiner Roadmap? Schreib eine Nachricht und erhalte innerhalb von zwei Tagen eine Antwort.",
      en: "Product ownership, workflow automation or agentic AI on your roadmap? Send a message and get a reply within two days.",
      es: "¿Tienes product ownership, automatización de procesos o IA agéntica en tu roadmap? Envía un mensaje y recibe respuesta en dos días."
    },
    "foot.imprint": { de: "Kontakt & Rechtliches", en: "Contact & legal", es: "Contacto y aviso legal" },
    "foot.privacy": { de: "Datenschutz", en: "Privacy", es: "Privacidad" },
    "foot.credits": { de: "Bildnachweise", en: "Image credits", es: "Créditos de imagen" },
    "foot.music": { de: "Musik: KV, e s c p & YellowTree, ZiMPL (CC BY)", en: "Music: KV, e s c p & YellowTree, ZiMPL (CC BY)", es: "Música: KV, e s c p & YellowTree, ZiMPL (CC BY)" },
    "foot.rating.badge": { de: "TEAM-\nPLAYER", en: "TEAM\nPLAYER", es: "EN\nEQUIPO" },
    "foot.rating.line1": {
      de: "Agile Zeremonien, starker Kaffee, häufiges Reisen, passables Spanisch, wiederholte Nutzung von Post-its.",
      en: "Agile Ceremonies, Strong Coffee, Frequent Travel, Mild Spanish, Repeated Use of Post-its.",
      es: "Ceremonias ágiles, café cargado, viajes frecuentes, español aceptable, uso recurrente de notas adhesivas."
    },
    "foot.rating.line2": { de: "Vor-Ort- und Remote-Missionen.", en: "In-Office and Remote Missions.", es: "Misiones presenciales y en remoto." },
    "foot.linkedin": { de: "LinkedIn", en: "LinkedIn", es: "LinkedIn" },
    "foot.xing": { de: "Xing", en: "Xing", es: "Xing" },
    "foot.email": { de: "E-Mail", en: "E-Mail", es: "Correo electrónico" },

    "radio.toggle": { de: "Radio öffnen", en: "Open radio", es: "Abrir radio" },
    "radio.play": { de: "Abspielen", en: "Play", es: "Reproducir" },
    "radio.pause": { de: "Pause", en: "Pause", es: "Pausa" },
    "radio.volume": { de: "Lautstärke", en: "Volume", es: "Volumen" },
    "radio.onAir": { de: "ON AIR", en: "ON AIR", es: "AL AIRE" },
    "radio.hint": { de: "Sender wählen = Sprache wechseln", en: "Pick a station to change language", es: "Elige una emisora para cambiar el idioma" },

    "skip.link": { de: "Zum Inhalt springen", en: "Skip to content", es: "Saltar al contenido" },
    "hero.ariaLabel": { de: "Einführung", en: "Intro", es: "Introducción" },
    "a11y.langChanged": { de: "Sprache geändert zu", en: "Language changed to", es: "Idioma cambiado a" },
    "footer.gtaPremise": {
      de: "Diese Portfolio-Website ist im visuellen Stil von Grand Theft Auto VI gestaltet – ein eigenes Design-Experiment, ohne Verbindung zu Rockstar Games.",
      en: "This portfolio website is designed in the visual style of Grand Theft Auto VI – an independent design experiment, not affiliated with Rockstar Games.",
      es: "Este sitio de portafolio está diseñado con el estilo visual de Grand Theft Auto VI – un experimento de diseño independiente, sin afiliación con Rockstar Games."
    },

    /* ---------- rechtliches.html (Kontakt, Datenschutz, Bildnachweise, Lizenzen) ----------
       Deutsch ist die maßgebliche Fassung; EN/ES sind Übersetzungen. Nur Klartext
       (applyStaticI18n escaped HTML), Links stehen als eigene Elemente in der Seite. */
    "legal.pageTitle": { de: "Kontakt & Rechtliches – Björn Müller", en: "Contact & legal – Björn Müller", es: "Contacto y aviso legal – Björn Müller" },
    "legal.back": { de: "Zur Startseite", en: "Back to home", es: "Volver al inicio" },
    "legal.eyebrow": { de: "Rechtliches", en: "Legal", es: "Aviso legal" },
    "legal.h1": { de: "Kontakt & Rechtliches", en: "Contact & legal", es: "Contacto y aviso legal" },
    "legal.langNote": {
      de: "Maßgeblich ist die deutsche Fassung dieser Seite. Die englische und die spanische Fassung sind Übersetzungen; bei Abweichungen gilt die deutsche Fassung.",
      en: "The German version of this page is the authoritative one. The English and Spanish versions are translations; in case of any discrepancy the German version prevails.",
      es: "La versión alemana de esta página es la vinculante. Las versiones en inglés y español son traducciones; en caso de discrepancia prevalece la versión alemana."
    },
    "legal.toc": { de: "Auf dieser Seite", en: "On this page", es: "En esta página" },

    "legal.contact.h": { de: "Kontakt", en: "Contact", es: "Contacto" },
    "legal.contact.resp": { de: "Verantwortlich für diese Website", en: "Responsible for this website", es: "Responsable de este sitio web" },
    "legal.contact.email": { de: "E-Mail", en: "Email", es: "Correo electrónico" },
    "legal.contact.p1": {
      de: "Diese Website ist ein privates Bewerbungsportfolio. Sie enthält kein kommerzielles Angebot: Es werden weder Waren noch Dienstleistungen verkauft und keine Werbung gezeigt.",
      en: "This website is a private job-application portfolio. It contains no commercial offer: no goods or services are sold and no advertising is shown.",
      es: "Este sitio web es un portafolio privado para candidaturas. No contiene ninguna oferta comercial: no se venden bienes ni servicios y no se muestra publicidad."
    },
    "legal.contact.p2": {
      de: "Der Kontakt erfolgt ausschließlich per E-Mail. Eine Postanschrift oder Telefonnummer wird auf dieser Seite nicht angegeben.",
      en: "Contact is by email only. No postal address or telephone number is given on this site.",
      es: "El contacto se realiza únicamente por correo electrónico. En este sitio no se indica dirección postal ni número de teléfono."
    },

    "legal.priv.h": { de: "Datenschutz", en: "Privacy", es: "Privacidad" },
    "legal.priv.intro": {
      de: "Hier steht kurz, welche Daten beim Besuch dieser Website verarbeitet werden. Die Seite kommt ohne Cookies, Tracking und externe Dienste aus.",
      en: "This section briefly explains which data is processed when you visit this website. The site works without cookies, tracking or external services.",
      es: "Aquí se explica brevemente qué datos se tratan al visitar este sitio web. El sitio funciona sin cookies, sin seguimiento y sin servicios externos."
    },
    "legal.priv.s1.h": { de: "1. Verantwortlicher", en: "1. Controller", es: "1. Responsable del tratamiento" },
    "legal.priv.s1.p": {
      de: "Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) ist Björn Müller, erreichbar per E-Mail unter der oben genannten Adresse.",
      en: "The controller within the meaning of the General Data Protection Regulation (GDPR) is Björn Müller, reachable by email at the address given above.",
      es: "El responsable en el sentido del Reglamento General de Protección de Datos (RGPD) es Björn Müller, localizable por correo electrónico en la dirección indicada arriba."
    },
    "legal.priv.s2.h": { de: "2. Hosting bei GitHub Pages", en: "2. Hosting on GitHub Pages", es: "2. Alojamiento en GitHub Pages" },
    "legal.priv.s2.p1": {
      de: "Diese Website wird über GitHub Pages ausgeliefert (GitHub Inc., USA). Beim Aufruf verarbeitet der Hoster technisch notwendige Server-Logdaten: IP-Adresse, Zeitpunkt des Abrufs, abgerufene Datei und User-Agent des Browsers.",
      en: "This website is served via GitHub Pages (GitHub Inc., USA). When you visit it, the host processes technically necessary server log data: IP address, time of the request, the file requested and the browser’s user agent.",
      es: "Este sitio web se sirve a través de GitHub Pages (GitHub Inc., EE. UU.). Al acceder, el proveedor de alojamiento trata los datos de registro del servidor técnicamente necesarios: dirección IP, hora de la solicitud, archivo solicitado y agente de usuario del navegador."
    },
    "legal.priv.s2.p2": {
      de: "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren und stabilen Betrieb der Website). Da der Anbieter seinen Sitz in den USA hat, kann eine Übermittlung in die USA stattfinden. Näheres steht in der Datenschutzerklärung von GitHub:",
      en: "The legal basis is Art. 6(1)(f) GDPR (legitimate interest in the secure and stable operation of the website). Because the provider is based in the USA, data may be transferred to the USA. Further details are in GitHub’s privacy statement:",
      es: "La base jurídica es el art. 6.1.f del RGPD (interés legítimo en el funcionamiento seguro y estable del sitio web). Como el proveedor tiene su sede en EE. UU., puede producirse una transferencia de datos a EE. UU. Encontrarás más información en la declaración de privacidad de GitHub:"
    },
    "legal.priv.s2.link": { de: "GitHub: Allgemeine Datenschutzerklärung", en: "GitHub: General Privacy Statement", es: "GitHub: Declaración general de privacidad" },
    "legal.priv.s3.h": { de: "3. Keine Cookies, kein Tracking", en: "3. No cookies, no tracking", es: "3. Sin cookies, sin seguimiento" },
    "legal.priv.s3.p": {
      de: "Diese Website setzt keine Cookies, verwendet keine Tracking- oder Analyse-Tools und bindet beim Seitenaufruf keine externen Dienste ein. Die Schriften liegen lokal auf dem Server; es werden keine Schriften von Google oder anderen Anbietern nachgeladen.",
      en: "This website sets no cookies, uses no tracking or analytics tools and loads no external services when the page is opened. The fonts are stored locally on the server; no fonts are fetched from Google or any other provider.",
      es: "Este sitio web no instala cookies, no utiliza herramientas de seguimiento ni de análisis y no carga servicios externos al abrir la página. Las fuentes están almacenadas localmente en el servidor; no se descargan fuentes de Google ni de otros proveedores."
    },
    "legal.priv.s4.h": { de: "4. Lokale Einstellungen im Browser", en: "4. Local settings in your browser", es: "4. Ajustes locales en el navegador" },
    "legal.priv.s4.p1": {
      de: "Die Seite speichert drei Einstellungen im lokalen Speicher (localStorage) Ihres Browsers:",
      en: "The site stores three settings in your browser’s local storage (localStorage):",
      es: "El sitio guarda tres ajustes en el almacenamiento local (localStorage) de tu navegador:"
    },
    "legal.priv.s4.lang": { de: "gewählte Sprache", en: "selected language", es: "idioma elegido" },
    "legal.priv.s4.vol": { de: "Lautstärke des Radios", en: "radio volume", es: "volumen de la radio" },
    "legal.priv.s4.seen": { de: "Merker, dass der Radio-Hinweis schon gezeigt wurde", en: "flag that the radio hint has already been shown", es: "marca de que la indicación de la radio ya se mostró" },
    "legal.priv.s4.p2": {
      de: "Diese Werte sind technisch notwendig, damit die Seite Ihre Auswahl behält. Sie bleiben ausschließlich in Ihrem Browser, werden an keinen Server übertragen und lassen sich jederzeit über die Browser-Einstellungen löschen.",
      en: "These values are technically necessary so that the site remembers your choices. They stay in your browser only, are not sent to any server and can be deleted at any time in your browser settings.",
      es: "Estos valores son técnicamente necesarios para que el sitio recuerde tus elecciones. Permanecen únicamente en tu navegador, no se envían a ningún servidor y puedes borrarlos en cualquier momento desde los ajustes del navegador."
    },
    "legal.priv.s5.h": { de: "5. Kontakt per E-Mail", en: "5. Contact by email", es: "5. Contacto por correo electrónico" },
    "legal.priv.s5.p": {
      de: "Wenn Sie mir eine E-Mail schreiben, verarbeite ich Ihre Angaben (Absender und Inhalt der Nachricht) nur, um Ihre Anfrage zu beantworten, und lösche sie, sobald sie dafür nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO, bei Anfragen im Zusammenhang mit einer Bewerbung oder Beauftragung Art. 6 Abs. 1 lit. b DSGVO. Die E-Mail-Adresse wird bei Google (Gmail) geführt; Nachrichten laufen daher über deren Server. Auf der Seite selbst gibt es kein Kontaktformular.",
      en: "If you write to me by email, I process your details (sender and content of the message) only to answer your enquiry, and delete them once they are no longer needed for that purpose and no statutory retention duties apply. The legal basis is Art. 6(1)(f) GDPR, or Art. 6(1)(b) GDPR for enquiries related to an application or an engagement. The email address is hosted by Google (Gmail), so messages pass through its servers. The site itself has no contact form.",
      es: "Si me escribes un correo electrónico, trato tus datos (remitente y contenido del mensaje) únicamente para responder a tu consulta y los elimino cuando ya no sean necesarios para ello y no exista ninguna obligación legal de conservación. La base jurídica es el art. 6.1.f del RGPD y, para consultas relacionadas con una candidatura o un encargo, el art. 6.1.b del RGPD. La dirección de correo está alojada en Google (Gmail), por lo que los mensajes pasan por sus servidores. El sitio no tiene formulario de contacto."
    },
    "legal.priv.s6.h": { de: "6. Externe Links", en: "6. External links", es: "6. Enlaces externos" },
    "legal.priv.s6.p": {
      de: "Die Seite verlinkt auf meine Profile bei LinkedIn und Xing. Dabei werden keine Plugins eingebunden: Erst wenn Sie einen Link anklicken, verlassen Sie diese Website. Für die Datenverarbeitung dort gelten die Datenschutzregeln des jeweiligen Anbieters.",
      en: "The site links to my profiles on LinkedIn and Xing. No plugins are embedded: you only leave this website once you click a link. The privacy rules of the respective provider apply to any data processing there.",
      es: "El sitio enlaza con mis perfiles de LinkedIn y Xing. No se incorporan plugins: solo abandonas este sitio cuando haces clic en un enlace. Para el tratamiento de datos allí se aplican las normas de privacidad de cada proveedor."
    },
    "legal.priv.s7.h": { de: "7. Ihre Rechte", en: "7. Your rights", es: "7. Tus derechos" },
    "legal.priv.s7.p": {
      de: "Sie haben das Recht auf Auskunft über die zu Ihrer Person verarbeiteten Daten, auf Berichtigung, Löschung und Einschränkung der Verarbeitung sowie auf Widerspruch gegen die Verarbeitung. Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren. Wenden Sie sich für Ihre Anliegen formlos per E-Mail an die oben genannte Adresse.",
      en: "You have the right to access the data processed about you, to have it rectified, erased or restricted, and to object to its processing. You may also lodge a complaint with a data protection supervisory authority. For any request, simply write to the email address given above.",
      es: "Tienes derecho a acceder a los datos que se traten sobre ti, a su rectificación, supresión y limitación, así como a oponerte al tratamiento. También puedes presentar una reclamación ante una autoridad de control de protección de datos. Para cualquier solicitud, escribe sin formalidades a la dirección de correo indicada arriba."
    },
    "legal.priv.stand": { de: "Stand: 15. November 2026", en: "Last updated: 15 November 2026", es: "Última actualización: 15 de noviembre de 2026" },

    "legal.img.h": { de: "Bildnachweise", en: "Image credits", es: "Créditos de imagen" },
    "legal.img.intro": {
      de: "Die folgenden Bilder stammen von Wikimedia Commons und stehen unter freien Lizenzen. Urheber, Lizenz, Quelle und Änderungen sind jeweils angegeben.",
      en: "The following images come from Wikimedia Commons and are available under free licences. Author, licence, source and changes are given for each.",
      es: "Las siguientes imágenes proceden de Wikimedia Commons y están disponibles bajo licencias libres. Se indican autor, licencia, fuente y cambios de cada una."
    },
    "legal.img.empty": { de: "Derzeit sind keine Bilder von Fremdquellen aufgeführt.", en: "No images from third-party sources are listed at the moment.", es: "Actualmente no se muestra ninguna imagen de fuentes de terceros." },
    "legal.img.unchanged": { de: "unverändert", en: "unchanged", es: "sin cambios" },
    "legal.img.own": {
      de: "Alle übrigen Bilder dieser Seite sind eigene Fotos und Grafiken oder KI-Stilisierungen (Gemini) eigener Fotos von Björn Müller.",
      en: "All other images on this site are Björn Müller’s own photos and graphics, or AI stylisations (Gemini) of his own photos.",
      es: "Todas las demás imágenes de este sitio son fotos y gráficos propios de Björn Müller o estilizaciones con IA (Gemini) de sus propias fotos."
    },
    "legal.lbl.author": { de: "Urheber", en: "Author", es: "Autoría" },
    "legal.lbl.license": { de: "Lizenz", en: "Licence", es: "Licencia" },
    "legal.lbl.source": { de: "Quelle", en: "Source", es: "Fuente" },
    "legal.lbl.changes": { de: "Änderungen", en: "Changes", es: "Cambios" },
    "legal.lbl.use": { de: "Verwendung", en: "Use", es: "Uso" },
    "legal.src.commons": { de: "Wikimedia Commons", en: "Wikimedia Commons", es: "Wikimedia Commons" },

    "legal.lic.h": { de: "Lizenzen", en: "Licences", es: "Licencias" },
    "legal.lic.music.h": { de: "Musik", en: "Music", es: "Música" },
    "legal.lic.music.changes": {
      de: "Lautheit angepasst, Ein-/Ausblendung, als MP3/OGG kodiert; beim Senderwechsel wird überblendet",
      en: "loudness adjusted, fade-in/fade-out, encoded as MP3/OGG; tracks are cross-faded when switching station",
      es: "volumen ajustado, fundido de entrada/salida, codificado como MP3/OGG; las pistas se mezclan al cambiar de emisora"
    },
    "legal.lic.fonts.h": { de: "Schriften", en: "Fonts", es: "Fuentes" },
    "legal.lic.fig.use": { de: "von dieser Website selbst ausgeliefert (lokal)", en: "served locally by this website", es: "servidas localmente por este sitio web" },
    "legal.lic.arch.use": { de: "nur als Bild (großes „BM“-Logo)", en: "as an image only (large “BM” logo)", es: "solo como imagen (logotipo grande «BM»)" },
    "legal.lic.price.use": {
      de: "nur als feststehendes Logo-Bild (Namenszug), laut Typodermic Desktop EULA; die Schriftdatei ist nicht Teil dieser Website",
      en: "only as a fixed logo image (name lettering) under the Typodermic Desktop EULA; the font file is not part of this website",
      es: "solo como imagen fija de logotipo (nombre), conforme al EULA de escritorio de Typodermic; el archivo de la fuente no forma parte de este sitio web"
    },
    "legal.lic.price.lic": { de: "Typodermic Desktop EULA", en: "Typodermic Desktop EULA", es: "EULA de escritorio de Typodermic" }
  };

  /* Speicher kann gesperrt sein (Browser-Einstellung): dann ohne gemerkte Werte weiter, statt abzubrechen */
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* nicht gemerkt */ } }
  };

  /* ---------- language state ---------- */
  function detectDefault() {
    const saved = store.get("bm-lang");
    if (saved && SUPPORTED.includes(saved)) return saved;
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return SUPPORTED.includes(nav) ? nav : "en";
  }
  let current = detectDefault();

  function t(key) {
    const row = UI[key];
    if (!row) return key;
    return row[current] || row.en || key;
  }
  function tr(field) {
    if (field == null) return "";
    if (typeof field === "string") return field;
    return field[current] || field.en || "";
  }

  function escapeHtml(s) {
    return s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  }

  function applyStaticI18n(root) {
    (root || document).querySelectorAll("[data-i18n]").forEach(el => {
      el.innerHTML = escapeHtml(t(el.dataset.i18n)).replace(/\n/g, "<br>");
    });
    (root || document).querySelectorAll("[data-i18n-aria]").forEach(el => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
    (root || document).querySelectorAll("[data-i18n-alt]").forEach(el => {
      el.setAttribute("alt", t(el.dataset.i18nAlt));
    });
  }

  function setLang(code, opts) {
    opts = opts || {};
    if (!SUPPORTED.includes(code)) return;
    const changed = code !== current;
    current = code;
    store.set("bm-lang", code);
    document.documentElement.lang = code;
    applyStaticI18n(document);
    if (changed || opts.force) {
      window.dispatchEvent(new CustomEvent("bm:langchange", { detail: { lang: code } }));
      const announce = document.getElementById("langAnnounce");
      if (announce) {
        const station = STATIONS.find(s => s.id === code);
        announce.textContent = t("a11y.langChanged") + ": " + (station ? station.lang[code] : code);
      }
    }
    Radio.onLangSet(code, opts.userGesture);
  }

  /* ---------- radio engine ---------- */
  const Radio = (function () {
    const els = {};
    let playing = false;
    const savedVol = parseFloat(store.get("bm-vol"));
    let volume = savedVol >= 0 && savedVol <= 1 ? savedVol : 0.55;
    let activeAudio = null;

    function audioFor(id) {
      if (!els[id]) {
        const a = new Audio();
        a.loop = true;
        a.preload = "none";
        a.volume = 0;
        const base = "audio/" + STATIONS.find(s => s.id === id).file;
        const srcOgg = document.createElement("source"); srcOgg.src = base + ".ogg"; srcOgg.type = "audio/ogg";
        const srcMp3 = document.createElement("source"); srcMp3.src = base + ".mp3"; srcMp3.type = "audio/mpeg";
        a.appendChild(srcOgg); a.appendChild(srcMp3);
        els[id] = a;
      }
      return els[id];
    }

    // Each <audio> tracks its own pending fade (as a property on the element)
    // so fading the outgoing and incoming station in and out at the same
    // time doesn't let one call's rAF loop cancel the other's.
    function fade(audio, to, ms, onDone) {
      if (audio._fadeRaf) cancelAnimationFrame(audio._fadeRaf);
      const from = audio.volume, start = performance.now();
      if (ms <= 0) { audio.volume = to; audio._fadeRaf = null; if (onDone) onDone(); return; }
      function step(now) {
        // clamp both ends: a rAF timestamp can land fractionally before
        // `start` (seen under headless/virtual-time clocks), which would
        // otherwise send volume negative and throw IndexSizeError
        const p = Math.max(0, Math.min(1, (now - start) / ms));
        audio.volume = from + (to - from) * p;
        if (p < 1) { audio._fadeRaf = requestAnimationFrame(step); }
        else { audio._fadeRaf = null; if (onDone) onDone(); }
      }
      audio._fadeRaf = requestAnimationFrame(step);
    }

    function stationMeta(id) { return STATIONS.find(s => s.id === id); }

    function play(id) {
      const next = audioFor(id);
      if (playing && activeAudio === next) return; // already the active station
      const prev = activeAudio;
      next.volume = 0;
      const p = next.play();
      if (p && p.catch) p.catch(() => { playing = false; renderUI(); });
      fade(next, volume, 280);
      if (prev && prev !== next) fade(prev, 0, 280, () => prev.pause());
      activeAudio = next;
      playing = true;
      renderUI();
    }
    function pause() {
      if (activeAudio) fade(activeAudio, 0, 220, () => activeAudio && activeAudio.pause());
      playing = false;
      renderUI();
    }
    function setVolume(v) {
      volume = Math.max(0, Math.min(1, v));
      store.set("bm-vol", String(volume));
      if (activeAudio && playing) activeAudio.volume = volume;
      renderUI();
    }

    function onLangSet(id, userGesture) {
      if (playing) {
        play(id); // crossfade to the new station's track
      } else if (userGesture) {
        play(id); // tapping a station row starts the radio
      } else {
        renderUI(); // page-load / silent default: just reflect selection
      }
    }

    /* ---- widget DOM ---- */
    let panelOpen = false;
    function build() {
      const wrap = document.createElement("div");
      wrap.className = "radio";
      if (!store.get("bm-radio-seen")) wrap.classList.add("radio--hint");
      wrap.innerHTML = `
        <button class="radio__dial" type="button" aria-haspopup="true" aria-expanded="false">
          <span class="radio__eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          <span class="radio__freq"></span>
          <span class="radio__name"></span>
        </button>
        <div class="radio__panel">
          <p class="radio__hint" data-i18n="radio.hint"></p>
          <ul class="radio__stations"></ul>
          <div class="radio__transport">
            <button class="radio__play" type="button"></button>
            <input class="radio__vol" type="range" min="0" max="1" step="0.01" aria-label="">
          </div>
        </div>`;
      document.body.appendChild(wrap);

      wrap.querySelector(".radio__stations").innerHTML = STATIONS.map(s => `
        <li><button class="radio__station" type="button" data-id="${s.id}">
          <span class="radio__station-freq">${s.freq}</span>
          <span class="radio__station-txt"><b>${s.name}</b><small data-lang="${s.id}"></small></span>
          <span class="radio__onair" data-i18n="radio.onAir"></span>
        </button></li>`).join("");

      const dial = wrap.querySelector(".radio__dial");
      const panel = wrap.querySelector(".radio__panel");
      dial.addEventListener("click", () => {
        panelOpen = !panelOpen;
        panel.classList.toggle("is-open", panelOpen);
        dial.setAttribute("aria-expanded", String(panelOpen));
        if (wrap.classList.contains("radio--hint")) {
          wrap.classList.remove("radio--hint");
          store.set("bm-radio-seen", "1");
        }
      });
      document.addEventListener("click", e => {
        if (panelOpen && !wrap.contains(e.target)) { panelOpen = false; panel.classList.remove("is-open"); dial.setAttribute("aria-expanded", "false"); }
      });
      document.addEventListener("keydown", e => {
        if (e.key === "Escape" && panelOpen) { panelOpen = false; panel.classList.remove("is-open"); dial.setAttribute("aria-expanded", "false"); dial.focus(); }
      });

      wrap.querySelectorAll(".radio__station").forEach(btn => {
        btn.addEventListener("click", () => setLang(btn.dataset.id, { userGesture: true }));
      });
      const playBtn = wrap.querySelector(".radio__play");
      playBtn.addEventListener("click", () => {
        if (playing) pause(); else play(current);
      });
      const vol = wrap.querySelector(".radio__vol");
      vol.value = String(volume);
      vol.addEventListener("input", () => setVolume(Number(vol.value)));

      els.wrap = wrap;
      return wrap;
    }

    function renderUI() {
      const wrap = els.wrap || build();
      const meta = stationMeta(current);
      wrap.querySelector(".radio__freq").textContent = meta.freq;
      wrap.querySelector(".radio__name").textContent = meta.name;
      wrap.classList.toggle("is-playing", playing);
      wrap.querySelectorAll(".radio__station").forEach(btn => {
        btn.classList.toggle("is-active", btn.dataset.id === current);
        btn.setAttribute("aria-pressed", String(btn.dataset.id === current));
      });
      wrap.querySelectorAll("[data-lang]").forEach(el => { el.textContent = tr(stationMeta(el.dataset.lang).lang); });
      const playBtn = wrap.querySelector(".radio__play");
      playBtn.textContent = playing ? "⏸" : "▶";
      playBtn.setAttribute("aria-label", t(playing ? "radio.pause" : "radio.play"));
      wrap.querySelector(".radio__dial").setAttribute("aria-label", t("radio.toggle") + " – " + meta.name);
      wrap.querySelector(".radio__vol").setAttribute("aria-label", t("radio.volume"));
      applyStaticI18n(wrap);
    }

    return { onLangSet, renderUI, play, pause };
  })();

  /* ---------- boot ---------- */
  window.BM_I18N = { t, tr, getLang: () => current, setLang, SUPPORTED, STATIONS };
  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.lang = current;
    applyStaticI18n(document);
    Radio.renderUI();
  });
})();
