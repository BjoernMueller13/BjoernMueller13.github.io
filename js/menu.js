/* js/menu.js: Menü: Burger-Knopf, Menü-Zustand und Scroll-Zustand der Kopfzeile.
   Aus v2.js aufgeteilt (Paket F1). Klassisches Skript, kein Modul. Ladereihenfolge siehe index-v2.html. */
/* ---------- menu ---------- */
const burger = $(".nav__burger"), menuEl = $("#menu");
const setMenu = open => {
  if (!burger || open === document.body.classList.contains("menu-open")) return;
  const focusInMenu = !open && !!menuEl && menuEl.contains(document.activeElement);
  const key = open ? "nav.menuClose" : "nav.menuOpen";
  document.body.classList.toggle("menu-open", open);
  burger.setAttribute("aria-expanded", open);
  burger.dataset.i18nAria = key;   /* sonst setzt ein Sprachwechsel den Namen zurueck auf "oeffnen" */
  burger.setAttribute("aria-label", window.BM_I18N.t(key));
  document.querySelectorAll("main, footer").forEach(el => el.toggleAttribute("inert", open));
  /* ueber 860 px ist der Burger ausgeblendet, dann geht der Fokus auf die Marke */
  if (focusInMenu) (burger.getClientRects().length ? burger : $(".nav__mark")).focus({ preventScroll: true });
};
if (burger) burger.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
document.querySelectorAll(".menu a, .nav a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
matchMedia("(min-width: 861px)").addEventListener("change", e => { if (e.matches) setMenu(false); });

/* ---------- Kopfzeile: Hintergrund ab 8 px Scrollweg ---------- */
const navBar = $(".nav");
let navScrolled = false;
const paintNav = () => {
  const s = scrollY > 8;
  if (s !== navScrolled) navBar.classList.toggle("is-scrolled", navScrolled = s);
};
if (navBar) {
  addEventListener("scroll", paintNav, { passive: true });
  paintNav();
}
