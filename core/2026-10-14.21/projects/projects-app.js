// RGBY · project/ui_kits/projects/projects-app.jsx.txt
// RGBY · страница «Проекты» (релиз 2026-10-14.13): все опубликованные кейсы из общей базы content/cases/cases.js.
// Фильтр по направлению (чипы со счётчиками) и по клиенту; окно кейса — общий CaseModal (landing/sections-mid), листается внутри фильтра.
// Фильтр и открытый кейс живут в адресе (?dir=tv&client=…&case=k1) — ссылкой можно поделиться. Новые кейсы появляются сами: status "published" в базе.
const PJ_DIRS = [["ТВ/Медиа", "tv"], ["Брендинг", "branding"], ["Продакшн", "production"], ["Мультимедиа", "multimedia"], ["Веб", "web"], ["R&D", "rnd"]];
const pjPlural = n => {
  const a = n % 10,
    b = n % 100;
  return n + " " + (a === 1 && b !== 11 ? "проект" : a >= 2 && a <= 4 && (b < 12 || b > 14) ? "проекта" : "проектов");
};
// Шапка и форма берут VariantSwitch из страницы; здесь переключателей вариантов нет
function VariantSwitch() {
  return null;
}
const pjGo = h => {
  const el = document.querySelector(h);
  if (!el) return;
  (window.__scrollTo || window.scrollTo.bind(window))(el.getBoundingClientRect().top + scrollY - 40);
};
window.mainGo = window.mainGo || pjGo;
window.NAV = [];

// Кейсы в формате окна кейса (как в landing/data.js), но все направления, а не только ТВ/Медиа
function pjCases() {
  const img = window.RGBY_DATA.img,
    PH = ["case-k1-a.jpg", "case-k1-b.jpg", "case-k1-c.jpg", "hero-still.jpg"];
  const asImg = v => !v ? "" : /^(https?:|data:|\.|\/)/.test(v) ? v : img(v);
  const L = window.RGBY_CASES?.portfolio() || [];
  return L.map((c, i) => ({
    id: c.id,
    page: c.page,
    year: c.year,
    title: c.title,
    client: c.client,
    category: c.category,
    primary: c.primary,
    short: c.short,
    description: (c.description || []).join("\n\n"),
    services: (c.deliverables || []).join(", "),
    cover: asImg(c.media.cover) || img(PH[i % PH.length]),
    placeholder: !c.media.cover,
    gallery: (c.media.gallery || []).map(asImg),
    video: c.media.video,
    format: c.media.format,
    directions: c.directions || [],
    flagship: c.flagship,
    links: c.links,
    awards: c.awards
  }));
}
const pjQuery = () => {
  const q = new URLSearchParams(location.search);
  return {
    dir: q.get("dir") || "",
    client: q.get("client") || "",
    open: q.get("case") || ""
  };
};
function pjWrite(s) {
  const q = new URLSearchParams(location.search);
  [["dir", s.dir], ["client", s.client], ["case", s.open]].forEach(([k, v]) => {
    if (v) q.set(k, v);else q.delete(k);
  });
  const qs = q.toString();
  try {
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
  } catch (e) {}
}

// Тяжёлый скролл и размытие RG в подвале — как на главной (main-app); настройки скролла — опубликованные для главной (content/settings/main.js)
function usePjHeavyScroll(enabled, weight, speed) {
  enabled = enabled && !document.documentElement.classList.contains("is-touch");
  const cfg = React.useRef({
    weight,
    speed
  });
  cfg.current = {
    weight,
    speed
  };
  React.useEffect(() => {
    const root = document.documentElement;
    let target = scrollY,
      cur = target,
      raf = 0,
      ours = false,
      lt = 0;
    const max = () => root.scrollHeight - innerHeight;
    const loop = now => {
      const dt = lt ? Math.min(64, now - lt) : 16.7;
      lt = now;
      const k0 = .2 - cfg.current.weight / 100 * .185,
        k = 1 - Math.pow(1 - k0, dt / 16.7);
      cur += (target - cur) * k;
      if (Math.abs(target - cur) < .4) cur = target;
      ours = true;
      scrollTo(0, cur);
      if (cur !== target) raf = requestAnimationFrame(loop);else {
        raf = 0;
        lt = 0;
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onWheel = e => {
      if (!enabled || e.ctrlKey || root.style.overflow === "hidden") return;
      if (e.target.closest && e.target.closest("[data-lenis-prevent], .rg-modal, select")) return;
      e.preventDefault();
      const d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1) * cfg.current.speed;
      target = Math.max(0, Math.min(max(), target + d));
      kick();
    };
    const onScroll = () => {
      if (ours) {
        ours = false;
        return;
      }
      if (!raf) target = cur = scrollY;
    };
    window.__scrollTo = y => {
      y = Math.max(0, Math.min(max(), y));
      if (!enabled) {
        scrollTo({
          top: y,
          behavior: "smooth"
        });
        return;
      }
      target = y;
      kick();
    };
    root.classList.toggle("heavy", enabled);
    const resetMotion = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
        lt = 0;
      }
      ours = false;
      target = cur = scrollY;
    };
    const onMiddlePress = e => {
      if (e.button !== 1 || root.style.overflow === "hidden" ||
          e.target.closest?.("a, button, input, textarea, select, [contenteditable], [data-lenis-prevent]")) return;
      resetMotion();
    };
    addEventListener("pointerdown", onMiddlePress, { passive: true, capture: true });
    addEventListener("touchstart", resetMotion, {
      passive: true
    });
    addEventListener("wheel", onWheel, {
      passive: false
    });
    addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("heavy");
      removeEventListener("pointerdown", onMiddlePress, true);
      removeEventListener("touchstart", resetMotion);
      removeEventListener("wheel", onWheel);
      removeEventListener("scroll", onScroll);
    };
  }, [enabled]);
}
function usePjTailBlur() {
  React.useEffect(() => {
    let raf = 0;
    const f = () => {
      raf = 0;
      const trg = document.querySelector(".tail__rg i:not(.tail__rgb)"),
        trb = document.querySelector(".tail__rgb");
      if (!trg) return;
      const TOUCH = document.documentElement.classList.contains("is-touch"),
        vh = innerHeight,
        tail = trg.closest(".tail"),
        max = document.documentElement.scrollHeight - vh;
      const start = Math.max(0, tail.getBoundingClientRect().top + scrollY - vh),
        p = Math.min(1, Math.max(0, (scrollY - start) / Math.max(1, max - start)));
      const q = Math.min(1, Math.max(0, (p - .35) / .65)),
        e = q * q * (3 - 2 * q);
      if (TOUCH) {
        trg.style.filter = "";
        if (trb) trb.style.opacity = e.toFixed(3);
      } else {
        trg.style.filter = "blur(" + (40 + e * 50).toFixed(1) + "px) brightness(" + (1.08 + e * .27).toFixed(3) + ") saturate(" + (1.1 + e * .15).toFixed(3) + ")";
        if (trb) trb.style.opacity = "0";
      }
      const lift = Math.max(0, tail.getBoundingClientRect().bottom - vh);
      trg.style.transform = TOUCH ? "" : "translate3d(0," + (-lift).toFixed(1) + "px,0) scale(" + (1.18 + e * .3).toFixed(4) + ")";
      const veil = tail.querySelector(".tail__veil");
      if (veil) veil.style.opacity = ((.7 + .3 * p) * .35).toFixed(3);
    };
    const q = () => {
      if (!raf) raf = requestAnimationFrame(f);
    };
    f();
    const t = setTimeout(f, 300);
    addEventListener("scroll", q, {
      passive: true
    });
    addEventListener("resize", q);
    const ro = new ResizeObserver(() => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      f();
    });
    ro.observe(document.body);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      ro.disconnect();
      removeEventListener("scroll", q);
      removeEventListener("resize", q);
    };
  }, []);
}
// Проявление общих блоков (форма, подвал: классы .rv, .rv-clip) — как useMainReveal на главной; без него они остаются невидимыми
function usePjRevealRv() {
  React.useEffect(() => {
    const SEL = ".rv:not(.rv--in),.rv-clip:not(.rv--in)",
      seen = new WeakSet(),
      done = new WeakSet();
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) {
        e.target.classList.add("rv--in");
        done.add(e.target);
        io.unobserve(e.target);
      }
    }), {
      rootMargin: "0px 0px -8% 0px"
    });
    let raf = 0;
    const scan = () => {
      raf = 0;
      document.querySelectorAll(SEL).forEach(el => {
        if (done.has(el)) el.classList.add("rv--in");else if (!seen.has(el)) {
          seen.add(el);
          io.observe(el);
        }
      });
    };
    scan();
    const mo = new MutationObserver(() => {
      if (!raf) raf = requestAnimationFrame(scan);
    });
    mo.observe(document.getElementById("root"), {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"]
    });
    return () => {
      mo.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
}
// Карточки проявляются, когда доезжают до экрана; после смены фильтра — заново, лесенкой
function usePjReveal(count) {
  React.useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) {
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    }), {
      rootMargin: "0px 0px -6% 0px"
    });
    document.querySelectorAll(".pg-c:not(.is-in)").forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [count]);
}
function usePjChipDrag() {
  const drag = React.useRef(null);
  return {
    onPointerDown: e => {
      const track = e.currentTarget;
      drag.current = null;
      if (e.pointerType === "mouse" && e.button === 0 && track.scrollWidth > track.clientWidth) {
        drag.current = { id: e.pointerId, start: e.clientX, left: track.scrollLeft, moved: false };
      }
    },
    onPointerMove: e => {
      const d = drag.current;
      if (!d || d.id !== e.pointerId || !(e.buttons & 1)) return;
      const dx = e.clientX - d.start;
      if (!d.moved && Math.abs(dx) < 6) return;
      const track = e.currentTarget;
      if (!d.moved) track.setPointerCapture(e.pointerId);
      d.moved = true;
      track.scrollLeft = d.left - dx;
    },
    onPointerCancel: () => { drag.current = null; },
    onClickCapture: e => {
      if (e.detail && drag.current?.moved) {
        e.preventDefault();
        e.stopPropagation();
      }
      drag.current = null;
    }
  };
}
function PjHeader() {
  const {
      Logo,
      Button
    } = window.RGBYDS,
    Burger = window.MenuBurger;
  return /*#__PURE__*/React.createElement("header", {
    className: "m-hdr m-hdr--paper"
  }, /*#__PURE__*/React.createElement("a", {
    href: "../main/index.html",
    "aria-label": "RGBY \u2014 \u043D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E",
    className: "m-hdr__logo"
  }, /*#__PURE__*/React.createElement(Logo, {
    color: "currentColor"
  })), /*#__PURE__*/React.createElement("div", {
    className: "m-hdr__r"
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "blue",
    size: "m",
    onClick: () => pjGo("#brief")
  }, "Обсудить проект"), Burger ? /*#__PURE__*/React.createElement(Burger, {
    color: "currentColor"
  }) : null));
}
function PjCard({
  c,
  i,
  onOpen
}) {
  const alt = c.gallery.find(g => g && g !== c.cover);
  return /*#__PURE__*/React.createElement("li", {
    className: "pg-c" + (c.format === "vertical" ? " pg-c--v" : ""),
    style: {
      "--i": i % 6
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: window.__RGBY_RELEASE && c.page ? new URL((window.RGBY_BASE ?? "../../") + c.page, location.href).href : "?case=" + c.id,
    className: "pg-c__a",
    onClick: e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      onOpen(c.id);
    },
    "aria-label": c.title + " — " + c.client
  }, /*#__PURE__*/React.createElement("span", {
    className: "pg-c__m"
  }, /*#__PURE__*/React.createElement("img", {
    className: "pg-c__img",
    src: c.cover,
    alt: "",
    loading: i < 4 ? "eager" : "lazy",
    decoding: "async"
  }), alt ? /*#__PURE__*/React.createElement("img", {
    className: "pg-c__img pg-c__img--2",
    src: alt,
    alt: "",
    loading: "lazy",
    decoding: "async"
  }) : null, /*#__PURE__*/React.createElement("span", {
    className: "pg-c__go t-label",
    "aria-hidden": "true"
  }, "\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0435\u0439\u0441 ", /*#__PURE__*/React.createElement("span", null, "\u2192"))), /*#__PURE__*/React.createElement("span", {
    className: "pg-c__meta t-meta"
  }, /*#__PURE__*/React.createElement("b", null, c.client), c.year ? /*#__PURE__*/React.createElement("span", null, c.year) : null), /*#__PURE__*/React.createElement("span", {
    className: "pg-c__t"
  }, c.title), /*#__PURE__*/React.createElement("span", {
    className: "pg-c__d"
  }, c.short), /*#__PURE__*/React.createElement("span", {
    className: "pg-c__tags"
  }, c.directions.map(d => /*#__PURE__*/React.createElement("span", {
    key: d,
    className: d === c.primary ? "is-main" : ""
  }, d)))));
}
function PjGrid({ cases, onOpen }) {
  const { visible, more } = useMobileCaseList(cases, useMob(), "projects-case-list");
  usePjReveal(visible.length);
  return React.createElement(React.Fragment, null,
    React.createElement("ul", { className: "pg-grid", id: "projects-case-list" },
      visible.map((c, i) => React.createElement(PjCard, { key: c.id, c, i, onOpen }))
    ), more
  );
}
function ProjectsApp() {
  const S = (window.RGBY_SETTINGS || {}).main || {};
  usePjHeavyScroll(S.heavyScroll !== false, S.scrollWeight != null ? S.scrollWeight : 95, S.wheelSpeed != null ? S.wheelSpeed : 1.4);
  usePjTailBlur();
  usePjRevealRv();
  const chipDrag = usePjChipDrag();
  React.useEffect(() => {
    document.body.classList.add("hide-vsw");
  }, []);
  // полоса фильтра прилипает под липкой шапкой, когда та видна
  React.useEffect(() => {
    const s = document.querySelector(".sticky"),
      f = () => document.documentElement.style.setProperty("--pg-st", s && s.classList.contains("sticky--on") ? s.offsetHeight + "px" : "0px");
    const mo = new MutationObserver(f);
    if (s) mo.observe(s, {
      attributes: true,
      attributeFilter: ["class"]
    });
    f();
    addEventListener("resize", f);
    return () => {
      mo.disconnect();
      removeEventListener("resize", f);
    };
  }, []);
  const all = React.useMemo(pjCases, []);
  const [st, setSt] = React.useState(pjQuery);
  const set = p => setSt(s => {
    const n = {
      ...s,
      ...p
    };
    pjWrite(n);
    return n;
  });
  const clients = React.useMemo(() => [...new Set(all.map(c => c.client).filter(client => typeof client === "string" && client.trim()))].sort((a, b) => a.localeCompare(b, "ru")), [all]);
  const dirName = (PJ_DIRS.find(d => d[1] === st.dir) || [])[0] || "";
  const client = clients.includes(st.client) ? st.client : "";
  const byClient = all.filter(c => !client || c.client === client);
  const list = byClient.filter(c => !dirName || c.directions.includes(dirName));
  const dirs = PJ_DIRS.map(([t, s]) => [t, s, byClient.filter(c => c.directions.includes(t)).length, all.some(c => c.directions.includes(t))]).filter(d => d[3]);
  const fkey = st.dir + "|" + client;
  // телефон: чипы в одну строку с прокруткой — выбранный подкатываем в середину строки
  React.useEffect(() => {
    const c = document.querySelector(".pg-chip[aria-pressed=\"true\"]"),
      w = c && c.parentElement;
    if (!w || w.scrollWidth <= w.clientWidth + 1) return;
    const cr = c.getBoundingClientRect(),
      wr = w.getBoundingClientRect();
    w.scrollTo({
      left: Math.max(0, w.scrollLeft + cr.left - wr.left - (w.clientWidth - cr.width) / 2),
      behavior: "smooth"
    });
  }, [dirName]);
  // окно кейса листает только то, что сейчас в фильтре
  const idx = st.open ? list.findIndex(c => c.id === st.open) : -1;
  const mediaCases = React.useMemo(() => new Map((window.RGBY_DATA.cms.load().cases || []).map(c => [c.id, c])), []);
  const modalCases = list.map(c => mediaCases.get(c.id) || c);
  const open = id => set({
    open: id
  });
  const filtered = !!(dirName || client);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SiteSticky, {
    onBrief: () => pjGo("#brief"),
    label: "Обсудить проект"
  }), /*#__PURE__*/React.createElement(Menu, {
    go: pjGo,
    anim: "crt",
    hover: "vhs",
    bg: "light",
    glitch: "step"
  }), /*#__PURE__*/React.createElement("main", {
    className: "pg"
  }, /*#__PURE__*/React.createElement("section", {
    id: "top",
    className: "pg-top",
    "data-screen-label": "01 \u041F\u0440\u043E\u0435\u043A\u0442\u044B"
  }, /*#__PURE__*/React.createElement(PjHeader, null), /*#__PURE__*/React.createElement("nav", {
    className: "pg-crumbs t-meta",
    "aria-label": "\u0412\u044B \u0437\u0434\u0435\u0441\u044C"
  }, /*#__PURE__*/React.createElement("a", {
    href: "../main/index.html"
  }, "\u0413\u043B\u0430\u0432\u043D\u0430\u044F"), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "/"), /*#__PURE__*/React.createElement("span", {
    "aria-current": "page"
  }, "\u041F\u0440\u043E\u0435\u043A\u0442\u044B")), /*#__PURE__*/React.createElement("div", {
    className: "pg-top__row"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "pg-h"
  }, "\u041F\u0440\u043E\u0435\u043A\u0442\u044B", /*#__PURE__*/React.createElement("sup", {
    className: "pg-h__n"
  }, all.length)), /*#__PURE__*/React.createElement("p", {
    className: "pg-lead t-body-l"
  }, "\u0410\u0439\u0434\u0435\u043D\u0442\u0438\u043A\u0430 \u0438 \u044D\u0444\u0438\u0440 \u0442\u0435\u043B\u0435\u043A\u0430\u043D\u0430\u043B\u043E\u0432, \u0431\u0440\u0435\u043D\u0434\u0438\u043D\u0433, \u043F\u0440\u043E\u0434\u0430\u043A\u0448\u043D \u0438 \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u044D\u043A\u0440\u0430\u043D\u044B. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043A\u0435\u0439\u0441 \u2014 \u0432\u043D\u0443\u0442\u0440\u0438 \u0437\u0430\u0434\u0430\u0447\u0430, \u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0438 \u0447\u0442\u043E \u043C\u044B \u0441\u0434\u0435\u043B\u0430\u043B\u0438."))), /*#__PURE__*/React.createElement("section", {
    className: "pg-list",
    "aria-label": "\u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pg-bar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pg-chips",
    role: "group",
    "aria-label": "\u041D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
    ...chipDrag
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "pg-chip",
    "aria-pressed": !dirName,
    onClick: () => set({
      dir: ""
    })
  }, "\u0412\u0441\u0435", /*#__PURE__*/React.createElement("sup", null, byClient.length)), dirs.map(([t, s, n]) => /*#__PURE__*/React.createElement("button", {
    key: s,
    type: "button",
    className: "pg-chip",
    "aria-pressed": dirName === t,
    disabled: !n && dirName !== t,
    onClick: () => set({
      dir: dirName === t ? "" : s
    })
  }, t, /*#__PURE__*/React.createElement("sup", null, n)))), /*#__PURE__*/React.createElement("label", {
    className: "pg-sel" + (client ? " is-on" : "")
  }, /*#__PURE__*/React.createElement("span", {
    className: "pg-sr"
  }, "\u041A\u043B\u0438\u0435\u043D\u0442"), /*#__PURE__*/React.createElement("select", {
    value: client,
    onChange: e => set({
      client: e.target.value
    })
  }, /*#__PURE__*/React.createElement("option", {
    value: ""
  }, "\u0412\u0441\u0435 \u043A\u043B\u0438\u0435\u043D\u0442\u044B"), clients.map(c => /*#__PURE__*/React.createElement("option", {
    key: c,
    value: c
  }, c))), /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 10 6",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 1l4 4 4-4",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "pg-sum t-meta",
    "aria-live": "polite"
  }, /*#__PURE__*/React.createElement("span", null, filtered ? "Найдено: " + pjPlural(list.length) : pjPlural(list.length)), filtered ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "pg-reset",
    onClick: () => set({
      dir: "",
      client: ""
    })
  }, "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440 \xD7") : null), list.length ? React.createElement(PjGrid, { key: fkey, cases: list, onOpen: open }) : /*#__PURE__*/React.createElement("div", {
    className: "pg-empty"
  }, /*#__PURE__*/React.createElement("p", {
    className: "t-body-l"
  }, "\u041F\u043E\u0434 \u044D\u0442\u043E\u0442 \u0444\u0438\u043B\u044C\u0442\u0440 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442."), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "pg-reset",
    onClick: () => set({
      dir: "",
      client: ""
    })
  }, "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0441\u0435 \u043F\u0440\u043E\u0435\u043A\u0442\u044B")))), /*#__PURE__*/React.createElement("div", {
    className: "tail tail--b4 tail--light"
  }, /*#__PURE__*/React.createElement(TailBg, null), /*#__PURE__*/React.createElement(Brief, {
    budgetMode: "range",
    setBudgetMode: () => {},
    version: "b4",
    setVersion: () => {},
    sharedBg: true
  }), /*#__PURE__*/React.createElement(Footer, {
    sharedBg: true
  })), window.CaseModal ? /*#__PURE__*/React.createElement(CaseModal, {
    cases: modalCases,
    index: idx >= 0 ? idx : null,
    onClose: () => set({
      open: ""
    }),
    onNav: d => {
      if (idx >= 0) set({
        open: list[(idx + d + list.length) % list.length].id
      });
    }
  }) : null);
}
window.__rgbyPreloaded = true;
window.__dsReady.then(() => ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(ProjectsApp, null))).catch(e => {
  document.getElementById("root").textContent = "Ошибка загрузки: " + e.message;
  console.error(e);
});
