"use strict";

function useDirectionLoop(viewport) {
  React.useEffect(() => {
    const element = viewport.current;
    const groups = element.querySelectorAll(".direction-rail__group");
    let cycle = 0;
    let drag = null;

    function measure() {
      const next = groups[1].offsetLeft - groups[0].offsetLeft;
      if (!next || next === cycle) return;
      const progress = cycle ? (element.scrollLeft % cycle) / cycle : 0;
      cycle = next;
      element.scrollLeft = cycle * (1 + progress);
    }

    function wrap() {
      if (!cycle || element.scrollLeft >= cycle / 2 && element.scrollLeft < cycle * 1.5) return;
      element.scrollLeft = cycle + ((element.scrollLeft + cycle / 2) % cycle) - cycle / 2;
    }

    function start(event) {
      if (event.pointerType === "touch" || event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX };
      element.setPointerCapture(event.pointerId);
      element.classList.add("is-dragging");
    }

    function move(event) {
      if (event.pointerId !== drag?.id) return;
      element.scrollLeft += drag.x - event.clientX;
      drag.x = event.clientX;
      wrap();
    }

    function stop(event) {
      if (event.pointerId !== drag?.id) return;
      drag = null;
      element.classList.remove("is-dragging");
    }

    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    element.addEventListener("scroll", wrap, { passive: true });
    element.addEventListener("pointerdown", start);
    element.addEventListener("pointermove", move);
    element.addEventListener("lostpointercapture", stop);
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", wrap);
      element.removeEventListener("pointerdown", start);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("lostpointercapture", stop);
    };
  }, [viewport]);
}

function DirectionRail({ directions, variant = "strips" }) {
  const h = React.createElement;
  const viewport = React.useRef(null);
  useDirectionLoop(viewport);
  const step = sign => {
    const element = viewport.current;
    const first = element.querySelector(".direction-rail__card");
    const width = first.nextElementSibling.offsetLeft - first.offsetLeft;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({ left: sign * width, behavior: reduce ? "instant" : "smooth" });
  };
  return h("div", { className: "direction-rail direction-rail--" + variant },
    h("div", {
      className: "direction-rail__viewport", ref: viewport, tabIndex: 0, "data-hscroll": "",
      role: "region", "aria-label": "Шесть направлений RGBY",
      onKeyDown: event => {
        if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        step(event.key === "ArrowLeft" ? -1 : 1);
      }
    }, [0, 1, 2].map(copy => h("ul", {
      className: "direction-rail__group", key: copy, "aria-hidden": copy !== 1 ? true : undefined
    }, directions.map(direction => h("li", {
      key: direction.id, className: "direction-rail__card", style: { "--c": MH_RGB[direction.id] }
    },
      h("span", { className: "direction-rail__image", style: window.mhImgSt(direction), "aria-hidden": true }),
      h("div", { className: "direction-rail__copy" },
        h("span", { className: "t-label", "aria-hidden": true }, direction.n),
        h("h3", null, direction.title),
        h("p", null, direction.text)
      )
    ))))),
    h("div", { className: "direction-rail__controls" },
      h("button", { type: "button", "aria-label": "Предыдущее направление", onClick: () => step(-1) }, "←"),
      h("button", { type: "button", "aria-label": "Следующее направление", onClick: () => step(1) }, "→")
    )
  );
}
window.DirectionRail = DirectionRail;
