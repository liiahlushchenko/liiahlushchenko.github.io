/* Спільні функції для всіх сторінок. Редагувати не потрібно. */
(function () {
  "use strict";
  var S = window.SITE || {};

  var U = {};

  U.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  U.isEmpty = function (s) { return s == null || (typeof s === "string" && s.trim() === ""); };
  U.isTodo = function (s) { return typeof s === "string" && /^\s*\[[\s\S]*\]\s*$/.test(s); };
  U.hasTodo = function (s) { return typeof s === "string" && /\[[^\]]+\]/.test(s); };

  /* Чи показувати значення (порожні — ні; [поля] — залежно від hideUnfilled) */
  U.show = function (s) {
    if (U.isEmpty(s)) return false;
    if (U.isTodo(s) && S.hideUnfilled) return false;
    return true;
  };
  U.list = function (arr) { return (arr || []).filter(U.show); };

  /* Текст: «[…]»-фрагменти підсвічуються або ховаються */
  U.text = function (s) {
    if (U.isEmpty(s)) return "";
    return U.esc(s).replace(/\s*\[([^\]]+)\]/g, function (m, inner) {
      if (S.hideUnfilled) return "";
      return ' <span class="todo" title="Поле для заповнення">✎ ' + inner + "</span>";
    }).trim();
  };
  /* Простий текст без HTML (для заголовків вкладки, alt тощо) */
  U.plain = function (s) { return String(s || "").replace(/\s*\[[^\]]*\]/g, "").trim(); };

  /* Фото або акуратне «місце для фото» */
  U.media = function (photo, opts) {
    opts = opts || {};
    var src = photo && photo.src;
    var label = opts.label || "Місце для фото";
    if (U.isEmpty(src)) {
      return '<div class="ph" role="img" aria-label="' + U.esc(label) + '"><span class="ph__label">' + U.esc(label) + "</span></div>";
    }
    var pos = (photo.position || "center");
    return '<img src="' + U.esc(src) + '" alt="' + U.esc(opts.alt || "") + '"' +
      (opts.eager ? ' fetchpriority="high"' : ' loading="lazy"') +
      ' decoding="async" style="object-position:' + U.esc(pos) + '" onerror="SiteUtil.imgError(this)">';
  };
  /* Обкладинка проєкту: фото, а якщо фото ще немає — типографічна обкладинка */
  U.cover = function (p, opts) {
    if (p.cover && !U.isEmpty(p.cover.src)) return U.media(p.cover, opts);
    var big = p.highlight && U.show(p.highlight.value) ? p.highlight.value : "";
    var cap = p.highlight && U.show(p.highlight.label) ? U.plain(p.highlight.label) : U.plain(p.organization);
    return '<div class="ph ph--type" role="img" aria-label="' + U.esc(U.plain(p.title)) + '">' +
      (big ? '<span class="ph__big">' + U.esc(big) + "</span>" : "") +
      '<span class="ph__cap">' + U.esc(cap) + "</span></div>";
  };
  U.imgError = function (img) {
    var path = img.getAttribute("src");
    var box = document.createElement("div");
    box.className = "ph ph--error";
    box.innerHTML = '<span class="ph__label">Файл не знайдено: ' + U.esc(path) + "</span>";
    img.replaceWith(box);
  };

  /* Повідомлення внизу екрана */
  var toastEl, toastTimer;
  U.toast = function (msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast"; toastEl.setAttribute("role", "status"); toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, 3200);
  };

  /* Кнопки Email / LinkedIn / CV — беруть дані з data/site.js */
  U.bindActions = function (root) {
    (root || document).querySelectorAll("[data-action]").forEach(function (el) {
      var a = el.getAttribute("data-action");
      var val = S[a];
      // поле порожнє в data/site.js — кнопку не показуємо
      if (U.isEmpty(val)) { el.remove(); return; }
      if (a === "email") el.setAttribute("href", "mailto:" + val);
      else if (a === "phone") el.setAttribute("href", "tel:" + val.replace(/[^\d+]/g, ""));
      else el.setAttribute("href", val);
      if (a === "cv") el.setAttribute("download", "");
      if (a === "linkedin" || a === "telegram") { el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener"); }
    });
  };

  /* Поява елементів під час прокручування */
  U.reveal = function (root) {
    var els = (root || document).querySelectorAll(".reveal:not(.is-in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    els.forEach(function (e) { io.observe(e); });
  };

  /* Перевірка, що файли даних прочиталися без помилок */
  U.checkData = function () {
    var bad = [];
    if (!window.SITE) bad.push("data/site.js");
    if (!window.PROJECTS || !window.CATEGORIES) bad.push("data/projects.js");
    if (!bad.length) return true;
    var box = document.createElement("div");
    box.className = "data-error"; box.setAttribute("role", "alert");
    box.innerHTML = "<strong>Схоже, у файлі " + bad.join(" та ") + " є помилка.</strong><br>" +
      "Найчастіше це пропущена кома між блоками, зайва кома або лапки \" усередині тексту (замініть їх на «ялинки»). " +
      "Поверніть останню зміну або порівняйте з прикладом у файлі.";
    document.body.prepend(box);
    return false;
  };

  /* Шапка і мобільне меню */
  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 12); };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

    var btn = document.querySelector(".menu-toggle");
    var nav = document.getElementById("nav");
    if (!btn || !nav) return;
    var close = function () {
      document.documentElement.classList.remove("menu-open");
      btn.setAttribute("aria-expanded", "false");
      btn.querySelector(".label").textContent = "Меню";
    };
    btn.addEventListener("click", function () {
      var open = document.documentElement.classList.toggle("menu-open");
      btn.setAttribute("aria-expanded", String(open));
      btn.querySelector(".label").textContent = open ? "Закрити" : "Меню";
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    window.addEventListener("resize", function () { if (window.innerWidth > 860) close(); });
  }

  function initFooter() {
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    document.querySelectorAll("[data-site-name]").forEach(function (el) { el.textContent = S.name || ""; });
  }

  window.SiteUtil = U;

  document.documentElement.classList.add("js");
  document.addEventListener("DOMContentLoaded", function () {
    initHeader(); initFooter(); U.bindActions(); U.reveal();
  });
})();
