// Cookie consent + Яндекс Метрика (этапы 08, 10). Plain JS.
// Метрика грузится ТОЛЬКО после «Принять все». ID счётчика: window.RGBY_YM_ID (задаётся при сборке).
// Цели: brief_sent (после ответа сервера ok), brief_view, case_open, tg_click, phone_click, email_click, address_click.
(function () {
  if (window.__RGBY_TUNE || window.__RGBY_PERF) return;
  const passive = document.currentScript?.hasAttribute("data-passive");
  const campaignKey = "rgby-campaign-v1";
  const tags = ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","yclid"];
  const entry = new URLSearchParams(location.search);
  function campaign() {
    if (read()?.analytics !== true) return {};
    const current = {};
    for (const key of tags) {
      const value = entry.get(key)?.trim();
      if (value) current[key] = value.slice(0, 150);
    }
    try {
      // A new campaign replaces the entire previous set in this tab.
      if (Object.keys(current).length) sessionStorage.setItem(campaignKey, JSON.stringify(current));
      else {
        const previous = JSON.parse(sessionStorage.getItem(campaignKey) || "{}");
        for (const key of tags) if (typeof previous[key] === "string") current[key] = previous[key].slice(0, 150);
      }
    } catch {}
    return current;
  }
  window.rgbyCampaign = campaign;
  const KEY = "rgby-consent-v1";
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } };
  const save = v => { try { localStorage.setItem(KEY, JSON.stringify({ v: 1, analytics: !!v, ts: new Date().toISOString() })); } catch (e) {} };
  let ymReady = false;
  const queue = [];

  function loadYm() {
    campaign();
    if (location.origin !== "https://rgby.ru" || read()?.analytics !== true) return;
    const id = window.RGBY_YM_ID = 115189391;
    window.dataLayer = window.dataLayer || [];
    if (!id || ymReady) return;
    ymReady = true;
    (function (m, e, t, r, i, k, a) { m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); }; m[i].l = 1 * new Date(); k = e.createElement(t); a = e.getElementsByTagName(t)[0]; k.async = 1; k.src = r; a.parentNode.insertBefore(k, a); })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js?id=" + id, "ym");
    window.ym(id, "init", { ssr: true, ecommerce: "dataLayer", referrer: document.referrer, url: location.href, clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
    queue.splice(0).forEach(g => window.ym(id, "reachGoal", g));
  }
  window.rgbyGoal = function (goal) {
    if (window.RGBY_DEBUG_GOALS) console.log("[goal]", goal);
    if (ymReady && window.ym) window.ym(window.RGBY_YM_ID, "reachGoal", goal); else queue.push(goal);
    if (queue.length > 20) queue.shift();
  };

  // Goals by delegation — no changes to section code needed.
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a,[data-goal],.rg-case");
    if (!a) return;
    if (a.dataset && a.dataset.goal) return window.rgbyGoal(a.dataset.goal);
    if (a.classList.contains("rg-case")) return window.rgbyGoal("case_open");
    const h = a.getAttribute("href") || "";
    if (/^https?:\/\/(t\.me|telegram\.me)\//.test(h)) window.rgbyGoal("tg_click");
    else if (/^tel:/.test(h)) window.rgbyGoal("phone_click");
    else if (/^mailto:/.test(h)) window.rgbyGoal("email_click");
    else if (/yandex\.[a-z]+\/maps/.test(h)) window.rgbyGoal("address_click");
  }, true);
  let viewed = false;
  const onScroll = () => {
    if (viewed) return;
    const el = document.getElementById("brief");
    if (el && el.getBoundingClientRect().top < innerHeight * .6) { viewed = true; window.rgbyGoal("brief_view"); removeEventListener("scroll", onScroll); }
  };
  addEventListener("scroll", onScroll, { passive: true });

  // Webvisor: never record what is typed into the brief form.
  const hide = () => document.querySelectorAll("#brief input, #brief textarea").forEach(el => el.classList.add("ym-disable-keys", "ym-hide-content"));
  hide();
  new MutationObserver(hide).observe(document.documentElement, { childList: true, subtree: true });

  // Banner
  let box = null;
  function close() { window.__rgbyCookiePending = false; dispatchEvent(new Event("rgby:cookies-done")); if (!box) return; box.classList.remove("ck--in"); const b = box; box = null; setTimeout(() => b.remove(), 500); }
  function open(manual = false) {
    if (box || (!manual && read())) return;
    box = document.createElement("div");
    box.className = "ck";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Настройки cookies");
    box.innerHTML = '<p class="ck__t">Мы обрабатываем cookie-файлы с целью персонализации сервисов и удобства пользования веб-сайтом. Вы можете запретить обработку cookie-файлов в настройках браузера. Пожалуйста, ознакомьтесь с <a href="../legal/cookies.html">политикой использования cookie-файлов</a>.</p><div class="ck__a"><button type="button" class="ck__b" data-ck="0">Отклонить</button><button type="button" class="ck__b ck__b--on" data-ck="1">Принять</button></div>';
    box.addEventListener("click", e => {
      const b = e.target.closest("[data-ck]"); if (!b) return;
      const ok = b.dataset.ck === "1";
      save(ok); close();
      if (!ok) { try { sessionStorage.removeItem(campaignKey); } catch {} }
      if (ok) loadYm(); else if (ymReady) location.reload();
    });
    const slot = matchMedia("(max-width: 599px)").matches && document.getElementById("tv-cookie-slot");
    (slot || document.body).appendChild(box);
    if (slot && manual) slot.scrollIntoView({ block: "center" });
    requestAnimationFrame(() => requestAnimationFrame(() => box && box.classList.add("ck--in")));
  }
  window.rgbyCookies = { open: () => open(true), state: read };

  const c = read();
  const start = () => {
    if (c?.analytics === true) loadYm();
    else if (!c && !passive) {
      window.__rgbyCookiePending = true;
      const show = () => setTimeout(open, 1200);
      if (window.__rgbyPreloaded === false) { addEventListener("rgby:preloaded", show, { once: true }); setTimeout(open, 6000); } else show();
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
