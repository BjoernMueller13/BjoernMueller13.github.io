/* js/dialog.js: Dialoge: Missions-Briefing (openBrief).
   Aus v2.js aufgeteilt (Paket F1). Klassisches Skript, kein Modul. Ladereihenfolge siehe index-v2.html. */
/* ---------- mission briefing dialog ---------- */
const brief = $("#brief"), briefArt = $("#briefArt");
let currentMission = null, currentIndex = null;
function showArt(m) {
  briefArt.innerHTML = m.img ? photo({ img: m.img, widths: m.widths }, BRIEF_SIZES) : scene(m.art);
}
function openBrief(i) {
  if (!brief) return;
  const T = window.BM_I18N.t;
  const m = MISSIONS[i]; currentMission = m; currentIndex = i;
  showArt(m);
  $("#briefEye").textContent = `${T("mission.label")} ${m.no} · ${datesOf(m)} · ${tr(m.place)}`;
  $("#briefTitle").textContent = tr(m.title);
  $("#briefSub").innerHTML = `${esc(tr(m.sub))}<span class="banner__reward"><b>${T("mission.reward")}</b>${esc(tr(m.reward))}</span>`;
  $("#briefList").innerHTML = tr(m.bullets).map(t => `<li>${esc(t)}</li>`).join("");
  $("#briefChips").innerHTML = m.stack.map(t => `<span class="chip">${esc(t)}</span>`).join("");
  if (!brief.open) brief.showModal();
  brief.scrollTop = 0;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-m]");
  if (b) { openBrief(+b.dataset.m); return; }
});
if (brief && $(".brief__x")) $(".brief__x").addEventListener("click", () => brief.close());
if (brief) brief.addEventListener("click", e => { if (e.target === brief) brief.close(); });
if (brief) brief.addEventListener("close", () => { currentMission = null; currentIndex = null; });
