/* js/home.js: Startseite: alte Anker, Figurenwahl der Missionen (renderPicker) und Story-Hintergrundfoto.
   Klassisches Skript, kein Modul. Ladereihenfolge siehe index-v2.html. */
/* Alte Direktlinks der einseitigen Fassung */
const MOVED = { "#sidequests": "off-duty.html#sidequests", "#travels": "off-duty.html#travels", "#training": "arsenal.html#training", "#lifeline": "missions.html" };
if (Object.prototype.hasOwnProperty.call(MOVED, location.hash)) location.replace(MOVED[location.hash]);

/* ---------- Figurenwahl (Prototyp 2, Variante 3) ---------- */
let pickerSel = 0;
const pickerCo = m => tr(m.sub).split(" · ")[0].replace(" Technology Office China", " China");
function pickMission(k) {
  pickerSel = k;
  document.querySelectorAll("#picker .pcard").forEach((e, j) => e.classList.toggle("on", j === k));
  document.querySelectorAll("#picker .pcard__b").forEach((b, j) => b.setAttribute("aria-expanded", j === k));
}
function renderPicker() {
  const box = $("#picker");
  if (!box || !MISSIONS) return;
  const T = window.BM_I18N.t, x = box.scrollLeft;
  box.innerHTML = MISSIONS.map((m, i) => `
    <article class="pcard${i === pickerSel ? " on" : ""}" style="--fx:${m.posS || "50%"}">
      ${photo({ img: m.img, widths: m.widths }, "(max-width: 860px) 86vw, 890px")}
      <button type="button" class="pcard__b" data-i="${i}" aria-expanded="${i === pickerSel}" aria-label="${esc(`${tr(m.title)}, ${pickerCo(m)}, ${datesOf(m)}`)}"></button>
      <span class="pcard__l" aria-hidden="true">${/\d{4}/.exec(m.dates)[0]} · ${esc(pickerCo(m))}</span>
      <div class="pcard__d"><p class="eyebrow">${esc(datesOf(m))}</p><h3 class="title">${esc(tr(m.title))}</h3><p class="pcard__co">${esc(tr(m.sub))}</p><p class="win">${esc(tr(m.win))}</p><button type="button" class="pill pill--pink" data-m="${i}">${esc(T("mission.briefing"))} <i>→</i></button></div>
    </article>`).join("");
  box.scrollLeft = x;
}
if ($("#picker")) (function bindPicker(box) {
  const at = e => e.target.closest(".pcard__b");
  box.addEventListener("click", e => { const b = at(e); if (b) pickMission(+b.dataset.i); });
  box.addEventListener("focusin", e => { const b = at(e); if (b && b.matches(":focus-visible")) pickMission(+b.dataset.i); });
  box.addEventListener("keydown", e => {
    const b = at(e), d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!b || !d || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    const all = box.querySelectorAll(".pcard__b");
    all[(+b.dataset.i + d + all.length) % all.length].focus();
  });
})($("#picker"));

/* B6: Story-Hintergrundfoto, einmal beim Start (dekorativ, kein Sprachtext). Ohne Datensatz bleibt die Sektion wie vorher. */
const storyPhoto = (window.BM_CONTENT || {}).story;
if (storyPhoto && storyPhoto.img && $("#storyBg") && $("#story")) {
  const sb = $("#storyBg");
  sb.style.setProperty("--pos", storyPhoto.pos || "50% 50%");
  sb.innerHTML = photo(storyPhoto, STORY_SIZES);
  $("#story").classList.add("story--photo");
}
