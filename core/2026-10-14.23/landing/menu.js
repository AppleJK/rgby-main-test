var menuStore = { open: false, subs: /* @__PURE__ */ new Set(), set(v) {
  if (this.open === v) return;
  this.open = v;
  this.subs.forEach((f) => f());
}, toggle() {
  this.set(!this.open);
} };
function useMenuOpen() {
  const [, force] = React.useReducer((x) => x + 1, 0);
  React.useEffect(() => {
    menuStore.subs.add(force);
    return () => menuStore.subs.delete(force);
  }, []);
  return menuStore.open;
}
function MenuBurger({ color }) {
  const open = useMenuOpen();
  const { Burger } = window.RGBYDS;
  return /* @__PURE__ */ React.createElement(Burger, { open, onClick: () => menuStore.toggle(), color });
}
var MENU_ANIM = ["crt"];
var MENU_HOVER = ["vhs", "fill", "glitch", "roll"];
var MENU_BG = ["blue", "mesh", "grid", "light"];
var MENU_GLITCH = ["step"];
var GL_R = "#FF0A2B", GL_B = "#0A1FFF", GL_K = "var(--rgby-ink)";
var rnd = (a, b) => a + Math.random() * (b - a);
function glitchFrame() {
  const bands = [0, 1, 2, 3, 4].sort(() => Math.random() - 0.5).slice(0, 1 + (Math.random() * 3 | 0));
  const R = [], L = [], blocks = [];
  bands.forEach((b) => {
    const top = b * 20 + rnd(0, 6), h = rnd(8, 20), dep = rnd(4, 20), side = Math.random() < 0.6 ? R : L;
    side.push({ top, h, dep });
    const c = Math.random() < 0.5 ? GL_R : GL_B, out = rnd(0.04, 0.22).toFixed(3);
    blocks.push(side === R ? { top, h, left: 100 - dep - rnd(0, 6) + "%", right: "-" + out + "em", c } : { top, h, left: "-" + out + "em", right: 100 - dep - rnd(0, 6) + "%", c });
  });
  if (Math.random() < 0.55) {
    const t = rnd(0, 80), right = Math.random() < 0.5;
    blocks.push({ top: t, h: rnd(4, 14), left: right ? "calc(100% + " + rnd(0.02, 0.1).toFixed(3) + "em)" : "-" + rnd(0.12, 0.3).toFixed(3) + "em", right: right ? "-" + rnd(0.12, 0.3).toFixed(3) + "em" : "calc(100% + " + rnd(0.02, 0.1).toFixed(3) + "em)", c: GL_K });
  }
  if (Math.random() < 0.35) {
    const t = rnd(5, 90);
    blocks.push({ top: t, h: rnd(2, 5), left: rnd(-4, 20) + "%", right: rnd(-6, 30) + "%", c: Math.random() < 0.5 ? GL_R : GL_B });
  }
  R.sort((a, b) => a.top - b.top);
  L.sort((a, b) => b.top - a.top);
  const p = ["0% 0%", "100% 0%"];
  R.forEach((n) => p.push("100% " + n.top + "%", 100 - n.dep + "% " + n.top + "%", 100 - n.dep + "% " + (n.top + n.h) + "%", "100% " + (n.top + n.h) + "%"));
  p.push("100% 100%", "0% 100%");
  L.forEach((n) => p.push("0% " + (n.top + n.h) + "%", n.dep + "% " + (n.top + n.h) + "%", n.dep + "% " + n.top + "%", "0% " + n.top + "%"));
  return { clip: "polygon(" + p.join(",") + ")", x: rnd(-0.03, 0.03).toFixed(3) + "em", blocks };
}
function useStepGlitch(hl, gl, force) {
  const timer = React.useRef(0);
  const reset = () => {
    clearTimeout(timer.current);
    timer.current = 0;
    if (hl.current) {
      hl.current.style.removeProperty("--gl-clip");
      hl.current.style.removeProperty("--gl-x");
    }
    if (gl.current) [...gl.current.children].forEach((i) => {
      i.style.opacity = "0";
    });
  };
  const apply = (f) => {
    if (!hl.current || !gl.current) return;
    hl.current.style.setProperty("--gl-clip", f.clip);
    hl.current.style.setProperty("--gl-x", f.x);
    [...gl.current.children].forEach((i, k) => {
      const b = f.blocks[k];
      if (!b) {
        i.style.opacity = "0";
        return;
      }
      Object.assign(i.style, { opacity: "1", top: b.top + "%", height: b.h + "%", left: b.left, right: b.right, background: b.c });
    });
  };
  const clear = () => {
    if (hl.current) {
      hl.current.style.setProperty("--gl-clip", "none");
      hl.current.style.setProperty("--gl-x", "0em");
    }
    if (gl.current) [...gl.current.children].forEach((i) => {
      i.style.opacity = "0";
    });
  };
  const start = (el) => {
    if (!force && !el.closest(".menu--h-vhs.menu--g-step") || timer.current) return;
    let frames = 2 + (Math.random() * 3 | 0);
    const burst = () => {
      if (frames-- > 0) {
        apply(glitchFrame());
        timer.current = setTimeout(burst, rnd(35, 90));
      } else {
        clear();
        frames = 1 + (Math.random() * 4 | 0);
        timer.current = setTimeout(burst, rnd(120, 650));
      }
    };
    burst();
  };
  React.useEffect(() => reset, []);
  return { start, stop: reset };
}
function MenuLink({ href, label, i, num, small, onClick, external, current }) {
  const t = String(label);
  const hl = React.useRef(null), gl = React.useRef(null);
  const g = useStepGlitch(hl, gl);
  return /* @__PURE__ */ React.createElement(
    "a",
    {
      href,
      "aria-current": current ? "true" : void 0,
      className: "menu__item" + (small ? " menu__item--s" : "") + (current ? " menu__item--cur" : ""),
      style: { "--i": i },
      onClick: (e) => {
        g.stop();
        onClick && onClick(e);
      },
      target: external ? "_blank" : void 0,
      rel: external ? "noopener" : void 0,
      onMouseEnter: (e) => g.start(e.currentTarget),
      onMouseLeave: g.stop,
      onFocus: (e) => g.start(e.currentTarget),
      onBlur: g.stop
    },
    num ? /* @__PURE__ */ React.createElement("span", { className: "menu__num" }, num) : null,
    /* @__PURE__ */ React.createElement("span", { className: "menu__hl", ref: hl }, /* @__PURE__ */ React.createElement("span", { className: "menu__gl", ref: gl, "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null)), /* @__PURE__ */ React.createElement("span", { className: "menu__t" }, /* @__PURE__ */ React.createElement("span", { className: "menu__rise" }, /* @__PURE__ */ React.createElement("span", { className: "menu__roll", "data-t": t }, t))), /* @__PURE__ */ React.createElement("span", { className: "menu__arrow", "aria-hidden": "true" }, "→"))
  );
}
var SITE_ALL = [["Главная", "../main/index.html"], ["Проекты", "../projects/index.html"], ["ТВ/Медиа", "../landing/index.html"], ["Веб", "../web/index.html"], ["Продакшн", "../dir/production.html"], ["R&D", "../dir/rnd.html"], ["Брендинг", "../dir/branding.html"], ["Мультимедиа", "../dir/multimedia.html"]];
var SITE = window.__RGBY_LINKS ? SITE_ALL.filter(([, h]) => h in window.__RGBY_LINKS).map(([t, h]) => [t, window.__RGBY_LINKS[h], h]) : SITE_ALL;
var sitePath = (h) => h.replace(/^\.\.\//, "/").replace(/\/index\.html$/, "/");
function siteCurrent() {
  if (window.RGBY_BASE != null) {
    const here = location.pathname.replace(/index\.html$/, "");
    const hit2 = SITE.find(([, h]) => {
      try {
        return new URL(h, location.href).pathname.replace(/index\.html$/, "") === here;
      } catch (e) {
        return false;
      }
    });
    return hit2 ? hit2[1] : null;
  }
  const p = decodeURI(location.pathname).replace(/\/index(\.release)?(\.html)?$/, "/");
  const hit = SITE.find(([, h, o]) => o && p.endsWith(sitePath(o)) || (h.charAt(0) === "/" ? p === h : p.endsWith(sitePath(h))));
  return hit ? hit[1] : /web-v2\//.test(p) ? "../web/index.html" : null;
}
function pnavTone(nav) {
  if (!nav) return "ink";
  const x = innerWidth - Math.max(8, innerWidth * 0.02), y = innerHeight / 2;
  const list = document.elementsFromPoint(x, y) || [];
  let el = list.find((n) => !nav.contains(n) && !n.closest(".menu, .twk-panel, [data-twk]"));
  while (el && el !== document.documentElement) {
    const t = el.tagName;
    if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "IFRAME") return "paper";
    const s = getComputedStyle(el);
    if (s.backgroundImage && s.backgroundImage !== "none" && !/gradient/.test(s.backgroundImage)) return "paper";
    const m = s.backgroundColor.match(/[\d.]+/g);
    if (m && (m[3] === void 0 || +m[3] > 0.5)) {
      const [R, G, B] = m.map(Number), L = 0.2126 * R + 0.7152 * G + 0.0722 * B, sat = Math.max(R, G, B) - Math.min(R, G, B);
      return L > 170 && sat < 90 ? "ink" : "paper";
    }
    el = el.parentElement;
  }
  return "ink";
}
function navInDom(list) {
  const rows = (list || []).map(([t, h], k) => ({ t, h, k, el: h.charAt(0) === "#" ? document.querySelector(h) : null }));
  const ext = rows.filter((r) => r.h.charAt(0) !== "#"), on = rows.filter((r) => r.el);
  if (!on.length) return list || [];
  on.sort((a, b) => a.el === b.el ? a.k - b.k : a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
  return on.concat(ext).map((r) => [r.t, r.h]);
}
var PNAV_ICONS = {
  hub: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  about: "M7.5 8.5a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0M4 14.5a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0M11 14.5a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0-9 0",
  news: "M5 5h11v14H6a1 1 0 0 1-1-1zM16 9h3v9a1 1 0 0 1-2 0V9M8 9h5M8 12h5M8 15h3",
  clients: "M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z",
  projects: "M4 6h16v12H4zM10.5 9.5v5l4-2.5z",
  cases: "M4 6h16v12H4zM10.5 9.5v5l4-2.5z",
  awards: "M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 20h6M10 17h4",
  contacts: "M20 4L3 11l6.5 2.5L12 20zM9.5 13.5L20 4",
  why: "M13 3L5 14h6l-1 7 8-11h-6z",
  services: "M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4",
  team: "M9 11a3 3 0 1 0 0-6a3 3 0 0 0 0 6zM3.5 19a5.5 5.5 0 0 1 11 0M16 11a2.5 2.5 0 1 0 0-5M17 14.5a4.5 4.5 0 0 1 3.5 4.5",
  _: "M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8"
};
function pnavIcon(h) {
  return React.createElement("svg", { viewBox: "0 0 24 24" }, React.createElement("path", { d: PNAV_ICONS[String(h).replace(/^#/, "")] || PNAV_ICONS._, fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" }));
}
var pnavArc = (i, cur) => {
  const d = i - Math.max(0, cur);
  return { "--d": d, "--o": Math.max(0, 1 - Math.abs(d) * 0.32).toFixed(2) };
};
function PnavSwap({ cls, text, up }) {
  const [st, setSt] = React.useState({ k: 0, text, prev: null, up: false });
  const lastT = React.useRef(0);
  if (st.text !== text) {
    const now = performance.now(), quick = now - lastT.current < 350;
    lastT.current = now;
    setSt({ k: st.k + 1, text, prev: quick ? null : st.text, up, quick });
  }
  const inRef = React.useRef(null), [w, setW] = React.useState(null);
  React.useLayoutEffect(() => {
    const el = inRef.current;
    if (!el) return;
    setW(Math.ceil(el.getBoundingClientRect().width));
    if (!window.ResizeObserver) return;
    const ro = new ResizeObserver(() => setW(Math.ceil(el.getBoundingClientRect().width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [st.k]);
  React.useEffect(() => {
    if (st.prev == null) return;
    const t = setTimeout(() => setSt((s) => s.k === st.k ? { ...s, prev: null } : s), 250);
    return () => clearTimeout(t);
  }, [st.k]);
  return /* @__PURE__ */ React.createElement("span", { className: cls + " pnav__sw" + (st.up ? " is-up" : "") + (st.quick ? " is-quick" : ""), style: w != null ? { width: w } : void 0 }, st.prev != null && /* @__PURE__ */ React.createElement("span", { key: "o" + st.k, className: "pnav__sw-o", "aria-hidden": "true" }, st.prev), /* @__PURE__ */ React.createElement("span", { key: "i" + st.k, ref: inRef, className: "pnav__sw-i" + (st.k ? " is-new" : "") }, st.text));
}
function activeSectionIndex(rows) {
  const vh = window.innerHeight;
  const atEnd = document.documentElement.scrollHeight - vh - window.scrollY <= 4;
  let hit = -1, nearest = -Infinity;
  rows.forEach(([, h], i) => {
    if (!h.startsWith("#")) return;
    const el = document.getElementById(h.slice(1));
    if (!el || !el.getClientRects().length) return;
    const top = el.getBoundingClientRect().top;
    const contacts = h === "#contacts" && (atEnd || top <= vh - Math.min(120, vh * 0.25));
    if ((top <= vh * 0.42 || contacts) && top >= nearest) {
      hit = i;
      nearest = top;
    }
  });
  return hit;
}
function PageNav({ go }) {
  React.useEffect(() => {
    if (!document.documentElement.hasAttribute("data-pnav")) document.documentElement.setAttribute("data-pnav", "dock");
  }, []);
  const open = useMenuOpen(), [NAVS, setNavs] = React.useState(() => window.NAV || []);
  React.useEffect(() => {
    const upd = () => setNavs((prev) => {
      const nx = navInDom(window.NAV);
      return nx.map((r) => r[1]).join() === prev.map((r) => r[1]).join() ? prev : nx;
    });
    upd();
    const t1 = setTimeout(upd, 400), t2 = setTimeout(upd, 1500);
    const mo = new MutationObserver(() => {
      clearTimeout(mo.t);
      mo.t = setTimeout(upd, 120);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(mo.t);
      mo.disconnect();
    };
  }, []);
  const [tone, setTone] = React.useState("ink"), navRef = React.useRef(null);
  const [cur, setCur] = React.useState(-1), [show, setShow] = React.useState(false), [sheet, setSheet] = React.useState(false), [p, setP] = React.useState(0);
  React.useEffect(() => {
    const footer = document.querySelector("#contacts");
    const hasNav = NAVS.some(([, h]) => h === "#contacts");
    if (hasNav) footer?.classList.add("ftr--with-pnav");
    let raf = 0;
    const f = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      setCur(activeSectionIndex(NAVS));
      try {
        const tn = pnavTone(navRef.current);
        setTone(tn);
      } catch (e) {
      }
      setShow(scrollY > innerHeight * 0.6);
      setP(max > 0 ? Math.min(1, scrollY / max) : 0);
    };
    const q = () => {
      if (!raf) raf = requestAnimationFrame(f);
    };
    const layout = window.ResizeObserver && new ResizeObserver(q);
    if (layout && footer) {
      layout.observe(footer);
      layout.observe(document.body);
    }
    f();
    addEventListener("scroll", q, { passive: true });
    addEventListener("resize", q);
    return () => {
      if (layout) layout.disconnect();
      footer?.classList.remove("ftr--with-pnav");
      cancelAnimationFrame(raf);
      removeEventListener("scroll", q);
      removeEventListener("resize", q);
    };
  }, [NAVS]);
  React.useEffect(() => {
    if (!show) setSheet(false);
  }, [show]);
  const lastCur = React.useRef(cur), up = cur < lastCur.current;
  React.useEffect(() => {
    lastCur.current = cur;
  }, [cur]);
  if (!NAVS.length || NAVS.every(([, h]) => h.charAt(0) !== "#")) return null;
  const to = (e, h) => {
    e.preventDefault();
    setSheet(false);
    go(h);
  };
  const c = NAVS[cur];
  return /* @__PURE__ */ React.createElement("nav", { ref: navRef, className: "pnav pnav--" + tone + (show && !open ? " is-on" : "") + (sheet ? " is-sheet" : ""), "aria-label": "Разделы страницы", style: { "--p": p } }, /* @__PURE__ */ React.createElement("ol", { className: "pnav__rail" }, NAVS.map(([t, h], i) => /* @__PURE__ */ React.createElement("li", { key: h, style: pnavArc(i, cur) }, /* @__PURE__ */ React.createElement("a", { href: h, onClick: (e) => to(e, h), className: "pnav__i" + (i === cur ? " is-cur" : "") + (i < cur ? " is-past" : ""), "aria-current": i === cur ? "location" : void 0 }, /* @__PURE__ */ React.createElement("span", { className: "pnav__ic", "aria-hidden": "true" }, pnavIcon(h)), /* @__PURE__ */ React.createElement("span", { className: "pnav__t" }, t), /* @__PURE__ */ React.createElement("span", { className: "pnav__n" }, String(i + 1).padStart(2, "0")), /* @__PURE__ */ React.createElement("i", { className: "pnav__tick" }))))), /* @__PURE__ */ React.createElement("button", { type: "button", className: "pnav__pill", onClick: () => setSheet((s) => !s), "aria-expanded": sheet }, /* @__PURE__ */ React.createElement("i", { className: "pnav__bar" }), /* @__PURE__ */ React.createElement(PnavSwap, { cls: "pnav__n", text: c ? String(cur + 1).padStart(2, "0") : "—", up }), /* @__PURE__ */ React.createElement(PnavSwap, { cls: "pnav__t", text: c ? c[0] : "Разделы", up }), /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 10 6", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: "M1 5l4-4 4 4", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }))));
}
function Menu({ go, anim: animProp = "crt", hover = "vhs", bg = "light", glitch = "step", setAnim, setHover, setBg, setGlitch }) {
  const { Logo, Burger } = window.RGBYDS;
  const Noise = window.Noise;
  const anim = "crt";
  const open = useMenuOpen();
  const onClose = React.useCallback(() => menuStore.set(false), []);
  React.useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  const tiles = React.useMemo(() => {
    const out = [];
    for (let r = 0; r < 7; r++) for (let c = 0; c < 12; c++) out.push(Math.round((c + r * 1.4) * 22 + Math.random() * 60));
    return out;
  }, []);
  const CLOSE_MS = { top: 620, crt: 620, channel: 760, grid: 1300 };
  const [closing, setClosing] = React.useState(false);
  const [prevOpen, setPrevOpen] = React.useState(open);
  if (prevOpen !== open) {
    setPrevOpen(open);
    setClosing(!open);
  }
  React.useEffect(() => {
    if (!closing) return;
    const t = setTimeout(() => setClosing(false), CLOSE_MS[anim] || 900);
    return () => clearTimeout(t);
  }, [closing]);
  const live = open || closing;
  React.useEffect(() => {
    if (!live) return;
    const root = document.documentElement, prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [live]);
  const [cur, setCur] = React.useState(null);
  React.useEffect(() => {
    if (!open) return;
    const rows = navInDom(window.NAV || []);
    setCur(rows[activeSectionIndex(rows)]?.[1] || null);
  }, [open]);
  const nav = (e, h) => {
    e.preventDefault();
    onClose();
    setTimeout(() => go(h), (CLOSE_MS[anim] || 650) + 40);
  };
  const PNAV = React.useMemo(() => live ? navInDom(window.NAV) : window.NAV || [], [live]);
  const here = siteCurrent();
  const page = (e, h) => {
    e.preventDefault();
    if (h === here) {
      onClose();
      setTimeout(() => go("#top"), (CLOSE_MS[anim] || 650) + 40);
      return;
    }
    location.href = h;
  };
  const N = SITE.length + NAV.length;
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(PageNav, { go }), /* @__PURE__ */ React.createElement("div", { className: "menu menu--a-" + anim + " menu--h-" + hover + " menu--g-" + glitch + " menu--bg-" + bg + (open ? " menu--open" : "") + (closing ? " menu--closing" : ""), "aria-hidden": !open, role: "dialog", "aria-label": "Меню" }, /* @__PURE__ */ React.createElement("div", { className: "menu__bg" }, bg === "mesh" ? /* @__PURE__ */ React.createElement("div", { className: "menu__mesh" }, /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null)) : null, bg === "grid" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "menu__cols" }, Array.from({ length: 12 }).map((_, k) => /* @__PURE__ */ React.createElement("i", { key: k }))), /* @__PURE__ */ React.createElement("div", { className: "menu__rows" }), /* @__PURE__ */ React.createElement("div", { className: "menu__bars" }, /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null))) : null, (bg === "mesh" || bg === "light") && Noise && live ? /* @__PURE__ */ React.createElement(Noise, { className: "menu__grain" }) : null, bg === "light" ? /* @__PURE__ */ React.createElement("div", { className: "menu__lines" }) : null, /* @__PURE__ */ React.createElement("i", { className: "menu__glow" })), anim === "channel" && live ? /* @__PURE__ */ React.createElement("div", { key: open ? "o" : "c", className: "menu__static" }, Noise ? /* @__PURE__ */ React.createElement(Noise, { className: "menu__static-grain", strong: true }) : null, /* @__PURE__ */ React.createElement("i", null)) : null, anim === "grid" ? /* @__PURE__ */ React.createElement("div", { className: "menu__tiles" }, tiles.map((d, k) => /* @__PURE__ */ React.createElement("i", { key: k, style: { "--dl": d + "ms" } }))) : null, /* @__PURE__ */ React.createElement("div", { className: "menu__in" }, /* @__PURE__ */ React.createElement("div", { className: "hdr menu__fade" }, /* @__PURE__ */ React.createElement("div", { className: "hdr__l" }, /* @__PURE__ */ React.createElement(Logo, { color: "currentColor" }), /* @__PURE__ */ React.createElement("span", { className: "menu__live" }, /* @__PURE__ */ React.createElement("b", null), "В эфире")), /* @__PURE__ */ React.createElement(Burger, { open, onClick: onClose, color: "currentColor" })), /* @__PURE__ */ React.createElement("div", { className: "menu__body" }, /* @__PURE__ */ React.createElement("nav", { className: "menu__nav", "aria-label": "Разделы сайта" }, SITE.map(([t, h], k) => /* @__PURE__ */ React.createElement(MenuLink, { key: h, href: h, i: k, num: k ? String(k).padStart(2, "0") : "00", onClick: (e) => page(e, h), label: t, current: here === h }))), PNAV.some(([, h]) => h.charAt(0) === "#") ? /* @__PURE__ */ React.createElement("nav", { className: "menu__page", "aria-label": "На этой странице" }, /* @__PURE__ */ React.createElement("span", { className: "menu__page-k menu__fade" }, "На этой странице"), PNAV.map(([t, h], k) => /* @__PURE__ */ React.createElement(MenuLink, { small: true, key: h, href: h, i: SITE.length + k, onClick: (e) => nav(e, h), label: t, current: cur === h }))) : null), /* @__PURE__ */ React.createElement("div", { className: "menu__foot" }, /* @__PURE__ */ React.createElement("div", { className: "menu__contacts" }, /* @__PURE__ */ React.createElement(MenuLink, { small: true, i: N, href: "mailto:hello@rgby.ru", label: "hello@rgby.ru" }), /* @__PURE__ */ React.createElement(MenuLink, { small: true, i: N + 1, href: "tel:+78047007370", label: "+7(804) 700-73-70" }), /* @__PURE__ */ React.createElement(MenuLink, { small: true, i: N + 2, href: "https://t.me/hellorgby", external: true, label: "@hellorgby" })), /* @__PURE__ */ React.createElement(MenuLink, { small: true, i: N + 3, href: "#brief", onClick: (e) => nav(e, "#brief"), label: "Обсудить проект" })), setAnim ? /* @__PURE__ */ React.createElement("div", { className: "menu__vsw menu__fade" }, /* @__PURE__ */ React.createElement(VariantSwitch, { label: "Ховер", value: hover, options: MENU_HOVER, onChange: setHover }), /* @__PURE__ */ React.createElement(VariantSwitch, { label: "Фон", value: bg, options: MENU_BG, onChange: setBg })) : null)));
}
function SiteSticky({ onBrief, label = "Обсудить проект", homeHref = "#top" }) {
  const { Logo, Button } = window.RGBYDS;
  const menuOpen = useMenuOpen();
  const [show, setShow] = React.useState(false), [hold, setHold] = React.useState(false), prev = React.useRef(menuOpen);
  React.useEffect(() => {
    let raf = 0;
    const f = () => {
      raf = 0;
      const h = document.getElementById("top");
      setShow(h ? h.getBoundingClientRect().bottom < 0 : scrollY > innerHeight);
    };
    const q = () => {
      if (!raf) raf = requestAnimationFrame(f);
    };
    f();
    addEventListener("scroll", q, { passive: true });
    addEventListener("resize", q);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", q);
      removeEventListener("resize", q);
    };
  }, []);
  React.useEffect(() => {
    if (prev.current && !menuOpen) {
      setHold(true);
      const t = setTimeout(() => setHold(false), 900);
      prev.current = menuOpen;
      return () => clearTimeout(t);
    }
    prev.current = menuOpen;
  }, [menuOpen]);
  return /* @__PURE__ */ React.createElement("div", { className: "sticky" + (show && !menuOpen && !hold ? " sticky--on" : "") }, /* @__PURE__ */ React.createElement("a", { href: homeHref, "aria-label": homeHref === "#top" ? "RGBY" : "RGBY — на главную", style: { display: "flex", color: "var(--rgby-ink)" } }, /* @__PURE__ */ React.createElement(Logo, null)), /* @__PURE__ */ React.createElement("div", { className: "hdr__r" }, /* @__PURE__ */ React.createElement(Button, { variant: "blue", size: "m", onClick: onBrief }, label), /* @__PURE__ */ React.createElement(MenuBurger, { color: "var(--rgby-ink)" })));
}
Object.assign(window, { SiteSticky, SITE, PageNav, useStepGlitch, Menu, menuStore, useMenuOpen, MenuBurger, MENU_ANIM, MENU_HOVER, MENU_BG, MENU_GLITCH });
