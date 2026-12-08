(function () {
  "use strict";

  const links = ".menu__contacts a, .ftr__links a";
  const mobile = matchMedia("(pointer: coarse)");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const toast = document.createElement("div");
  toast.className = "rg-contact-feedback";
  toast.setAttribute("role", "status");
  toast.hidden = true;
  document.body.append(toast);
  let hideTimer, animation, latest = 0;

  async function copyContact(address) {
    try {
      await navigator.clipboard.writeText(address);
      return true;
    } catch {
      const field = document.createElement("textarea");
      const previousFocus = document.activeElement;
      field.value = address;
      field.readOnly = true;
      field.style.cssText = "position:fixed;inset:0 auto auto 0;opacity:0;pointer-events:none";
      document.body.append(field);
      field.select();
      try {
        return document.execCommand("copy");
      } catch {
        return false;
      } finally {
        field.remove();
        previousFocus?.focus?.({ preventScroll: true });
      }
    }
  }

  function showFeedback(message, copied) {
    clearTimeout(hideTimer);
    toast.textContent = message;
    toast.classList.toggle("is-copied", copied);
    toast.hidden = false;
    animation?.cancel();
    if (!reduceMotion.matches) {
      animation = toast.animate([
        { opacity: 0, transform: "translateY(6px)" },
        { opacity: 1, transform: "translateY(0)" }
      ], { duration: 180, easing: "cubic-bezier(.16,1,.3,1)" });
    }
    hideTimer = setTimeout(() => { toast.hidden = true; }, 2200);
  }

  document.addEventListener("click", async event => {
    if (mobile.matches || event.defaultPrevented) return;
    const anchor = event.target.closest?.(links);
    const href = anchor?.getAttribute("href") || "";
    const email = href.startsWith("mailto:");
    if (!email && !href.startsWith("tel:")) return;

    event.preventDefault();
    const id = ++latest;
    const copied = await copyContact(href.slice(email ? 7 : 4));
    if (id !== latest) return;
    const message = email ? "Адрес почты скопирован" : "Телефон скопирован";
    showFeedback(copied ? message : "Не удалось скопировать контакт", copied);
  });
})();
