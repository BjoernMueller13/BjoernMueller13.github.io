/* =========================================================
   rechtliches.html: Bildnachweise aus content/images.js rendern.
   Lädt nach i18n.js und content/images.js. Listet alle Einträge mit
   source "commons" oder "gemini-von-commons"; die Eigen-/KI-Bilder
   stehen als Sammelzeile in der Seite. Texte über BM_I18N.t().
   ========================================================= */
(function () {
  "use strict";

  var I18N = window.BM_I18N;
  if (!I18N) return;
  var t = I18N.t, tr = I18N.tr;

  var CREDIT_SOURCES = ["commons", "gemini-von-commons", "unsplash", "gemini-von-unsplash"];

  function el(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (text != null) n.textContent = text;
    return n;
  }

  function link(href, text) {
    var a = el("a", "legal__link", text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  // Titel: optionales Feld "title" ({de,en,es} oder String), sonst Dateiname ohne Endung
  function titleOf(entry) {
    if (entry.title) return tr(entry.title);
    var base = String(entry.file || "").split("/").pop().replace(/\.[a-z0-9]+$/i, "");
    return base.replace(/_/g, " ");
  }

  // "changes" ist ein interner deutscher Freitext. Beginnt er mit "keine", wird
  // er durch die übersetzte Standardformulierung ersetzt (interne Hinweise
  // in Klammern bleiben so aus der öffentlichen Seite).
  function changesOf(entry) {
    var c = (entry.changes || "").trim();
    if (!c) return "";
    if (/^keine\b/i.test(c)) return t("legal.img.unchanged");
    return c;
  }

  function row(labelKey, valueNode) {
    var wrap = el("div");
    wrap.appendChild(el("dt", null, t(labelKey)));
    var dd = el("dd");
    if (typeof valueNode === "string") dd.textContent = valueNode; else dd.appendChild(valueNode);
    wrap.appendChild(dd);
    return wrap;
  }

  function renderEntry(entry) {
    var li = el("li");
    li.appendChild(el("strong", null, titleOf(entry)));
    var dl = el("dl", "legal__kv");
    if (entry.author) dl.appendChild(row("legal.lbl.author", entry.author));
    if (entry.license) {
      dl.appendChild(row("legal.lbl.license", entry.licenseUrl ? link(entry.licenseUrl, entry.license) : entry.license));
    }
    if (entry.sourceUrl) {
      dl.appendChild(row("legal.lbl.source", link(entry.sourceUrl, entry.source === "commons" ? t("legal.src.commons") : entry.sourceUrl)));
    }
    var ch = changesOf(entry);
    if (ch) dl.appendChild(row("legal.lbl.changes", ch));
    li.appendChild(dl);
    return li;
  }

  function render() {
    document.title = t("legal.pageTitle");

    var list = document.getElementById("legalImages");
    if (!list) return;
    var images = (window.BM_CONTENT && window.BM_CONTENT.images) || [];
    var credits = images.filter(function (e) { return CREDIT_SOURCES.indexOf(e.source) !== -1 && !(e.source === "unsplash" && e.file.indexOf("img/") !== 0); });

    list.textContent = "";
    if (!credits.length) {
      list.appendChild(el("li", null, t("legal.img.empty")));
    } else {
      credits.forEach(function (e) { list.appendChild(renderEntry(e)); });
    }
    list.setAttribute("data-count", String(credits.length));
  }

  render();
  window.addEventListener("bm:langchange", render);
})();
