/* newwave 2.0 — hero интерактиві, жарық бөлімдер, кіру анимациясы */
(() => {
  const add = {
    kz: {
      hKick: "newwave · веб-студия · Қазақстан",
      hSee: "Жұмыстарды көру →",
      hSt1: "дайын дизайн",
      hSt2: "күнде іске қосу",
      hSt3: "бастапқы баға",
      hSt4: "өтінім Telegram-ға",
      hP1: "Жаңа өтінім · Telegram",
      hP2: "Kaspi төлем түсті",
    },
    ru: {
      hKick: "newwave · веб-студия · Казахстан",
      hSee: "Смотреть работы →",
      hSt1: "готовых дизайнов",
      hSt2: "дня до запуска",
      hSt3: "стартовая цена",
      hSt4: "заявки в Telegram",
      hP1: "Новая заявка · Telegram",
      hP2: "Оплата Kaspi получена",
    },
  };
  if (typeof texts === "object") {
    Object.assign(texts.kz, add.kz);
    Object.assign(texts.ru, add.ru);
    if (typeof applyLang === "function") applyLang();
  }

  // Вкладка атауы тілге қарай
  const TITLES = {
    kz: "newwave — сайт жасау студиясы · Қазақстан",
    ru: "newwave — студия создания сайтов · Казахстан",
  };
  const setTitle = () => {
    let l = "kz";
    try { l = localStorage.getItem("nw-lang") || "kz"; } catch (e) {}
    document.title = TITLES[l] || TITLES.kz;
  };
  setTitle();
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-lang]")) setTimeout(setTitle, 0);
  });

  // Вкладкадағы белгі: логотиптегідей ағып тұрған толқын (Chrome/Safari үшін canvas)
  (() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const S = 64, cv = document.createElement("canvas");
    cv.width = cv.height = S;
    const x = cv.getContext("2d");
    if (!x || typeof Path2D !== "function") return;
    const w1 = new Path2D("M10 30c5 0 5-9 11-9s5 9 11 9 5-9 11-9 5 9 11 9");
    const w2 = new Path2D("M10 43c5 0 5-6 11-6s5 6 11 6 5-6 11-6 5 6 11 6");
    const bg = x.createLinearGradient(0, 0, S, S);
    bg.addColorStop(0, "#12d6c2"); bg.addColorStop(0.5, "#1a8cff"); bg.addColorStop(1, "#4a3dff");
    let link = document.querySelector('link[rel="icon"][type="image/png"]');
    if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
    document.querySelectorAll('link[rel="icon"][type="image/svg+xml"]').forEach((l) => l.remove());
    link.type = "image/png"; link.removeAttribute("sizes");
    const draw = (t) => {
      const o = ((t / 2400) % 1) * 86;
      x.clearRect(0, 0, S, S);
      x.fillStyle = bg; x.beginPath();
      x.roundRect ? x.roundRect(0, 0, S, S, 16) : x.rect(0, 0, S, S);
      x.fill();
      x.lineWidth = 5.5; x.lineCap = "round"; x.strokeStyle = "#fff"; x.setLineDash([70, 16]);
      x.globalAlpha = 1; x.lineDashOffset = o; x.stroke(w1);
      x.globalAlpha = 0.55; x.lineDashOffset = o + 30; x.stroke(w2);
      x.globalAlpha = 1;
      link.href = cv.toDataURL("image/png");
    };
    const tick = () => { if (!document.hidden) draw(performance.now()); };
    draw(0);
    setInterval(tick, 120);
  })();

  // Жарық бөлімдер
  const LIGHT = ["picker", "works", "demos", "addons", "process", "faq"];
  LIGHT.forEach((id) => document.getElementById(id)?.classList.add("light"));

  // Шапка: жарық бөлімнің үстінде ақшыл болады
  const header = document.querySelector("header");
  const lightEls = LIGHT.map((id) => document.getElementById(id)).filter(Boolean);
  const onScroll = () => {
    const y = 40;
    const over = lightEls.some((el) => {
      const r = el.getBoundingClientRect();
      return r.top <= y && r.bottom >= y;
    });
    header?.classList.toggle("on-light", over);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Витрина: тышқанмен жеңіл 3D қисаю
  const show = document.getElementById("h2show");
  if (show && !reduce) {
    const cards = [...show.querySelectorAll(".h2-card")];
    let mx = 0,
      my = 0,
      cx = 0,
      cy = 0;
    const set = () => {
      cx += (mx - cx) * 0.08;
      cy += (my - cy) * 0.08;
      cards.forEach((c, i) => {
        const d = (i + 1) * 0.6;
        c.style.transform = `translate3d(${cx * 14 * d}px, ${cy * 10 * d}px, var(--tz)) rotateX(calc(var(--rx) - ${cy * 4}deg)) rotateY(calc(var(--ry) + ${cx * 6}deg))`;
      });
      requestAnimationFrame(set);
    };
    addEventListener(
      "pointermove",
      (e) => {
        mx = e.clientX / innerWidth - 0.5;
        my = e.clientY / innerHeight - 0.5;
      },
      { passive: true },
    );
    set();
  } else if (show) {
    show.querySelectorAll(".h2-card").forEach((c) => {
      c.style.transform = "translateZ(var(--tz)) rotateX(var(--rx)) rotateY(var(--ry))";
    });
  }

  // Кіру анимациясы
  const targets = document.querySelectorAll(
    ".hero2 .h2-kick, .hero2 .h2-title, .hero2 .h2-lead, .hero2 .h2-cta, .hero2 .h2-stats, main section h2, main section .label, .tier, .work, .demo",
  );
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el, i) => {
      el.classList.add("rv");
      if (el.closest(".hero2")) el.style.transitionDelay = i * 0.08 + "s";
      io.observe(el);
    });
  }
})();
