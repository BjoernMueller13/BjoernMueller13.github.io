/* =========================================================
   Inhalte: Training (Ausbildung, Studium, Zertifikate)
   - window.BM_CONTENT.training : Sektion „Training“, eine Karte pro Eintrag.
   Reine Daten, keine Funktionen. Jeder Text ist ein Objekt { de, en, es }:
   alle drei Sprachen pflegen. Bilder über das Feld img (relativ zu gta-site/).
   Ladereihenfolge: i18n.js -> content/*.js -> v2.js (siehe README.md, „Inhalte pflegen“).
   ========================================================= */
window.BM_CONTENT = window.BM_CONTENT || {};

window.BM_CONTENT.training = [
  { title: { de: "M.Sc. Mechatronik", en: "M.Sc. Mechatronics", es: "Máster en Mecatrónica" },
    text: { de: "Hochschule Bochum. Thesis: Parkmanöver-Erkennung aus CAN-/FlexRay-Daten, verfasst parallel zur Zeit bei BMW in Shanghai.", en: "Hochschule Bochum. Thesis: parking-maneuver detection from CAN/FlexRay data, written alongside BMW in Shanghai.", es: "Hochschule Bochum. Trabajo fin de máster: detección de maniobras de aparcamiento a partir de datos CAN/FlexRay, escrito en paralelo a su etapa en BMW en Shanghái." },
    tag: "2015 – 2018", img: "img/v3/training-msc-960.jpg", widths: [480, 960], pos: "50% 50%",
    alt: { de: "Audimax in Bochum mit Plattenweg im Abendlicht", en: "Audimax building in Bochum with a paved walkway at sunset", es: "Audimax de Bochum con un paseo enlosado al atardecer" },
    art: { pal: "dusk", motif: "grad", mx: 400, my: 250, ms: .9, sunX: 600 } },
  { title: { de: "B.Eng. Mechatronik & IT", en: "B.Eng. Mechatronics & IT", es: "Grado en Mecatrónica y TI" },
    text: { de: "Hochschule Bochum, duales Studium mit Kiekert. Thesis: pneumatische Aktuierung für Dauerlauf-Prüfstände.", en: "Hochschule Bochum, cooperative degree with Kiekert. Thesis: pneumatic actuation for durability test rigs.", es: "Hochschule Bochum, grado dual con Kiekert. Trabajo fin de grado: accionamiento neumático para bancos de pruebas de durabilidad." },
    tag: "2011 – 2015", img: "img/v3/training-beng-960.jpg", widths: [480, 960], pos: "50% 50%",
    alt: { de: "Elektronikaufbau mit Messgerät", en: "Electronics setup with a multimeter", es: "Montaje electrónico con un multímetro" },
    art: { pal: "miami", motif: "grad", mx: 400, my: 250, ms: .9, sunX: 200 } },
  { title: { de: "Industriemechaniker", en: "Industrial Mechanic", es: "Mecánico industrial" },
    text: { de: "Berufsausbildung Fachrichtung Instandhaltung, Kiekert AG / IHK Düsseldorf. Hier kommt die Hands-on-Mentalität her.", en: "Vocational qualification in maintenance, Kiekert AG / IHK Düsseldorf. Where the hands-on mindset comes from.", es: "Formación profesional en mantenimiento, Kiekert AG / IHK Düsseldorf. De aquí viene su mentalidad práctica." },
    tag: "2011 – 2013", img: "img/v3/training-mechaniker-960.jpg", widths: [480, 960], pos: "50% 50%",
    alt: { de: "Werkstatthalle mit Mechanikern an einem Getriebe", en: "Workshop hall with mechanics working on a gearbox", es: "Nave de taller con mecánicos trabajando en una caja de cambios" },
    art: { pal: "jade", motif: "gear", mx: 400, my: 250, ms: .8, sunX: 600 } },
  { title: { de: "Data Science & IT-Projektmanagement", en: "Data Science & IT PM", es: "Data Science y gestión de proyectos TI" },
    text: { de: "cimdata Bildungsakademie: Python, KI, SQL/NoSQL und Scrum.", en: "cimdata Bildungsakademie: Python, AI, SQL/NoSQL and Scrum.", es: "cimdata Bildungsakademie: Python, IA, SQL/NoSQL y Scrum." },
    tag: "2024 – 2025", img: "img/v3/training-data-960.jpg", widths: [480, 960], pos: "50% 50%",
    alt: { de: "Laptop mit Diagrammen", en: "Laptop showing charts", es: "Portátil con gráficos" },
    art: { pal: "night", motif: "code", mx: 400, my: 250, ms: .9, stars: true, sunX: 200, sunR: 80 } },
  { title: { de: "Professional Scrum Master I", en: "Professional Scrum Master I", es: "Professional Scrum Master I" },
    text: { de: "Zertifizierung von Scrum.org.", en: "Scrum.org certification.", es: "Certificación de Scrum.org." },
    tag: "2024", img: "img/v3/training-scrum-960.jpg", widths: [480, 960], pos: "60% 40%",
    alt: { de: "Board mit Haftnotizen", en: "Board covered in sticky notes", es: "Tablero con notas adhesivas" },
    art: { pal: "neon", motif: "cert", mx: 400, my: 250, ms: .9, sunX: 620 } },
  { title: { de: "ISO 26262 Funktionale Sicherheit", en: "ISO 26262 Functional Safety", es: "ISO 26262 Seguridad funcional" },
    text: { de: "TÜV SÜD Akademie.", en: "TÜV SÜD Akademie.", es: "TÜV SÜD Akademie." },
    tag: "2024", img: "img/v3/training-iso-960.jpg", widths: [480, 960], pos: "50% 50%",
    alt: { de: "Schnittmodell eines Getriebes", en: "Cutaway model of a gearbox", es: "Modelo seccionado de una caja de cambios" },
    art: { pal: "teal", motif: "cert", mx: 400, my: 250, ms: .9, sunX: 200 } }
];
