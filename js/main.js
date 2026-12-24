/* js/main.js: Start: renderAll (jede Render-Funktion nur, wenn vorhanden), erster Render, Sprachwechsel.
   Aus v2.js aufgeteilt (Paket F1). Klassisches Skript, kein Modul. Ladereihenfolge siehe index-v2.html. */
/* ---------- initial render + language-change re-render ---------- */
function renderAll(instant) {
  applyCv();
  if (typeof renderPicker === "function") renderPicker(instant);
  if (typeof renderMissions === "function") renderMissions(instant);
  if (typeof renderLifeline === "function") renderLifeline();
  if (typeof renderArsenal === "function") renderArsenal(instant);
  if (typeof renderStats === "function") renderStats(instant);
  if (typeof renderWheel === "function") renderWheel();
  if (typeof renderQuests === "function") renderQuests(instant);
  if (typeof renderTraining === "function") renderTraining(instant);
  if (typeof renderTravel === "function") renderTravel(instant);
}
/* Reveal elements that live in the static HTML (story block, section heads,
   stats, travel banner, continents). mount() only observes rendered children. */
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

renderAll(false);

/* Direktlinks (missions.html#mission-05, arsenal.html#training): die Ziele entstehen erst beim Rendern.
   Ohne Einblendung, sonst sitzt das Ziel waehrend der .reveal-Bewegung 40 px tiefer. */
function goToHash() {
  let id = "";
  try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }   /* kaputter Anker wie "#%" */
  const el = id && document.getElementById(id);
  if (!el || el.id === "top") return;
  withoutTransitions(() => {
    [el, ...el.querySelectorAll(".reveal")].forEach(x => { if (x.classList.contains("reveal")) x.classList.add("in"); });
    el.scrollIntoView({ block: "start", behavior: "instant" });
  });
}
goToHash();
addEventListener("load", goToHash, { once: true });

window.addEventListener("bm:langchange", () => {
  withoutTransitions(() => {
    renderAll(true);
    if (typeof brief !== "undefined" && brief && brief.open && currentIndex !== null) openBrief(currentIndex);
  });
});
