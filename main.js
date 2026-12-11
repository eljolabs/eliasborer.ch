// Small progressive enhancements. Everything is readable without JavaScript.

// Split the hero sentence into words so they can rise in one after another.
const lede = document.querySelector(".split");
if (lede) {
  let i = 0;
  const wrapWords = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.append(" ");
          const w = document.createElement("span");
          const inner = document.createElement("span");
          w.className = "w";
          inner.textContent = part;
          inner.style.setProperty("--i", i++);
          w.append(inner);
          frag.append(w);
        });
        child.replaceWith(frag);
      } else {
        wrapWords(child);
      }
    });
  };
  wrapWords(lede);
  lede.classList.add("ready");
}

// Reveal blocks as they scroll into view.
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  });
}, { rootMargin: "0px 0px -12% 0px" });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Timeline line fills as you read down; dots light up when passed.
const timelines = [...document.querySelectorAll(".timeline")];
let ticking = false;
const paint = () => {
  const mark = innerHeight * 0.62;
  timelines.forEach((t) => {
    const r = t.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (mark - r.top) / r.height));
    t.style.setProperty("--p", p.toFixed(4));
    t.querySelectorAll(".entry").forEach((e) => {
      e.classList.toggle("on", e.getBoundingClientRect().top + 12 < mark);
    });
  });
  ticking = false;
};
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
addEventListener("resize", paint);
paint();

// Soft light that follows the pointer inside cards.
document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - r.left}px`);
    card.style.setProperty("--y", `${e.clientY - r.top}px`);
  });
});

// Local time in Basel.
const clock = document.getElementById("clock");
if (clock) {
  const fmt = new Intl.DateTimeFormat("de-CH", { timeZone: "Europe/Zurich", hour: "2-digit", minute: "2-digit" });
  const tick = () => { clock.textContent = fmt.format(new Date()); };
  tick();
  setInterval(tick, 15000);
}

// Copy email address.
document.querySelectorAll("[data-copy]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = "Copied";
      btn.classList.add("done");
    } catch {
      btn.textContent = "Select to copy";
    }
    setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("done"); }, 2200);
  });
});
