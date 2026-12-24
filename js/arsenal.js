/* js/arsenal.js: Arsenal: renderArsenal, renderStats, Skill-Rad (renderWheel, wheelPaint), renderTraining.
   Aus v2.js aufgeteilt (Paket F1). Klassisches Skript, kein Modul. Ladereihenfolge siehe index-v2.html. */
function renderArsenal(instant) {
  if (!$("#arsenalGrid") || !ARSENAL) return;
  mount($("#arsenalGrid"), ARSENAL.map((a, i) => `
    <article class="acard ${a.wide ? "acard--wide" : ""}">
      ${a.img ? photo(a, ARSENAL_SIZES, i < 2) : scene(a.art)}
      <p class="eyebrow">${esc(tr(a.eye))}</p>
      <h3 class="title">${esc(tr(a.title))}</h3>
      <div class="chips">${tr(a.tags).map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
    </article>`).join(""), instant);
}

/* Spielerwerte: dieselbe Skala und Farbe wie das Skill-Rad (5 Bloecke, stats[].wheel.level) */
function renderStats(instant) {
  if (!$("#stats") || !STATS) return;
  const T = window.BM_I18N.t;
  mount($("#stats"), WHEEL.map((s, i) => `
    <div class="stat"><div class="stat__row"><span>${esc(tr(s.name))}</span><em>${T("wheel.level").replace("{n}", s.wheel.level)}</em></div>
    <div class="stat__pips" aria-hidden="true" style="--c:var(${WHEEL_TONES[i % WHEEL_TONES.length]})">${[1, 2, 3, 4, 5].map(l => `<i${l <= s.wheel.level ? ` class="on" style="--d:${(i + l - 1) * 40}ms"` : ""}></i>`).join("")}</div></div>`).join(""), instant);
}

/* ---------- skill wheel (C4, Umbau 2026-12-22): Auswahlrad, 1 Block = 1 Stufe ----------
   Quelle: stats[].wheel (content/arsenal.js). Hover/Fokus waehlt, Klick/Tipp/Enter haelt fest (pin), Esc loest.
   Es ist immer ein Skill gewaehlt, das Panel ist nie leer. Farben wie die Balken in „Spielerwerte“. */
const WHEEL = (STATS || []).filter(s => s.wheel);
const WHEEL_TONES = ["--sunset-1", "--sunset-1", "--sunset-2", "--sunset-2", "--sunset-3", "--sunset-3", "--lime", "--lime"];
const WHEEL_ICONS = {   /* 24 x 24, nur Linien */
  "product-ownership": "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 12h.01",
  stakeholder: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5c2.2.8 3.5 2.7 3.5 5.5",
  agile: "M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3M18 2.5v4.5h-4.5M6 21.5V17h4.5",
  workflow: "M3 4h6v6H3zM15 14h6v6h-6zM9 7h5a4 4 0 0 1 4 4v3",
  automotive: "M3 16v-4l2.5-5.5h13L21 12v4zM3 12h18M6.5 16v2.5M17.5 16v2.5",
  python: "M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14",
  english: "M4 5h16v11h-8l-5 4v-4H4zM8 9h8M8 12h5",
  spanish: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c3 3 3.5 6 3.5 9s-.5 6-3.5 9c-3-3-3.5-6-3.5-9S9 6 12 3"
};
let wheelSel = 0, wheelPinned = false, wheelAng = 0, wheelBound = false;
/* Mittelpunkt 0 0. Nabe bis 42, Symbole bei 63, fuenf Bloecke von 82 bis 170, Name auf dem Bogen bei 182. */
const WHEEL_IN = 82, WHEEL_STEP = 18, WHEEL_GAP = 3.5;
const wheelPt = (r, deg) => { const t = deg * Math.PI / 180; return `${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`; };
/* Ringstueck um Winkel a; pad haelt die Fuge zwischen den Sektoren innen wie aussen gleich breit */
function wheelCell(a, r0, r1, half, pad = 3) {
  const h = r => half - Math.asin(pad / r) * 180 / Math.PI;
  return `M${wheelPt(r0, a - h(r0))}L${wheelPt(r1, a - h(r1))}A${r1} ${r1} 0 0 1 ${wheelPt(r1, a + h(r1))}L${wheelPt(r0, a + h(r0))}A${r0} ${r0} 0 0 0 ${wheelPt(r0, a - h(r0))}Z`;
}
/* Hintergrund (C4b): Nachthimmel mit Horizontglut, Sterne, Skyline mit Fensterlichtern, Retro-Raster am Boden.
   Rein dekorativ (aria-hidden), feste Zufallsfolge, ca. 3 KB. Zwei Sternschichten funkeln als eigene SVGs (opacity, compositor). */
function wheelBg() {
  const r = rng(11), H = 300, dots = n => Array.from({ length: n }, () => `M${(r() * 1000) | 0} ${(r() * 250) | 0}h.01`).join("");
  let sky = `M0 ${H}`, win = "", x = 0;
  while (x < 1000) {
    const w = 14 + (r() * 22 | 0), y = H - 10 - (r() * 34 | 0);
    sky += `V${y}H${x + w}`;
    for (let k = r() * 3 | 0; k > 0; k--) win += `M${x + 3 + (r() * (w - 8) | 0)} ${y + 5 + (r() * (H - y - 10) | 0)}h2v2h-2z`;
    x += w;
  }
  let grid = "";
  for (let k = -9; k <= 9; k++) grid += `M500 ${H}L${500 + 60 * k} 400`;
  for (let t = 1; t <= 5; t++) grid += `M0 ${(H + 100 * (t / 5) ** 2).toFixed(0)}H1000`;
  const svg = (cls, inner) => `<svg class="wheel__bg ${cls}" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${inner}</svg>`;
  return svg("", `<defs>
      <linearGradient id="wheelSky" x2="0" y2="1"><stop offset="0" class="wb0"/><stop offset=".6" class="wb1"/><stop offset="1" class="wb2"/></linearGradient>
      <linearGradient id="wheelGnd" x2="0" y2="1"><stop offset="0" class="wb1"/><stop offset="1" class="wb3"/></linearGradient>
      <radialGradient id="wheelGlow"><stop offset="0" class="wb4"/><stop offset="1" class="wb5"/></radialGradient></defs>
    <rect width="1000" height="${H}" fill="url(#wheelSky)"/><rect y="${H}" width="1000" height="100" fill="url(#wheelGnd)"/>
    <ellipse cx="500" cy="${H}" rx="560" ry="110" fill="url(#wheelGlow)"/>
    <path class="wb-star" d="${dots(16)}"/><path class="wb-city" d="${sky}V${H}Z"/><path class="wb-win" d="${win}"/><path class="wb-grid" d="${grid}"/>`)
    + svg("wheel__tw wheel__tw--a", `<path class="wb-star" d="${dots(11)}"/>`) + svg("wheel__tw wheel__tw--b", `<path class="wb-star wb-star--pink" d="${dots(9)}"/>`);
}
function wheelPaint() {
  const box = $("#wheel"), panel = $("#wheelPanel");
  if (!panel) return;
  const T = window.BM_I18N.t, n = WHEEL.length, k = wheelSel, s = WHEEL[k], w = s.wheel, tags = w.tags ? tr(ARSENAL[w.from].tags) : [];
  const tools = (w.tags || []).filter(i => tags[i] !== tr(s.name));   /* Werkzeug = Skillname waere doppelt */
  box.style.setProperty("--sel", `var(${WHEEL_TONES[k % WHEEL_TONES.length]})`);
  box.querySelectorAll(".wheel__seg").forEach((g, i) => {
    g.classList.toggle("is-on", i === k);
    g.setAttribute("aria-pressed", i === k && wheelPinned);
    g.tabIndex = i === k ? 0 : -1;
  });
  /* Zeiger dreht auf dem kuerzesten Weg */
  const d = ((k * 360 / n - wheelAng) % 360 + 540) % 360 - 180;
  wheelAng += d;
  $("#wheelPtr").style.transform = `rotate(${wheelAng}deg)`;
  $("#wheelNum").textContent = w.level;
  const proof = (w.proof || []).map(no => MISSIONS.findIndex(m => m.no === no)).filter(i => i >= 0);
  panel.innerHTML = `<div class="wheel__d">
    <p class="eyebrow">${T("wheel.count").replace("{n}", k + 1).replace("{m}", n)}</p>
    <h4 class="wheel__name">${esc(tr(s.name))}</h4>
    <p class="wheel__lv"><span class="wheel__pips" aria-hidden="true">${[1, 2, 3, 4, 5].map(l => `<i${l <= w.level ? ' class="on"' : ""}></i>`).join("")}</span>${T("wheel.level").replace("{n}", w.level)}</p>
    ${tools.length ? `<p class="wheel__tl">${T("wheel.tools")}</p><div class="chips">${tools.map(i => `<span class="chip">${esc(tags[i])}</span>`).join("")}</div>` : w.note ? `<p class="wheel__none">${esc(tr(w.note))}</p>` : w.tags ? "" : `<p class="wheel__none">${T("wheel.noTools")}</p>`}
    ${proof.length ? `<p class="wheel__tl wheel__tl--proof">${T("wheel.proof")}</p><div class="wheel__proof">${proof.map(i => `<button type="button" class="wheel__m" data-m="${i}"><b>${MISSIONS[i].no}</b><span>${esc(tr(MISSIONS[i].sub).split(" · ")[0])}</span><i aria-hidden="true">→</i></button>`).join("")}</div>` : ""}
  </div>`;
}
function renderWheel() {
  const box = $("#wheel"), T = window.BM_I18N.t, n = WHEEL.length;
  if (!box || !n) return;
  const half = 180 / n, r = l => WHEEL_IN + l * WHEEL_STEP;
  box.innerHTML = `${wheelBg()}
    <div class="stats__head"><h3 id="wheelH">${T("wheel.title")}</h3><span>${T("wheel.sub")}</span></div>
    <div class="wheel__stage">
    <svg class="wheel__svg" viewBox="-204 -204 408 408" role="group" aria-labelledby="wheelH" aria-describedby="wheelKeys">
      <circle class="wheel__disc" r="196" aria-hidden="true"/>
      ${WHEEL.map((s, i) => {
        const a = -90 + i * 360 / n, low = Math.sin(a * Math.PI / 180) > .1, R = low ? 192 : 181;   /* untere Haelfte: Bogen umgedreht, damit der Name nicht auf dem Kopf steht */
        const arc = low ? `M${wheelPt(R, a + half)}A${R} ${R} 0 0 0 ${wheelPt(R, a - half)}` : `M${wheelPt(R, a - half)}A${R} ${R} 0 0 1 ${wheelPt(R, a + half)}`;
        const [ix, iy] = wheelPt(63, a).split(" "), [dx, dy] = wheelPt(5, a).split(" ");
        return `<g class="wheel__seg" role="button" tabindex="-1" aria-pressed="false" data-i="${i}" aria-label="${esc(`${tr(s.name)}, ${T("wheel.level").replace("{n}", s.wheel.level)}`)}" style="--c:var(${WHEEL_TONES[i % WHEEL_TONES.length]});--dx:${dx}px;--dy:${dy}px">
          <path class="wheel__hit" d="${wheelCell(a, 44, 200, half, 0)}"/>
          <path class="wheel__beam" d="${wheelCell(a, 46, 175, half, 1)}"/>
          ${[0, 1, 2, 3, 4].map(l => `<path class="wheel__cell${l < s.wheel.level ? " on" : ""}" style="--d:${i * 40 + l * 70}ms;--o:${(.6 + l * .1).toFixed(1)}" d="${wheelCell(a, r(l), r(l + 1) - WHEEL_GAP, half)}"/>`).join("")}
          <path class="wheel__ico" transform="translate(${ix} ${iy}) scale(.95) translate(-12 -12)" d="${WHEEL_ICONS[s.wheel.segment] || "M12 12h.01"}"/>
          <path id="wheelArc${i}" d="${arc}" fill="none"/><text class="wheel__nm" aria-hidden="true"><textPath href="#wheelArc${i}" startOffset="50%">${esc(tr(s.name))}</textPath></text>
        </g>`;
      }).join("")}
      <g class="wheel__hub" aria-hidden="true"><circle class="wheel__core" r="40"/><g class="wheel__ptr" id="wheelPtr"><path d="M-7 -41L0 -49L7 -41Z"/></g>
        <text class="wheel__num" id="wheelNum" y="-3"></text><text class="wheel__of" y="24">${T("wheel.short")}</text></g>
    </svg></div>
    <div class="wheel__side"><div class="wheel__panel" id="wheelPanel" aria-live="polite" aria-atomic="true"></div><p class="wheel__keys" id="wheelKeys">${T("wheel.keys")}</p></div>`;
  wheelPaint();
  if (wheelBound) return;
  wheelBound = true;
  if (!reduce) new IntersectionObserver(es => box.classList.toggle("is-live", es[0].isIntersecting)).observe(box); /* Funkeln laeuft nur im Sichtfeld */
  const at = e => { const g = e.target.closest(".wheel__seg"); return g ? +g.dataset.i : null; };
  const set = (i, pin) => { if (i === wheelSel && pin === wheelPinned) return; wheelSel = i; wheelPinned = pin; wheelPaint(); };
  const toggle = i => set(i, !(wheelPinned && wheelSel === i));
  box.addEventListener("pointerover", e => { const i = at(e); if (e.pointerType === "mouse" && i !== null && !wheelPinned) set(i, false); });
  box.addEventListener("click", e => { const i = at(e); if (i !== null) toggle(i); });
  box.addEventListener("keydown", e => {
    const i = at(e);
    if (i === null || e.altKey || e.ctrlKey || e.metaKey) return;
    const go = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[e.key];
    if (go !== undefined) { set((go + n) % n, false); box.querySelectorAll(".wheel__seg")[wheelSel].focus(); }
    else if (e.key === "Enter" || e.key === " ") toggle(i);
    else if (e.key === "Escape") set(i, false);
    else return;
    e.preventDefault();
  });
}

function renderTraining(instant) { if (!$("#trainingList") || !TRAINING) return; mount($("#trainingList"), TRAINING.map(q => card(q)).join(""), instant); }
