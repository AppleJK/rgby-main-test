// Contact events are independent of briefs. No destination, query, cookie or client identifier.
(() => {
  if (location.origin !== "https://rgby.ru") return;
  const page = location.pathname;
  if (!["/", "/projects/", "/tv/"].includes(page)) return;
  document.addEventListener("click", e => {
    if (!e.isTrusted) return;
    const href = e.target.closest?.("a[href]")?.getAttribute("href") || "";
    const event = /^tel:/i.test(href) ? "phone_click" : /^mailto:/i.test(href) ? "email_click" :
      /^https:\/\/t\.me\/(hellorgby|rgby_feed)\/?(?:[?#]|$)/i.test(href) ? "tg_click" : null;
    if (!event) return;
    try {
      if (JSON.parse(localStorage.getItem("rgby-consent-v1") || "null")?.analytics !== true) return;
    } catch { return; }
    fetch("/api/contact-event", {
      method: "POST", keepalive: true, credentials: "omit", referrerPolicy: "no-referrer",
      headers: {"Content-Type":"application/json"}, body: JSON.stringify({event,page})
    }).catch(() => {});
  }, true);
})();