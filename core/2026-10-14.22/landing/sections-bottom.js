function useMob(q = "(max-width:599px)") {
  const [m, setM] = React.useState(() => matchMedia(q).matches);
  React.useEffect(() => {
    const mq = matchMedia(q), f = () => setM(mq.matches);
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  return m;
}
function AwardYears({ rows }) {
  const byYear = /* @__PURE__ */ new Map();
  for (const row of rows) {
    if (!byYear.has(row.year)) byYear.set(row.year, []);
    byYear.get(row.year).push(row);
  }
  const h = React.createElement;
  return h(
    "span",
    { className: "award-inside award-inside-years", role: "list" },
    Array.from(
      byYear,
      ([year, items]) => h(
        "span",
        { className: "award-year-group", key: year, role: "listitem" },
        h("span", { className: "award-year" }, year),
        h(
          "span",
          { className: "award-year-items", role: "list" },
          items.map(({ place, nom }, i) => {
            const parts = nom.split(" → ");
            const name = parts.pop();
            return h(
              "span",
              { className: "award-pair", key: i, role: "listitem" },
              h("span", { className: "award-place" }, [place, ...parts].join(" · ")),
              h("span", { className: "award-name" }, name)
            );
          })
        )
      )
    )
  );
}
const AWARDS_HEADING = "На полке";
function AwardsBlock({ tone = "ink", sectionNumber, switcher = null, Rows = AwardYears, openAward }) {
  const { AwardItem } = window.RGBYDS;
  const groups = /* @__PURE__ */ new Map();
  for (const { year, items } of window.RGBY_AWARDS || []) {
    for (const { org, place, nom } of items) {
      if (!groups.has(org)) groups.set(org, []);
      groups.get(org).push({ year, place, nom });
    }
  }
  const plural = new Intl.PluralRules("ru");
  const forms = { one: "награда", few: "награды", many: "наград", other: "наград" };
  const A = Array.from(groups, ([name, rows]) => ({
    name,
    className: "rg-award--grouped",
    summary: rows.length + " " + forms[plural.select(rows.length)],
    defaultOpen: name === openAward,
    items: [{ count: 0, label: React.createElement(Rows, { rows }) }]
  }));
  const item = (a, i) => /* @__PURE__ */ React.createElement("div", { key: a.name, className: "rv", style: { "--d": i % 3 * 80 + "ms" } }, /* @__PURE__ */ React.createElement(AwardItem, { ...a }));
  return /* @__PURE__ */ React.createElement("section", { id: "awards", "data-screen-label": sectionNumber ? sectionNumber + " " + AWARDS_HEADING : AWARDS_HEADING, className: "sec awt awt--" + tone + (tone === "ink" ? " sec--ink" : "") }, switcher, /* @__PURE__ */ React.createElement("div", { className: "g12", style: { position: "relative" } }, /* @__PURE__ */ React.createElement("h2", { className: "sec__title sec__title--tight rv c4" }, AWARDS_HEADING), /* @__PURE__ */ React.createElement("div", { className: "awards c8" }, /* @__PURE__ */ React.createElement("div", { className: "awards__col" }, A.slice(0, Math.ceil(A.length / 2)).map((a, i) => item(a, i))), /* @__PURE__ */ React.createElement("div", { className: "awards__col" }, A.slice(Math.ceil(A.length / 2)).map((a, i) => item(a, i + 3))))));
}
function Awards({ variant, setVariant, tone = "ink" }) {
  const AOPTS = ["v1", "v2", "v3", "v4", "v5", "v6"];
  if (window.AW_X && window.AW_X.includes(variant)) return /* @__PURE__ */ React.createElement(AwardsX, { variant, setVariant, options: AOPTS });
  if (variant === "v1") return /* @__PURE__ */ React.createElement(AwardsBlock, { tone, sectionNumber: "06", switcher: /* @__PURE__ */ React.createElement(VariantSwitch, { label: "Награды", value: variant, options: AOPTS, onChange: setVariant }) });
  const { AwardItem } = window.RGBYDS;
  const A = window.RGBY_DATA.AWARDS;
  const cls = variant === "v1" ? "sec sec--ink" : "sec sec--blue aw-" + variant;
  const item = (a, i, p) => /* @__PURE__ */ React.createElement("div", { key: a.name, className: "rv", style: { "--d": i % 3 * 80 + "ms" } }, /* @__PURE__ */ React.createElement(AwardItem, { ...a, ...p }));
  return /* @__PURE__ */ React.createElement("section", { id: "awards", "data-screen-label": "06 " + AWARDS_HEADING, className: cls }, /* @__PURE__ */ React.createElement(VariantSwitch, { label: "Награды", value: variant, options: AOPTS, onChange: setVariant }), variant === "v2" ? /* @__PURE__ */ React.createElement("img", { className: "aw__bg", src: window.RGBY_DATA.img("hero-still.jpg"), alt: "", "data-parallax": "0.08" }) : null, /* @__PURE__ */ React.createElement("div", { className: "g12", style: { position: "relative" } }, /* @__PURE__ */ React.createElement("h2", { className: "sec__title sec__title--tight rv " + (variant === "v2" ? "c6" : variant === "v3" ? "c3" : "c4") }, AWARDS_HEADING), variant === "v3" ? /* @__PURE__ */ React.createElement("div", { className: "awards", style: { gridColumn: "span 9" } }, A.map((a, i) => item(a, i, { card: true, defaultOpen: i === 0 }))) : /* @__PURE__ */ React.createElement("div", { className: "awards " + (variant === "v2" ? "c6" : "c8") }, /* @__PURE__ */ React.createElement("div", { className: "awards__col" }, A.slice(0, Math.ceil(A.length / 2)).map((a, i) => item(a, i))), /* @__PURE__ */ React.createElement("div", { className: "awards__col" }, A.slice(Math.ceil(A.length / 2)).map((a, i) => item(a, i + 3))))));
}
function ClientLogo({ c, tone = "mist", className = "" }) {
  const R = window.RGBY_CLIENTS, b = R.box(c.ratio || 3);
  return /* @__PURE__ */ React.createElement("div", { className: "rg-client cl-logo" + (tone && tone !== "mist" ? " rg-client--" + tone : "") + (className ? " " + className : ""), title: c.name }, /* @__PURE__ */ React.createElement("img", { src: R.src(c.file), alt: c.name, loading: "lazy", decoding: "async", style: { width: b.w.toFixed(1) + "%", height: b.h.toFixed(1) + "%" } }));
}
function ClientsStrip({ list, tone = "mist" }) {
  const wrap = React.useRef(null), track = React.useRef(null), set = React.useRef(null);
  React.useEffect(() => {
    const el = wrap.current, tr = track.current;
    if (!el || !tr) return;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const S = { x: 0, v: 0, drag: false, lx: 0, lt: 0, moved: 0, w: 1, hold: 0 };
    const auto = () => RM ? 0 : -S.w / (list.length * 3.2);
    const measure = () => {
      S.w = set.current ? set.current.offsetWidth : 1;
    };
    measure();
    S.v = auto();
    let raf = 0, last = performance.now(), vis = true;
    const io = new IntersectionObserver((e) => {
      vis = e[0].isIntersecting;
    }, { rootMargin: "100px" });
    io.observe(el);
    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(50, t - last) / 1e3;
      last = t;
      if (!vis) return;
      if (!S.drag) {
        const a = auto();
        S.v += (a - S.v) * (1 - Math.exp(-dt * (S.hold > t ? 1.2 : 2.4)));
        S.x += S.v * dt;
      }
      if (S.x <= -S.w) S.x += S.w;
      if (S.x > 0) S.x -= S.w;
      tr.style.transform = "translate3d(" + S.x.toFixed(2) + "px,0,0)";
    };
    raf = requestAnimationFrame(tick);
    const dn = (e) => {
      if (e.button !== void 0 && e.button !== 0) return;
      S.drag = true;
      S.lx = e.clientX;
      S.lt = performance.now();
      S.moved = 0;
      S.v = 0;
      el.classList.add("is-drag");
      el.setPointerCapture && el.setPointerCapture(e.pointerId);
    };
    const mv = (e) => {
      if (!S.drag) return;
      const now = performance.now(), dx = e.clientX - S.lx, dtt = Math.max(1, now - S.lt) / 1e3;
      S.x += dx;
      S.v = S.v * 0.6 + dx / dtt * 0.4;
      S.lx = e.clientX;
      S.lt = now;
      S.moved += Math.abs(dx);
    };
    const up = () => {
      if (!S.drag) return;
      S.drag = false;
      el.classList.remove("is-drag");
      S.v = Math.max(-2400, Math.min(2400, S.v));
      S.hold = performance.now() + 900;
    };
    el.addEventListener("pointerdown", dn);
    el.addEventListener("pointermove", mv);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("lostpointercapture", up);
    const ro = new ResizeObserver(measure);
    set.current && ro.observe(set.current);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointerdown", dn);
      el.removeEventListener("pointermove", mv);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("lostpointercapture", up);
    };
  }, [list.length]);
  return /* @__PURE__ */ React.createElement("div", { ref: wrap, className: "m-lr m-lr--js rv", role: "region", "aria-label": "Клиенты — лента, можно листать перетаскиванием" }, /* @__PURE__ */ React.createElement("div", { ref: track, className: "m-lr__track" }, [0, 1].map((k) => /* @__PURE__ */ React.createElement("div", { key: k, ref: k ? null : set, className: "m-lr__set", "aria-hidden": k ? "true" : void 0 }, list.map((c) => /* @__PURE__ */ React.createElement("div", { key: c.id, className: "m-lr__i" }, /* @__PURE__ */ React.createElement(ClientLogo, { c, tone })))))));
}
function ClientsMarquee({ L, dark }) {
  const { ClientTile } = window.RGBYDS;
  const track = React.useRef(null);
  React.useEffect(() => {
    let raf, last = 0, cur = null;
    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      if (t - last < 120 || !track.current) return;
      last = t;
      const r0 = track.current.parentElement.getBoundingClientRect();
      if (r0.bottom < 0 || r0.top > innerHeight) return;
      const cx = innerWidth / 2;
      let best = null, bd = 1e9;
      track.current.querySelectorAll(".rg-client").forEach((el) => {
        const r = el.getBoundingClientRect();
        const dd = Math.abs(r.left + r.width / 2 - cx);
        if (dd < bd) {
          bd = dd;
          best = el;
        }
      });
      if (best !== cur) {
        if (cur) cur.classList.remove("is-on");
        if (best) best.classList.add("is-on");
        cur = best;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const row = [...L, ...L];
  return /* @__PURE__ */ React.createElement("div", { className: "cl-mq rv" + (dark ? " cl-mob--dark" : "") }, /* @__PURE__ */ React.createElement("div", { className: "cl-mq__track", ref: track }, row.map((logo, i) => /* @__PURE__ */ React.createElement(ClientTile, { key: i, logo, tone: dark ? "dark" : "mist" }))));
}
const CL_SIZES = [[454, 407], [217, 197], [98, 98]];
function Clients({ variant, setVariant }) {
  const { ClientTile, CarouselArrow } = window.RGBYDS;
  const L = window.RGBY_DATA.CLIENTS;
  const N = L.length;
  const [off, setOff] = React.useState(0);
  const [hover, setHover] = React.useState(false);
  React.useEffect(() => {
    if (variant !== "v1" && variant !== "v3") return;
    const t = setInterval(() => setOff((o) => (o + 1) % N), 1600);
    return () => clearInterval(t);
  }, [variant]);
  const mob = useMob();
  const carousel = variant === "v1" || variant === "v3";
  const dark = variant === "v3";
  return /* @__PURE__ */ React.createElement("section", { "data-screen-label": "07 Клиенты", className: "sec" + (variant === "v1" ? " sec--l" : ""), onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false) }, /* @__PURE__ */ React.createElement(VariantSwitch, { label: "Клиенты", value: variant, options: ["v1", "v2", "v3", "v4", "v5"], onChange: setVariant }), /* @__PURE__ */ React.createElement("div", { className: "stack", style: { gap: variant === "v1" || variant === "v3" ? "var(--sp-20)" : "var(--sp-40)" } }, /* @__PURE__ */ React.createElement("h2", { className: "sec__title rv" }, "Клиенты"), variant === "v5" ? /* @__PURE__ */ React.createElement(ClientsStrip, { list: window.RGBY_CLIENTS.LIST }) : carousel && mob ? /* @__PURE__ */ React.createElement(ClientsMarquee, { L, dark }) : carousel ? /* @__PURE__ */ React.createElement("div", { className: "cl-track rv", style: { height: "calc(407 * var(--u))" } }, /* @__PURE__ */ React.createElement(CarouselArrow, { dir: "prev", tone: dark ? "mist" : "blue", onClick: () => setOff((off - 1 + N) % N) }), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", minWidth: 0, overflow: "hidden" } }, L.map((logo, i) => {
    let d = (i - off + N) % N;
    if (d > N / 2) d -= N;
    const s = CL_SIZES[Math.abs(d)];
    const vis = !!s;
    return /* @__PURE__ */ React.createElement(ClientTile, { key: i, logo, tone: dark ? "dark" : "mist", style: { order: d + N, width: vis ? "calc(" + s[0] + " * var(--u))" : 0, height: vis ? "calc(" + s[1] + " * var(--u))" : 0, aspectRatio: "auto", marginInline: vis ? "calc(10 * var(--u))" : 0, opacity: vis ? 1 : 0, background: d === 0 && !dark ? void 0 : void 0 } });
  })), /* @__PURE__ */ React.createElement(CarouselArrow, { dir: "next", tone: dark ? "mist" : "blue", onClick: () => setOff((off + 1) % N) })) : variant === "v2" ? /* @__PURE__ */ React.createElement("div", { className: "cl-strip" }, L.map((l, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "rv", style: { "--d": i * 40 + "ms" } }, /* @__PURE__ */ React.createElement(ClientTile, { logo: l, tone: "strip" })))) : /* @__PURE__ */ React.createElement("div", { className: "cl-row" }, L.map((l, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "rv", style: { "--d": i * 40 + "ms" } }, /* @__PURE__ */ React.createElement(ClientTile, { logo: l, tone: "bare" }))))));
}
function Team({ variant, setVariant, team, lead, staff = [], staffView = "grid", setStaffView }) {
  const { TeamMember } = window.RGBYDS;
  const ratios = [502 / 450, 502 / 450];
  const members = team.map((m, i) => /* @__PURE__ */ React.createElement("div", { key: m.id, className: "rv", style: { "--d": i * 120 + "ms" } }, /* @__PURE__ */ React.createElement(TeamMember, { ...m, layout: variant === "v2" ? "photo-first" : "name-first", photoRatio: ratios[i % 2] })));
  const leadEl = /* @__PURE__ */ React.createElement("div", { className: "team__lead rv" }, String(lead).split(/\n\s*\n/).map((para, k) => /* @__PURE__ */ React.createElement("p", { key: k }, para.split("\n").map((l, j) => /* @__PURE__ */ React.createElement(React.Fragment, { key: j }, j ? /* @__PURE__ */ React.createElement("br", { className: "br-d" }) : null, l.trim() + " ")))));
  return /* @__PURE__ */ React.createElement("section", { id: "team", "data-screen-label": "08 Команда", className: "sec sec--l" }, /* @__PURE__ */ React.createElement(VariantSwitch, { label: "Команда", value: variant, options: ["v1", "v2"], onChange: setVariant }), /* @__PURE__ */ React.createElement("div", { className: "stack", style: { gap: "var(--sp-40)" } }, /* @__PURE__ */ React.createElement("h2", { className: "sec__title sec__title--tight rv" }, "Команда"), /* @__PURE__ */ React.createElement("div", { className: "team" + (variant === "v2" ? " team--v2" : "") }, variant === "v1" ? /* @__PURE__ */ React.createElement(React.Fragment, null, leadEl, members) : /* @__PURE__ */ React.createElement(React.Fragment, null, members[0], leadEl, members.slice(1))), staff.length && window.Staff ? /* @__PURE__ */ React.createElement(window.Staff, { staff, view: staffView, setView: setStaffView }) : null));
}
const TYPES = ["ТВ/Медиа", "Веб", "Продакшн", "R&D", "Брендинг", "Мультимедиа"];
const BRIEF_STEPS = [0, 250, 500, 750, 1e3, 1500, 2e3, 2500, 3e3, 3800];
const briefBudget = (i) => {
  const k = BRIEF_STEPS[i] || 0;
  return k <= 0 ? "0" : k < 1e3 ? k + "к ₽" : (k / 1e3).toString().replace(".", ",") + " млн ₽";
};
function BriefMonitor({ f, type, budget, files, done, sent }) {
  const [tc, setTc] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setTc((x) => x + 1), 40);
    return () => clearInterval(t);
  }, []);
  const s = Math.floor(tc / 25), fr = tc % 25;
  const T = (n) => String(n).padStart(2, "0");
  const row = (k, v, ph) => /* @__PURE__ */ React.createElement("div", { className: "bm__r" + (v ? " is-on" : "") }, /* @__PURE__ */ React.createElement("span", null, k), /* @__PURE__ */ React.createElement("b", null, v || ph));
  return /* @__PURE__ */ React.createElement("div", { className: "bm rv", style: { "--d": "220ms" } }, /* @__PURE__ */ React.createElement("div", { className: "bm__top" }, /* @__PURE__ */ React.createElement("span", { className: "bm__rec" }, /* @__PURE__ */ React.createElement("i", null), sent ? "ОТПРАВЛЕНО" : "REC"), /* @__PURE__ */ React.createElement("span", { className: "bm__tc" }, T(Math.floor(s / 60)), ":", T(s % 60), ":", T(fr))), /* @__PURE__ */ React.createElement("div", { className: "bm__body" }, row("Клиент", [f.name, f.company].filter(Boolean).join(" · "), "—"), row("Формат", type, "—"), row("Связь", budget, "—"), row("Задача", f.about ? f.about.slice(0, 90) + (f.about.length > 90 ? "…" : "") : "", "ждём пару слов"), files ? row("Файлы", files + " шт.", "") : null), /* @__PURE__ */ React.createElement("div", { className: "bm__sig" }, Array.from({ length: 4 }).map((_, i) => /* @__PURE__ */ React.createElement("i", { key: i, className: i < done ? "on" : "" })), /* @__PURE__ */ React.createElement("span", null, "Сигнал ", done, "/4")));
}
const PH_CC = "7:RU 1:US 20:EG 27:ZA 30:GR 31:NL 32:BE 33:FR 34:ES 36:HU 39:IT 40:RO 41:CH 43:AT 44:GB 45:DK 46:SE 47:NO 48:PL 49:DE 52:MX 54:AR 55:BR 56:CL 57:CO 60:MY 61:AU 62:ID 63:PH 65:SG 66:TH 81:JP 82:KR 84:VN 86:CN 90:TR 91:IN 351:PT 352:LU 353:IE 357:CY 358:FI 359:BG 370:LT 371:LV 372:EE 373:MD 374:AM 375:BY 380:UA 381:RS 382:ME 385:HR 386:SI 420:CZ 421:SK 966:SA 971:AE 972:IL 974:QA 976:MN 992:TJ 993:TM 994:AZ 995:GE 996:KG 998:UZ".split(" ").reduce((o, x) => {
  const [c, i] = x.split(":");
  o[c] = i;
  return o;
}, {});
const phFlag = (iso) => iso ? String.fromCodePoint(...[...iso].map((c) => 127397 + c.charCodeAt(0))) : "";
const parsePhone = (v) => {
  const raw = String(v || "").trim(), plus = raw.charAt(0) === "+";
  let d = raw.replace(/\D/g, "");
  if (!d) return { text: plus ? "+" : "", iso: null, digits: "" };
  if (!plus) {
    if (d[0] === "8") d = "7" + d.slice(1);
    else if (d[0] === "9") d = "7" + d;
  }
  d = d.slice(0, 15);
  let cc = "";
  for (let n = 3; n >= 1; n--) if (PH_CC[d.slice(0, n)]) {
    cc = d.slice(0, n);
    break;
  }
  let iso = cc ? PH_CC[cc] : null;
  if (cc === "7") {
    iso = /^7[67]/.test(d) ? "KZ" : "RU";
    const r = d.slice(1, 11), p = [r.slice(0, 3), r.slice(3, 6), r.slice(6, 8), r.slice(8, 10)];
    return { iso, digits: d.slice(0, 11), text: "+7" + (p[0] ? " (" + p[0] + (p[0].length === 3 ? ")" : "") : "") + (p[1] ? " " + p[1] : "") + (p[2] ? "-" + p[2] : "") + (p[3] ? "-" + p[3] : "") };
  }
  const head = cc || d.slice(0, 3), rest = d.slice(head.length), g = [];
  for (let i = 0; i < rest.length; ) {
    const n = i < 6 ? 3 : 2;
    g.push(rest.slice(i, i + n));
    i += n;
  }
  return { iso, digits: d, text: "+" + head + (g.length ? " " + g.join(" ") : "") };
};
const fmtPhone = (v) => parsePhone(v).text;
function BriefPhone({ value, onChange, error }) {
  const p = parsePhone(value), filled = !!value;
  return /* @__PURE__ */ React.createElement("label", { className: "rg-field bph" + (filled ? " rg-field--filled" : "") + (error ? " rg-field--error" : "") }, /* @__PURE__ */ React.createElement("span", { className: "rg-field__label" }, "Телефон"), /* @__PURE__ */ React.createElement("span", { className: "bph__row" + (p.iso ? " has-flag" : "") }, /* @__PURE__ */ React.createElement("span", { className: "bph__flag", "aria-hidden": "true", title: p.iso || "" }, phFlag(p.iso)), /* @__PURE__ */ React.createElement("input", { className: "rg-field__control bph__in", type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "+7 (900) 000-00-00 или другой код страны", value, onChange: (e) => onChange(fmtPhone(e.target.value)), "aria-describedby": p.iso ? "bph-c" : void 0 }), p.iso ? /* @__PURE__ */ React.createElement("span", { id: "bph-c", className: "bph__sr" }, "Страна: ", p.iso) : null), error ? /* @__PURE__ */ React.createElement("span", { className: "rg-field__error" }, error) : null);
}
function Brief({ budgetMode, setBudgetMode, prefill, version = "b1", setVersion, sharedBg = false }) {
  const { TextField, ChoiceChip, Checkbox, FileAttach, BudgetSlider, Button } = window.RGBYDS;
  const [f, setF] = React.useState({ name: "", email: "", phone: "", company: "", about: "" });
  const [types, setTypes] = React.useState([]);
  const toggleType = (i) => setTypes((a) => a.includes(i) ? a.filter((x) => x !== i) : [...a, i].sort((x, y) => x - y));
  const typeText = types.length ? types.map((i) => TYPES[i]).join(", ") : "Не выбран";
  const [budget, setBudget] = React.useState(0);
  const [range, setRange] = React.useState([2, 9]);
  const [agree, setAgree] = React.useState(false);
  const [files, setFiles] = React.useState([]);
  const [err, setErr] = React.useState({});
  const [sent, setSent] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  React.useEffect(() => {
    if (prefill && prefill.n) {
      setTypes((a) => a.includes(0) ? a : [0, ...a]);
      if (prefill.text) setF((s) => ({ ...s, about: s.about || "Интересует: " + prefill.text }));
    }
  }, [prefill && prefill.n]);
  const set = (k) => (e) => {
    setF({ ...f, [k]: e.target.value });
    if (err[k]) setErr({ ...err, [k]: null });
  };
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (!f.name.trim()) x.name = "Укажите имя";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) x.email = "Проверьте почту";
    if (!f.about.trim()) x.about = "Пара слов о задаче";
    if (f.phone) {
      const pp = parsePhone(f.phone);
      if (pp.iso === "RU" || pp.iso === "KZ" ? pp.digits.length !== 11 : pp.digits.length < 8) x.phone = "Проверьте номер";
    }
    if (!agree) x.agree = true;
    setErr(x);
    if (Object.keys(x).length) return;
    setBusy(true);
    const api = window.__RGBY_API;
    if (!api) {
      setTimeout(() => {
        setBusy(false);
        setSent(true);
      }, 900);
      return;
    }
    const fd = new FormData();
    Object.keys(f).forEach((k) => fd.append(k, f[k] || ""));
    fd.append("type", typeText);
    fd.append("consent", agree ? "1" : "");
    fd.append("consent_text", "Даю согласие на обработку персональных данных (/consent/, версия " + (window.RGBY_CONSENT_VERSION || "2026-10-v1") + ")");
    fd.append("consent_version", window.RGBY_CONSENT_VERSION || "2026-10-v1");
    fd.append("website", e.target.elements.website && e.target.elements.website.value || "");
    fd.append("page", location.href);
    try {
      if (JSON.parse(localStorage.getItem("rgby-consent-v1") || "null")?.analytics === true) {
        fd.append("analytics_consent", "1");
        const uid = document.cookie.match(/(?:^|;\s*)_ym_uid=(\d+)(?:;|$)/);
        if (uid) fd.append("ym_uid", uid[1]);
      }
    } catch {
    }
    if (prefill?.caseId) fd.append("case_id", prefill.caseId);
    files.forEach((x2) => x2 instanceof File && fd.append("files", x2, x2.name));
    fetch(api + "/brief", { method: "POST", body: fd }).then((r) => r.json().catch(() => ({})).then((j) => ({ ok: r.ok, j }))).then(({ ok, j }) => {
      setBusy(false);
      if (ok) {
        setSent(true);
        window.rgbyGoal && window.rgbyGoal("brief_sent");
        return;
      }
      if (j && j.fields) setErr(j.fields);
      else setErr({ about: j && j.error || "Не удалось отправить. Попробуйте ещё раз или напишите на почту." });
    }).catch(() => {
      setBusy(false);
      setErr({ about: "Нет связи с сервером. Попробуйте ещё раз." });
    });
  };
  const tone = version === "b2" ? "sec--ink" : version === "b3" ? "" : "sec--blue";
  const bText = f.phone;
  const steps = [!!(f.name && f.email), types.length > 0, !!f.phone, !!(f.about && agree)];
  const done = steps.filter(Boolean).length;
  return /* @__PURE__ */ React.createElement("section", { id: "brief", "data-screen-label": "09 Обсудить проект", className: "sec " + tone + " bv bv--" + version }, /* @__PURE__ */ React.createElement(VariantSwitch, { label: "Обсудить проект", value: version, options: ["b1", "b2", "b3", "b4"], onChange: (v) => setVersion && setVersion(v) }), version === "b4" && !sharedBg ? /* @__PURE__ */ React.createElement("div", { className: "bv-sig", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("i", { className: "bv-sig__g" }), window.Noise ? /* @__PURE__ */ React.createElement(window.Noise, { className: "bv-sig__n" }) : null) : null, version === "b3" ? /* @__PURE__ */ React.createElement("div", { className: "bv-safe", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("span", { className: "bv-safe__x" })) : null, /* @__PURE__ */ React.createElement("form", { className: "brief", "aria-labelledby": "brief-title", onSubmit: submit, noValidate: true }, /* @__PURE__ */ React.createElement("input", { type: "text", name: "website", tabIndex: -1, autoComplete: "off", "aria-hidden": "true", style: { position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 } }), /* @__PURE__ */ React.createElement("div", { className: "brief__head" }, /* @__PURE__ */ React.createElement("h2", { id: "brief-title", className: "sec__title sec__title--tight u-pre rv" }, "Обсудить проект"), /* @__PURE__ */ React.createElement("div", { className: "stack", style: { gap: "var(--sp-30)" } }, /* @__PURE__ */ React.createElement("p", { className: "brief__lead u-pre rv", style: { "--d": "120ms" } }, "Расскажите о задаче, а мы соберём \nпод неё команду и вернёмся с идеей"), version === "b2" ? /* @__PURE__ */ React.createElement(BriefMonitor, { f, type: typeText, budget: bText, files: files.length, done, sent }) : null, version === "b3" ? /* @__PURE__ */ React.createElement("div", { className: "bv-steps rv" }, ["Контакты", "Тип задачи", "Связь", "Детали"].map((s, i) => /* @__PURE__ */ React.createElement("div", { key: s, className: "bv-steps__s" + (steps[i] ? " is-on" : "") }, /* @__PURE__ */ React.createElement("span", null, String(i + 1).padStart(2, "0")), /* @__PURE__ */ React.createElement("b", null, s), /* @__PURE__ */ React.createElement("i", null)))) : null)), sent ? /* @__PURE__ */ React.createElement("div", { className: "brief__body bv__body" }, /* @__PURE__ */ React.createElement("div", { className: "brief__done rv rv--in" }, /* @__PURE__ */ React.createElement("span", { className: "sec__title" }, "Спасибо, ", f.name.split(" ")[0], "!"), /* @__PURE__ */ React.createElement("span", { className: "t-body-l" }, "Заявка ушла команде. Ответим в течение 3 рабочих дней на ", f.email, "."), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Button, { variant: "blue", size: "m", type: "button", onClick: () => {
    setSent(false);
    setF({ name: "", email: "", phone: "", company: "", about: "" });
    setAgree(false);
    setFiles([]);
  } }, "Отправить ещё одну")))) : /* @__PURE__ */ React.createElement("div", { className: "brief__body bv__body" }, /* @__PURE__ */ React.createElement("div", { className: "stack rv", style: { gap: "var(--sp-20)" } }, /* @__PURE__ */ React.createElement("div", { className: "brief__pair" }, /* @__PURE__ */ React.createElement(TextField, { label: "Имя", required: true, placeholder: "Как к вам обращаться", value: f.name, onChange: set("name"), error: err.name, autoComplete: "name" }), /* @__PURE__ */ React.createElement(TextField, { label: "Компания", placeholder: "Название компании", value: f.company, onChange: set("company"), autoComplete: "organization" })), /* @__PURE__ */ React.createElement("div", { className: "brief__pair" }, /* @__PURE__ */ React.createElement(TextField, { label: "Почта", required: true, type: "email", placeholder: "name@company.ru", value: f.email, onChange: set("email"), error: err.email, autoComplete: "email" }), /* @__PURE__ */ React.createElement(BriefPhone, { value: f.phone, onChange: (phone) => {
    setF((prev) => ({ ...prev, phone }));
    setErr((prev) => ({ ...prev, phone: null }));
  }, error: err.phone }))), /* @__PURE__ */ React.createElement("div", { className: "brief__group rv" }, /* @__PURE__ */ React.createElement("div", { className: "brief__th" }, /* @__PURE__ */ React.createElement("div", { className: "brief__tt" }, /* @__PURE__ */ React.createElement("span", { className: "rg-field__label brief__tl" }, "Тип задачи"), /* @__PURE__ */ React.createElement("span", { className: "brief__hint" }, "Можно выбрать несколько")), /* @__PURE__ */ React.createElement("span", { className: "brief__count" + (types.length ? " is-on" : ""), "aria-live": "polite", "aria-label": types.length ? "Выбрано: " + types.length : void 0 }, types.length || "")), /* @__PURE__ */ React.createElement("div", { className: "brief__chips brief__chips--6", role: "group", "aria-label": "Тип задачи" }, TYPES.map((t, i) => /* @__PURE__ */ React.createElement(ChoiceChip, { key: t, selected: types.includes(i), "aria-pressed": types.includes(i), onClick: () => toggleType(i) }, t)))), /* @__PURE__ */ React.createElement("div", { className: "stack rv", style: { gap: "var(--sp-40)" } }, /* @__PURE__ */ React.createElement(TextField, { label: "О задаче", required: true, multiline: true, placeholder: "Пара предложений: что за проект, на каком вы этапе, есть ли сроки", value: f.about, onChange: set("about"), error: err.about }), /* @__PURE__ */ React.createElement("div", { className: "brief__foot" }, /* @__PURE__ */ React.createElement(Checkbox, { checked: agree, onChange: (e) => {
    setAgree(e.target.checked);
    setErr({ ...err, agree: null });
  }, error: err.agree }, "Даю ", /* @__PURE__ */ React.createElement("a", { href: "../legal/consent.html", target: "_blank", rel: "noopener", className: "rg-check__link", onClick: (e) => e.stopPropagation() }, "согласие на обработку персональных данных")), /* @__PURE__ */ React.createElement(FileAttach, { className: "brief-attach", files, onFiles: (fs) => {
    const ok = fs.filter((x) => /\.(pdf|docx?|xlsx?|pptx?)$/i.test(x.name)), big = ok.filter((x) => x.size > 20 * 1048576);
    if (ok.length < fs.length || big.length) alert("Можно прикрепить PDF, DOC, XLS, PPTX до 20 МБ" + (big.length ? ". Слишком большие: " + big.map((x) => x.name).join(", ") : ""));
    setFiles(ok.filter((x) => x.size <= 20 * 1048576));
  }, accept: ".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx", label: /* @__PURE__ */ React.createElement(React.Fragment, null, "Прикрепить бриф ", /* @__PURE__ */ React.createElement("small", { className: "brief-attach__formats" }, "PDF, DOC, XLS, PPTX до 20 МБ")) })), /* @__PURE__ */ React.createElement(Button, { variant: "submit", type: "submit", disabled: busy }, busy ? "Отправляем…" : "Отправить"), /* @__PURE__ */ React.createElement("span", { className: "brief__note" }, "Ответим в течение 3 рабочих дней")))));
}
function Footer({ sharedBg = false }) {
  const { Logo, Icon } = window.RGBYDS;
  return /* @__PURE__ */ React.createElement("footer", { id: "contacts", "data-screen-label": "10 Контакты", className: "ftr" }, sharedBg ? null : /* @__PURE__ */ React.createElement("div", { className: "ftr__cover", "aria-hidden": "true" }, window.Noise ? /* @__PURE__ */ React.createElement(window.Noise, { className: "ftr__grain" }) : null, /* @__PURE__ */ React.createElement("div", { className: "ftr__pl", "data-parallax-c": "0.28" }, /* @__PURE__ */ React.createElement("i", { style: { backgroundImage: "url(" + window.RGBY_DATA.img("hero-rg.webp") + ")" } }))), /* @__PURE__ */ React.createElement("div", { className: "ftr__r1" }, /* @__PURE__ */ React.createElement("h2", { className: "ftr__title rv" }, "Контакты"), /* @__PURE__ */ React.createElement("div", { className: "ftr__near" }, /* @__PURE__ */ React.createElement("span", { className: "ftr__small" }, "Мы рядом"), /* @__PURE__ */ React.createElement("div", { className: "ftr__links rv" }, /* @__PURE__ */ React.createElement("a", { href: "https://t.me/hellorgby", target: "_blank", rel: "noopener" }, "@hellorgby"), /* @__PURE__ */ React.createElement("a", { href: "mailto:hello@rgby.ru" }, "hello@rgby.ru"), /* @__PURE__ */ React.createElement("a", { href: "tel:+78047007370" }, "+7(804) 700-73-70")))), /* @__PURE__ */ React.createElement("div", { className: "ftr__r2" }, /* @__PURE__ */ React.createElement("a", { className: "ftr__addr rv", href: "https://yandex.ru/maps/-/CXeoEX6e", target: "_blank", rel: "noopener", title: "Открыть в Яндекс Картах" }, "Москва, Артплей, Нижняя\nСыромятническая 10с7,\nкорп. 7, 201.Б."), /* @__PURE__ */ React.createElement("div", { className: "ftr__soc rv", style: { "--d": "100ms" } }, /* @__PURE__ */ React.createElement("a", { href: "https://t.me/rgby_feed", target: "_blank", rel: "noopener", "aria-label": "Telegram" }, /* @__PURE__ */ React.createElement(Icon, { name: "telegram", style: { width: "calc(16 * var(--u))", height: "calc(13.3 * var(--u))", transform: "translateX(calc(-1 * var(--u)))" } })), /* @__PURE__ */ React.createElement("a", { href: "https://vk.ru/hellorgby", target: "_blank", rel: "noopener", "aria-label": "VK" }, /* @__PURE__ */ React.createElement(Icon, { name: "vk", style: { width: "calc(19 * var(--u))", height: "calc(12.7 * var(--u))" } })), /* @__PURE__ */ React.createElement("a", { href: "https://www.instagram.com/hello_rgby", target: "_blank", rel: "noopener", "aria-label": "Instagram*" }, /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: "1.8", style: { width: "calc(18 * var(--u))", height: "calc(18 * var(--u))" } }, /* @__PURE__ */ React.createElement("rect", { x: "1.5", y: "1.5", width: "17", height: "17", rx: "5" }), /* @__PURE__ */ React.createElement("circle", { cx: "10", cy: "10", r: "4" }), /* @__PURE__ */ React.createElement("circle", { cx: "15", cy: "5", r: ".6", fill: "currentColor" }))), /* @__PURE__ */ React.createElement("a", { href: "https://www.behance.net/rgby", target: "_blank", rel: "noopener", "aria-label": "Behance", className: "ftr__soc-t" }, "Bē"), /* @__PURE__ */ React.createElement("a", { href: "https://dprofile.ru/rgby", target: "_blank", rel: "noopener", "aria-label": "Dprofile", className: "ftr__soc-t" }, "Dp")), /* @__PURE__ */ React.createElement("span", { className: "ftr__docs" }, /* @__PURE__ */ React.createElement("a", { href: "../legal/policy.html", className: "ftr__policy" }, "Политика обработки персональных данных"), /* @__PURE__ */ React.createElement("a", { href: "../legal/cookies.html", className: "ftr__policy" }, "Политика cookie-файлов"))), /* @__PURE__ */ React.createElement("div", { className: "ftr__r3" }, /* @__PURE__ */ React.createElement("div", { className: "ftr__logo" }, /* @__PURE__ */ React.createElement(Logo, { size: "footer", color: "var(--rgby-paper)" })), /* @__PURE__ */ React.createElement("p", { className: "ftr__legal" }, /* @__PURE__ */ React.createElement("span", { className: "ftr__legal--d" }, "Информация, размещенная на настоящем сайте, носит исключительно\nсправочный характер и не является публичной офертой по смыслу ст. 437 ГК РФ.\n\nКомпания ООО «РГБИ» ИНН 5029275960 осуществляет деятельность исключительно в сегменте B2B:\nуслуги оказываются только юридическим лицам и индивидуальным предпринимателям. Физическим\nлицам (потребителям) услуги не предоставляются. Материалы сайта не адресованы потребителям\nи не предназначены для целей, предусмотренных законодательством о защите прав потребителей\n\n*Деятельность Meta Platforms Inc. (соцсети Facebook и Instagram) запрещена на территории Российской Федерации"), /* @__PURE__ */ React.createElement("span", { className: "ftr__legal--m" }, /* @__PURE__ */ React.createElement("span", { className: "ftr__lp" }, "Информация, размещенная на настоящем сайте, носит исключительно справочный характер и не является публичной офертой по смыслу ст. 437 ГК РФ."), /* @__PURE__ */ React.createElement("span", { className: "ftr__lp" }, "Компания ООО «РГБИ» ИНН 5029275960 осуществляет деятельность исключительно в сегменте B2B: услуги оказываются только юридическим лицам и индивидуальным предпринимателям. Физическим лицам (потребителям) услуги не предоставляются. Материалы сайта не адресованы потребителям и не предназначены для целей, предусмотренных законодательством о защите прав потребителей."), /* @__PURE__ */ React.createElement("span", { className: "ftr__lp" }, "*Деятельность Meta Platforms Inc. (соцсети Facebook и Instagram) запрещена на территории Российской Федерации"))), /* @__PURE__ */ React.createElement("p", { className: "ftr__entity" }, "ООО «РГБИ» · ОГРН 1235000044146 · ИНН 5029275960\n105120, г. Москва, ул. Нижняя Сыромятническая, д. 10, стр. 7")));
}
function TailBg() {
  return /* @__PURE__ */ React.createElement("div", { className: "tail__bg", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("i", { className: "tail__g" }), /* @__PURE__ */ React.createElement("div", { className: "tail__rg", "data-parallax-c": "0.22" }, /* @__PURE__ */ React.createElement("i", { style: { backgroundImage: "url(" + window.RGBY_DATA.img("hero-rg.webp") + ")" } }), /* @__PURE__ */ React.createElement("i", { className: "tail__rgb", style: { backgroundImage: "url(" + window.RGBY_DATA.img("hero-rg.webp") + ")" } })), /* @__PURE__ */ React.createElement("i", { className: "tail__top" }), /* @__PURE__ */ React.createElement("i", { className: "tail__veil" }), window.Noise ? /* @__PURE__ */ React.createElement(window.Noise, { className: "tail__n" }) : null);
}
Object.assign(window, { ClientLogo, ClientsStrip, AwardsBlock, TailBg, Awards, Clients, Team, Brief, Footer });
