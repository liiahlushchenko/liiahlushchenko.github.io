/* Сторінка проєкту: показує проєкт за адресою project.html?id=назва. Редагувати не потрібно. */
(function () {
  "use strict";
  var U = window.SiteUtil;
  if (!U.checkData()) return;
  var S = window.SITE, P = window.PROJECTS, C = window.CATEGORIES;
  var root = document.getElementById("project");

  var id = new URLSearchParams(location.search).get("id");
  var idx = -1;
  P.forEach(function (p, i) { if (p.id === id) idx = i; });

  if (idx < 0) {
    document.title = "Проєкт не знайдено — " + S.name;
    root.innerHTML = '<section class="p-hero wrap" style="padding-bottom:120px">' +
      '<a class="back-link" href="index.html#projects">← Усі проєкти</a>' +
      '<h1 class="p-title">Проєкт не знайдено</h1>' +
      '<p class="p-short">Можливо, посилання застаріло. Перегляньте всі проєкти на головній сторінці.</p></section>';
    return;
  }

  var p = P[idx];
  var catTitle = {}; C.forEach(function (c) { catTitle[c.id] = c.title; });

  // назва вкладки й опис для пошуковиків
  document.title = U.plain(p.title) + " — " + S.name;
  var md = document.querySelector('meta[name="description"]');
  if (md && U.show(p.short)) md.setAttribute("content", U.plain(p.short));

  var blockN = 0;
  function block(_, title, inner) {
    if (!inner) return "";
    blockN++;
    return '<section class="p-block reveal"><h2><small>' + String(blockN).padStart(2, "0") + "</small>" + title + "</h2>" + inner + "</section>";
  }
  function ul(arr, cls) {
    var l = U.list(arr);
    return l.length ? '<ul class="' + cls + '">' + l.map(function (x) { return "<li>" + U.text(x) + "</li>"; }).join("") + "</ul>" : "";
  }

  var cats = (p.categories || []).filter(function (c) { return catTitle[c]; }).map(function (c) {
    return '<a class="eyebrow" href="index.html?filter=' + encodeURIComponent(c) + '#projects">' + U.esc(catTitle[c]) + "</a>";
  }).join("");

  var meta = [
    ["Рік", p.year], ["Організація", p.organization], ["Роль", p.role],
    ["Категорія", (p.categories || []).map(function (c) { return catTitle[c]; }).filter(Boolean).join(", ")]
  ].filter(function (m) { return U.show(m[1]); }).map(function (m) {
    return '<div><dt class="eyebrow">' + m[0] + "</dt><dd>" + U.text(m[1]) + "</dd></div>";
  }).join("");

  var desc = U.list(p.description).map(function (t) { return "<p>" + U.text(t) + "</p>"; }).join("");
  var links = (p.links || []).filter(function (l) { return l && !U.isEmpty(l.url); });
  var linksHTML = links.length ? '<ul class="p-links">' + links.map(function (l) {
    return '<li><a href="' + U.esc(l.url) + '" target="_blank" rel="noopener">' + U.esc(l.title || l.url) + " <span aria-hidden=\"true\">↗</span></a></li>";
  }).join("") + "</ul>" : "";

  var n = 0, num = function () { n++; return String(n).padStart(2, "0"); };
  var body =
    block(num(), "Про проєкт", desc ? '<div class="p-text">' + desc + "</div>" : "") +
    block(num(), "Моя роль", U.show(p.role) ? '<p class="p-text">' + U.text(p.role) + "</p>" : "") +
    block(num(), "Мої завдання", ul(p.tasks, "p-list")) +
    block(num(), "Масштаб і результати", ul(p.results, "p-results")) +
    block(num(), "Партнери", ul(p.partners, "p-partners")) +
    block(num(), "Публікації та посилання", linksHTML);

  var hl = p.highlight && U.show(p.highlight.value)
    ? '<div class="p-hl"><strong>' + U.esc(p.highlight.value) + "</strong><span>" + U.text(p.highlight.label) + "</span></div>" : "";

  // галерея
  var photos = (p.photos || []).filter(function (ph) { return ph && !U.isEmpty(ph.src); });
  var gallery;
  if (photos.length) {
    gallery = photos.map(function (ph, i) {
      return '<figure class="g-item reveal"><button type="button" class="g-btn" data-i="' + i + '" aria-label="Відкрити фото ' + (i + 1) + (ph.caption ? ": " + U.esc(ph.caption) : "") + '">' +
        '<div class="media"><img src="' + U.esc(ph.src) + '" alt="' + U.esc(ph.caption || U.plain(p.title) + " — фото " + (i + 1)) + '" loading="lazy" decoding="async" onerror="SiteUtil.imgError(this)"></div></button>' +
        (ph.caption ? "<figcaption>" + U.esc(ph.caption) + "</figcaption>" : "") + "</figure>";
    }).join("");
  } else {
    gallery = [1, 2, 3, 4, 5, 6].map(function () {
      return '<div class="g-item g-ph"><div class="media">' + U.media(null, { label: "Місце для фото" }) + "</div></div>";
    }).join("");
  }

  var prev = P[(idx - 1 + P.length) % P.length], next = P[(idx + 1) % P.length];

  var isShort = p.size === "short" && photos.length > 0;

  var heroHTML =
    '<section class="p-hero wrap">' +
      '<a class="back-link" href="index.html#projects">← Усі проєкти</a>' +
      '<div class="p-cats">' + cats + "</div>" +
      '<h1 class="p-title">' + U.esc(p.title) + "</h1>" +
      (U.show(p.short) ? '<p class="p-short">' + U.text(p.short) + "</p>" : "") +
      '<dl class="p-meta">' + meta + "</dl>" +
      // у короткому фотокейсі велике фото не дублюємо — одразу галерея
      (isShort ? "" : '<div class="media p-cover">' + U.media(p.cover, { alt: U.plain(p.title), eager: true, label: "Головне фото проєкту" }) + "</div>") +
    "</section>";

  var bodyHTML =
    '<div class="wrap p-body">' +
      '<aside class="p-aside">' + hl +
        '<a class="btn btn--small" data-action="email">Написати мені <span class="arr">→</span></a>' +
      "</aside>" +
      "<div>" + body + "</div>" +
    "</div>";

  var galleryHTML = isShort
    ? '<section class="wrap gallery-section p-short-gallery" aria-label="Фото"><div class="gallery">' + gallery + "</div></section>"
    : ((!photos.length && S.hideUnfilled) ? "" : '<section class="wrap gallery-section" aria-labelledby="g-title">' +
      '<div class="section-head"><span class="section-num">Галерея</span><h2 class="section-title" id="g-title">Фото <em>з проєкту</em></h2>' +
      '<span class="eyebrow">' + (photos.length ? photos.length + " фото" : "") + "</span></div>" +
      '<div class="gallery">' + gallery + "</div>" +
      (photos.length ? "" : (S.hideUnfilled ? "" : '<p class="gallery-note"><span class="todo">✎ Фото ще не додано — див. README, розділ «Як додати фото»</span></p>')) +
    "</section>");

  var navHTML = P.length > 1 ? '<nav class="wrap p-nav" aria-label="Інші проєкти">' +
      '<a href="project.html?id=' + encodeURIComponent(prev.id) + '"><span class="eyebrow">← Попередній проєкт</span><span class="t">' + U.esc(prev.title) + "</span></a>" +
      '<a href="project.html?id=' + encodeURIComponent(next.id) + '"><span class="eyebrow">Наступний проєкт →</span><span class="t">' + U.esc(next.title) + "</span></a>" +
    "</nav>" : "";

  root.innerHTML = heroHTML + (isShort ? galleryHTML + bodyHTML : bodyHTML + galleryHTML) + navHTML;

  // відкрити фото
  root.addEventListener("click", function (e) {
    var b = e.target.closest(".g-btn");
    if (!b || !window.Lightbox) return;
    window.Lightbox.open(photos, +b.getAttribute("data-i"));
  });
})();
