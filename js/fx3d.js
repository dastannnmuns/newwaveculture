/* newwave v3 — карточкалардың 3D иілуі + жалт + 3D пайда болу.
   `rotate`/`translate` жеке қасиеттерін қолданады, сондықтан басқа анимациялардың transform-ына кедергі жасамайды. */
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const TILT = ".addon, .step, .work, .bk-dash, .bk-calc, .way, .tgsub, #form, .picker, .gfoot .glass, #demosGrid .demo, .try-phone";
  const RISE = ".work, .bk-dash, .bk-calc, #demosGrid .demo, .tgsub, #form, .gfoot .glass, .ba-phone, .try-phone, .ig-phone";

  /* ── Иілу ── */
  const bind = (el) => {
    if (el.dataset.fx) return;
    el.dataset.fx = "1";
    el.classList.add("fx3d");
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
    const g = document.createElement("span");
    g.className = "fx-glare";
    g.setAttribute("aria-hidden", "true");
    el.appendChild(g);
    let raf = 0, tx = 0, ty = 0;
    const apply = () => {
      raf = 0;
      const th = Math.hypot(tx, ty);
      el.style.rotate = th < 0.01 ? "" : `${(tx / th).toFixed(4)} ${(ty / th).toFixed(4)} 0 ${th.toFixed(2)}deg`;
    };
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      const max = Math.max(1.6, Math.min(8, 2600 / r.width));
      tx = (0.5 - y) * max; // X ось бойынша
      ty = (x - 0.5) * max; // Y ось бойынша
      el.style.setProperty("--fx-x", (x * 100).toFixed(1) + "%");
      el.style.setProperty("--fx-y", (y * 100).toFixed(1) + "%");
      el.classList.add("fx-on");
      if (!raf) raf = requestAnimationFrame(apply);
    });
    el.addEventListener("pointerleave", () => {
      tx = ty = 0;
      el.classList.remove("fx-on");
      el.style.rotate = "";
    });
  };

  /* ── 3D пайда болу ── */
  const io = !reduce && "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("fx-in"); io.unobserve(e.target); }
      }), { rootMargin: "0px 0px -10% 0px" })
    : null;
  const rise = (el) => {
    if (!io || el.dataset.fxr || el.classList.contains("st") || el.classList.contains("rv")) return;
    el.dataset.fxr = "1";
    const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
    el.style.setProperty("--fd", Math.min(sib, 6));
    el.classList.add("fx-rise");
    io.observe(el);
  };

  const scan = () => {
    if (fine && !reduce) document.querySelectorAll(TILT).forEach(bind);
    document.querySelectorAll(RISE).forEach(rise);
  };
  const start = () => {
    scan();
    // Карточкалар JS арқылы кейін салынады (тіл ауысқанда, сүзгіде)
    let t = 0;
    new MutationObserver(() => { clearTimeout(t); t = setTimeout(scan, 120); })
      .observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
