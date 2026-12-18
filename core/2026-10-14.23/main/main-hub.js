var HubOld = (props) => React.createElement(window.HubV1, props);
var HUB_VARIANTS = ["strips", "prism", "mixer", "tuner", "stack", "pixels", "tiles", "list", "accordion"];
var HB_RGB = { media: [84, 56, 255], web: [84, 116, 168], production: [232, 0, 18], rnd: [255, 116, 64], branding: [255, 70, 0], multimedia: [214, 36, 214] };
var HB_MIX = { media: "b", web: "g", production: "r", rnd: "rb", branding: "rg", multimedia: "gb" };
var HB_CH = { r: [199, 0, 0], g: [0, 165, 0], b: [44, 79, 255] };
var HB_LIGHT = {};
var hbC = (id) => (HB_RGB[id] || [6, 16, 37]).join(",");
var hbU = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--u")) || 1;
var hbCl = (x) => x < 0 ? 0 : x > 1 ? 1 : x;
var hbReduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
var HB_NAV = false;
var hbLinkOn = (d) => ({ href: d.href, onClick: (e) => {
  e.preventDefault();
  if (d.href === "#") return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || !window.rgbyRouteOut) {
    if (e.metaKey || e.ctrlKey) window.open(d.href);
    else location.href = d.href;
    return;
  }
  window.rgbyRouteOut({ id: d.id, t: d.title, n: d.n, c: (HB_RGB[d.id] || [44, 79, 255]).join(","), img: d.img }, e.currentTarget.getBoundingClientRect(), d.href);
} });
var hbLink = (d) => HB_NAV ? hbLinkOn(d) : { role: "presentation", onClick: (e) => e.preventDefault(), style: void 0 };
var HbArrow = () => /* @__PURE__ */ React.createElement("span", { className: "m-arrow", "aria-hidden": "true" }, "→");
var HbHead = ({ lead, mobileLead }) => /* @__PURE__ */ React.createElement("div", { className: "m-head" }, /* @__PURE__ */ React.createElement("h2", { className: "sec__title rv" }, "Об агентстве"), /* @__PURE__ */ React.createElement("p", { className: "m-head__lead t-body-l rv" }, mobileLead ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "hb-lead--desktop" }, lead), /* @__PURE__ */ React.createElement("span", { className: "hb-lead--mobile" }, mobileLead)) : lead));
var HbMix = ({ id }) => /* @__PURE__ */ React.createElement("span", { className: "hb-mix", "aria-hidden": "true" }, ["r", "g", "b"].map((k) => /* @__PURE__ */ React.createElement("i", { key: k, style: { background: HB_MIX[id].includes(k) ? "rgb(" + HB_CH[k] + ")" : "transparent" } })));
function HbGo({ d }) {
  if (!HB_NAV) return null;
  return /* @__PURE__ */ React.createElement("a", { ...hbLink(d), className: "hb-go t-h3-l" }, /* @__PURE__ */ React.createElement("span", null, d.ready ? "Сайт направления" : "Подробнее"), /* @__PURE__ */ React.createElement(HbArrow, null));
}
function useHbPin(ref) {
  const [p, setP] = React.useState(0), [span, setSpan] = React.useState(1);
  React.useEffect(() => {
    let raf = 0;
    const f = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect(), s = r.height - innerHeight;
      setSpan(s);
      setP(s > 0 ? hbCl(-r.top / s) : 0);
    };
    const q = () => {
      if (!raf) raf = requestAnimationFrame(f);
    };
    f();
    addEventListener("scroll", q, { passive: true });
    addEventListener("resize", q);
    return () => {
      removeEventListener("scroll", q);
      removeEventListener("resize", q);
      cancelAnimationFrame(raf);
    };
  }, []);
  const seek = (q) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY, y = top + q * Math.max(0, el.offsetHeight - innerHeight) + 1;
    (window.__scrollTo || ((v) => scrollTo({ top: v, behavior: "smooth" })))(y);
  };
  return { p, pinned: span > 0, seek };
}
function useHbBox(ref) {
  const [b, setB] = React.useState({ w: 0, h: 0 });
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const m = () => setB({ w: el.clientWidth, h: el.clientHeight });
    m();
    const ro = new ResizeObserver(m);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return b;
}
function HbPrism({ D }) {
  const ref = React.useRef(null), stage = React.useRef(null), { p, pinned, seek } = useHbPin(ref), box = useHbBox(stage), n = D.length, [hov, setHov] = React.useState(-1), [tap, setTap] = React.useState(0);
  const auto = pinned ? Math.min(n - 1, Math.round(p * (n - 1))) : tap, act = hov >= 0 ? hov : auto, d = D[act], u = hbU();
  const W = box.w, H = box.h, px = W * 0.27, py = H * 0.54, ps = Math.min(W * 0.14, H * 0.3), rot = (p - 0.5) * 22, ox = px + ps * 0.3, ex = W * 0.5;
  const ys = D.map((_, i) => H * (0.2 + i * (0.66 / Math.max(1, n - 1))));
  return /* @__PURE__ */ React.createElement("section", { id: "hub", ref, className: "m-hub hb hb--prism", style: { "--n": n }, "data-screen-label": "02 Об агентстве" }, /* @__PURE__ */ React.createElement("div", { className: "hb-pr__pin" }, /* @__PURE__ */ React.createElement("div", { className: "hb-pr__head" }, /* @__PURE__ */ React.createElement("h2", { className: "sec__title" }, "Об агентстве"), /* @__PURE__ */ React.createElement("span", { className: "t-label hb-pr__hint" }, pinned ? "Листайте — призма разводит свет по направлениям" : "Выберите направление")), /* @__PURE__ */ React.createElement("div", { className: "hb-pr__stage", ref: stage, onPointerLeave: () => setHov(-1) }, W ? /* @__PURE__ */ React.createElement("svg", { className: "hb-pr__svg", viewBox: "0 0 " + W + " " + H, "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("polygon", { className: "hb-pr__beam", points: "0," + (py - 10 * u) + " " + (px - ps * 0.28) + "," + (py - 2 * u) + " " + (px - ps * 0.28) + "," + (py + 2 * u) + " 0," + (py + 10 * u) }), /* @__PURE__ */ React.createElement("line", { className: "hb-pr__flow hb-pr__flow--w", x1: "0", y1: py, x2: px - ps * 0.28, y2: py }), D.map((x, i) => {
    const y = ys[i], on = i === act, w = 22 * u;
    return /* @__PURE__ */ React.createElement("g", { key: x.id, style: { "--c": hbC(x.id) }, className: "hb-pr__ray" + (on ? " is-on" : "") }, /* @__PURE__ */ React.createElement("polygon", { className: "hb-pr__wedge", points: ox + "," + py + " " + ex + "," + (y - w) + " " + ex + "," + (y + w) }), /* @__PURE__ */ React.createElement("line", { className: "hb-pr__line", x1: ox, y1: py, x2: ex, y2: y }), /* @__PURE__ */ React.createElement("line", { className: "hb-pr__flow", x1: ox, y1: py, x2: ex, y2: y, style: { animationDelay: -i * 0.31 + "s" } }));
  }), /* @__PURE__ */ React.createElement("g", { transform: "translate(" + px + " " + py + ") rotate(" + rot.toFixed(2) + ")" }, /* @__PURE__ */ React.createElement("polygon", { className: "hb-pr__prism", points: "0," + -ps * 0.58 + " " + ps * 0.5 + "," + ps * 0.36 + " " + -ps * 0.5 + "," + ps * 0.36 }), /* @__PURE__ */ React.createElement("polygon", { className: "hb-pr__prism hb-pr__prism--in", points: "0," + -ps * 0.4 + " " + ps * 0.34 + "," + ps * 0.24 + " " + -ps * 0.34 + "," + ps * 0.24 }))) : null, /* @__PURE__ */ React.createElement("div", { className: "hb-pr__labels" }, D.map((x, i) => /* @__PURE__ */ React.createElement("a", { key: x.id, ...hbLink(x), className: "hb-pr__l" + (i === act ? " is-on" : ""), style: { "--c": hbC(x.id), top: ys[i] + "px" }, onPointerEnter: () => setHov(i), onFocus: () => setHov(i), onBlur: () => setHov(-1), onClick: (e) => {
    if (!pinned) {
      e.preventDefault();
      setTap(i);
    } else if (x.href === "#") e.preventDefault();
  } }, /* @__PURE__ */ React.createElement("span", { className: "t-label" }, x.n), /* @__PURE__ */ React.createElement("b", null, x.title)))), /* @__PURE__ */ React.createElement("div", { className: "hb-pr__card", key: d.id, style: { "--c": hbC(d.id) } }, /* @__PURE__ */ React.createElement("span", { className: "hb-pr__img" }, /* @__PURE__ */ React.createElement("i", { style: { backgroundImage: "url(" + d.img + ")" } })), /* @__PURE__ */ React.createElement("span", { className: "hb-pr__meta t-label" }, /* @__PURE__ */ React.createElement(HbMix, { id: d.id }), /* @__PURE__ */ React.createElement("span", null, d.n, " / ", String(n).padStart(2, "0"))), /* @__PURE__ */ React.createElement("b", { className: "t-display-l" }, d.title), /* @__PURE__ */ React.createElement("span", { className: "t-body-l hb-pr__text" }, d.text), /* @__PURE__ */ React.createElement("span", { className: "m-tile__tags" }, d.tags.map((t) => /* @__PURE__ */ React.createElement("i", { key: t }, t))), /* @__PURE__ */ React.createElement(HbGo, { d }))), pinned ? /* @__PURE__ */ React.createElement("div", { className: "hb-pr__dots" }, D.map((x, i) => /* @__PURE__ */ React.createElement("button", { key: x.id, type: "button", "aria-label": x.title, className: i === act ? "is-on" : "", style: { "--c": hbC(x.id) }, onClick: () => seek(i / Math.max(1, n - 1)) }))) : null));
}
var HB_MIXMAP = { b: "media", g: "web", r: "production", rb: "rnd", rg: "branding", gb: "multimedia" };
function HbMixer({ D }) {
  const stage = React.useRef(null), cv = React.useRef(null), off = React.useRef(null), S = React.useRef({ mx: -1, my: -1, has: false, ox: 0, oy: 0, raf: 0, key: "", t0: 0 }), labels = React.useRef({});
  const ids = D.map((d2) => d2.id), [key, setKey] = React.useState(Object.keys(HB_MIXMAP).find((k) => ids.includes(HB_MIXMAP[k])) || "rgb"), [hov, setHov] = React.useState(false), box = useHbBox(stage);
  const keyR = React.useRef(key);
  keyR.current = key;
  React.useEffect(() => {
    return;
    if (hov) return;
    const seq = ["b", "g", "r", "gb", "rg", "rb", "rgb"].filter((k) => k === "rgb" || ids.includes(HB_MIXMAP[k]));
    const id = setInterval(() => setKey((k) => seq[(seq.indexOf(k) + 1) % seq.length]), 2600);
    return () => clearInterval(id);
  }, [hov, ids.join()]);
  const geom = (w, h) => {
    const s = Math.min(w, h), cx = w / 2, cy = h / 2, r = s * 0.3, dd = s * 0.17, st = S.current;
    const sh = st.has ? [(st.mx - cx) * 0.035, (st.my - cy) * 0.035] : [0, 0];
    return { cx, cy, r, C: { r: [cx + Math.cos(Math.PI * 7 / 6) * dd + sh[0] * 1.2, cy + Math.sin(Math.PI * 7 / 6) * dd + sh[1] * 1.2], g: [cx + Math.cos(-Math.PI / 6) * dd + sh[0] * 0.6, cy + Math.sin(-Math.PI / 6) * dd + sh[1] * 0.6], b: [cx + Math.cos(Math.PI / 2) * dd - sh[0] * 0.4, cy + Math.sin(Math.PI / 2) * dd - sh[1] * 0.4] } };
  };
  const draw = () => {
    const c = cv.current, o = off.current;
    if (!c || !box.w) return;
    const dpr = Math.min(2, devicePixelRatio || 1), w = box.w, h = box.h;
    if (c.width !== Math.round(w * dpr)) {
      c.width = o.width = Math.round(w * dpr);
      c.height = o.height = Math.round(h * dpr);
    }
    const x = c.getContext("2d"), y = o.getContext("2d"), G = geom(w, h), k = keyR.current;
    [x, y].forEach((t) => t.setTransform(dpr, 0, 0, dpr, 0, 0));
    x.clearRect(0, 0, w, h);
    x.globalCompositeOperation = "lighter";
    ["r", "g", "b"].forEach((ch) => {
      x.beginPath();
      x.arc(G.C[ch][0], G.C[ch][1], G.r, 0, 7);
      x.fillStyle = "rgba(" + HB_CH[ch] + "," + (k ? 0.3 : 0.6) + ")";
      x.fill();
    });
    if (k) {
      y.clearRect(0, 0, w, h);
      y.save();
      [...k].forEach((ch) => {
        y.beginPath();
        y.arc(G.C[ch][0], G.C[ch][1], G.r, 0, 7);
        y.clip();
      });
      const col = [0, 1, 2].map((i) => Math.min(255, [...k].reduce((a, ch) => a + HB_CH[ch][i], 0)));
      y.fillStyle = k === "rgb" ? "#F3F4FF" : "rgb(" + col + ")";
      y.fillRect(0, 0, w, h);
      y.restore();
      y.globalCompositeOperation = "destination-out";
      ["r", "g", "b"].filter((ch) => !k.includes(ch)).forEach((ch) => {
        y.beginPath();
        y.arc(G.C[ch][0], G.C[ch][1], G.r, 0, 7);
        y.fill();
      });
      y.globalCompositeOperation = "source-over";
      x.globalCompositeOperation = "source-over";
      x.drawImage(o, 0, 0, w, h);
    }
    x.globalCompositeOperation = "source-over";
    x.strokeStyle = "rgba(243,244,255,.28)";
    x.lineWidth = 1;
    ["r", "g", "b"].forEach((ch) => {
      x.beginPath();
      x.arc(G.C[ch][0], G.C[ch][1], G.r, 0, 7);
      x.stroke();
    });
    const pos = (kk) => {
      const cs = [...kk].map((ch) => G.C[ch]), mx = cs.reduce((a, q) => a + q[0], 0) / cs.length, my = cs.reduce((a, q) => a + q[1], 0) / cs.length, f = kk.length === 3 ? 0 : kk.length === 2 ? 1.05 : 1.15;
      return [mx + (mx - G.cx) * f, my + (my - G.cy) * f];
    };
    Object.keys(labels.current).forEach((kk) => {
      const el = labels.current[kk];
      if (!el) return;
      const [lx, ly] = pos(kk);
      el.style.transform = "translate(" + lx.toFixed(1) + "px," + ly.toFixed(1) + "px) translate(-50%,-50%)";
    });
  };
  React.useEffect(() => {
    draw();
  }, [box.w, box.h, key]);
  React.useEffect(() => {
    document.fonts && document.fonts.ready.then(draw);
  }, []);
  const hit = (mx, my) => {
    const G = geom(box.w, box.h);
    return ["r", "g", "b"].filter((ch) => Math.hypot(mx - G.C[ch][0], my - G.C[ch][1]) <= G.r).join("");
  };
  const mv = (e) => {
    const r = stage.current.getBoundingClientRect(), st = S.current;
    st.mx = e.clientX - r.left;
    st.my = e.clientY - r.top;
    st.has = true;
    const k = hit(st.mx, st.my);
    setHov(true);
    if (k && k !== keyR.current && (k === "rgb" || ids.includes(HB_MIXMAP[k]))) setKey(k);
    if (!st.raf) st.raf = requestAnimationFrame(() => {
      st.raf = 0;
      draw();
    });
    stage.current.style.cursor = k ? "pointer" : "default";
  };
  const lv = () => {
    S.current.has = false;
    setHov(false);
    draw();
  };
  const d = key === "rgb" ? null : D.find((x) => x.id === HB_MIXMAP[key]);
  const click = () => {
    if (d && d.href !== "#") location.href = d.href;
  };
  return /* @__PURE__ */ React.createElement("section", { id: "hub", className: "m-sec m-hub hb hb--mixer x-ink", "data-screen-label": "02 Об агентстве" }, /* @__PURE__ */ React.createElement(HbHead, { lead: "Каждое направление — свой канал света. Наведите на область: пересечения каналов — тоже направления, а вместе они дают белый" }), /* @__PURE__ */ React.createElement("div", { className: "hb-mx" }, /* @__PURE__ */ React.createElement("div", { className: "hb-mx__stage", ref: stage, onPointerMove: mv, onPointerLeave: lv, onClick: click }, /* @__PURE__ */ React.createElement("canvas", { ref: cv, className: "hb-mx__cv", "aria-hidden": "true" }), /* @__PURE__ */ React.createElement("canvas", { ref: off, hidden: true }), ["rgb", ...Object.keys(HB_MIXMAP)].filter((k) => k === "rgb" || ids.includes(HB_MIXMAP[k])).map((k) => {
    const x = k === "rgb" ? null : D.find((q) => q.id === HB_MIXMAP[k]);
    return /* @__PURE__ */ React.createElement("span", { key: k, ref: (el) => labels.current[k] = el, className: "hb-mx__lab" + (k === key ? " is-on" : "") + (k === "rgb" ? " hb-mx__lab--c" : "") }, x ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "t-label" }, k.toUpperCase().split("").join("+")), /* @__PURE__ */ React.createElement("b", { className: "t-h3-l" }, x.title)) : /* @__PURE__ */ React.createElement("b", { className: "t-h3-l" }, "RGBY"));
  })), /* @__PURE__ */ React.createElement("div", { className: "hb-mx__info", key, style: { "--c": d ? hbC(d.id) : "243,244,255" } }, /* @__PURE__ */ React.createElement("span", { className: "hb-mx__sum t-label" }, key.toUpperCase().split("").join(" + "), " ", d ? "= " + d.title : "= белый свет"), /* @__PURE__ */ React.createElement("b", { className: "t-display-l" }, d ? d.title : "RGBY"), /* @__PURE__ */ React.createElement("span", { className: "t-body-l hb-mx__text" }, d ? d.text : "Сумма всех каналов: шесть направлений, одна команда и общий продакшн. Любой проект можно собрать из нескольких направлений сразу"), d ? /* @__PURE__ */ React.createElement("span", { className: "m-tile__tags" }, d.tags.map((t) => /* @__PURE__ */ React.createElement("i", { key: t }, t))) : null, d ? /* @__PURE__ */ React.createElement(HbGo, { d }) : null)), /* @__PURE__ */ React.createElement("div", { className: "hb-mx__list" }, D.map((x) => {
    const k = HB_MIX[x.id];
    return /* @__PURE__ */ React.createElement("a", { key: x.id, ...hbLink(x), className: "hb-mx__li" + (k === key ? " is-on" : ""), style: { "--c": hbC(x.id) }, onPointerEnter: () => {
      setHov(true);
      setKey(k);
    }, onPointerLeave: () => setHov(false), onFocus: () => setKey(k) }, /* @__PURE__ */ React.createElement(HbMix, { id: x.id }), /* @__PURE__ */ React.createElement("span", { className: "t-body-m" }, x.title));
  })));
}
function HbNoise({ amt }) {
  const ref = React.useRef(null), a = React.useRef(amt);
  a.current = amt;
  React.useEffect(() => {
    const c = ref.current, x = c.getContext("2d"), W = 160, H = 90;
    c.width = W;
    c.height = H;
    const img = x.createImageData(W, H);
    let raf = 0, vis = false;
    const f = () => {
      if (a.current > 0.02) {
        const d = img.data;
        for (let i = 0; i < d.length; i += 4) {
          const v = Math.random() * 255 | 0;
          d[i] = d[i + 1] = d[i + 2] = v;
          d[i + 3] = 255;
        }
        x.putImageData(img, 0, 0);
      }
      if (vis && !hbReduce()) raf = requestAnimationFrame(f);
    };
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (vis) raf = requestAnimationFrame(f);
    });
    io.observe(c);
    f();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);
  return /* @__PURE__ */ React.createElement("canvas", { ref, className: "hb-tu__noise", style: { opacity: (amt * 0.85).toFixed(3) }, "aria-hidden": "true" });
}
function HbTuner({ D }) {
  const ref = React.useRef(null), { p, pinned, seek } = useHbPin(ref), n = D.length, [pick, setPick] = React.useState(0);
  const raw = pinned ? p * (n - 1) : pick, seg = Math.min(n - 2, Math.floor(raw)), tl = raw - seg, dw = 0.28, e = tl < dw ? 0 : tl > 1 - dw ? 1 : ((t) => t * t * t * (t * (t * 6 - 15) + 10))((tl - dw) / (1 - 2 * dw));
  const pos = n > 1 ? pinned ? seg + e : raw : 0, near = Math.round(pos), sig = hbCl(1 - Math.abs(pos - near) / 0.42), d = D[near];
  const stx = (i) => (i + 0.5) / n * 100, nx = (pos + 0.5) / n * 100, mhz = (87.5 + nx / 100 * 20.5).toFixed(1);
  const go = (i) => pinned ? seek(i / Math.max(1, n - 1)) : setPick(i);
  return /* @__PURE__ */ React.createElement("section", { id: "hub", ref, className: "m-hub hb hb--tuner", style: { "--n": n }, "data-screen-label": "02 Об агентстве" }, /* @__PURE__ */ React.createElement("div", { className: "hb-tu__pin" }, /* @__PURE__ */ React.createElement("div", { className: "hb-tu__head" }, /* @__PURE__ */ React.createElement("h2", { className: "sec__title" }, "Об агентстве"), /* @__PURE__ */ React.createElement("span", { className: "t-label hb-tu__hint" }, pinned ? "Листайте, чтобы настроиться на направление" : "Выберите станцию")), /* @__PURE__ */ React.createElement("div", { className: "hb-tu__main" }, /* @__PURE__ */ React.createElement("div", { className: "hb-tu__info", style: { opacity: (0.25 + sig * 0.75).toFixed(3), "--c": hbC(d.id) }, key: d.id }, /* @__PURE__ */ React.createElement("span", { className: "hb-tu__ch t-label" }, /* @__PURE__ */ React.createElement(HbMix, { id: d.id }), d.n, " · ", mhz, " МГц"), /* @__PURE__ */ React.createElement("b", { className: "t-display-l" }, d.title), /* @__PURE__ */ React.createElement("span", { className: "t-body-l hb-tu__text" }, d.text), /* @__PURE__ */ React.createElement("span", { className: "m-tile__tags" }, d.tags.map((t) => /* @__PURE__ */ React.createElement("i", { key: t }, t))), /* @__PURE__ */ React.createElement(HbGo, { d })), /* @__PURE__ */ React.createElement("div", { className: "hb-tu__screen" + (sig < 0.9 ? " is-weak" : "") }, D.map((x, i) => /* @__PURE__ */ React.createElement("i", { key: x.id, className: "hb-tu__img", style: { backgroundImage: "url(" + x.img + ")", opacity: i === near ? 1 : 0, filter: "blur(" + ((1 - sig) * 16).toFixed(1) + "px) saturate(" + (0.3 + sig * 0.9).toFixed(2) + ")" } })), /* @__PURE__ */ React.createElement(HbNoise, { amt: 1 - sig }), /* @__PURE__ */ React.createElement("i", { className: "hb-tu__scan" }), /* @__PURE__ */ React.createElement("span", { className: "hb-tu__osd t-label" }, /* @__PURE__ */ React.createElement("span", null, sig > 0.9 ? "● Сигнал" : sig > 0.3 ? "◌ Настройка…" : "Нет сигнала"), /* @__PURE__ */ React.createElement("span", { className: "hb-tu__bars" }, [0, 1, 2, 3, 4].map((k) => /* @__PURE__ */ React.createElement("i", { key: k, className: sig > k / 5 + 0.05 ? "is-on" : "" })))), /* @__PURE__ */ React.createElement("b", { className: "hb-tu__ttl t-display-xl", style: { opacity: sig, "--c": hbC(d.id) } }, d.title))), /* @__PURE__ */ React.createElement("div", { className: "hb-tu__dial" }, /* @__PURE__ */ React.createElement("div", { className: "hb-tu__ruler" }, Array.from({ length: 61 }, (_, i) => /* @__PURE__ */ React.createElement("i", { key: i, className: i % 5 ? "" : "is-big" }))), D.map((x, i) => /* @__PURE__ */ React.createElement("button", { key: x.id, type: "button", className: "hb-tu__st" + (i === near && sig > 0.9 ? " is-on" : ""), style: { left: stx(i) + "%", "--c": hbC(x.id) }, onClick: () => go(i) }, /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("span", { className: "t-label" }, x.n), /* @__PURE__ */ React.createElement("span", { className: "t-small" }, x.title))), /* @__PURE__ */ React.createElement("i", { className: "hb-tu__needle", style: { left: nx.toFixed(3) + "%" } }, /* @__PURE__ */ React.createElement("span", { className: "t-label" }, mhz)))));
}
function HbStack({ D }) {
  const refs = React.useRef([]);
  React.useEffect(() => {
    let raf = 0;
    const f = () => {
      raf = 0;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const nx = refs.current[i + 1];
        let q2 = 0;
        if (nx) {
          const a = el.getBoundingClientRect(), b = nx.getBoundingClientRect();
          q2 = hbCl(1 - (b.top - a.top) / Math.max(1, a.height));
        }
        el.style.setProperty("--q", q2.toFixed(3));
      });
    };
    const q = () => {
      if (!raf) raf = requestAnimationFrame(f);
    };
    f();
    addEventListener("scroll", q, { passive: true });
    addEventListener("resize", q);
    return () => {
      removeEventListener("scroll", q);
      removeEventListener("resize", q);
      cancelAnimationFrame(raf);
    };
  }, [D.length]);
  return /* @__PURE__ */ React.createElement("section", { id: "hub", className: "m-sec m-hub hb hb--stack", "data-screen-label": "02 Об агентстве" }, /* @__PURE__ */ React.createElement(HbHead, { lead: "Шесть направлений — одна команда. Листайте: каждое ложится поверх предыдущего" }), /* @__PURE__ */ React.createElement("div", { className: "hb-st" }, D.map((d, i) => /* @__PURE__ */ React.createElement("div", { key: d.id, ref: (el) => refs.current[i] = el, className: "hb-st__c" + (HB_LIGHT[d.id] ? " is-light" : ""), style: { "--c": hbC(d.id), "--i": i, zIndex: i + 1 } }, /* @__PURE__ */ React.createElement("div", { className: "hb-st__in" }, /* @__PURE__ */ React.createElement("div", { className: "hb-st__txt" }, /* @__PURE__ */ React.createElement("span", { className: "hb-st__top t-label" }, /* @__PURE__ */ React.createElement(HbMix, { id: d.id }), /* @__PURE__ */ React.createElement("span", null, d.n, " / ", String(D.length).padStart(2, "0")), /* @__PURE__ */ React.createElement("span", null, d.sub)), /* @__PURE__ */ React.createElement("b", { className: "hb-st__t" }, d.title), /* @__PURE__ */ React.createElement("span", { className: "t-body-l hb-st__p" }, d.text), /* @__PURE__ */ React.createElement("span", { className: "m-tile__tags" }, d.tags.map((t) => /* @__PURE__ */ React.createElement("i", { key: t }, t))), /* @__PURE__ */ React.createElement(HbGo, { d })), /* @__PURE__ */ React.createElement("a", { ...hbLink(d), className: "hb-st__img", tabIndex: "-1", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("i", { style: { backgroundImage: "url(" + d.img + ")" } })))))));
}
function HbPixels({ D }) {
  const wrap = React.useRef(null), cv = React.useRef(null), [act, setAct] = React.useState(0), [hov, setHov] = React.useState(false), G = React.useRef(null), actR = React.useRef(0), d = D[act];
  actR.current = act;
  React.useEffect(() => {
    return;
    if (hov) return;
    const id = setInterval(() => setAct((a) => (a + 1) % D.length), 3400);
    return () => clearInterval(id);
  }, [hov, D.length]);
  React.useEffect(() => {
    const el = wrap.current, c = cv.current, x = c.getContext("2d");
    let raf = 0, vis = false;
    const st = { cols: 0, rows: 0, cell: 10, cur: null, tgt: null, at: null, mx: -1e4, my: -1e4, w: 0, h: 0 };
    G.current = st;
    const build = () => {
      const u = hbU(), w = el.clientWidth, h = el.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
      st.cell = Math.max(7, Math.round(10 * u));
      st.cols = Math.floor(w / st.cell);
      st.rows = Math.floor(h / st.cell);
      st.w = w;
      st.h = h;
      c.width = w * dpr;
      c.height = h * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const N = st.cols * st.rows * 3;
      st.cur = new Float32Array(N);
      st.tgt = new Float32Array(N);
      st.at = new Float32Array(st.cols * st.rows);
      target(actR.current, true);
    };
    const target = (i, now) => {
      const o = document.createElement("canvas");
      o.width = st.cols;
      o.height = st.rows;
      const y = o.getContext("2d"), txt = D[i].title;
      let fs = st.rows * 0.62;
      y.font = "700 " + fs + 'px "TT Interphases Pro", sans-serif';
      const mw = y.measureText(txt).width;
      if (mw > st.cols * 0.9) fs *= st.cols * 0.9 / mw;
      y.font = "700 " + fs + 'px "TT Interphases Pro", sans-serif';
      y.textAlign = "center";
      y.textBaseline = "middle";
      y.fillStyle = "#fff";
      y.fillText(txt, st.cols / 2, st.rows * 0.54);
      const px = y.getImageData(0, 0, st.cols, st.rows).data, mix = HB_MIX[D[i].id], t0 = performance.now();
      for (let k = 0; k < st.cols * st.rows; k++) {
        const on = px[k * 4 + 3] > 110 ? 1 : 0, cx = k % st.cols;
        ["r", "g", "b"].forEach((ch, j) => {
          st.tgt[k * 3 + j] = on && mix.includes(ch) ? 1 : 0;
        });
        st.at[k] = now ? 0 : t0 + cx / st.cols * 520 + Math.random() * 260;
        if (now) for (let j = 0; j < 3; j++) st.cur[k * 3 + j] = st.tgt[k * 3 + j];
      }
      kick();
    };
    st.target = target;
    const COL = ["#C70000", "#00A500", "#2C4FFF"];
    const draw = () => {
      raf = 0;
      const now = performance.now(), s = st.cell, bw = s * 0.24, bh = s * 0.72, oy = s * 0.14, sig = s * 9;
      let moving = false;
      x.fillStyle = "#061025";
      x.fillRect(0, 0, st.w, st.h);
      for (let k = 0; k < st.cols * st.rows; k++) if (now >= st.at[k]) for (let j = 0; j < 3; j++) {
        const q = k * 3 + j, dv = st.tgt[q] - st.cur[q];
        if (Math.abs(dv) > 4e-3) {
          st.cur[q] += dv * 0.16;
          moving = true;
        } else st.cur[q] = st.tgt[q];
      }
      else moving = true;
      for (let j = 0; j < 3; j++) {
        x.fillStyle = COL[j];
        for (let k = 0; k < st.cols * st.rows; k++) {
          const cx = k % st.cols, cy = k / st.cols | 0, gx = cx * s, gy = cy * s, dx = gx - st.mx, dy = gy - st.my, b = Math.exp(-(dx * dx + dy * dy) / (2 * sig * sig)) * 0.4;
          x.globalAlpha = Math.min(1, 0.07 + st.cur[k * 3 + j] * 0.93 + b * (0.35 + st.cur[k * 3 + j]));
          x.fillRect(gx + s * 0.1 + j * s * 0.28, gy + oy, bw, bh);
        }
      }
      x.globalAlpha = 1;
      if (moving && vis && !hbReduce()) raf = requestAnimationFrame(draw);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    st.kick = kick;
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis) kick();
    });
    io.observe(el);
    const ro = new ResizeObserver(build);
    ro.observe(el);
    const mv = (e) => {
      const r = el.getBoundingClientRect();
      st.mx = e.clientX - r.left;
      st.my = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(() => {
        raf = 0;
        draw();
      });
    };
    const lv = () => {
      st.mx = st.my = -1e4;
      kick();
    };
    el.addEventListener("pointermove", mv);
    el.addEventListener("pointerleave", lv);
    if (document.fonts) document.fonts.ready.then(build);
    else build();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointermove", mv);
      el.removeEventListener("pointerleave", lv);
    };
  }, [D.length]);
  React.useEffect(() => {
    const st = G.current;
    if (st && st.target && st.cols) st.target(act, hbReduce());
  }, [act]);
  return /* @__PURE__ */ React.createElement("section", { id: "hub", className: "m-sec m-hub hb hb--pixels x-ink", "data-screen-label": "02 Об агентстве" }, /* @__PURE__ */ React.createElement(HbHead, { lead: "Экран из красных, зелёных и синих субпикселей. Каждое направление зажигается только своими каналами" }), /* @__PURE__ */ React.createElement("a", { ...hbLink(d), className: "hb-px__wall", ref: wrap, "aria-label": d.title }, /* @__PURE__ */ React.createElement("canvas", { ref: cv, "aria-hidden": "true" }), /* @__PURE__ */ React.createElement("span", { className: "hb-px__osd t-label" }, /* @__PURE__ */ React.createElement(HbMix, { id: d.id }), d.n, " · ", HB_MIX[d.id].toUpperCase().split("").join(" + "))), /* @__PURE__ */ React.createElement("div", { className: "hb-px__row", onPointerEnter: () => setHov(true), onPointerLeave: () => setHov(false) }, /* @__PURE__ */ React.createElement("div", { className: "hb-px__tabs" }, D.map((x, i) => /* @__PURE__ */ React.createElement("a", { key: x.id, ...hbLink(x), className: "hb-px__tab" + (i === act ? " is-on" : ""), style: { "--c": hbC(x.id) }, onPointerEnter: () => setAct(i), onFocus: () => setAct(i) }, /* @__PURE__ */ React.createElement("i", { className: "hb-px__bar" }, /* @__PURE__ */ React.createElement("b", { key: act + ":" + hov, className: i === act ? hov ? "is-full" : "is-run" : "" })), /* @__PURE__ */ React.createElement("span", { className: "t-label" }, x.n), /* @__PURE__ */ React.createElement("span", { className: "t-h3-l" }, x.title)))), /* @__PURE__ */ React.createElement("div", { className: "hb-px__info", key: d.id }, /* @__PURE__ */ React.createElement("span", { className: "t-body-l" }, d.text), /* @__PURE__ */ React.createElement(HbGo, { d }))));
}
function HbStrips({ D }) {
  const ref = React.useRef(null), S = React.useRef([]), G = React.useRef(D.map(() => 1)), [act, setAct] = React.useState(-1);
  useMhLoop(ref, (st, dt) => {
    const n = D.length, idle = !st.has, x = idle ? (Math.sin(st.t * 35e-5) * 0.5 + 0.5) * st.w : st.mx, sig = st.w / n * 0.9;
    let best = 0, bv = 0;
    S.current.forEach((el, i) => {
      if (!el) return;
      const c = el.offsetLeft + el.offsetWidth / 2, g = 1 + (idle ? 2.2 : 4.4) * Math.exp(-Math.pow((x - c) / sig, 2));
      G.current[i] += (g - G.current[i]) * Math.min(1, dt / 16 * 0.12);
      el.style.flexGrow = G.current[i].toFixed(4);
      el.style.setProperty("--k", ((G.current[i] - 1) / 4.4).toFixed(3));
      if (g > bv) {
        bv = g;
        best = i;
      }
    });
    const na = idle ? -1 : best;
    if (S.current.__a !== na) {
      S.current.__a = na;
      setAct(na);
    }
  });
  return /* @__PURE__ */ React.createElement("section", { id: "hub", className: "m-sec m-hub hb hb--strips x-ink", "data-screen-label": "02 Об агентстве" }, /* @__PURE__ */ React.createElement(HbHead, { mobileLead: "В RGBY мы объединяем шесть направлений. Посмотрите, с какими задачами к нам можно обратиться.", lead: "В RGBY мы объединяем шесть направлений. Посмотрите, с какими задачами к нам можно обратиться." }), /* @__PURE__ */ React.createElement("div", { className: "hb-sr", ref }, /* @__PURE__ */ React.createElement("div", { className: "mh-st" }, D.map((d, i) => /* @__PURE__ */ React.createElement("a", { key: d.id, ...hbLink(d), ref: (el) => S.current[i] = el, className: "mh-st__s" + (act === i ? " is-on" : ""), style: { "--c": MH_RGB[d.id] } }, /* @__PURE__ */ React.createElement("i", { className: "mh-st__img", style: window.mhImgSt(d) }), /* @__PURE__ */ React.createElement("span", { className: "mh-st__cap" }, /* @__PURE__ */ React.createElement("span", { className: "t-label" }, d.n), /* @__PURE__ */ React.createElement("b", { className: "t-h1" }, d.title), /* @__PURE__ */ React.createElement("span", { className: "t-body-m mh-st__sub" }, d.text)), /* @__PURE__ */ React.createElement("span", { className: "mh-st__vt t-h3-l", "aria-hidden": "true" }, d.title))))), /* @__PURE__ */ React.createElement(window.DirectionRail, { directions: D }));
}
function Hub(props) {
  const { variant, setVariant, count } = props;
  if (!["strips", "prism", "mixer", "tuner", "stack", "pixels"].includes(variant)) return /* @__PURE__ */ React.createElement(HubOld, { ...props });
  const D = window.RGBY_MAIN.DIRECTIONS.slice(0, count || 6), V = { strips: HbStrips, prism: HbPrism, mixer: HbMixer, tuner: HbTuner, stack: HbStack, pixels: HbPixels }[variant];
  return /* @__PURE__ */ React.createElement("div", { className: "hb-host" }, /* @__PURE__ */ React.createElement(VariantSwitch, { label: "Направления", value: variant, options: HUB_VARIANTS, onChange: setVariant }), /* @__PURE__ */ React.createElement(V, { key: variant + D.length, D }));
}
Object.assign(window, { Hub, HUB_VARIANTS });
