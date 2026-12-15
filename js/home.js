/* Головна сторінка: збирає блоки з даних у data/site.js і data/projects.js. Редагувати не потрібно. */
(function () {
  "use strict";
  var U = window.SiteUtil;
  if (!U.checkData()) return;
  var S = window.SITE, P = window.PROJECTS, C = window.CATEGORIES, G = window.GROUPS || {};
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Перший екран ---------- */
  var parts = String(S.name || "").split(" ");
  $("hero-name").innerHTML = "<span>" + U.esc(parts[0] || "") + "</span><em>" + U.esc(parts.slice(1).join(" ")) + "</em>";
  $("hero-role").textContent = S.role || "";
  $("hero-tagline").innerHTML = U.text(S.tagline);
  if (U.show(S.status)) { $("hero-status-text").innerHTML = U.text(S.status); }
  else { $("hero-status").remove(); }

  $("collage").innerHTML = (S.heroPhotos || []).slice(0, 3).map(function (ph, i) {
    return '<figure class="frame reveal reveal-d' + (i + 1) + '">' +
      '<div class="media">' + U.media(ph, { alt: U.plain(ph.caption), eager: i === 0, label: "Фото · " + U.plain(ph.caption) }) + "</div>" +
      (U.show(ph.caption) ? "<figcaption><b>0" + (i + 1) + "</b>" + U.text(ph.caption) + "</figcaption>" : "") +
      "</figure>";
  }).join("");

  /* ---------- Біжучий рядок ---------- */
  var words = (S.services || []).map(function (s) { return s.title; });
  var line = words.map(function (w) { return "<span>" + U.esc(w) + "</span>"; }).join("");
  $("ticker").innerHTML = line + line;

  /* ---------- Цифри ---------- */
  $("stats").innerHTML = (S.stats || []).map(function (s, i) {
    var isNum = typeof s.value === "number";
    return '<div class="stat reveal reveal-d' + (i % 4) + '">' +
      '<span class="stat__value"' + (isNum ? ' data-count="' + s.value + '"' : "") + ">" +
      (isNum ? s.value.toLocaleString("uk-UA") : U.esc(s.value)) +
      (s.suffix ? "<sup>" + U.esc(s.suffix) + "</sup>" : "") + "</span>" +
      '<span class="stat__label">' + U.text(s.label) + "</span></div>";
  }).join("");

  // анімація чисел
  var counters = document.querySelectorAll("[data-count]");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target, end = +el.getAttribute("data-count");
        var t0 = performance.now(), dur = 1400;
        (function tick(t) {
          var k = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
          el.firstChild.nodeValue = v.toLocaleString("uk-UA");
          if (k < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { io.observe(c); });
  }

  /* ---------- Проєкти та фільтри ---------- */
  var catTitle = {};
  C.forEach(function (c) { catTitle[c.id] = c.title; });

  var params = new URLSearchParams(location.search);
  var active = params.get("filter") || "all";
  if (active !== "all" && !catTitle[active]) active = "all";

  function countIn(cat) { return P.filter(function (p) { return (p.categories || []).indexOf(cat) > -1; }).length; }

  var filtersEl = $("filters");
  var fl = [{ id: "all", title: "Усі проєкти", n: P.length }].concat(
    C.map(function (c) { return { id: c.id, title: c.title, n: countIn(c.id) }; }).filter(function (c) { return c.n > 0; })
  );
  filtersEl.innerHTML = fl.map(function (f) {
    return '<button type="button" class="filter" data-filter="' + U.esc(f.id) + '" aria-pressed="' + (f.id === active) + '">' +
      U.esc(f.title) + '<span class="count">' + f.n + "</span></button>";
  }).join("");

  function cardHTML(p, wide, idx) {
    var cats = (p.categories || []).map(function (c) { return catTitle[c]; }).filter(Boolean);
    var hl = p.highlight && U.show(p.highlight.value)
      ? '<div class="card__hl"><strong>' + U.esc(p.highlight.value) + "</strong><span>" + U.text(p.highlight.label) + "</span></div>" : "";
    return '<article class="card' + (wide ? " card--wide" : "") + '" style="animation-delay:' + (idx * 70) + 'ms">' +
      '<a class="card__link" href="project.html?id=' + encodeURIComponent(p.id) + '">' +
        '<div class="media card__media">' + U.cover(p, { alt: U.plain(p.title) }) + "</div>" +
        '<div class="card__body">' +
          '<div class="card__meta"><span class="eyebrow">' + U.esc(cats[0] || "") + "</span>" +
            (U.show(p.year) ? '<span class="eyebrow">' + U.text(p.year) + "</span>" : "") + "</div>" +
          '<h3 class="card__title">' + U.esc(p.title) + "</h3>" +
          '<span class="card__org">' + U.text(p.organization) + "</span>" +
          '<p class="card__short">' + U.text(p.short) + "</p>" +
          hl +
        "</div>" +
      "</a></article>";
  }

  function shortHTML(p, idx) {
    var n = (p.photos || []).filter(function (x) { return x && !U.isEmpty(x.src); }).length;
    return '<article class="card card--short" style="animation-delay:' + (idx * 70) + 'ms">' +
      '<a class="card__link" href="project.html?id=' + encodeURIComponent(p.id) + '">' +
        '<div class="media card__media">' + U.cover(p, { alt: U.plain(p.title) }) + "</div>" +
        '<div class="card__body">' +
          '<div class="card__meta"><span class="eyebrow">Фотокейс' + (n ? " · " + n + " фото" : "") + "</span>" +
            (U.show(p.year) ? '<span class="eyebrow">' + U.text(p.year) + "</span>" : "") + "</div>" +
          '<h3 class="card__title">' + U.esc(p.title) + "</h3>" +
          '<p class="card__short">' + U.text(p.short) + "</p>" +
        "</div></a></article>";
  }

  // головні кейси: широка картка, потім дві поруч; одинока остання — теж широка
  function mainGrid(items, start) {
    return '<div class="projects-grid">' + items.map(function (p, i) {
      var wide = i % 3 === 0 || (i % 3 === 1 && i === items.length - 1);
      return cardHTML(p, wide, start + i);
    }).join("") + "</div>";
  }

  function render() {
    var list = active === "all" ? P : P.filter(function (p) { return (p.categories || []).indexOf(active) > -1; });
    var grid = $("projects-grid");
    $("projects-count").textContent = list.length + " " + plural(list.length, ["проєкт", "проєкти", "проєктів"]);
    if (!list.length) { grid.innerHTML = '<p class="empty-state">У цій категорії поки немає проєктів.</p>'; return; }
    // проєкти з однаковою групою, що йдуть поспіль, показуються разом
    var segs = [];
    list.forEach(function (p) {
      var g = p.group && G[p.group] ? p.group : "";
      var last = segs[segs.length - 1];
      if (last && last.g === g) last.items.push(p); else segs.push({ g: g, items: [p] });
    });
    var k = 0;
    grid.innerHTML = segs.map(function (sg) {
      var main = sg.items.filter(function (p) { return p.size !== "short"; });
      var short = sg.items.filter(function (p) { return p.size === "short"; });
      var html = (main.length ? mainGrid(main, k) : "") +
        (short.length ? '<div class="short-grid">' + short.map(function (p, i) { return shortHTML(p, k + main.length + i); }).join("") + "</div>" : "");
      k += sg.items.length;
      if (!sg.g) return '<div class="seg">' + html + "</div>";
      var gr = G[sg.g];
      return '<section class="seg seg--group" aria-label="' + U.esc(gr.title) + '">' +
        '<header class="group-head"><span class="eyebrow">Серія подій</span><h3 class="group-title">' + U.esc(gr.title) + "</h3>" +
        (U.show(gr.text) ? '<p class="group-text">' + U.text(gr.text) + "</p>" : "") + "</header>" + html + "</section>";
    }).join("");
  }
  function plural(n, f) {
    var m10 = n % 10, m100 = n % 100;
    return f[(m10 === 1 && m100 !== 11) ? 0 : (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) ? 1 : 2];
  }

  filtersEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-filter]");
    if (!b) return;
    active = b.getAttribute("data-filter");
    filtersEl.querySelectorAll("[data-filter]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    render();
    var url = new URL(location.href);
    if (active === "all") url.searchParams.delete("filter"); else url.searchParams.set("filter", active);
    try { history.replaceState(null, "", url.pathname + url.search + "#projects"); } catch (err) { /* file:// */ }
  });
  render();

  /* ---------- Про мене ---------- */
  $("about-portrait").innerHTML = '<div class="media">' + U.media({ src: S.portrait, position: "center top" }, { alt: S.name, label: "Ваше фото" }) + "</div>";
  $("about-lead").innerHTML = U.text(S.aboutLead);
  $("about-text").innerHTML = U.list(S.about).map(function (p) { return "<p>" + U.text(p) + "</p>"; }).join("");
  $("exp").innerHTML = (S.experience || []).map(function (x) {
    return '<li class="reveal"><span class="org">' + U.text(x.org) + '</span><span class="what">' + U.text(x.what) + "</span>" +
      '<span class="yrs">' + (U.show(x.years) ? U.text(x.years) : "") + "</span></li>";
  }).join("");

  /* ---------- Донори ---------- */
  var D = (S.donors || []).filter(function (d) { return d && U.show(d.name); });
  if (!D.length) { var ds = $("donors"); if (ds) ds.remove(); }
  else {
    $("donors-intro").innerHTML = (U.show(S.donorsIntro) ? U.text(S.donorsIntro) : "") +
      (U.show(S.donorsLink) ? ' <a class="link-arrow" href="' + U.esc(S.donorsLink) + '">Про грантові проєкти →</a>' : "");
    $("donors-list").innerHTML = D.map(function (d, i) {
      var mark = U.show(d.logo)
        ? '<img class="donor__logo" src="' + U.esc(d.logo) + '" alt="' + U.esc(d.name) + '" loading="lazy">'
        : '<span class="donor__name">' + U.esc(d.name) + "</span>";
      return '<li class="donor reveal reveal-d' + (i % 3) + '">' + mark +
        (U.show(d.note) ? '<span class="donor__note">' + U.esc(d.note) + "</span>" : "") + "</li>";
    }).join("");
  }

  /* ---------- Напрями ---------- */
  $("services-list").innerHTML = (S.services || []).map(function (s, i) {
    return '<div class="service reveal reveal-d' + (i % 3) + '"><span class="service__num">' + String(i + 1).padStart(2, "0") + "</span>" +
      '<h3 class="service__title">' + U.esc(s.title) + '</h3><p class="service__text">' + U.text(s.text) + "</p></div>";
  }).join("");

  /* ---------- Контакти ---------- */
  var lines = [];
  if (U.show(S.email)) lines.push('<a data-action="email">' + U.esc(S.email) + "</a>");
  if (U.show(S.phone)) lines.push('<a data-action="phone">' + U.esc(S.phone) + "</a>");
  if (U.show(S.telegram)) lines.push('<a data-action="telegram">Telegram ↗</a>');
  $("contact-lines").innerHTML = lines.join("");
  $("open-to").innerHTML = (S.openTo || []).map(function (r) { return "<li>" + U.esc(r) + "</li>"; }).join("");
})();
