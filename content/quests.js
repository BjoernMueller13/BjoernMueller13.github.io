/* =========================================================
   Inhalte: Quests (Hobbys und Interessen)
   - window.BM_CONTENT.quests : Sektion „Quests“, eine Karte pro Hobby.
   Reine Daten, keine Funktionen. Jeder Text ist ein Objekt { de, en, es }:
   alle drei Sprachen pflegen. Bilder über das Feld img (relativ zu gta-site/).
   Fotos (optional): img (img/v3/<name>-<breite>.jpg), widths, pos, alt; ohne img zeigt die Karte die Szene art.
   window.BM_CONTENT.story : optionales Hintergrundfoto der Story-Sektion (img, widths, pos; dekorativ, ohne alt).
   Ladereihenfolge: i18n.js -> content/*.js -> v2.js (siehe README.md, „Inhalte pflegen“).
   ========================================================= */
window.BM_CONTENT = window.BM_CONTENT || {};

window.BM_CONTENT.quests = [
  { title: { de: "Padel & Beachvolleyball", en: "Padel & Beach Volleyball", es: "Pádel y vóley playa" },
    text: { de: "Mannschafts-Ballsport seit dem 11. Lebensjahr. „Wo ist der Ball?“ ist ein lebenslanger Reflex – heute auf dem Padel-Court oder im Sand.", en: "Team ball sports since age 11. “Where’s the ball?” is a lifelong reflex, these days on a padel court or in the sand.", es: "Deportes de equipo con pelota desde los 11 años. «¿Dónde está la pelota?» es un reflejo de toda la vida, hoy en la pista de pádel o en la arena." },
    tag: { de: "Aktiv", en: "Active", es: "Activo" },
    img: "img/v3/padel-pappacena-960.jpg", widths: [480, 960, 1200], pos: "60% 50%",
    alt: { de: "Hand mit orange-blauem Padel-Schläger auf dem Court", en: "Hand holding an orange and blue padel racket on the court", es: "Mano con una pala de pádel naranja y azul en la pista" },
    art: { pal: "miami", motif: "racket", mx: 400, my: 230, ms: .9, sunX: 600, city: false } },
  { title: { de: "Tauchen", en: "Scuba Diving", es: "Buceo" },
    text: { de: "Begann während der Pandemie und fühlte sich sofort zu Hause. Unter Wasser ist er ruhiger als an Land – das überrascht ihn bis heute.", en: "Started during the pandemic and felt at home right away. Underwater he is calmer than on land, which still surprises him.", es: "Empezó durante la pandemia y se sintió como en casa desde el primer momento. Bajo el agua está más tranquilo que en tierra, algo que todavía le sorprende." },
    tag: { de: "Seit 2020", en: "Since 2020", es: "Desde 2020" },
    img: "img/v3/quest-diving-960.jpg", widths: [480, 960, 1067], pos: "50% 50%",
    alt: { de: "Björn taucht neben einer Meeresschildkröte über ein Korallenriff", en: "Björn scuba diving beside a sea turtle over a coral reef", es: "Björn buceando junto a una tortuga marina sobre un arrecife de coral" },
    art: { pal: "ocean", motif: "diver", mx: 400, my: 230, ms: 1, sun: false, city: false } },
  { title: { de: "Kochen als Souvenir", en: "Cooking as a Souvenir", es: "Cocinar como recuerdo" },
    text: { de: "Orte mit nach Hause nehmen: chinesisch seit Shanghai, japanisch seit 2026, kolumbianisch und marokkanisch – im Tajine-Topf, den er aus Marokko mitgebracht hat.", en: "Bringing places home: Chinese since Shanghai, Japanese since 2026, Colombian, and Moroccan, in a tajine carried back from Morocco.", es: "Traerse los lugares a casa: cocina china desde Shanghái, japonesa desde 2026, colombiana y marroquí, en un tajín que trajo de Marruecos." },
    tag: { de: "Täglich", en: "Daily", es: "A diario" },
    img: "img/v3/quest-tajine-960.jpg", widths: [480, 960], pos: "50% 50%",
    alt: { de: "Illustration: Tajine mit Hähnchen, Oliven und Zitrone", en: "Illustration: tagine with chicken, olives and lemon", es: "Ilustración: tajín con pollo, aceitunas y limón" },
    art: { pal: "dusk", motif: "tajine", mx: 400, my: 250, ms: 1, sunX: 400, city: false } },
  { title: { de: "Kegelverein-Crew", en: "Kegelverein Crew", es: "La peña de bolos" },
    text: { de: "Gründungsmitglied und ehemaliges Vorstandsmitglied seines Kegelvereins. Führung ohne Titel – Menschen organisieren, weil es Spaß macht.", en: "Founding member and former board member of his bowling club. Leadership without a job title, organizing people because it is fun.", es: "Socio fundador y antiguo miembro de la junta de su club de bolos (Kegelverein). Liderazgo sin cargo formal: organizar a la gente porque es divertido." },
    tag: { de: "Gründungsmitglied", en: "Founding member", es: "Socio fundador" },
    img: "img/v3/quest-kegeln-1152.jpg", widths: [480, 960, 1152], pos: "50% 50%",
    alt: { de: "Kegelkugel trifft die Kegel", en: "Bowling ball hitting the pins", es: "Bola golpeando los bolos" },
    art: { pal: "neon", motif: "pins", mx: 400, my: 250, ms: 1, sunX: 620, city: true } },
  { title: { de: "Basketball & Fußball", en: "Basketball & Football", es: "Baloncesto y fútbol" },
    text: { de: "Basketball von 11 bis 18, Fußball während des Masterstudiums. Erkannte, dass Pressing im Fußball eins zu eins der Trap im Basketball entspricht.", en: "Basketball from 11 to 18, football during the master’s. Noticed that pressing in football is the basketball trap, one to one.", es: "Baloncesto de los 11 a los 18 años, fútbol durante el máster. Se dio cuenta de que el pressing en el fútbol es exactamente la trampa (trap) del baloncesto." },
    tag: { de: "Mustererkennung", en: "Pattern recognition", es: "Reconocimiento de patrones" },
    img: "img/v3/quest-basketball-864.jpg", widths: [480, 864], pos: "55% 50%",
    alt: { de: "Basketball auf einem farbigen Platz", en: "Basketball on a coloured court", es: "Balón de baloncesto en una pista de colores" },
    art: { pal: "jade", motif: "ball", mx: 400, my: 230, ms: 1, sunX: 220, city: true } },
  { title: { de: "Spanisch, Salsa & Bachata", en: "Spanish, Salsa & Bachata", es: "Español, salsa y bachata" },
    text: { de: "Die schönste Sprache der Welt, bewusst als Herausforderung gewählt. Bisher A2, angetrieben von Salsa, Bachata und Reggaeton.", en: "The most beautiful language, learned as a deliberate challenge. A2 for now, fuelled by salsa, bachata and reggaeton.", es: "El idioma más bonito, aprendido como un reto deliberado. Por ahora A2, impulsado por la salsa, la bachata y el reggaetón." },
    tag: { de: "Lernt gerade", en: "Learning", es: "Aprendiendo" },
    img: "img/v3/quest-salsa-832.jpg", widths: [480, 832], pos: "50% 40%",
    alt: { de: "Tanzpaar vor violettem Licht", en: "Dancing couple in violet light", es: "Pareja bailando con luz violeta" },
    art: { pal: "miami", motif: "chat", mx: 400, my: 230, ms: 1, sunX: 400, city: true } }
];

/* Story „Essen, Deutschland.“: Hintergrundfoto (Unsplash, Nachweis in images.js). Zeile löschen = Sektion ohne Foto. */
window.BM_CONTENT.story = { img: "img/v3/essen-nacht-fabian-s-960.jpg", widths: [480, 960, 1200], pos: "50% 62%" };
