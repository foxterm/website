(function () {
  const hostname = window.location.hostname;
  const isCnDomain = hostname.endsWith(".cn");
  const elements = document.querySelectorAll(
    isCnDomain ? ".is-cn" : ".is-intl",
  );
  elements.forEach((el) =>
    el.style.setProperty("display", "inline-flex", "important"),
  );
})();

/* ===== Dynamic Copyright Year ===== */
(function () {
  const START = 2026;
  const NOW = new Date().getFullYear();
  const label = NOW > START ? START + "\u2013" + NOW : String(START);
  document.querySelectorAll("[data-copyright-year]").forEach(function (el) {
    el.textContent = label;
  });
})();

/* ===== Ambient background: pointer-tracked glow ===== */
(function () {
  var bg = document.querySelector(".ambient-bg");
  if (!bg) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var frame = 0;
  var x = "50vw";
  var y = "50vh";

  window.addEventListener(
    "pointermove",
    function (event) {
      x = event.clientX + "px";
      y = event.clientY + "px";
      if (frame) return;
      frame = window.requestAnimationFrame(function () {
        frame = 0;
        bg.style.setProperty("--pointer-x", x);
        bg.style.setProperty("--pointer-y", y);
        bg.classList.add("ambient-bg--pointer");
      });
    },
    { passive: true },
  );
})();

/* ===== Language / Domain Detection Banner (JS-injected) ===== */
(function () {
  const LS_KEY = "foxterm.langPrompt.dismissed";
  const SS_KEY = "foxterm.langPrompt.session";
  const CN_DOMAIN = "https://foxterm.cn";
  const INTL_DOMAIN = "https://foxterm.app";

  let dismissed = false;
  try {
    dismissed =
      !!sessionStorage.getItem(SS_KEY) || !!localStorage.getItem(LS_KEY);
  } catch (e) {
    /* storage unavailable */
  }

  const hostname = window.location.hostname;
  const isCnDomain = hostname.endsWith(".cn");

  const LANG_PATHS = [
    "/",
    "/zh-hans/",
    "/zh-hant/",
    "/ja/",
    "/de/",
    "/ru/",
    "/es/",
    "/fr/",
    "/ko/",
    "/pt-br/",
  ];

  const COUNTRY_LANG = {
    CN: "/zh-hans/",
    TW: "/zh-hant/",
    HK: "/zh-hant/",
    MO: "/zh-hant/",
    SG: "/zh-hans/",
    MY: "/zh-hans/",
    JP: "/ja/",
    DE: "/de/",
    AT: "/de/",
    CH: "/de/",
    RU: "/ru/",
    BY: "/ru/",
    ES: "/es/",
    FR: "/fr/",
    KR: "/ko/",
    BR: "/pt-br/",
    PT: "/pt-br/",
    US: "/",
    GB: "/",
    AU: "/",
    CA: "/",
    NZ: "/",
    IE: "/",
  };

  const CN_PROMPT = {
    msg: "检测到你在国内，要前往 foxterm.cn 吗？",
    go: "前往 foxterm.cn",
    dismiss: "不再提示",
    close: "关闭",
  };

  const INTL_PROMPT = {
    msg: "You're on the China site. Switch to foxterm.app?",
    go: "Go to foxterm.app",
    dismiss: "Don't show again",
    close: "Close",
  };

  const EN_PROMPT = {
    msg: "Your region recommends the English version. Switch?",
    go: "Go to English version",
    dismiss: "Don't show again",
    close: "Close",
  };

  const COPY = {
    "zh-hans": {
      name: "简体中文",
      msg: "你所在地区推荐使用{lang}版本，要切换吗？",
      go: "前往简体中文版",
      dismiss: "不再提示",
      close: "关闭",
    },
    "zh-hant": {
      name: "繁體中文",
      msg: "你目前所在地區推薦使用{lang}版本，要切換嗎？",
      go: "前往繁體中文版",
      dismiss: "不再提示",
      close: "關閉",
    },
    ja: {
      name: "日本語",
      msg: "お住まいの地域では{lang}版が推奨されています。切り替えますか？",
      go: "日本語版へ",
      dismiss: "今後表示しない",
      close: "閉じる",
    },
    de: {
      name: "Deutsch",
      msg: "Für Ihren Standort wird die {lang}-Version empfohlen. Möchten Sie wechseln?",
      go: "Zur deutschen Version",
      dismiss: "Nicht mehr anzeigen",
      close: "Schließen",
    },
    ru: {
      name: "Русский",
      msg: "Для вашего региона рекомендуется {lang}-версия. Переключить?",
      go: "Перейти на русскую версию",
      dismiss: "Больше не показывать",
      close: "Закрыть",
    },
    es: {
      name: "Español",
      msg: "Para tu región recomendamos la versión en {lang}. ¿Deseas cambiar?",
      go: "Ir a la versión en español",
      dismiss: "No volver a mostrar",
      close: "Cerrar",
    },
    fr: {
      name: "Français",
      msg: "Pour votre région, la version en {lang} est recommandée. Voulez-vous changer ?",
      go: "Passer à la version française",
      dismiss: "Ne plus afficher",
      close: "Fermer",
    },
    ko: {
      name: "한국어",
      msg: "현재 지역에서는 {lang} 버전이 권장됩니다. 전환하시겠습니까?",
      go: "한국어 버전으로",
      dismiss: "다시 표시하지 않음",
      close: "닫기",
    },
    "pt-br": {
      name: "Português",
      msg: "Para sua região, recomendamos a versão em {lang}. Deseja mudar?",
      go: "Ir para a versão em português",
      dismiss: "Não mostrar novamente",
      close: "Fechar",
    },
  };

  function createBanner() {
    const box = document.createElement("div");
    box.id = "lang-prompt";
    box.className = "lang-prompt";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-live", "polite");
    box.setAttribute("aria-label", "Language suggestion");
    box.hidden = true;
    box.innerHTML =
      '<div class="lang-prompt-card">' +
      '<span class="fox-logo-icon lang-prompt-logo" aria-hidden="true"></span>' +
      '<p id="lang-prompt-msg" class="lang-prompt-msg"></p>' +
      '<div class="lang-prompt-actions">' +
      '<a id="lang-prompt-go" class="lang-prompt-btn lang-prompt-btn-primary" href="#"></a>' +
      '<button id="lang-prompt-dismiss" type="button" class="lang-prompt-btn lang-prompt-btn-ghost"></button>' +
      "</div>" +
      '<button id="lang-prompt-close" type="button" class="lang-prompt-close" aria-label="Close">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
      '<path d="M6 6l12 12M18 6L6 18"></path>' +
      "</svg>" +
      "</button>" +
      "</div>";
    document.body.appendChild(box);
    return box;
  }

  function showBanner(box, msg, goText, goHref, dismissText, closeLabel) {
    const msgEl = document.getElementById("lang-prompt-msg");
    const goEl = document.getElementById("lang-prompt-go");
    const dismissEl = document.getElementById("lang-prompt-dismiss");
    const closeEl = document.getElementById("lang-prompt-close");
    if (!msgEl || !goEl || !dismissEl || !closeEl) return;
    msgEl.textContent = msg;
    goEl.textContent = goText;
    goEl.href = goHref;
    dismissEl.textContent = dismissText;
    closeEl.setAttribute("aria-label", closeLabel);
    dismissEl.addEventListener("click", function () {
      try {
        localStorage.setItem(LS_KEY, "1");
      } catch (e) {
        /* ignore */
      }
      box.hidden = true;
    });
    closeEl.addEventListener("click", function () {
      try {
        sessionStorage.setItem(SS_KEY, "1");
      } catch (e) {
        /* ignore */
      }
      box.hidden = true;
    });
    box.hidden = false;
  }

  function findTargetByCountry(cc) {
    const path = COUNTRY_LANG[cc];
    if (!path) return null;
    for (let i = 0; i < LANG_PATHS.length; i++) {
      if (LANG_PATHS[i] === path) return path;
    }
    return null;
  }

  function isOnPath(path) {
    if (path === "/") {
      return (
        window.location.pathname === "/" ||
        window.location.pathname === "/index.html" ||
        !/^\/[a-z]{2}(?:-[a-z]{2,})?\//.test(window.location.pathname)
      );
    }
    return window.location.pathname.startsWith(path);
  }

  function buildTargetUrl(targetPath) {
    const pathname = window.location.pathname;
    const search = window.location.search;
    const match = pathname.match(/^\/([a-z]{2}(?:-[a-z]{2,})?)\//);
    let rest;
    if (match) {
      rest = pathname.slice(match[0].length);
    } else if (pathname === "/" || pathname === "/index.html") {
      rest = "";
    } else {
      rest = pathname.slice(1);
    }
    return targetPath + rest + search;
  }

  // Point every App Store link at the visitor's own storefront. Apple's
  // /us/ URL redirects Chinese visitors to the CN storefront homepage
  // because the app has a localized Chinese name, so the app page would
  // otherwise be unreachable from that link.
  function applyStorefront(cc) {
    const storefront = String(cc || "").toLowerCase();
    if (!/^[a-z]{2}$/.test(storefront)) return;
    document.querySelectorAll('a[href*="apps.apple.com"]').forEach(function (a) {
      try {
        const url = new URL(a.getAttribute("href"), window.location.href);
        if (!/\/id\d+/.test(url.pathname)) return;
        const path = url.pathname.replace(
          /^\/[a-z]{2}(?=\/|$)/i,
          "/" + storefront,
        );
        if (!/^\/[a-z]{2}(?=\/|$)/i.test(path))
          url.pathname = "/" + storefront + path;
        else url.pathname = path;
        a.setAttribute("href", url.origin + url.pathname + url.search);
      } catch (e) {
        /* ignore malformed links */
      }
    });
  }

  async function init() {
    let cc = null;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(function () {
        ctrl.abort();
      }, 1000);
      const res = await fetch("https://foxterm.cn/geo", {
        signal: ctrl.signal,
      });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        const raw = data && data.geo && data.geo.countryCodeAlpha2;
        cc = raw ? String(raw).toUpperCase() : null;
      }
    } catch (e) {
      /* geo failed */
    }

    if (!cc) return;
    applyStorefront(cc);
    if (dismissed) return;

    const box = createBanner();

    if (cc === "CN" && !isCnDomain) {
      const c = CN_PROMPT;
      showBanner(
        box,
        c.msg,
        c.go,
        CN_DOMAIN + window.location.pathname + window.location.search,
        c.dismiss,
        c.close,
      );
      return;
    }

    if (cc !== "CN" && isCnDomain) {
      const d = INTL_PROMPT;
      showBanner(
        box,
        d.msg,
        d.go,
        INTL_DOMAIN + window.location.pathname + window.location.search,
        d.dismiss,
        d.close,
      );
      return;
    }

    const targetPath = findTargetByCountry(cc);
    if (!targetPath || isOnPath(targetPath)) return;

    const url = buildTargetUrl(targetPath);

    if (targetPath === "/") {
      const e = EN_PROMPT;
      showBanner(box, e.msg, e.go, url, e.dismiss, e.close);
    } else {
      const key = targetPath.slice(1, -1);
      const t = COPY[key];
      if (!t) return;
      showBanner(
        box,
        t.msg.replace(/\{lang\}/g, t.name),
        t.go,
        url,
        t.dismiss,
        t.close,
      );
    }
  }

  init();
})();

/* ===== Engineering Advisory card: pointer-tracked spotlight ===== */
(function () {
  var cards = document.querySelectorAll("[data-advisory-card]");
  if (!cards.length) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  cards.forEach(function (card) {
    var frame = 0;
    var nextX = "72%";
    var nextY = "18%";

    card.addEventListener("pointermove", function (event) {
      var rect = card.getBoundingClientRect();
      nextX = (((event.clientX - rect.left) / rect.width) * 100).toFixed(1) + "%";
      nextY = (((event.clientY - rect.top) / rect.height) * 100).toFixed(1) + "%";
      if (frame) return;
      frame = window.requestAnimationFrame(function () {
        frame = 0;
        card.style.setProperty("--advisory-x", nextX);
        card.style.setProperty("--advisory-y", nextY);
      });
    });

    card.addEventListener("pointerleave", function () {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      card.style.removeProperty("--advisory-x");
      card.style.removeProperty("--advisory-y");
    });
  });
})();

/* ===== Mobile navigation: close after navigation / outside click / Escape ===== */
(function () {
  var menus = document.querySelectorAll(".mobile-menu");
  if (!menus.length) return;

  document.addEventListener("click", function (event) {
    menus.forEach(function (menu) {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    menus.forEach(function (menu) {
      if (menu.open) {
        menu.open = false;
        var summary = menu.querySelector("summary");
        if (summary) summary.focus();
      }
    });
  });

  menus.forEach(function (menu) {
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.open = false;
      });
    });
  });
})();

/* ===== Product showcase: spotlight + thumbnail rail ===== */
(function () {
  var roots = document.querySelectorAll("[data-showcase]");
  if (!roots.length) return;

  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  roots.forEach(function (root) {
    var slides = Array.prototype.slice.call(
      root.querySelectorAll("[data-showcase-slide]"),
    );
    var thumbs = Array.prototype.slice.call(
      root.querySelectorAll("[data-showcase-thumb]"),
    );
    var titleEl = root.querySelector("[data-showcase-title]");
    var bodyEl = root.querySelector("[data-showcase-body]");
    var countEl = root.querySelector("[data-showcase-count]");
    var rail = root.querySelector(".showcase__rail");
    var stage = root.querySelector(".showcase__stage");
    var prev = root.querySelector("[data-showcase-prev]");
    var next = root.querySelector("[data-showcase-next]");
    if (!slides.length || !thumbs.length) return;

    var current = 0;

    function pad(n) {
      return n < 10 ? "0" + n : String(n);
    }

    function activate(index, options) {
      current = ((index % slides.length) + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        if (i === current) slide.removeAttribute("hidden");
        else slide.setAttribute("hidden", "");
      });
      thumbs.forEach(function (thumb, i) {
        var active = i === current;
        thumb.classList.toggle("is-active", active);
        thumb.setAttribute("aria-selected", active ? "true" : "false");
        thumb.tabIndex = active ? 0 : -1;
      });
      if (titleEl)
        titleEl.textContent = thumbs[current].getAttribute("data-title") || "";
      if (bodyEl)
        bodyEl.textContent = thumbs[current].getAttribute("data-body") || "";
      if (countEl)
        countEl.textContent =
          pad(current + 1) + " / " + pad(slides.length);
      if (rail) {
        var thumb = thumbs[current];
        var left =
          thumb.offsetLeft - (rail.clientWidth - thumb.offsetWidth) / 2;
        left = Math.max(0, left);
        if (rail.scrollTo) {
          rail.scrollTo({
            left: left,
            behavior:
              reduceMotion || (options && options.instant)
                ? "auto"
                : "smooth",
          });
        } else {
          rail.scrollLeft = left;
        }
      }
      if (options && options.focus) thumbs[current].focus();
    }

    thumbs.forEach(function (thumb, i) {
      thumb.addEventListener("click", function () {
        activate(i);
      });
      thumb.addEventListener("keydown", function (event) {
        var key = event.key;
        if (key === "ArrowRight" || key === "ArrowDown") {
          event.preventDefault();
          activate(i + 1, { focus: true });
        } else if (key === "ArrowLeft" || key === "ArrowUp") {
          event.preventDefault();
          activate(i - 1, { focus: true });
        } else if (key === "Home") {
          event.preventDefault();
          activate(0, { focus: true });
        } else if (key === "End") {
          event.preventDefault();
          activate(slides.length - 1, { focus: true });
        }
      });
    });

    if (prev)
      prev.addEventListener("click", function () {
        activate(current - 1);
      });
    if (next)
      next.addEventListener("click", function () {
        activate(current + 1);
      });

    if (stage) {
      var startX = 0;
      var startY = 0;
      var tracking = false;
      stage.addEventListener(
        "touchstart",
        function (event) {
          if (event.touches.length !== 1) return;
          tracking = true;
          startX = event.touches[0].clientX;
          startY = event.touches[0].clientY;
        },
        { passive: true },
      );
      stage.addEventListener(
        "touchend",
        function (event) {
          if (!tracking) return;
          tracking = false;
          var touch = event.changedTouches[0];
          var dx = touch.clientX - startX;
          var dy = touch.clientY - startY;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6) {
            activate(current + (dx < 0 ? 1 : -1));
          }
        },
        { passive: true },
      );
    }

    activate(0, { instant: true });
  });
})();

/* ===== Floating page navigation (anchor rail) ===== */
(function () {
  var nav = document.querySelector("[data-page-nav]");
  if (!nav) return;
  var toggle = nav.querySelector("[data-page-nav-toggle]");
  var links = Array.prototype.slice.call(
    nav.querySelectorAll("[data-page-nav-link]"),
  );
  var items = links
    .map(function (link) {
      return {
        link: link,
        el: document.getElementById(link.getAttribute("data-page-nav-link")),
      };
    })
    .filter(function (item) {
      return !!item.el;
    });

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });
  }
  document.addEventListener("click", function (event) {
    if (!nav.classList.contains("is-open")) return;
    if (!nav.contains(event.target)) setOpen(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setOpen(false);
  });
  links.forEach(function (link) {
    link.addEventListener("click", function () {
      setOpen(false);
    });
  });

  var activeId = "";
  function update() {
    if (!items.length) return;
    var probe = window.scrollY + Math.min(window.innerHeight * 0.3, 260);
    var current = items[0];
    for (var i = 0; i < items.length; i++) {
      var top = items[i].el.getBoundingClientRect().top + window.scrollY;
      if (top <= probe) current = items[i];
    }
    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4
    ) {
      current = items[items.length - 1];
    }
    var nextId = current.link.getAttribute("data-page-nav-link");
    if (nextId === activeId) return;
    activeId = nextId;
    items.forEach(function (item) {
      var isActive = item.link === current.link;
      item.link.classList.toggle("is-active", isActive);
      if (isActive) item.link.setAttribute("aria-current", "location");
      else item.link.removeAttribute("aria-current");
    });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      update();
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();

/* ===== Architecture and large-file cards: pointer-tracked spotlight ===== */
(function () {
  var cards = document.querySelectorAll("[data-spotlight-card]");
  if (!cards.length) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  cards.forEach(function (card) {
    var frame = 0;
    var nextX = "50%";
    var nextY = "0%";

    card.addEventListener("pointermove", function (event) {
      var rect = card.getBoundingClientRect();
      nextX =
        (((event.clientX - rect.left) / rect.width) * 100).toFixed(1) + "%";
      nextY =
        (((event.clientY - rect.top) / rect.height) * 100).toFixed(1) + "%";
      if (frame) return;
      frame = window.requestAnimationFrame(function () {
        frame = 0;
        card.style.setProperty("--spot-x", nextX);
        card.style.setProperty("--spot-y", nextY);
      });
    });

    card.addEventListener("pointerleave", function () {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      card.style.removeProperty("--spot-x");
      card.style.removeProperty("--spot-y");
    });
  });
})();
