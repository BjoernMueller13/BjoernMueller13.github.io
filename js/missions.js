/* js/missions.js: Missionen: renderMissions, Zeitstrahl (renderLifeline).
   Aus v2.js aufgeteilt (Paket F1). Klassisches Skript, kein Modul. Ladereihenfolge siehe index-v2.html. */
function renderMissions(instant) {
  const T = window.BM_I18N.t;
  if (!$("#missionList") || !MISSIONS) return;
  /* Sprachwechsel: die Banner werden anders hoch, die aktive Station soll stehen bleiben */
  const list = $("#missionList"), old = instant && list.children[lifelineActive], r = old && old.getBoundingClientRect();
  const keep = r && r.top < innerHeight && r.bottom > 0 ? r.top : null;
  mount(list, MISSIONS.map((m, i) => {
    const slim = m.size === "slim";
    const head = `<p class="eyebrow">${T("mission.label")} ${m.no} · ${esc(datesOf(m))}</p>
        <h2 class="title">${esc(tr(m.title))}</h2>
        <p class="banner__company">${esc(tr(m.sub))}</p>`;
    const win = `<p class="banner__win">${esc(tr(m.win))}</p>`;
    const desc = `<p class="banner__desc">${esc(tr(m.desc))}</p>`;
    const btn = `<button class="pill pill--${m.pill}" data-m="${i}">${T("mission.briefing")} <i>→</i></button>`;
    /* slim: zwei Spalten (links Text, rechts Ergebnis und Knopf) */
    const body = slim
      ? `<div class="banner__main">${head}${desc}</div><div class="banner__side">${win}${btn}</div>`
      : head + win + desc + btn;
    /* nur die grossen Banner blenden ein, siehe .reveal in base.css */
    return `
    <article class="banner banner--${m.size} ${m.size === "lead" ? "reveal" : ""} ${m.left ? "banner--left" : ""}" id="mission-${m.no}">
      ${missionMedia(m, i === 0)}
      <div class="banner__txt">${body}</div>
    </article>`;
  }).join(""), instant);
  if (keep !== null) scrollBy({ top: list.children[lifelineActive].getBoundingClientRect().top - keep, behavior: "instant" });
}

/* ---------- lifeline (C3): Zeitstrahl ueber der Missionsliste ----------
   Quelle: missions[].no/dates/sub. Aeltester Eintrag links, "heute" rechts (die Liste darunter steht neueste zuerst).
   Aktiv = letztes Banner, dessen Oberkante ueber einer Messlinie liegt (IntersectionObserver, kein Scroll-Listener). Der
   Beobachtungsbereich reicht nach oben offen, damit auch ein Sprung ans Seitenende gemeldet wird. Die Linie liegt knapp unter
   dem Sprungziel (hoechstens 40 % der Viewporthoehe), damit auch die flachen Banner nach einem Direktlink aktiv sind.
   data-i = Index in MISSIONS = Index des Banners in #missionList. */
let lifelineIO = null, lifelineActive = 0, lifelineTab = 0, lifelineLock = false, lifelineBound = false;
const lifelineBanners = () => [...document.querySelectorAll("#missionList .banner")];
function lifelinePaint() {
  const nav = $("#lifeline"), n = MISSIONS.length;
  nav.style.setProperty("--p", n > 1 ? (n - 1 - lifelineActive) / (n - 1) : 1);
  nav.querySelectorAll(".lifeline__m").forEach(b => {
    const i = +b.dataset.i;
    if (i === lifelineActive) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    b.tabIndex = i === lifelineTab ? 0 : -1;
  });
}
function lifelineSet(i) {
  lifelineActive = i;
  if (!$("#lifeline").contains(document.activeElement)) lifelineTab = i;
  lifelinePaint();
}
function lifelineObserve() {
  const banners = lifelineBanners();
  if (lifelineIO) lifelineIO.disconnect();
  const line = Math.round(Math.min(innerHeight * .4, parseFloat(getComputedStyle(banners[0]).scrollMarginTop) + 160));
  const passed = new Set();
  lifelineIO = new IntersectionObserver(es => {
    es.forEach(en => { const i = banners.indexOf(en.target); if (en.isIntersecting) passed.add(i); else passed.delete(i); });
    if (!lifelineLock) lifelineSet(Math.max(0, ...passed));
  }, { rootMargin: `99999px 0px -${Math.max(0, innerHeight - line)}px 0px` });
  banners.forEach(b => lifelineIO.observe(b));
}
function renderLifeline() {
  const nav = $("#lifeline"), T = window.BM_I18N.t, n = (MISSIONS || []).length;
  if (!nav || !n) return;
  lifelineActive = Math.min(lifelineActive, n - 1); lifelineTab = Math.min(lifelineTab, n - 1);
  nav.setAttribute("aria-label", T("lifeline.aria"));
  nav.style.setProperty("--n", n);
  nav.innerHTML = `<ol>${MISSIONS.map((m, i) => {
    const name = tr(m.sub || m.title).split(" · ")[0], dates = datesOf(m), year = (/\d{4}/.exec(dates) || [dates])[0];
    return `<li><button type="button" class="lifeline__m" data-i="${i}" aria-label="${esc(`${T("mission.label")} ${m.no}: ${name}, ${dates}`)}"><b>${year}</b><i aria-hidden="true"></i><span aria-hidden="true">${esc(name)}</span></button></li>`;
  }).reverse().join("")}</ol>`;
  lifelinePaint();
  lifelineObserve();
  if (lifelineBound) return;
  lifelineBound = true;
  addEventListener("resize", lifelineObserve);
  nav.addEventListener("click", e => {
    const b = e.target.closest(".lifeline__m"), el = b && lifelineBanners()[+b.dataset.i];
    if (!el) return;
    const done = () => { lifelineLock = false; };
    lifelineLock = true; addEventListener("scrollend", done, { once: true }); setTimeout(done, 1500);
    lifelineTab = lifelineActive = +b.dataset.i;
    /* offsetTop statt getBoundingClientRect: das noch nicht eingeblendete .reveal sitzt per transform 16 px tiefer */
    let top = 0; for (let p = el; p; p = p.offsetParent) top += p.offsetTop;
    scrollTo({ top: top - parseFloat(getComputedStyle(el).scrollMarginTop), behavior: reduce ? "auto" : "smooth" });
    el.tabIndex = -1; el.focus({ preventScroll: true });
    history.replaceState(null, "", "#" + el.id);
    lifelinePaint();
  });
  nav.addEventListener("focusin", e => { const b = e.target.closest(".lifeline__m"); if (b) { lifelineTab = +b.dataset.i; lifelinePaint(); } });
  nav.addEventListener("keydown", e => {
    const bs = [...nav.querySelectorAll(".lifeline__m")], i = bs.indexOf(e.target);
    const go = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: bs.length - 1 }[e.key];
    if (i < 0 || go === undefined || e.altKey || e.ctrlKey || e.metaKey) return;
    bs[clamp(go, 0, bs.length - 1)].focus();
    e.preventDefault();
  });
}
