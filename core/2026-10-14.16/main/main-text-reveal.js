(function () {
  const bind = /^(в|во|на|и|а|но|к|ко|с|со|у|о|об|от|до|по|за|из|не|ни|для|без|над|под|про|при|что|как|или|чтобы|если|когда|где|—|–)$/i;
  const segmenter = typeof Intl.Segmenter === "function" ? new Intl.Segmenter("ru", { granularity: "grapheme" }) : null;
  const clamp = value => Math.max(0, Math.min(1, value));

  function mount(element, { mode = "opacity", scene = element } = {}) {
    const text = element.textContent.trim();
    const groups = [];
    for (const word of text.split(/\s+/u)) {
      const last = groups.at(-1);
      if (last && bind.test(last.at(-1))) last.push(word);
      else if (last && /^[—–]$/.test(word)) last.push(word);
      else groups.push([word]);
    }

    const accessible = document.createElement("span");
    accessible.className = "text-reveal__accessible";
    accessible.textContent = text;
    const display = document.createElement("span");
    display.setAttribute("aria-hidden", "true");
    const letters = [];
    for (const [index, group] of groups.entries()) {
      if (index) display.append(" ");
      const words = document.createElement("span");
      words.className = "text-reveal__group";
      const value = group.join("\u00a0");
      const parts = segmenter ? [...segmenter.segment(value)].map(item => item.segment) : Array.from(value);
      for (const letter of parts) {
        if (letter === "\u00a0") {
          words.append(letter);
          continue;
        }
        const glyph = document.createElement("span");
        glyph.className = "text-reveal__letter";
        glyph.textContent = letter;
        glyph.style.setProperty("--fill", "0");
        letters.push(glyph);
        words.append(glyph);
      }
      display.append(words);
    }
    element.classList.add("text-reveal");
    element.replaceChildren(accessible, display);
    element.dataset.revealMode = mode;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, progress = -1;
    function draw() {
      frame = 0;
      const rect = scene.getBoundingClientRect();
      const start = scene === element ? innerHeight * .78 : 0;
      const length = scene === element ? rect.height + innerHeight * .35 : Math.max(1, rect.height - innerHeight);
      const next = reduced.matches ? 1 : clamp((start - rect.top) / length);
      if (Math.abs(next - progress) < .0001) return;
      progress = next;
      const overlap = Math.min(19, letters.length / 5);
      const position = progress * (letters.length + overlap);
      for (const [index, glyph] of letters.entries()) {
        const fill = clamp((position - index) / overlap);
        const value = (fill * fill * (3 - 2 * fill)).toFixed(3);
        if (glyph.style.getPropertyValue("--fill") !== value) glyph.style.setProperty("--fill", value);
      }
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    reduced.addEventListener("change", queue);
    queue();
    return () => {
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      reduced.removeEventListener("change", queue);
      cancelAnimationFrame(frame);
      element.classList.remove("text-reveal");
      delete element.dataset.revealMode;
      element.textContent = text;
    };
  }

  function Paragraph({ text, className }) {
    const ref = React.useRef(null);
    React.useEffect(() => {
      ref.current.textContent = text;
      return mount(ref.current);
    }, [text]);
    return React.createElement("p", { className, ref });
  }

  window.RGBYTextReveal = { mount, Paragraph };
})();
