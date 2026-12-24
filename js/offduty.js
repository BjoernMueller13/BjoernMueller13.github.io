/* js/offduty.js: Freizeit: renderQuests, Weltkarte (renderTravelMap), renderTravel.
   Aus v2.js aufgeteilt (Paket F1). Klassisches Skript, kein Modul. Ladereihenfolge siehe index-v2.html. */
function renderQuests(instant) { if (!$("#quests") || !QUESTS) return; mount($("#quests"), QUESTS.map((q, i) => card(q, i < 3)).join(""), instant); }

/* ---------- weltkarte (C5b): Quelle travel.countries + worldmap (SVG-Zeichenkette) ----------
   Gesamtzahl und Kontinentlisten werden hier berechnet. hot = Hover/Fokus, pin = Klick/Tipp.
   Der Weg per Tastatur sind die Länder-Chips (.tchip) in #continents, die Karte selbst ist role="img". */
const TRAVEL_MAP_COUNTRIES = (window.BM_CONTENT.travel || {}).countries || [];
const TRAVEL_MAP_CONTS = ["europe", "asia", "north-america", "south-america", "africa", "oceania"];
const TRAVEL_MAP_TONES = { europe: "--pink", asia: "--peach", "north-america": "--lilac", "south-america": "--lime", africa: "--cream", oceania: "--white" };
let travelMapHot = null, travelMapPin = null, travelMapBound = false;

function travelMapGroups() {
  const lang = getLang(), nm = c => tr(c.name);
  return TRAVEL_MAP_CONTS.map(k => ({ k, list: TRAVEL_MAP_COUNTRIES.filter(c => c.continent === k || c.alsoIn === k).sort((a, b) => nm(a).localeCompare(nm(b), lang)) })).filter(g => g.list.length);
}
function travelMapPaint() {
  const box = $("#worldMap"), panel = $("#travelMapPanel"), T = window.BM_I18N.t, k = travelMapHot ?? travelMapPin;
  box.querySelectorAll(".is-on").forEach(el => el.classList.remove("is-on"));
  const svg = box.querySelector("svg"), el = k && svg.querySelector(`[id="${k}"]`);
  if (el) { el.classList.add("is-on"); if (el.parentNode === svg) svg.appendChild(el); }
  svg.parentNode.classList.toggle("has-on", !!el);
  $("#continents").querySelectorAll(".tchip").forEach(b => {
    b.classList.toggle("is-on", b.dataset.iso === k);
    b.setAttribute("aria-pressed", b.dataset.iso === travelMapPin);
  });
  const c = k && TRAVEL_MAP_COUNTRIES.find(x => x.iso2.toLowerCase() === k);
  if (!c) { panel.innerHTML = `<p class="wmap__hint">${T("travel.hint")}</p>`; return; }
  const conts = [c.continent, c.alsoIn].filter(Boolean).map(x => T("travel.c." + x)).join(" · ");
  panel.innerHTML = `<div class="wmap__d" style="--c:var(${TRAVEL_MAP_TONES[c.continent]})">
    <p class="eyebrow">${esc(conts)}</p>
    <h4 class="wmap__name">${esc(tr(c.name))}</h4>
    ${c.years && c.years.length ? `<p class="wmap__meta">${c.years.join(", ")}</p>` : ""}
    ${c.note ? `<p class="wmap__meta">${esc(tr(c.note))}</p>` : ""}</div>`;
}
function renderTravelMap() {
  const box = $("#worldMap"), T = window.BM_I18N.t, n = TRAVEL_MAP_COUNTRIES.length, groups = travelMapGroups();
  if (!box || !$("#continents") || !n || !window.BM_CONTENT.worldmap) return;
  box.innerHTML = `
    <div class="stats__head"><h3>${T("travel.mapTitle")}</h3><span class="wmap__total">${T("travel.total").replace("{n}", n)}</span></div>
    <div class="wmap__map" role="img" aria-label="${esc(T("travel.mapLabel").replace("{n}", n))}">${window.BM_CONTENT.worldmap}</div>
    <div class="wmap__foot">
      <ul class="wmap__legend">${groups.map(g => `<li class="chip" style="--c:var(${TRAVEL_MAP_TONES[g.k]})"><i></i>${T("travel.c." + g.k)}<b>${g.list.length}</b></li>`).join("")}</ul>
      <div class="wmap__panel" id="travelMapPanel" aria-live="polite" aria-atomic="true"></div>
    </div>
    <p class="wmap__note">${T("travel.twice")}</p>`;
  TRAVEL_MAP_COUNTRIES.forEach(c => {
    const el = box.querySelector(`svg [id="${c.iso2.toLowerCase()}"]`);
    if (el) { el.classList.add("v"); el.style.setProperty("--c", `var(${TRAVEL_MAP_TONES[c.continent]})`); }
  });
  /* aufgeklappt bleibt, was vor dem Neuaufbau (Sprachwechsel) offen war; beim ersten Mal nur Europa */
  const open = travelMapBound ? [...$("#continents").querySelectorAll("details[open]")].map(d => d.dataset.cont) : ["europe"];
  mount($("#continents"), groups.map(g => `
    <details class="cont" data-cont="${g.k}"${open.includes(g.k) ? " open" : ""} style="--c:var(${TRAVEL_MAP_TONES[g.k]})"><summary><h4>${T("travel.c." + g.k)}<em>${g.list.length}</em></h4></summary><div class="chips">${g.list.map(c => `<button type="button" class="chip tchip" data-iso="${c.iso2.toLowerCase()}" aria-pressed="false">${esc(tr(c.name) + (c.note ? " (" + tr(c.note) + ")" : ""))}</button>`).join("")}</div></details>`).join(""), true);
  travelMapPaint();
  if (travelMapBound) return;
  travelMapBound = true;
  /* Moment der Seite: besuchte Laender leuchten nach Kontinenten gestaffelt auf (0,7 s). Web Animations statt CSS:
     travelMapPaint haengt Laender um, das wuerde eine CSS-Animation neu starten. Beim Direktlink #travels sofort fertig. */
  if (!reduce && location.hash !== "#travels") new IntersectionObserver((es, o) => {
    if (!es.some(en => en.isIntersecting)) return;
    o.disconnect();
    TRAVEL_MAP_COUNTRIES.forEach(c => {
      const el = box.querySelector(`svg [id="${c.iso2.toLowerCase()}"]`);
      if (el) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: TRAVEL_MAP_CONTS.indexOf(c.continent) * 60, easing: "cubic-bezier(.23, 1, .32, 1)", fill: "backwards" });
    });
  }, { rootMargin: "0px 0px -10% 0px" }).observe(box);
  const sec = $("#travels") || box, at = e => { const n = e.target.closest(".v, .tchip"); return n ? (n.dataset.iso || n.id) : null; };
  const set = (hot, pin) => { travelMapHot = hot; travelMapPin = pin; travelMapPaint(); };
  sec.addEventListener("pointerover", e => { if (e.pointerType !== "mouse") return; const i = at(e); if (i !== travelMapHot) set(i, travelMapPin); });
  sec.addEventListener("pointerleave", () => { if (travelMapHot !== null) set(null, travelMapPin); });
  sec.addEventListener("click", e => {
    const i = at(e);
    if (i === null) return;
    if (e.target.closest(".v")) {   /* Klick in der Karte klappt den Kontinent auf, ohne zu scrollen */
      const c = TRAVEL_MAP_COUNTRIES.find(x => x.iso2.toLowerCase() === i), d = c && $(`#continents [data-cont="${c.continent}"]`);
      if (d) d.open = true;
    }
    set(travelMapHot, travelMapPin === i ? null : i);
  });
  sec.addEventListener("focusin", e => { if (e.target.matches(".tchip")) set(at(e), travelMapPin); });
  sec.addEventListener("focusout", e => { if (travelMapHot !== null && !(e.relatedTarget && e.relatedTarget.matches(".tchip"))) set(null, travelMapPin); });
  sec.addEventListener("keydown", e => { if (e.key === "Escape" && (travelMapHot !== null || travelMapPin !== null)) { set(null, null); e.preventDefault(); } });
}

function renderTravel(instant) {
  if (!$("#travelBanner") || !TRAVEL_MAP_COUNTRIES.length) return;
  const T = window.BM_I18N.t;
  const tb = window.BM_CONTENT.travel.banner;
  const hasPhoto = !!(tb && tb.img);
  mount($("#travelBanner"), `
    <div class="banner__media${hasPhoto ? " banner__photo" : ""}"${hasPhoto ? ` style="--pos:${tb.pos || "50% 50%"};--pos-m:${tb.posM || tb.pos || "50% 50%"}"` : ""}>${hasPhoto ? photo(tb, TRAVEL_SIZES) : scene({ pal: "miami", motif: "plane", mx: 300, my: 190, ms: 1.2, sunX: 300, sunR: 150, city: true })}</div>
    <div class="banner__txt">
      <p class="eyebrow">${T("travel.eyebrow")}</p>
      <h3 class="title">${T("travel.title")}</h3>
      <div class="travel__stats"><div><b>${TRAVEL_MAP_COUNTRIES.length}</b><span>${T("travel.countries")}</span></div></div>
      <p class="banner__desc">${T("travel.desc")}</p>
    </div>`, instant);
  renderTravelMap();
}
