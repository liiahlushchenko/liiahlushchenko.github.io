/* Перегляд фото у збільшеному форматі: стрілки, свайп, клавіші ← → та Esc. Редагувати не потрібно. */
(function () {
  "use strict";
  var U = window.SiteUtil;
  var dlg, img, cap, counter, items = [], i = 0, lastFocus;

  function build() {
    dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Перегляд фото");
    dlg.innerHTML =
      '<div class="lb-top"><span class="lb-count" aria-live="polite"></span>' +
      '<button type="button" class="lb-btn lb-close" aria-label="Закрити">✕</button></div>' +
      '<div class="lb-stage"><img alt="">' +
      '<button type="button" class="lb-btn lb-prev" aria-label="Попереднє фото">←</button>' +
      '<button type="button" class="lb-btn lb-next" aria-label="Наступне фото">→</button></div>' +
      '<p class="lb-caption"></p>';
    document.body.appendChild(dlg);
    img = dlg.querySelector("img"); cap = dlg.querySelector(".lb-caption"); counter = dlg.querySelector(".lb-count");

    dlg.querySelector(".lb-close").addEventListener("click", close);
    dlg.querySelector(".lb-prev").addEventListener("click", function () { go(-1); });
    dlg.querySelector(".lb-next").addEventListener("click", function () { go(1); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    });
    dlg.addEventListener("close", function () { document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); });
    // клік по темному тлу закриває
    dlg.querySelector(".lb-stage").addEventListener("click", function (e) { if (e.target === this) close(); });

    // свайп на телефоні
    var x0 = null;
    dlg.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    });
  }

  function show() {
    var it = items[i];
    img.src = it.src;
    img.alt = it.caption || "Фото " + (i + 1);
    img.style.animation = "none"; void img.offsetWidth; img.style.animation = "";
    cap.innerHTML = it.caption ? U.esc(it.caption) : "";
    counter.textContent = (i + 1) + " / " + items.length;
    var multi = items.length > 1;
    dlg.querySelector(".lb-prev").hidden = !multi;
    dlg.querySelector(".lb-next").hidden = !multi;
    // підвантажити сусіднє фото заздалегідь
    if (multi) { var pre = new Image(); pre.src = items[(i + 1) % items.length].src; }
  }
  function go(d) { i = (i + d + items.length) % items.length; show(); }
  function close() { dlg.close(); }

  window.Lightbox = {
    open: function (list, index) {
      if (!dlg) build();
      items = list; i = index || 0;
      lastFocus = document.activeElement;
      show();
      document.body.style.overflow = "hidden";
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
      dlg.querySelector(".lb-close").focus();
    }
  };
})();
