/* js/core.js: Kern: Konstanten und Daten-Destrukturierung, SVG-Szenen, Helfer, Reveal/mount, Bildquellen (srcset/photo), missionMedia, card.
   Aus v2.js aufgeteilt (Paket F1). Klassisches Skript, kein Modul. Ladereihenfolge siehe index-v2.html. */
/* =========================================================
   Björn Müller – portfolio v2 (GTA VI-inspired)
   Content: 01-Bewerbung/Lebenslauf/CV-Master.md,
            06-Portfolio-Website/wissensstamm-anekdoten-hintergruende.md,
            02-Reisen/vergangene_reisen.md
   Images:  06-Portfolio-Website/images (cropped copies in img/v2/)
   i18n:    all text fields are {de, en, es}; see i18n.js for
            static UI strings and the radio/language switcher.
   ========================================================= */

const { tr, getLang } = window.BM_I18N;
const { missions: MISSIONS, arsenal: ARSENAL, stats: STATS, quests: QUESTS, training: TRAINING } = window.BM_CONTENT;

/* ---------- SVG key-art generator (for sections without artwork) ---------- */
const PAL = {
  dusk:  ["#35195a", "#b4408e", "#ffa27c"],
  miami: ["#4a3fa6", "#cf6db4", "#ffcaa3"],
  night: ["#0d0f2e", "#2a1f5e", "#7b3a8e"],
  teal:  ["#173a5e", "#2f8c9c", "#c2f2d6"],
  neon:  ["#240c3a", "#7a1d68", "#ff6592"],
  jade:  ["#1c2f3e", "#4b7f6c", "#f0d79a"],
  ocean: ["#06203a", "#14628f", "#6fdfe0"]
};
let uid = 0;
const rng = seed => { let s = seed % 2147483647 || 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

function palm(x, y, h, lean, col) {
  const tx = x + lean, ty = y - h, L = h * 0.46;
  let s = `<path d="M${x} ${y} Q${x + lean * 0.15} ${y - h * 0.55} ${tx} ${ty}" stroke="${col}" stroke-width="${(h * 0.045).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
  [-172, -145, -115, -70, -38, -8, 22, 158].forEach(a => {
    const r = a * Math.PI / 180;
    const ex = tx + Math.cos(r) * L, ey = ty + Math.sin(r) * L + L * 0.38;
    const mx = (tx + ex) / 2, my = (ty + ey) / 2;
    const nx = -(ey - ty) / L * L * 0.16, ny = (ex - tx) / L * L * 0.16;
    s += `<path d="M${tx} ${ty} Q${(mx + nx - L * .05).toFixed(1)} ${(my + ny - L * .3).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)} Q${(mx - nx).toFixed(1)} ${(my - ny - L * .1).toFixed(1)} ${tx} ${ty}Z" fill="${col}"/>`;
  });
  return s;
}

/* ---------- top strip: procedurally drawn palm fronds ---------- */
function frond(bx, by, len, ang, bend, th) {
  const a = ang * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a);
  const P = t => [bx + dx * len * t, by + dy * len * t + len * bend * t * t];
  const T = t => { const x = dx * len, y = dy * len + 2 * len * bend * t, m = Math.hypot(x, y); return [x / m, y / m]; };
  const n = Math.round(len / 3.4), f = v => v.toFixed(1);
  let d = "";
  for (let i = 1; i <= n; i++) {
    const t = i / n, dt = 2.4 / n;
    const [px, py] = P(t), [qx, qy] = P(Math.min(1, t + dt)), [tx, ty] = T(t);
    const l = th * (1 - t * 0.82) * (0.45 + 0.55 * Math.min(1, t * 6));
    [-1, 1].forEach(s => {
      const r = s * (52 - 20 * t) * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r);
      let ux = tx * c - ty * sn, uy = tx * sn + ty * c + 0.55;
      const m = Math.hypot(ux, uy); ux /= m; uy /= m;
      d += `M${f(px)} ${f(py)}L${f(px + ux * l)} ${f(py + uy * l)}L${f(qx)} ${f(qy)}Z`;
    });
  }
  const [ex, ey] = P(1), [mx, my] = P(0.5);
  d += `M${f(bx)} ${f(by)}Q${f(mx)} ${f(my)} ${f(ex)} ${f(ey)}`;
  return `<path d="${d}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`;
}
(function topstripPalms() {
  const host = document.querySelector(".topstrip__palms");
  if (!host) return;
  const crown = (x, y, angs, L, bend, th) => angs.map(a => [x, y, L * (1 - .45 * Math.abs(Math.sin(a * Math.PI / 180))), a, bend, th]);
  const sets = [
    [...crown(36, -6, [8, 32, 62, 118, 150, 172], 112, .22, 21), ...crown(210, -8, [14, 48, 100, 142, 170], 100, .24, 19), ...crown(370, -6, [10, 40, 95, 150], 90, .24, 18),
     ...crown(-10, 74, [-18, -44, -70], 95, -.2, 20), ...crown(260, 78, [-24, -50, -80], 80, -.18, 17)],
    [...crown(30, -8, [12, 40, 78, 128, 160], 106, .24, 20), ...crown(180, -6, [8, 36, 64, 112, 152, 176], 104, .22, 21), ...crown(340, -8, [16, 52, 106, 150], 90, .24, 18),
     ...crown(-12, 76, [-20, -46, -72], 90, -.2, 19), ...crown(230, 80, [-26, -54], 80, -.18, 16)]
  ];
  host.innerHTML = sets.map(s => `<svg viewBox="0 0 520 64" preserveAspectRatio="xMinYMin slice" fill="currentColor" aria-hidden="true" focusable="false">${s.map(a => frond(...a)).join("")}</svg>`).join("");
})();

const MOTIF = {
  gear: `<circle cx="0" cy="0" r="62" stroke-width="22" stroke-dasharray="15 13.5"/><circle cx="0" cy="0" r="46"/><circle cx="0" cy="0" r="16"/><circle cx="105" cy="78" r="34" stroke-width="14" stroke-dasharray="10 9.6" stroke="#ff8fc8"/><circle cx="105" cy="78" r="10" stroke="#ff8fc8"/>`,
  nodes: `<rect x="-200" y="-30" width="76" height="56" rx="14"/><rect x="-60" y="-90" width="76" height="56" rx="14"/><rect x="-60" y="40" width="76" height="56" rx="14"/><rect x="90" y="-30" width="76" height="56" rx="14" stroke="#ff8fc8"/><path d="M-124 -2 C-90 -2 -95 -62 -60 -62 M-124 -2 C-90 -2 -95 68 -60 68 M16 -62 C55 -62 50 -2 90 -2 M16 68 C55 68 50 -2 90 -2"/><path d="M128 -60 L134 -44 L150 -38 L134 -32 L128 -16 L122 -32 L106 -38 L122 -44 Z" fill="#ff8fc8" stroke="#ff8fc8"/><circle cx="-162" cy="-2" r="8"/><path d="M-36 -62 L-8 -62 M-36 68 L-8 68"/>`,
  racket: `<ellipse cx="-20" cy="-40" rx="58" ry="70" transform="rotate(-20 -20 -40)"/><path d="M5 22 L40 110" stroke-width="14"/><circle cx="-30" cy="-60" r="4"/><circle cx="-6" cy="-52" r="4"/><circle cx="-40" cy="-30" r="4"/><circle cx="-16" cy="-22" r="4"/><circle cx="-26" cy="6" r="4"/><circle cx="100" cy="-110" r="16" stroke="#d7f27a"/><path d="M60 -80 Q80 -100 86 -104" stroke-dasharray="6 8" opacity=".6"/>`,
  diver: `<path d="M-90 0 Q-30 -55 40 0 Q-30 55 -90 0 Z"/><path d="M40 0 L80 -30 L80 30 Z"/><circle cx="-60" cy="-6" r="5"/><path d="M-20 -30 Q-10 0 -20 30" opacity=".7"/><path d="M120 -110 Q150 -100 140 -80 Q170 -70 155 -50 Q190 -40 170 -15 Q195 0 175 20" fill="#ff8fc8" stroke="#ff8fc8" opacity=".55"/><circle cx="-120" cy="-80" r="8"/><circle cx="-108" cy="-110" r="5"/><circle cx="-124" cy="-134" r="3"/><path d="M-300 -170 Q-250 -185 -200 -170 T-100 -170 T0 -170 T100 -170 T200 -170 T300 -170" opacity=".5"/><path d="M-200 130 Q-170 80 -150 130 M-160 130 Q-140 70 -110 130" stroke="#ff8fc8"/>`,
  tajine: `<ellipse cx="0" cy="60" rx="120" ry="18"/><path d="M-90 52 Q0 -150 90 52"/><circle cx="0" cy="-58" r="10"/><path d="M-60 20 Q0 -10 60 20" opacity=".6"/><path d="M-30 -100 Q-40 -130 -25 -150 M0 -90 Q-10 -125 5 -150 M30 -100 Q20 -130 35 -150" opacity=".6"/>`,
  pins: `<path d="M-60 80 Q-80 30 -66 0 Q-56 -20 -66 -40 Q-70 -70 -55 -70 Q-40 -70 -44 -40 Q-54 -20 -44 0 Q-30 30 -50 80 Z"/><path d="M0 80 Q-20 30 -6 0 Q4 -20 -6 -40 Q-10 -70 5 -70 Q20 -70 16 -40 Q6 -20 16 0 Q30 30 10 80 Z"/><path d="M60 80 Q40 30 54 0 Q64 -20 54 -40 Q50 -70 65 -70 Q80 -70 76 -40 Q66 -20 76 0 Q90 30 70 80 Z"/><path d="M-64 -30 L-46 -30 M-4 -30 L14 -30 M56 -30 L74 -30" stroke="#ff8fc8"/><circle cx="-150" cy="55" r="28" stroke="#ff8fc8"/><path d="M-250 55 L-190 55 M-240 40 L-200 40" opacity=".5"/>`,
  ball: `<circle cx="0" cy="0" r="66"/><path d="M-66 0 L66 0 M0 -66 L0 66 M-46 -47 Q-10 0 -46 47 M46 -47 Q10 0 46 47"/><path d="M90 -60 Q130 -110 170 -60" stroke-dasharray="8 8" opacity=".6"/>`,
  chat: `<path d="M-150 -70 h160 a20 20 0 0 1 20 20 v60 a20 20 0 0 1 -20 20 h-110 l-30 26 v-26 h-20 a20 20 0 0 1 -20 -20 v-60 a20 20 0 0 1 20 -20 z"/><text x="-120" y="-12" fill="#fff4cc" stroke="none" font-family="Sofia Sans Extra Condensed, sans-serif" font-weight="800" font-size="48">¡HOLA!</text><path d="M60 0 h100 a18 18 0 0 1 18 18 v44 a18 18 0 0 1 -18 18 h-10 v22 l-26 -22 h-64 a18 18 0 0 1 -18 -18 v-44 a18 18 0 0 1 18 -18 z" stroke="#ff8fc8"/><path d="M84 40 h70" stroke="#ff8fc8"/>`,
  grad: `<path d="M-110 -30 L0 -80 L110 -30 L0 20 Z"/><path d="M-60 -6 L-60 50 Q0 85 60 50 L60 -6"/><path d="M100 -26 L100 40"/><circle cx="100" cy="48" r="7" fill="#ff8fc8" stroke="#ff8fc8"/>`,
  cert: `<path d="M0 -110 L80 -80 L80 0 Q80 70 0 110 Q-80 70 -80 0 L-80 -80 Z"/><path d="M-36 0 L-8 28 L42 -30" stroke="#d7f27a" stroke-width="8"/>`,
  code: `<path d="M-60 -60 L-130 0 L-60 60 M60 -60 L130 0 L60 60" stroke-width="8"/><path d="M24 -90 L-24 90" stroke="#ff8fc8" stroke-width="8"/>`,
  chart: `<path d="M-150 90 L150 90 M-150 90 L-150 -110"/><rect x="-120" y="20" width="40" height="70"/><rect x="-60" y="-20" width="40" height="110"/><rect x="0" y="-60" width="40" height="150"/><rect x="60" y="-30" width="40" height="120"/><path d="M-100 0 L-40 -40 L20 -90 L80 -60 L140 -110" stroke="#ff8fc8"/>`,
  people: `<circle cx="0" cy="-60" r="30"/><path d="M-60 40 Q-60 -20 0 -20 Q60 -20 60 40"/><circle cx="-110" cy="-30" r="24" opacity=".75"/><path d="M-160 50 Q-160 0 -110 0 Q-70 0 -64 20" opacity=".75"/><circle cx="110" cy="-30" r="24" opacity=".75"/><path d="M160 50 Q160 0 110 0 Q70 0 64 20" opacity=".75"/><path d="M-30 -130 L0 -150 L30 -130" stroke="#ff8fc8"/>`,
  plane: `<path d="M-120 20 L120 -10 Q150 -14 150 0 Q150 12 120 12 L-110 40 Z"/><path d="M0 4 L-60 70 L-30 70 L50 6 M10 -2 L-40 -60 L-14 -60 L56 -6 M-110 26 L-140 -10 L-122 -10 L-90 22"/><path d="M-300 120 Q-160 30 -130 40" stroke-dasharray="10 10" opacity=".6"/>`
};

function scene(o = {}) {
  const id = "k" + (uid++), r = rng((o.seed || 0) + uid * 977 + 13);
  const [c1, c2, c3] = PAL[o.pal || "dusk"];
  const hz = o.horizon ?? 370, sx = o.sunX ?? 560, R = o.sunR ?? 120;
  let s = `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
<linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset=".62" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></linearGradient>
<linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffeaa6"/><stop offset="1" stop-color="#ff5f9a"/></linearGradient>
<linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></linearGradient>
<filter id="${id}g" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<clipPath id="${id}d"><rect width="800" height="${hz}"/></clipPath></defs>
<rect width="800" height="500" fill="url(#${id}a)"/>`;
  if (o.stars) for (let i = 0; i < 46; i++) s += `<circle cx="${(r() * 800) | 0}" cy="${(r() * hz * .7) | 0}" r="${(r() * 1.4 + .3).toFixed(1)}" fill="#fff" opacity="${(r() * .6 + .2).toFixed(2)}"/>`;
  if (o.sun !== false) {
    const sy = hz - R * 0.35;
    s += `<g clip-path="url(#${id}d)"><circle cx="${sx}" cy="${sy}" r="${R}" fill="url(#${id}b)" opacity=".95"/>`;
    for (let i = 0; i < 6; i++) { const y = sy - R * 0.15 + i * R * 0.17; s += `<rect x="${sx - R}" y="${y.toFixed(1)}" width="${R * 2}" height="${(2 + i * 2.4).toFixed(1)}" fill="${c3}"/>`; }
    s += `</g>`;
  }
  if (o.city) {
    let x = -10;
    while (x < 810) { const w = 26 + r() * 46, h = 40 + r() * 110; s += `<rect x="${x.toFixed(0)}" y="${(hz - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${c2}" opacity=".45"/>`; x += w + 2; }
    x = -10;
    while (x < 810) {
      const w = 22 + r() * 40, h = 24 + r() * (r() > .8 ? 190 : 90);
      s += `<rect x="${x.toFixed(0)}" y="${(hz - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="#1b0f33"/>`;
      if (h > 70) for (let k = 0; k < 4; k++) s += `<rect x="${(x + 5 + r() * (w - 12)).toFixed(0)}" y="${(hz - h + 10 + r() * (h - 20)).toFixed(0)}" width="4" height="5" fill="#ffd9a8" opacity=".55"/>`;
      x += w + 3 + r() * 30;
    }
  }
  s += `<rect y="${hz}" width="800" height="${500 - hz}" fill="url(#${id}c)"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="${(sx - 140 + r() * 120).toFixed(0)}" y="${hz + 6 + i * 13}" width="${(60 + r() * 160).toFixed(0)}" height="2" fill="${c3}" opacity="${(.45 - i * .04).toFixed(2)}"/>`;
  if (o.palms !== false) s += palm(40, hz + 30, 260, 34, "#160b2a") + palm(110, hz + 40, 190, -18, "#160b2a") + palm(760, hz + 34, 240, -40, "#160b2a");
  if (o.motif) {
    const m = MOTIF[o.motif];
    s += `<g transform="translate(${o.mx ?? 400} ${o.my ?? 220}) scale(${o.ms ?? 1})" fill="none" stroke="${o.mc || "#fff4cc"}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" filter="url(#${id}g)">${m}</g>`;
  }
  return s + `</svg>`;
}

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const nl = t => esc(t).replace(/\n/g, "<br>");
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = t => t * t * (3 - 2 * t);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- reveal bookkeeping ----------
   First paint: sections fade in via IntersectionObserver as the user
   scrolls to them. On a language switch we rebuild the same containers
   in place, so new nodes should appear instantly, with no replay and
   no transition flicker. */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add("in");
  io.unobserve(en.target);
}), { rootMargin: "0px 0px -10% 0px" });   /* kein threshold: auch sehr hohe Elemente in kleinen Fenstern loesen aus */

function mount(container, html, instant) {
  container.innerHTML = html;
  if (instant || reduce) {
    container.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
  } else {
    container.querySelectorAll(".reveal").forEach(el => io.observe(el));
  }
}
function withoutTransitions(fn) {
  document.body.classList.add("no-anim");
  fn();
  document.body.offsetHeight; // reflow
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove("no-anim")));
}

/* ---------- render sections ---------- */
/* Responsive Varianten aus tools/build-images.ps1 (img/v3/<name>-<breite>.jpg).
   Im Feld widths stehen nur Breiten, die das Skript tatsaechlich erzeugt hat. */
function srcsetFor(name, widths) {
  return widths.map(w => `img/v3/${name}-${w}.jpg ${w}w`).join(", ");
}
/* B6: Foto aus einem Datensatz { img, widths, alt } (Nebenquests, Reise-Banner, Story).
   alt fehlt = dekorativ (leer). Ohne img gibt es kein <img>, der Aufrufer zeigt die Szene. */
function photo(p, sizes, eager) {   /* eager: Bild steht im ersten Bildschirm, sofort laden (H3) */
  const v3 = /^img\/v3\/(.+)-\d+\.jpg$/.exec(p.img);
  const set = v3 && p.widths ? ` srcset="${srcsetFor(v3[1], p.widths)}" sizes="${sizes}"` : "";
  return `<img src="${p.img}"${set} alt="${p.alt ? esc(tr(p.alt)) : ""}"${eager ? "" : ` loading="lazy"`} decoding="async">`;
}
const WRAP = "min(1600px, 100vw - 80px)";   /* wie --wrap in base.css */
const NCARD_SIZES = `(max-width: 860px) calc(100vw - 32px), calc(${WRAP} / 3)`;
const TRAVEL_SIZES = `(max-width: 860px) 810px, ${WRAP}`;   /* mobil: Banner 540 px hoch, Bild deckt ca. 810 px Breite */
const STORY_SIZES = `(max-width: 860px) calc(100vw - 32px), ${WRAP}`;
const BANNER_SIZES = `(max-width: 860px) calc(100vw - 32px), ${WRAP}`;
const BRIEF_SIZES = "(max-width: 560px) 520px, 800px";
const ARSENAL_SIZES = `(max-width: 860px) 1068px, ${WRAP}`;   /* breite Karte: auch mobil deckt das 3:1-Bild ca. 1070 px Breite */

function missionMedia(m, eager) {
  if (m.img) return `<div class="banner__media ${m.grade ? "banner__grade" : ""}" style="--pos:${m.pos || "50% 50%"};--pos-m:${m.posM || m.pos || "50% 50%"}">${photo({ img: m.img, widths: m.widths }, BANNER_SIZES, eager)}</div>`;
  return `<div class="banner__media">${scene(m.art)}</div>`;
}

function card(q, eager) {
  return `
  <article class="ncard">
    <div class="ncard__art"${q.pos ? ` style="--pos:${q.pos}"` : ""}>${q.img ? photo(q, NCARD_SIZES, eager) : scene(q.art)}</div>
    <div class="ncard__body"><h3>${esc(tr(q.title))}</h3><p>${esc(tr(q.text))}</p><small>${esc(tr(q.tag))}</small></div>
  </article>`;
}

/* Zeitraum einer Mission in der Sprache der Seite: „Now“ steht nur in den Daten */
const datesOf = m => m.dates.replace("Now", window.BM_I18N.t("mission.now"));
/* CV-Knoepfe: <a data-cv href="mailto:..."><span data-i18n="cv.request">. Eine Stelle entscheidet: content/site.js */
function applyCv() {
  const file = (window.BM_CONTENT.cv || {}).file;
  if (!file) return;
  document.querySelectorAll("a[data-cv]").forEach(a => {
    a.href = file; a.setAttribute("download", "");
    const s = a.querySelector("[data-i18n]");
    if (s) { s.dataset.i18n = "cv.download"; s.textContent = window.BM_I18N.t("cv.download"); }
  });
}
