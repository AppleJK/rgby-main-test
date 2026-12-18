var NAV = [["Направления", "#hub"], ["Об агентстве", "#about"], ["Что происходит", "#news"], ["Кто нам доверяет", "#clients"], ["Проекты", "#projects"], ["Награды", "#awards"], ["Контакты", "#contacts"]];
window.NAV = NAV;
window.VSW_ALLOW = window.VSW_ALLOW || {
  "Обложка": ["prism", "router", "strips", "task", "wall"],
  "Шоурил": ["mask", "iris", "shutters", "pip", "tilt"],
  "Направления": ["strips", "prism", "mixer", "tuner", "stack", "pixels"],
  "О студии": ["v1"],
  "Что происходит": ["v4", "v5", "v6"],
  "Клиенты": ["v1", "v2", "v3"],
  "Проекты": ["lens", "ring", "tunnel", "shader", "deck"],
  "Награды": ["ink", "paper"]
};
function VariantSwitch({ label, value, options, onChange }) {
  const opts = window.VSW_ALLOW && window.VSW_ALLOW[label] || options;
  if (opts.length < 2) return null;
  return /* @__PURE__ */ React.createElement("div", { className: "vsw", role: "group", "aria-label": "Вариант блока " + label }, /* @__PURE__ */ React.createElement("span", null, label), opts.map((o) => /* @__PURE__ */ React.createElement("button", { key: o, type: "button", "aria-pressed": value === o, onClick: () => onChange(o) }, o)));
}
var MAIN_DEFAULTS = (
  /*EDITMODE-BEGIN*/
  {
    "hero": "wall",
    "intro": "index",
    "reel": "mask",
    "hub": "strips",
    "hubCount": 6,
    "wallTone": "blue",
    "aboutTone": "blue",
    "projTone": "blue",
    "about": "v1",
    "aboutFill": "fade",
    "blurAmount": 7,
    "blurScale": 1.04,
    "blurOpacity": 0.3,
    "blurTint": "6,16,37",
    "news": "v6",
    "trust": "v1",
    "projects": "lens",
    "lensFlow": "diag",
    "lensDof": false,
    "awards": "paper",
    "briefV": "b4",
    "tailTone": "light",
    "tailBlur": true,
    "showSwitchers": true,
    "reveal": true,
    "heavyScroll": true,
    "scrollWeight": 95,
    "wheelSpeed": 1.4,
    "pageNav": "dock"
  }
);
function useMainHeavyScroll(enabled, weight, speed) {
  enabled = enabled && !document.documentElement.classList.contains("is-touch");
  const cfg = React.useRef({ weight, speed });
  cfg.current = { weight, speed };
  React.useEffect(() => {
    const root = document.documentElement;
    let target = scrollY, cur = target, raf = 0, ours = false;
    const max = () => root.scrollHeight - innerHeight;
    let lt = 0;
    const loop = (now) => {
      const dt = lt ? Math.min(64, now - lt) : 16.7;
      lt = now;
      const g = window.__scrollGate;
      if (g != null && cur <= g + 2 && target > g) target = g;
      const k0 = 0.2 - cfg.current.weight / 100 * 0.185, k = 1 - Math.pow(1 - k0, dt / 16.7);
      cur += (target - cur) * k;
      if (Math.abs(target - cur) < 0.4) cur = target;
      ours = true;
      scrollTo(0, cur);
      if (cur !== target) raf = requestAnimationFrame(loop);
      else {
        raf = 0;
        lt = 0;
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onWheel = (e) => {
      if (!enabled || e.ctrlKey || root.style.overflow === "hidden") return;
      if (e.target.closest && e.target.closest("[data-hscroll]") && Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (e.target.closest && e.target.closest("[data-lenis-prevent], .twk-panel, [class*='tweak'], .rl-m")) return;
      e.preventDefault();
      const d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1) * cfg.current.speed;
      target = Math.max(0, Math.min(max(), window.__scrollGate != null && cur <= window.__scrollGate + 2 ? window.__scrollGate : Infinity, target + d));
      kick();
    };
    const onScroll = () => {
      if (ours) {
        ours = false;
        return;
      }
      if (!raf) target = cur = scrollY;
      else if (window.__scrollGate != null && target > window.__scrollGate && scrollY <= window.__scrollGate + 1) target = cur = scrollY;
    };
    window.__scrollTo = (y) => {
      y = Math.max(0, Math.min(max(), y));
      if (!enabled) {
        scrollTo({ top: y, behavior: "smooth" });
        return;
      }
      target = y;
      kick();
    };
    root.classList.toggle("heavy", enabled);
    const onTouch = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      target = cur = scrollY;
    };
    const onMiddlePress = (e) => {
      if (e.button !== 1 || root.style.overflow === "hidden" || e.target.closest?.("a, button, input, textarea, select, [contenteditable], [data-lenis-prevent]")) return;
      onTouch();
      window.__openScrollGate?.();
    };
    addEventListener("pointerdown", onMiddlePress, { passive: true, capture: true });
    addEventListener("touchstart", onTouch, { passive: true });
    addEventListener("wheel", onWheel, { passive: false });
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("heavy");
      removeEventListener("pointerdown", onMiddlePress, true);
      removeEventListener("touchstart", onTouch);
      removeEventListener("wheel", onWheel);
      removeEventListener("scroll", onScroll);
    };
  }, [enabled]);
}
function useMainReveal(on) {
  React.useEffect(() => {
    document.body.classList.toggle("no-anim", !on);
    if (!on) return;
    const SEL = ".rv:not(.rv--in),.rv-clip:not(.rv--in),.m-logos__i:not(.rv--in)", seen = /* @__PURE__ */ new WeakSet(), done = /* @__PURE__ */ new WeakSet();
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) {
        e.target.classList.add("rv--in");
        done.add(e.target);
        io.unobserve(e.target);
      }
    }), { rootMargin: "0px 0px -8% 0px" });
    let raf = 0;
    const scan = () => {
      raf = 0;
      document.querySelectorAll(SEL).forEach((el) => {
        if (done.has(el)) el.classList.add("rv--in");
        else if (!seen.has(el)) {
          seen.add(el);
          io.observe(el);
        }
      });
    };
    scan();
    const mo = new MutationObserver(() => {
      if (!raf) raf = requestAnimationFrame(scan);
    });
    mo.observe(document.getElementById("root"), { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    return () => {
      mo.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [on]);
}
function MainTailBg() {
  const img = window.RGBY_DATA.img("hero-rg.webp");
  return /* @__PURE__ */ React.createElement("div", { className: "tail__bg", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("i", { className: "tail__g" }), /* @__PURE__ */ React.createElement("div", { className: "tail__rg" }, /* @__PURE__ */ React.createElement("i", { style: { backgroundImage: "url(" + img + ")" } }), /* @__PURE__ */ React.createElement("i", { className: "tail__rgb", style: { backgroundImage: "url(" + img + ")" } })), /* @__PURE__ */ React.createElement("i", { className: "tail__top" }), /* @__PURE__ */ React.createElement("i", { className: "tail__veil" }));
}
function useMainTailBlur(on) {
  React.useEffect(() => {
    let raf = 0;
    const f = () => {
      raf = 0;
      const trg = document.querySelector(".tail__rg i:not(.tail__rgb)"), trb = document.querySelector(".tail__rgb");
      if (!trg) return;
      if (!on) {
        trg.style.filter = "";
        trg.style.transform = "";
        return;
      }
      const TOUCH = document.documentElement.classList.contains("is-touch"), vh = innerHeight, tail = trg.closest(".tail"), max = document.documentElement.scrollHeight - vh;
      const start = Math.max(0, tail.getBoundingClientRect().top + scrollY - vh), p = Math.min(1, Math.max(0, (scrollY - start) / Math.max(1, max - start)));
      const q2 = Math.min(1, Math.max(0, (p - 0.35) / 0.65)), e = q2 * q2 * (3 - 2 * q2);
      if (TOUCH) {
        trg.style.filter = "";
        if (trb) trb.style.opacity = e.toFixed(3);
      } else {
        trg.style.filter = "blur(" + (40 + e * 50).toFixed(1) + "px) brightness(" + (1.08 + e * 0.27).toFixed(3) + ") saturate(" + (1.1 + e * 0.15).toFixed(3) + ")";
        if (trb) trb.style.opacity = "0";
      }
      const lift = Math.max(0, tail.getBoundingClientRect().bottom - vh);
      trg.style.transform = TOUCH ? "" : "translate3d(0," + (-lift).toFixed(1) + "px,0) scale(" + (1.18 + e * 0.3).toFixed(4) + ")";
      const veil = tail.querySelector(".tail__veil");
      if (veil) veil.style.opacity = ((0.7 + 0.3 * p) * 0.35).toFixed(3);
    };
    const q = () => {
      if (!raf) raf = requestAnimationFrame(f);
    };
    f();
    const t = setTimeout(f, 300);
    addEventListener("scroll", q, { passive: true });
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
  }, [on]);
}
function MainApp() {
  const [t, setTweak] = useTweaks({ ...MAIN_DEFAULTS, ...(window.RGBY_SETTINGS || {}).main || {} });
  window.__RGBY_TWEAKS = { page: "main", defaults: MAIN_DEFAULTS, values: t };
  const sv = (k) => (v) => setTweak(k, v), A = window.VSW_ALLOW;
  const [intro, setIntro] = React.useState(1);
  const playIntro = () => setIntro((n) => Math.abs(n) + 1);
  const pick = (k, label) => A[label].includes(t[k]) ? t[k] : A[label][0];
  useMainHeavyScroll(t.heavyScroll, t.scrollWeight, t.wheelSpeed);
  React.useEffect(() => {
    document.documentElement.setAttribute("data-pnav", t.pageNav || "rail");
  }, [t.pageNav]);
  useMainReveal(t.reveal);
  useMainTailBlur(t.tailBlur && t.briefV === "b4");
  React.useEffect(() => {
    document.body.classList.toggle("hide-vsw", !t.showSwitchers || !!window.__RGBY_RELEASE && !/[?&]admin(=|&|$)/.test(location.search));
  }, [t.showSwitchers]);
  const b4 = t.briefV === "b4";
  const mcases = React.useMemo(() => {
    const all = window.RGBY_DATA.cms.load().cases || [];
    return (window.RGBY_MAIN.PROJECTS || []).map((p) => all.find((c) => c.id === p.caseId) || p.full).filter(Boolean);
  }, []);
  const [caseIdx, setCaseIdx] = React.useState(null);
  React.useEffect(() => {
    window.__rgbyOpenCase = (id) => {
      const i = mcases.findIndex((c) => c.id === id);
      if (i >= 0) setCaseIdx(i);
    };
    return () => {
      window.__rgbyOpenCase = null;
    };
  }, [mcases]);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(SiteSticky, { onBrief: () => window.mainGo("#brief"), label: "Обсудить проект" }), /* @__PURE__ */ React.createElement(Menu, { go: window.mainGo, anim: "crt", hover: "vhs", bg: "light", glitch: "step" }), t.intro !== "off" && intro > 0 ? /* @__PURE__ */ React.createElement(MainIntro, { key: intro, variant: t.intro, onDone: () => setIntro((n) => -n) }) : null, /* @__PURE__ */ React.createElement("main", { className: [t.wallTone === "blue" ? "tn-wall" : "", t.aboutTone === "blue" ? "tn-about" : "", t.projTone === "blue" ? "tn-proj" : ""].join(" ") }, /* @__PURE__ */ React.createElement(MainHero, { variant: pick("hero", "Обложка"), setVariant: sv("hero") }), /* @__PURE__ */ React.createElement(Showreel, { variant: pick("reel", "Шоурил"), setVariant: sv("reel") }), /* @__PURE__ */ React.createElement(Hub, { variant: pick("hub", "Направления"), setVariant: sv("hub"), count: t.hubCount, setCount: sv("hubCount") }), /* @__PURE__ */ React.createElement(About, { variant: pick("about", "О студии"), setVariant: sv("about"), fill: t.aboutFill, blurCfg: { amount: t.blurAmount, scale: t.blurScale, opacity: t.blurOpacity, tint: t.blurTint } }), /* @__PURE__ */ React.createElement(News, { variant: pick("news", "Что происходит"), setVariant: sv("news") }), /* @__PURE__ */ React.createElement(Trust, { variant: t.trust, setVariant: sv("trust") }), /* @__PURE__ */ React.createElement(Projects, { variant: pick("projects", "Проекты"), setVariant: sv("projects"), lensFlow: t.lensFlow, lensDof: t.lensDof }), /* @__PURE__ */ React.createElement(MainAwards, { variant: pick("awards", "Награды"), setVariant: sv("awards") })), /* @__PURE__ */ React.createElement("div", { className: "tail" + (b4 ? " tail--b4 tail--" + t.tailTone : "") }, b4 ? /* @__PURE__ */ React.createElement(MainTailBg, null) : null, /* @__PURE__ */ React.createElement(Brief, { budgetMode: "range", setBudgetMode: () => {
  }, version: t.briefV, setVersion: sv("briefV"), sharedBg: b4 }), /* @__PURE__ */ React.createElement(Footer, { sharedBg: b4 })), window.CaseModal ? /* @__PURE__ */ React.createElement(CaseModal, { cases: mcases, index: caseIdx, onClose: () => setCaseIdx(null), onNav: (d) => setCaseIdx((i) => (i + d + mcases.length) % mcases.length) }) : null, /* @__PURE__ */ React.createElement(TweaksPanel, null, /* @__PURE__ */ React.createElement(TweakSection, { label: "Прелоадер" }), /* @__PURE__ */ React.createElement(TweakRadio, { label: "Прелоадер", value: t.intro, options: ["off", "spectrum", "mark", "index"], onChange: (v) => {
    setTweak("intro", v);
    if (v !== "off") playIntro();
  } }), /* @__PURE__ */ React.createElement(TweakButton, { label: "Проиграть прелоадер", onClick: playIntro }), /* @__PURE__ */ React.createElement(TweakSection, { label: "Варианты блоков" }), /* @__PURE__ */ React.createElement(TweakRadio, { label: "Навигация по разделам (компьютер)", value: t.pageNav, options: ["rail", "dots", "dock", "arc", "top"], onChange: sv("pageNav") }), /* @__PURE__ */ React.createElement(TweakToggle, { label: "Переключатели в блоках", value: t.showSwitchers, onChange: sv("showSwitchers") }), /* @__PURE__ */ React.createElement(TweakSelect, { label: "Обложка", value: pick("hero", "Обложка"), options: A["Обложка"], onChange: sv("hero") }), pick("hero", "Обложка") === "wall" ? /* @__PURE__ */ React.createElement(TweakRadio, { label: "Wall — фон", value: t.wallTone, options: ["ink", "blue"], onChange: sv("wallTone") }) : null, /* @__PURE__ */ React.createElement(TweakSelect, { label: "Шоурил — переход", value: pick("reel", "Шоурил"), options: A["Шоурил"], onChange: sv("reel") }), /* @__PURE__ */ React.createElement(TweakSelect, { label: "Направления", value: pick("hub", "Направления"), options: A["Направления"], onChange: sv("hub") }), /* @__PURE__ */ React.createElement(TweakRadio, { label: "Карточек направлений", value: String(t.hubCount), options: ["4", "5", "6"], onChange: (v) => setTweak("hubCount", +v) }), /* @__PURE__ */ React.createElement(TweakRadio, { label: "О студии — фон", value: t.aboutTone, options: ["paper", "blue"], onChange: sv("aboutTone") }), /* @__PURE__ */ React.createElement(TweakRadio, { label: "О студии — заливка", value: t.aboutFill, options: ["fade", "blur", "select"], onChange: sv("aboutFill") }), t.aboutFill === "blur" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(TweakSlider, { label: "Blur — сила", value: t.blurAmount, min: 0, max: 24, step: 0.5, unit: "px", onChange: sv("blurAmount") }), /* @__PURE__ */ React.createElement(TweakSlider, { label: "Blur — размер букв", value: t.blurScale, min: 0.85, max: 1.3, step: 0.01, unit: "×", onChange: sv("blurScale") }), /* @__PURE__ */ React.createElement(TweakSlider, { label: "Blur — непрозрачность", value: t.blurOpacity, min: 0, max: 1, step: 0.05, onChange: sv("blurOpacity") }), /* @__PURE__ */ React.createElement(TweakSelect, { label: "Blur — цвет", value: t.blurTint, options: [{ value: "6,16,37", label: "Чернила" }, { value: "44,79,255", label: "Синий" }, { value: "100,34,106", label: "Слива" }, { value: "146,151,170", label: "Серый" }, { value: "243,244,255", label: "Бумага" }], onChange: sv("blurTint") })) : null, /* @__PURE__ */ React.createElement(TweakRadio, { label: "Что происходит", value: pick("news", "Что происходит"), options: A["Что происходит"], onChange: sv("news") }), /* @__PURE__ */ React.createElement(TweakRadio, { label: "Клиенты", value: t.trust, options: ["v1", "v2", "v3"], onChange: sv("trust") }), /* @__PURE__ */ React.createElement(TweakSelect, { label: "Проекты", value: pick("projects", "Проекты"), options: A["Проекты"], onChange: sv("projects") }), pick("projects", "Проекты") === "lens" ? /* @__PURE__ */ React.createElement(TweakRadio, { label: "Lens — фон", value: t.projTone, options: ["ink", "blue"], onChange: sv("projTone") }) : null, pick("projects", "Проекты") === "lens" ? /* @__PURE__ */ React.createElement(TweakRadio, { label: "Lens — поток", value: t.lensFlow, options: ["row", "diag"], onChange: sv("lensFlow") }) : null, pick("projects", "Проекты") === "lens" ? /* @__PURE__ */ React.createElement(TweakToggle, { label: "Lens — глубина резкости", value: t.lensDof, onChange: sv("lensDof") }) : null, /* @__PURE__ */ React.createElement(TweakRadio, { label: "Награды", value: pick("awards", "Награды"), options: A["Награды"], onChange: sv("awards") }), /* @__PURE__ */ React.createElement(TweakRadio, { label: "Обсудить проект", value: t.briefV, options: ["b1", "b2", "b3", "b4"], onChange: sv("briefV") }), t.briefV === "b4" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(TweakRadio, { label: "Подвал — фон", value: t.tailTone, options: ["light", "ink"], onChange: sv("tailTone") }), /* @__PURE__ */ React.createElement(TweakToggle, { label: "Размытие RG при скролле", value: t.tailBlur, onChange: sv("tailBlur") })) : null, /* @__PURE__ */ React.createElement(TweakSection, { label: "Скролл и анимации" }), /* @__PURE__ */ React.createElement(TweakToggle, { label: "Тяжёлый скролл", value: t.heavyScroll, onChange: sv("heavyScroll") }), /* @__PURE__ */ React.createElement(TweakSlider, { label: "Тяжесть (инерция)", value: t.scrollWeight, min: 0, max: 100, step: 1, onChange: sv("scrollWeight") }), /* @__PURE__ */ React.createElement(TweakSlider, { label: "Скорость колеса", value: t.wheelSpeed, min: 0.4, max: 2, step: 0.1, unit: "×", onChange: sv("wheelSpeed") }), /* @__PURE__ */ React.createElement(TweakToggle, { label: "Проявление блоков", value: t.reveal, onChange: sv("reveal") }), /* @__PURE__ */ React.createElement(TweakSection, { label: "Архив" }), /* @__PURE__ */ React.createElement(TweakButton, { label: "Старые варианты блоков →", onClick: () => {
    location.href = "variants.html";
  } })));
}
window.__rgbyPreloaded = true;
window.__dsReady.then(() => ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(MainApp, null))).catch((e) => {
  document.getElementById("root").textContent = "Ошибка загрузки: " + e.message;
  console.error(e);
});
