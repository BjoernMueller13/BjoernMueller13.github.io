/* =========================================================
   Inhalte: Reisen (Länder)
   - window.BM_CONTENT.travel.countries : besuchte Länder, Quelle für Weltkarte, Länderlisten und die Gesamtzahl.
     Felder: iso2, name {de,en,es}, continent, alsoIn (optional, zweiter Kontinent, z. B. Türkei),
     years (Liste, leer erlaubt), places (optional, wird noch nicht angezeigt), note {de,en,es} (optional).
     continent/alsoIn: europe, asia, north-america, south-america, africa, oceania.
   Die Kontinentlisten und die Gesamtzahl werden beim Start aus countries berechnet (v2.js), nichts ist hartkodiert.
   Reine Daten, keine Funktionen. Jeder Text ist ein Objekt { de, en, es }: alle drei Sprachen pflegen.
   Ladereihenfolge: i18n.js -> content/*.js -> v2.js (siehe README.md, „Inhalte pflegen“).
   ========================================================= */
window.BM_CONTENT = window.BM_CONTENT || {};

window.BM_CONTENT.travel = {
  /* Reise-Banner: Foto (Osaka, Unsplash). Ohne banner zeigt es die gezeichnete Szene. alt weglassen = dekorativ. */
  banner: { img: "img/v3/osaka-shinsekai-mccullough-960.jpg", widths: [480, 960, 1200], pos: "50% 38%", posM: "62% 50%" },
  countries: [
    { iso2: "DE", name: { de: "Deutschland", en: "Germany", es: "Alemania" }, continent: "europe", years: [],
      places: [{ name: { de: "Essen", en: "Essen", es: "Essen" }, kind: "lived" }, { name: { de: "München", en: "Munich", es: "Múnich" }, kind: "lived" }, { name: { de: "Bochum", en: "Bochum", es: "Bochum" }, kind: "lived" }] },
    { iso2: "ES", name: { de: "Spanien", en: "Spain", es: "España" }, continent: "europe", years: [] },
    { iso2: "PT", name: { de: "Portugal", en: "Portugal", es: "Portugal" }, continent: "europe", years: [] },
    { iso2: "IT", name: { de: "Italien", en: "Italy", es: "Italia" }, continent: "europe", years: [] },
    { iso2: "GR", name: { de: "Griechenland", en: "Greece", es: "Grecia" }, continent: "europe", years: [] },
    { iso2: "MT", name: { de: "Malta", en: "Malta", es: "Malta" }, continent: "europe", years: [] },
    { iso2: "FR", name: { de: "Frankreich", en: "France", es: "Francia" }, continent: "europe", years: [] },
    { iso2: "GB", name: { de: "Vereinigtes Königreich", en: "United Kingdom", es: "Reino Unido" }, continent: "europe", years: [] },
    { iso2: "IE", name: { de: "Irland", en: "Ireland", es: "Irlanda" }, continent: "europe", years: [] },
    { iso2: "AT", name: { de: "Österreich", en: "Austria", es: "Austria" }, continent: "europe", years: [] },
    { iso2: "HU", name: { de: "Ungarn", en: "Hungary", es: "Hungría" }, continent: "europe", years: [] },
    { iso2: "PL", name: { de: "Polen", en: "Poland", es: "Polonia" }, continent: "europe", years: [] },
    { iso2: "CZ", name: { de: "Tschechien", en: "Czechia", es: "Chequia" }, continent: "europe", years: [] },
    { iso2: "SK", name: { de: "Slowakei", en: "Slovakia", es: "Eslovaquia" }, continent: "europe", years: [] },
    { iso2: "HR", name: { de: "Kroatien", en: "Croatia", es: "Croacia" }, continent: "europe", years: [] },
    { iso2: "RS", name: { de: "Serbien", en: "Serbia", es: "Serbia" }, continent: "europe", years: [] },
    { iso2: "RO", name: { de: "Rumänien", en: "Romania", es: "Rumanía" }, continent: "europe", years: [] },
    { iso2: "TR", name: { de: "Türkei", en: "Turkey", es: "Turquía" }, continent: "europe", alsoIn: "asia", years: [] },
    { iso2: "BE", name: { de: "Belgien", en: "Belgium", es: "Bélgica" }, continent: "europe", years: [2017],
      places: [{ name: { de: "Mechelen", en: "Mechelen", es: "Mechelen" }, kind: "visited" }] },
    { iso2: "NL", name: { de: "Niederlande", en: "Netherlands", es: "Países Bajos" }, continent: "europe", years: [2017],
      places: [{ name: { de: "Delft", en: "Delft", es: "Delft" }, kind: "visited" }] },
    { iso2: "JP", name: { de: "Japan", en: "Japan", es: "Japón" }, continent: "asia", years: [2026] },
    { iso2: "KR", name: { de: "Südkorea", en: "South Korea", es: "Corea del Sur" }, continent: "asia", years: [] },
    { iso2: "CN", name: { de: "China", en: "China", es: "China" }, continent: "asia", years: [2017, 2018],
      places: [{ name: { de: "Shanghai", en: "Shanghai", es: "Shanghái" }, kind: "lived" }, { name: { de: "Peking", en: "Beijing", es: "Pekín" }, kind: "visited" }, { name: { de: "Shenyang", en: "Shenyang", es: "Shenyang" }, kind: "visited" }, { name: { de: "Zhangjiajie (Avatar-Berge)", en: "Zhangjiajie (Avatar Mountains)", es: "Zhangjiajie (Montañas Avatar)" }, kind: "visited" }] },
    { iso2: "HK", name: { de: "Hongkong", en: "Hong Kong", es: "Hong Kong" }, continent: "asia", years: [] },
    { iso2: "VN", name: { de: "Vietnam", en: "Vietnam", es: "Vietnam" }, continent: "asia", years: [] },
    { iso2: "TH", name: { de: "Thailand", en: "Thailand", es: "Tailandia" }, continent: "asia", years: [] },
    { iso2: "MY", name: { de: "Malaysia", en: "Malaysia", es: "Malasia" }, continent: "asia", years: [] },
    { iso2: "PH", name: { de: "Philippinen", en: "Philippines", es: "Filipinas" }, continent: "asia", years: [] },
    { iso2: "IL", name: { de: "Israel", en: "Israel", es: "Israel" }, continent: "asia", years: [] },
    { iso2: "CO", name: { de: "Kolumbien", en: "Colombia", es: "Colombia" }, continent: "south-america", years: [2024],
      places: [{ name: { de: "Medellín", en: "Medellín", es: "Medellín" }, kind: "lived" }, { name: { de: "Bogotá", en: "Bogotá", es: "Bogotá" }, kind: "lived" }],
      note: { de: "4 Monate", en: "4 months", es: "4 meses" } },
    { iso2: "PE", name: { de: "Peru", en: "Peru", es: "Perú" }, continent: "south-america", years: [2024] },
    { iso2: "US", name: { de: "USA", en: "United States", es: "Estados Unidos" }, continent: "north-america", years: [2024] },
    { iso2: "MX", name: { de: "Mexiko", en: "Mexico", es: "México" }, continent: "north-america", years: [] },
    { iso2: "CU", name: { de: "Kuba", en: "Cuba", es: "Cuba" }, continent: "north-america", years: [2024] },
    { iso2: "GT", name: { de: "Guatemala", en: "Guatemala", es: "Guatemala" }, continent: "north-america", years: [2023] },
    { iso2: "JM", name: { de: "Jamaika", en: "Jamaica", es: "Jamaica" }, continent: "north-america", years: [2024] },
    { iso2: "PR", name: { de: "Puerto Rico", en: "Puerto Rico", es: "Puerto Rico" }, continent: "north-america", years: [2024] },
    { iso2: "MA", name: { de: "Marokko", en: "Morocco", es: "Marruecos" }, continent: "africa", years: [2022] },
    { iso2: "EG", name: { de: "Ägypten", en: "Egypt", es: "Egipto" }, continent: "africa", years: [2019] }
  ]
};
