// Homepage interactions: market scale entrance (effect 1), Sale/Rent tabs with moving dots (effect 2),
// card <-> dot link (effect 3), entries that open a tab, manual render strip. Content works without this file.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Effect 1: dots take their places once the scale is in view */
const scales = document.querySelectorAll<HTMLElement>("[data-scale]");
if (reduce || !("IntersectionObserver" in window)) {
  scales.forEach((s) => s.classList.add("is-in", "no-anim"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    }
  }, { threshold: 0.4 });
  scales.forEach((s) => io.observe(s));
}

/* Effect 2: tabs */
const tabs = [...document.querySelectorAll<HTMLButtonElement>(".tabs__btn")];
const panels = [...document.querySelectorAll<HTMLElement>("[data-panel]")];

function activate(market: string, focus = false) {
  const next = panels.find((p) => p.dataset.panel === market);
  const before = panels.find((p) => p.classList.contains("is-active"));
  if (!next || next === before) return;
  tabs.forEach((t) => {
    const on = t.dataset.tab === market;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    if (on && focus) t.focus();
  });
  // Remember where the previous dots stood (fraction of the track).
  const oldX = before ? [...before.querySelectorAll<HTMLElement>(".scale__pos")].map((p) => p.style.getPropertyValue("--x")) : [];
  before?.classList.remove("is-active");
  next.classList.add("is-active");
  const scale = next.querySelector<HTMLElement>("[data-scale]");
  if (reduce || !scale) { scale?.classList.add("is-in", "no-anim"); return; }
  scale.classList.add("is-in");
  const pos = [...scale.querySelectorAll<HTMLElement>(".scale__pos")];
  pos.forEach((p, i) => {
    p.style.transition = "none";
    p.style.transitionDelay = "0ms";
    if (oldX[i]) p.style.transform = `translateX(calc(${oldX[i]} * 100cqw))`;
    else p.style.opacity = "0";
  });
  next.classList.add("is-entering");
  void next.offsetWidth; // commit start positions
  const dur = window.matchMedia("(max-width: 767px)").matches ? 250 : 350;
  pos.forEach((p) => {
    p.style.transition = `transform ${dur}ms cubic-bezier(.2,.7,.2,1), opacity ${dur}ms cubic-bezier(.2,.7,.2,1)`;
    p.style.transform = "";
    p.style.opacity = "";
  });
  requestAnimationFrame(() => next.classList.remove("is-entering"));
  window.setTimeout(() => pos.forEach((p) => { p.style.transition = ""; p.style.transitionDelay = ""; }), dur + 50);
}

tabs.forEach((t, i) => {
  t.addEventListener("click", () => activate(t.dataset.tab!));
  t.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    let j = i;
    if (e.key === "ArrowRight") j = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") j = 0;
    if (e.key === "End") j = tabs.length - 1;
    activate(tabs[j].dataset.tab!, true);
  });
});

/* Entries «Купити» / «Орендувати» and hero dots open the right tab */
document.querySelectorAll<HTMLAnchorElement>("a[data-tab]").forEach((a) => {
  a.addEventListener("click", (e) => {
    const market = a.dataset.tab!;
    activate(market);
    const target = document.querySelector<HTMLElement>(a.getAttribute("href")!);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: target.matches("article") ? "center" : "start" });
    if (target.matches("article")) target.focus({ preventScroll: true });
    history.replaceState(null, "", a.getAttribute("href"));
  });
});

/* Effect 3: card <-> dot */
function hot(id: string, on: boolean) {
  document.querySelectorAll<HTMLElement>(`.lot[data-lot="${id}"]`).forEach((c) => c.classList.toggle("is-hot", on));
  document.querySelectorAll<HTMLElement>(`.scale__dot[data-lot="${id}"]`).forEach((d) => d.parentElement?.classList.toggle("is-hot", on));
}
document.querySelectorAll<HTMLElement>(".lot[data-lot], .scale__dot[data-lot]").forEach((el) => {
  const id = el.dataset.lot!;
  el.addEventListener("mouseenter", () => hot(id, true));
  el.addEventListener("mouseleave", () => hot(id, false));
  el.addEventListener("focusin", () => hot(id, true));
  el.addEventListener("focusout", () => hot(id, false));
});

/* Manual strip of housing-complex renders (no autoplay) */
document.querySelectorAll<HTMLElement>("[data-strip]").forEach((wrap) => {
  const track = wrap.querySelector<HTMLElement>("[data-strip-track]");
  const before = wrap.querySelector<HTMLButtonElement>("[data-strip-before]");
  const next = wrap.querySelector<HTMLButtonElement>("[data-strip-next]");
  if (!track || !before || !next) return;
  const step = () => (track.querySelector<HTMLElement>("li")?.offsetWidth ?? 300) + 24;
  const sync = () => {
    before.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
  };
  before.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" }));
  next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" }));
  track.addEventListener("scroll", sync, { passive: true });
  sync();
});
