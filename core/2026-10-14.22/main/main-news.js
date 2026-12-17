const NewsOld = (props) => React.createElement(window.NewsV1, props);
const NX_KIND = { "Статья": "44,79,255", "Кейс": "0,165,0", "Событие": "199,0,0", "Награда": "199,165,0", "Дайджест": "100,34,106" };
const NX_STEP = { v4: [7, 7], v5: [8, 4], v6: [8, 4] };
const NX_MONTHS = ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"];
const nxPrevent = (e) => e.preventDefault();
const nxKc = (n) => ({ "--kc": NX_KIND[n.kind] || "6,16,37" });
const nxEase = (el) => {
  if (el.__nxRaf) return;
  const step = () => {
    const s = el.__nx;
    s.x += (s.tx - s.x) * 0.12;
    s.y += (s.ty - s.y) * 0.12;
    el.style.setProperty("--px", s.x.toFixed(4));
    el.style.setProperty("--py", s.y.toFixed(4));
    if (Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) > 8e-4) el.__nxRaf = requestAnimationFrame(step);
    else el.__nxRaf = 0;
  };
  el.__nxRaf = requestAnimationFrame(step);
};
const nxTilt = (e) => {
  const el = e.currentTarget, r = el.getBoundingClientRect();
  el.__nx = el.__nx || { x: 0, y: 0, tx: 0, ty: 0 };
  el.__nx.tx = (e.clientX - r.left) / r.width - 0.5;
  el.__nx.ty = (e.clientY - r.top) / r.height - 0.5;
  nxEase(el);
};
const nxUntilt = (e) => {
  const el = e.currentTarget;
  if (!el.__nx) return;
  el.__nx.tx = 0;
  el.__nx.ty = 0;
  nxEase(el);
};
const NxMeta = ({ n }) => /* @__PURE__ */ React.createElement("span", { className: "nx-meta t-label" }, /* @__PURE__ */ React.createElement("span", null, n.date.slice(0, 5)));
const NxCorner = () => /* @__PURE__ */ React.createElement("span", { className: "nx-corner", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("i", null, "↗"));
function useNxReveal(ref, deps) {
  React.useEffect(() => {
    const host = ref.current;
    if (!host) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      host.querySelectorAll("[data-nx]").forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((es) => {
      let k = 0;
      es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left).forEach((e) => {
        e.target.style.setProperty("--st", k++ * 75 + "ms");
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    host.querySelectorAll("[data-nx]:not(.is-in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, deps);
}
function NxBar({ shown, total, left, step, more, portal, toPortal, label, tg, ext }) {
  const { Button } = window.RGBYDS;
  return /* @__PURE__ */ React.createElement("div", { className: "m-news__bar" }, /* @__PURE__ */ React.createElement("span", { className: "m-news__count t-label" }, /* @__PURE__ */ React.createElement("span", null, String(shown).padStart(2, "0"), " / ", String(total).padStart(2, "0"), label ? " · " + label : ""), /* @__PURE__ */ React.createElement("i", null, /* @__PURE__ */ React.createElement("b", { style: { transform: "scaleX(" + (total ? shown / total : 0).toFixed(3) + ")" } }))), left > 0 ? /* @__PURE__ */ React.createElement("button", { type: "button", className: "m-news__more nx-press", onClick: more }, /* @__PURE__ */ React.createElement("span", { className: "t-h3-l" }, "Показать ещё"), /* @__PURE__ */ React.createElement("span", { className: "t-label" }, "+", Math.min(step, left))) : /* @__PURE__ */ React.createElement("span", { className: "m-news__done t-body-m" }, "Это все свежие новости — остальное в архиве"), /* @__PURE__ */ React.createElement("a", { href: portal, onClick: toPortal, ...ext, className: "m-news__portal" }, /* @__PURE__ */ React.createElement(Button, { variant: "blue", size: "l", tabIndex: "-1" }, tg ? "Все новости в Telegram ↗" : "Перейти в медиа-портал →")));
}
const NX_SHAPE = ["L", "S", "S", "S", "S", "W", "T"];
function NxCard({ n, shape, mirror }) {
  const st = shape === "L" && mirror ? { gridColumn: "7 / span 6" } : void 0;
  return /* @__PURE__ */ React.createElement("a", { href: "#news-" + n.id, onClick: (e) => nxOpen(e, n), "data-nx": "", className: "nx-c nx-c--" + shape + " nx-press", style: { ...nxKc(n), ...st }, onPointerMove: nxTilt, onPointerLeave: nxUntilt }, shape !== "T" ? /* @__PURE__ */ React.createElement("span", { className: "nx-c__media" }, n.article ? /* @__PURE__ */ React.createElement(NxArticleImage, { item: n.article, preview: true }) : /* @__PURE__ */ React.createElement("i", { className: "nx-c__img", style: { backgroundImage: "url(" + n.img + ")" } }), /* @__PURE__ */ React.createElement(NxCorner, null)) : /* @__PURE__ */ React.createElement(NxCorner, null), /* @__PURE__ */ React.createElement("span", { className: "nx-c__body" }, /* @__PURE__ */ React.createElement(NxMeta, { n }), /* @__PURE__ */ React.createElement("b", { className: shape === "L" ? "t-display-l nx-c__t" : shape === "T" ? "t-h1 nx-c__t" : "t-h3-l nx-c__t" }, shape === "T" ? "«" + n.title + "»" : n.title), shape === "S" ? null : /* @__PURE__ */ React.createElement("span", { className: "t-body-m nx-c__p" }, n.text)));
}
function NxJournal({ ALL, ctx }) {
  const [shown, setShown] = React.useState(7), grid = React.useRef(null);
  const N = ALL.slice(0, shown);
  useNxReveal(grid, [shown]);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "nx-j", ref: grid }, N.map((n, i) => /* @__PURE__ */ React.createElement(NxCard, { key: n.id, n, shape: NX_SHAPE[i % 7], mirror: Math.floor(i / 7) % 2 === 1 }))), /* @__PURE__ */ React.createElement(NxBar, { shown: N.length, total: ALL.length, left: ALL.length - N.length, step: 7, more: () => setShown((s) => s + 7), ...ctx }));
}
function NxIndex({ ALL, ctx }) {
  const [shown, setShown] = React.useState(8), list = React.useRef(null), [mon, setMon] = React.useState(null);
  const N = ALL.slice(0, shown);
  const groups = React.useMemo(() => {
    const g = [];
    N.forEach((n) => {
      const [dd, mm, yy] = n.date.split("."), key = mm + "." + yy;
      let G = g[g.length - 1];
      if (!G || G.key !== key) {
        G = { key, m: NX_MONTHS[+mm - 1], y: yy, items: [] };
        g.push(G);
      }
      G.items.push({ ...n, dd });
    });
    return g;
  }, [shown]);
  useNxReveal(list, [shown]);
  React.useEffect(() => {
    const els = Array.from(list.current.querySelectorAll(".nx-ix__g"));
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.isIntersecting) setMon(e.target.dataset.k);
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    els.forEach((el) => io.observe(el));
    if (!mon && groups[0]) setMon(groups[0].key);
    return () => io.disconnect();
  }, [groups.length]);
  const cur = groups.find((g) => g.key === mon) || groups[0];
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "nx-ix" }, /* @__PURE__ */ React.createElement("aside", { className: "nx-ix__side" }, /* @__PURE__ */ React.createElement("div", { className: "nx-ix__stick" }, /* @__PURE__ */ React.createElement("span", { className: "t-label nx-ix__lab" }, "Хроника"), /* @__PURE__ */ React.createElement("span", { className: "nx-ix__mon", key: cur && cur.key }, cur ? cur.m : ""), /* @__PURE__ */ React.createElement("span", { className: "t-label nx-ix__y" }, cur ? cur.y + " · " + cur.items.length + " " + (cur.items.length === 1 ? "материал" : cur.items.length < 5 ? "материала" : "материалов") : ""), /* @__PURE__ */ React.createElement("span", { className: "nx-ix__legend" }, Object.keys(NX_KIND).map((k) => /* @__PURE__ */ React.createElement("span", { key: k, className: "t-label", style: { "--kc": NX_KIND[k] } }, /* @__PURE__ */ React.createElement("i", null), k))))), /* @__PURE__ */ React.createElement("div", { className: "nx-ix__list", ref: list }, groups.map((g) => /* @__PURE__ */ React.createElement("div", { key: g.key, className: "nx-ix__g", "data-k": g.key }, /* @__PURE__ */ React.createElement("span", { className: "nx-ix__gh t-label" }, g.m, " ", g.y), g.items.map((n) => /* @__PURE__ */ React.createElement("a", { key: n.id, href: "#news-" + n.id, onClick: (e) => nxOpen(e, n), "data-nx": "", className: "nx-r nx-press", style: nxKc(n), onPointerMove: nxTilt, onPointerLeave: nxUntilt }, /* @__PURE__ */ React.createElement("span", { className: "nx-r__d" }, n.dd), /* @__PURE__ */ React.createElement("span", { className: "nx-r__main" }, /* @__PURE__ */ React.createElement(NxMeta, { n }), /* @__PURE__ */ React.createElement("b", { className: "t-h1 nx-r__t" }, n.title), /* @__PURE__ */ React.createElement("span", { className: "t-body-m nx-r__p" }, n.text)), /* @__PURE__ */ React.createElement("span", { className: "nx-r__thumb" }, n.article ? /* @__PURE__ */ React.createElement(NxArticleImage, { item: n.article, preview: true }) : /* @__PURE__ */ React.createElement("i", { style: { backgroundImage: "url(" + n.img + ")" } })), /* @__PURE__ */ React.createElement(NxCorner, null))))))), /* @__PURE__ */ React.createElement(NxBar, { shown: N.length, total: ALL.length, left: ALL.length - N.length, step: 4, more: () => setShown((s) => s + 4), ...ctx }));
}
function NxShelf({ ALL, ctx }) {
  const shown = ALL.length, rail = React.useRef(null), track = React.useRef(null), bar = React.useRef(null), S = React.useRef({ x: 0, v: 0, max: 0, drag: false, sx: 0, ox: 0, lx: 0, lt: 0, moved: 0, raf: 0 });
  const N = ALL.slice(0, shown);
  useNxReveal(track, [shown]);
  const paint = () => {
    const s = S.current;
    track.current.style.transform = "translate3d(" + (-s.x).toFixed(1) + "px,0,0)";
    track.current.style.setProperty("--sk", Math.max(-4, Math.min(4, s.v * 0.06)).toFixed(2) + "deg");
    if (bar.current) bar.current.style.transform = "translateX(" + (s.max ? s.x / s.max * (100 / 0.22 - 100) : 0).toFixed(2) + "%)";
  };
  const measure = () => {
    const s = S.current;
    const cs = getComputedStyle(rail.current), inner = rail.current.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    s.max = Math.max(0, track.current.scrollWidth - inner);
    s.x = Math.min(s.x, s.max);
    paint();
  };
  const glide = () => {
    const s = S.current;
    cancelAnimationFrame(s.raf);
    const f = () => {
      if (s.drag) return;
      s.v *= 0.93;
      s.x += s.v;
      if (s.x < 0) {
        s.x += (0 - s.x) * 0.2;
        s.v *= 0.5;
      }
      if (s.x > s.max) {
        s.x += (s.max - s.x) * 0.2;
        s.v *= 0.5;
      }
      paint();
      if (Math.abs(s.v) > 0.1 || s.x < -0.5 || s.x > s.max + 0.5) s.raf = requestAnimationFrame(f);
      else {
        s.x = Math.max(0, Math.min(s.max, s.x));
        s.v = 0;
        paint();
      }
    };
    s.raf = requestAnimationFrame(f);
  };
  const to = (x) => {
    const s = S.current;
    cancelAnimationFrame(s.raf);
    const x0 = s.x, x1 = Math.max(0, Math.min(s.max, x)), t0 = performance.now(), D = 900;
    const f = (now) => {
      const k = Math.min(1, (now - t0) / D), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      s.x = x0 + (x1 - x0) * e;
      s.v = 0;
      paint();
      if (k < 1) s.raf = requestAnimationFrame(f);
    };
    s.raf = requestAnimationFrame(f);
  };
  React.useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(rail.current);
    ro.observe(track.current);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(S.current.raf);
    };
  }, [shown]);
  const dn = (e) => {
    if (e.button !== 0) return;
    const s = S.current;
    s.drag = true;
    s.sx = e.clientX;
    s.ox = s.x;
    s.lx = e.clientX;
    s.lt = performance.now();
    s.moved = 0;
    s.v = 0;
    cancelAnimationFrame(s.raf);
    s.pid = e.pointerId;
    s.cap = false;
  };
  const mv = (e) => {
    const s = S.current;
    if (!s.drag) return;
    const now = performance.now(), dx = e.clientX - s.lx;
    s.v = -dx / Math.max(1, now - s.lt) * 16;
    s.lx = e.clientX;
    s.lt = now;
    s.moved = Math.max(s.moved, Math.abs(e.clientX - s.sx));
    if (!s.cap && s.moved > 6) {
      s.cap = true;
      try {
        rail.current.setPointerCapture(s.pid);
      } catch (er) {
      }
      rail.current.classList.add("is-drag");
    }
    if (!s.cap) return;
    let x = s.ox - (e.clientX - s.sx);
    if (x < 0) x *= 0.35;
    if (x > s.max) x = s.max + (x - s.max) * 0.35;
    s.x = x;
    paint();
  };
  const up = () => {
    const s = S.current;
    if (!s.drag) return;
    s.drag = false;
    rail.current.classList.remove("is-drag");
    glide();
  };
  const click = (e) => {
    if (S.current.moved > 6) {
      e.preventDefault();
      e.stopPropagation();
    }
  };
  const wheel = (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      const s = S.current;
      s.v = e.deltaX * 0.5;
      s.x = Math.max(0, Math.min(s.max, s.x + e.deltaX));
      paint();
      glide();
    }
  };
  const hov = React.useRef(null);
  const setHov = (el) => {
    if (hov.current === el) return;
    if (hov.current) {
      hov.current.classList.remove("is-h");
      nxUntilt({ currentTarget: hov.current });
    }
    hov.current = el;
    if (el) el.classList.add("is-h");
  };
  const hover = (e) => {
    if (e.pointerType === "touch") return;
    const x = e.clientX, y = e.clientY;
    let hit = null;
    track.current.querySelectorAll("[data-nx]").forEach((c) => {
      const r = c.getBoundingClientRect();
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) hit = c;
    });
    setHov(hit);
    if (hit) nxTilt({ currentTarget: hit, clientX: x, clientY: y });
  };
  const page = (dir) => to(S.current.x + dir * rail.current.clientWidth * 0.7);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "nx-sh__nav nx-sh__nav--l" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "nx-sh__arr nx-press", onClick: () => page(-1), "aria-label": "Назад" }, "←"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "nx-sh__arr nx-press", onClick: () => page(1), "aria-label": "Вперёд" }, "→"), /* @__PURE__ */ React.createElement("span", { className: "t-label nx-sh__hint" }, "← Тяните ленту →")), /* @__PURE__ */ React.createElement("div", { className: "nx-sh", ref: rail, onPointerDown: dn, onPointerMove: (e) => {
    mv(e);
    hover(e);
  }, onPointerLeave: () => setHov(null), onPointerUp: up, onPointerCancel: up, onClickCapture: click, onWheel: wheel, "data-hscroll": "" }, /* @__PURE__ */ React.createElement("div", { className: "nx-sh__track", ref: track }, N.map((n, i) => {
    const ar = n.ratio && n.img ? Math.min(1.78, Math.max(0.8, n.ratio)) : 0;
    const L = ar ? ar >= 1.3 ? "horizontal" : "vertical" : n.layout || (i % 3 === 0 ? "horizontal" : n.kind === "Статья" ? "text" : "vertical"), wide = !ar && L === "horizontal", txt = !n.img || L === "text";
    const Card = n.article ? "div" : "a";
    return /* @__PURE__ */ React.createElement(Card, { key: n.id, ...n.article ? {} : { href: "#news-" + n.id, onClick: (e) => nxOpen(e, n), draggable: false }, "data-nx": "", className: "nx-t" + (wide ? " nx-t--w" : "") + (txt ? " nx-t--txt" : "") + (ar && !txt ? " nx-t--ar" : "") + (n.video && !txt ? " nx-t--vid" : ""), style: { ...nxKc(n), ...ar && !txt ? { "--ar": ar } : null, ...!txt ? { "--nx-cover-ratio": n.ratio || (wide ? 1.778 : 0.843) } : null } }, /* @__PURE__ */ React.createElement("span", { className: "nx-t__in" }, txt ? null : /* @__PURE__ */ React.createElement("span", { className: "nx-t__media" }, n.article ? /* @__PURE__ */ React.createElement(NxArticleImage, { item: n.article, preview: true }) : n.video ? /* @__PURE__ */ React.createElement(NxVideo, { n }) : /* @__PURE__ */ React.createElement("i", { style: { backgroundImage: "url(" + n.img + ")" } }), n.gallery && n.gallery.length > 1 ? /* @__PURE__ */ React.createElement("span", { className: "nx-t__count t-label" }, /* @__PURE__ */ React.createElement(NxStackIcon, null), n.gallery.length) : null), /* @__PURE__ */ React.createElement("span", { className: "nx-t__body" }, /* @__PURE__ */ React.createElement("span", { style: { display: "flex", alignItems: "center", gap: "1em" } }, /* @__PURE__ */ React.createElement(NxMeta, { n }), n.article && n.link ? /* @__PURE__ */ React.createElement("a", { href: n.link, target: "_blank", rel: "noopener", draggable: "false", className: "t-label", style: { position: "relative", zIndex: 3, pointerEvents: "auto", color: "var(--rgby-blue)" } }, "Читать статью ↗") : null), /* @__PURE__ */ React.createElement("b", { className: (wide || txt) && !ar ? "t-h1" : "t-h3-l" }, n.title), /* @__PURE__ */ React.createElement("span", { className: "t-body-m nx-t__p" }, n.text)), n.article ? /* @__PURE__ */ React.createElement("a", { href: "#news-" + n.id, "aria-label": n.title, onClick: (e) => nxOpen(e, n), draggable: "false", style: { position: "absolute", inset: 0, zIndex: 2, pointerEvents: "auto", cursor: "pointer" } }) : null), /* @__PURE__ */ React.createElement(NxCorner, null));
  }), /* @__PURE__ */ React.createElement("a", { href: ctx.portal, onClick: ctx.toPortal, ...ctx.ext, "data-nx": "", draggable: "false", className: "nx-t nx-t--end" + (ctx.tg ? " nx-t--tg" : "") }, /* @__PURE__ */ React.createElement("span", { className: "nx-t__in" }, /* @__PURE__ */ React.createElement("span", { className: "t-label" }, ctx.tg ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(NxTgIcon, null), " Telegram-канал RGBY") : "Медиа-портал"), /* @__PURE__ */ React.createElement("span", { className: "nx-t__end-b" }, /* @__PURE__ */ React.createElement("b", { className: "nx-t__end-t" }, ctx.tg ? "Все новости — в нашем Telegram" : "Все новости, статьи и кейсы"), /* @__PURE__ */ React.createElement("span", { className: "nx-t__go", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("i", null, ctx.tg ? "↗" : "→"))))))), /* @__PURE__ */ React.createElement("span", { className: "nx-sh__prog nx-sh__prog--after", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("i", { ref: bar })));
}
function NxVideo({ n, big }) {
  return /* @__PURE__ */ React.createElement("span", { className: "nx-vid" + (big ? " nx-vid--big" : "") }, /* @__PURE__ */ React.createElement("span", { className: "nx-vid__bg", style: { backgroundImage: "url(" + n.img + ")" } }), /* @__PURE__ */ React.createElement("img", { className: "nx-vid__img", src: n.img, alt: "", loading: "lazy", decoding: "async", draggable: "false" }), /* @__PURE__ */ React.createElement("span", { className: "nx-vid__play t-label" }, /* @__PURE__ */ React.createElement("b", { "aria-hidden": "true" }, "▶"), big ? "Смотреть видео в Telegram" : "Видео"));
}
const NxStackIcon = () => /* @__PURE__ */ React.createElement("svg", { className: "nx-stk", viewBox: "0 0 16 16", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { fill: "none", stroke: "currentColor", strokeWidth: "1.6", d: "M4.5 1.8h9.7v9.7M1.8 4.5h9.7v9.7H1.8z" }));
function NxGallery({ n }) {
  const G = n.gallery, [i, setI] = React.useState(0), sx = React.useRef(null);
  const go = (d) => setI((k) => (k + d + G.length) % G.length), g = G[i] || G[0];
  React.useEffect(() => {
    const nx = G[(i + 1) % G.length];
    if (nx && !nx.video) {
      const im = new Image();
      im.src = nx.img;
    }
  }, [i]);
  return /* @__PURE__ */ React.createElement("div", { className: "nwg" }, /* @__PURE__ */ React.createElement("div", { className: "nwg__stage", onPointerDown: (e) => {
    sx.current = e.clientX;
  }, onPointerUp: (e) => {
    if (sx.current != null && Math.abs(e.clientX - sx.current) > 40) go(e.clientX < sx.current ? 1 : -1);
    sx.current = null;
  } }, g.video ? /* @__PURE__ */ React.createElement("a", { className: "nwg__vid", href: n.link || "#", target: "_blank", rel: "noopener" }, /* @__PURE__ */ React.createElement(NxVideo, { n: { img: g.img }, big: true })) : /* @__PURE__ */ React.createElement("img", { key: g.img, className: "nwg__img", src: g.img, alt: "", decoding: "async", draggable: "false" }), /* @__PURE__ */ React.createElement("span", { className: "nwg__n t-label" }, i + 1, " / ", G.length), /* @__PURE__ */ React.createElement("button", { type: "button", className: "nwg__arr nwg__arr--l", onClick: () => go(-1), "aria-label": "Предыдущая картинка" }, "←"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "nwg__arr nwg__arr--r", onClick: () => go(1), "aria-label": "Следующая картинка" }, "→")), /* @__PURE__ */ React.createElement("div", { className: "nwg__thumbs" }, G.map((x, k) => /* @__PURE__ */ React.createElement("button", { key: x.img + k, type: "button", className: "nwg__th" + (k === i ? " is-on" : ""), onClick: () => setI(k), "aria-label": "Картинка " + (k + 1), "aria-pressed": k === i, style: { backgroundImage: "url(" + x.img + ")" } }, x.video ? /* @__PURE__ */ React.createElement("b", { "aria-hidden": "true" }, "▶") : null))));
}
const NxTgIcon = () => /* @__PURE__ */ React.createElement("svg", { className: "nx-tgi", viewBox: "0 0 24 24", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { fill: "currentColor", d: "M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.3l-4.7-1.5c-1-.3-1-1 .2-1.5L20.5 3.1c.9-.3 1.6.2 1.4 1.2z" }));
const nxNz = (s) => String(s || "").replace(/[\s ]+/g, " ").replace(/…$/, "").trim();
const nxOpen = (e, n) => {
  e.preventDefault();
  window.dispatchEvent(new CustomEvent("rgby-news-open", { detail: n.id }));
};
function NxArticleImage({ item, preview = false }) {
  const style = { display: "block", width: "100%", height: preview ? "100%" : "auto" };
  if (!item.frame) return /* @__PURE__ */ React.createElement("img", { style: { ...style, objectFit: "contain" }, src: item.img, alt: item.alt || "", decoding: "async" });
  const [x, y, w, h, sw, sh] = item.frame;
  return /* @__PURE__ */ React.createElement("svg", { style, viewBox: "0 0 " + w + " " + h, role: "img", "aria-label": item.alt }, /* @__PURE__ */ React.createElement("svg", { width: w, height: h, overflow: "hidden" }, /* @__PURE__ */ React.createElement("image", { href: item.img, x: -x, y: -y, width: sw, height: sh })));
}
function NxArticle({ n }) {
  const [first, ...rest] = (n.body || n.text || "").split("\n");
  return /* @__PURE__ */ React.createElement("div", { className: "nwa__text nwa__article" }, n.img ? /* @__PURE__ */ React.createElement(NxArticleImage, { item: n.article }) : null, rest.length ? /* @__PURE__ */ React.createElement("p", { className: "t-label", style: { opacity: 0.7 } }, first) : null, /* @__PURE__ */ React.createElement("p", { className: "t-body-l" }, rest.length ? rest.join("\n") : first));
}
function NewsModal({ list, index, onClose, onNav }) {
  const { Modal, CarouselArrow } = window.RGBYDS;
  const n = index != null ? list[index] : null, next = n && list.length > 1 ? list[(index + 1) % list.length] : null;
  React.useEffect(() => {
    const p = document.querySelector(".rg-modal__panel");
    if (p) p.scrollTop = 0;
  }, [index]);
  const paras = n ? String(n.body || "").split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean) : [];
  const lead = n && !n.article && n.text && !(paras.length && nxNz(n.body).startsWith(nxNz(n.text).slice(0, 60))) ? n.text : "";
  return /* @__PURE__ */ React.createElement(
    Modal,
    {
      open: !!n,
      onClose,
      title: n ? "Новость " + String(index + 1).padStart(2, "0") + " / " + String(list.length).padStart(2, "0") : "",
      actions: n && list.length > 1 ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(CarouselArrow, { dir: "prev", tone: "outline", onClick: () => onNav(-1) }), /* @__PURE__ */ React.createElement(CarouselArrow, { dir: "next", tone: "outline", onClick: () => onNav(1) })) : null
    },
    n ? /* @__PURE__ */ React.createElement("article", { className: "nwa", style: nxKc(n) }, /* @__PURE__ */ React.createElement("header", { className: "nwa__head" }, /* @__PURE__ */ React.createElement("span", { className: "nx-meta t-label nwa__meta" }, /* @__PURE__ */ React.createElement("span", null, n.date)), /* @__PURE__ */ React.createElement("h2", { className: "nwa__t" }, n.head || n.title), lead ? /* @__PURE__ */ React.createElement("p", { className: "t-lead nwa__lead" }, lead) : null), n.article ? /* @__PURE__ */ React.createElement(NxArticle, { n }) : n.gallery && n.gallery.length > 1 ? /* @__PURE__ */ React.createElement(NxGallery, { key: n.id, n }) : n.img ? n.video ? /* @__PURE__ */ React.createElement("a", { className: "nwa__fig nwa__fig--vid", href: n.link || "#", target: "_blank", rel: "noopener", style: n.ratio ? { "--ar": n.ratio } : null }, /* @__PURE__ */ React.createElement(NxVideo, { n, big: true })) : /* @__PURE__ */ React.createElement("figure", { className: "nwa__fig" }, /* @__PURE__ */ React.createElement("img", { src: n.img, alt: "", decoding: "async" })) : null, n.article ? null : n.html ? /* @__PURE__ */ React.createElement("div", { className: "nwa__text nwa__rich t-body-l", dangerouslySetInnerHTML: { __html: n.html } }) : paras.length ? /* @__PURE__ */ React.createElement("div", { className: "nwa__text" }, paras.map((p, k) => /* @__PURE__ */ React.createElement("p", { key: k, className: "t-body-l" }, p))) : null, n.link ? /* @__PURE__ */ React.createElement("a", { className: "nwa__src", href: n.link, target: "_blank", rel: "noopener" }, /* @__PURE__ */ React.createElement(NxTgIcon, null), /* @__PURE__ */ React.createElement("span", null, n.article ? "Читать статью" : n.video ? "Смотреть видео в Telegram" : "Открыть пост в Telegram"), /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "↗")) : null, next && next !== n ? /* @__PURE__ */ React.createElement("button", { type: "button", className: "nwa__next", onClick: () => onNav(1) }, /* @__PURE__ */ React.createElement("span", { className: "t-label" }, "Следующая новость"), /* @__PURE__ */ React.createElement("span", { className: "nwa__next-t" }, next.title), /* @__PURE__ */ React.createElement("span", { className: "nwa__next-a", "aria-hidden": "true" }, "→")) : null) : null
  );
}
function News({ variant, setVariant }) {
  if (!["v4", "v5", "v6"].includes(variant)) return /* @__PURE__ */ React.createElement(NewsOld, { variant, setVariant });
  const ALL = window.RGBY_MAIN.NEWS, portal = window.RGBY_MAIN.NEWS_PORTAL || "#", toPortal = (e) => {
    if (portal === "#") e.preventDefault();
  };
  const tg = /^https:\/\/t\.me\//.test(portal), ctx = { portal, toPortal, tg, ext: /^https?:/.test(portal) ? { target: "_blank", rel: "noopener" } : {} };
  const V = { v4: NxJournal, v5: NxIndex, v6: NxShelf }[variant];
  const [open, setOpen] = React.useState(null);
  React.useEffect(() => {
    const f = (e) => {
      const i = ALL.findIndex((x) => x.id === e.detail);
      if (i >= 0) setOpen(i);
    };
    addEventListener("rgby-news-open", f);
    return () => removeEventListener("rgby-news-open", f);
  }, [ALL]);
  return /* @__PURE__ */ React.createElement("section", { id: "news", className: "m-sec m-news nx nx--" + variant, "data-screen-label": "04 Что происходит" }, /* @__PURE__ */ React.createElement(VariantSwitch, { label: "Что происходит", value: variant, options: ["v1", "v2", "v3", "v4", "v5", "v6"], onChange: setVariant }), /* @__PURE__ */ React.createElement("div", { className: "m-head" }, /* @__PURE__ */ React.createElement("h2", { className: "sec__title rv" }, "Что происходит"), /* @__PURE__ */ React.createElement("p", { className: "m-head__lead t-body-l rv" }, window.RGBY_MAIN.NEWS_LEAD), /* @__PURE__ */ React.createElement("a", { className: "t-link rv m-news__all", href: portal, onClick: toPortal, ...ctx.ext }, tg ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(NxTgIcon, null), " Все новости в Telegram ", /* @__PURE__ */ React.createElement("span", { className: "m-arrow", "aria-hidden": "true" }, "↗")) : /* @__PURE__ */ React.createElement(React.Fragment, null, "Все новости ", /* @__PURE__ */ React.createElement("span", { className: "m-arrow", "aria-hidden": "true" }, "→")))), /* @__PURE__ */ React.createElement(V, { key: variant, ALL, ctx }), /* @__PURE__ */ React.createElement(NewsModal, { list: ALL, index: open, onClose: () => setOpen(null), onNav: (d) => setOpen((i) => (i + d + ALL.length) % ALL.length) }));
}
Object.assign(window, { News });
