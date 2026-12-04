/* Batyr Barber — «вау» қабаты (newwave). Негізгі скрипттен кейін қосылады. */
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ───── Интро ───── */
  const heroGo = () => {
    $(".hero h1")?.classList.add("bw-go");
    $(".hero-pics")?.classList.add("bw-in");
    countUp();
  };
  if (!still && !sessionStorageSafe("bw-intro")) {
    const word = "BATYR BARBER";
    const intro = document.createElement("div");
    intro.id = "bwIntro";
    intro.innerHTML = `<div class="bw-pole"></div><div class="bw-intro-word">${[...word]
      .map((c, i) => `<span style="animation-delay:${i * 40}ms">${c === " " ? "&nbsp;" : c}</span>`)
      .join("")}</div>`;
    document.body.appendChild(intro);
    setTimeout(() => {
      intro.classList.add("out");
      setTimeout(heroGo, 250);
      setTimeout(() => intro.remove(), 1000);
    }, 1300);
  } else {
    requestAnimationFrame(heroGo);
  }
  function sessionStorageSafe(k) {
    try {
      if (sessionStorage.getItem(k)) return true;
      sessionStorage.setItem(k, "1");
    } catch (e) {}
    return false;
  }

  /* ───── Hero тақырыбын әріптерге бөлу ───── */
  const h1 = $(".hero h1");
  if (h1 && !still) {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          [...n.textContent].forEach((c) => {
            const s = document.createElement("span");
            s.className = "bw-ch";
            s.style.setProperty("--i", i++);
            s.textContent = c;
            frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeName === "EM") {
          n.classList.add("bw-ch");
          n.style.setProperty("--i", (i += 2));
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(h1);
  }

  /* ───── Жүгірме жол hero-дан кейін ───── */
  const hero = $(".hero");
  if (hero) {
    const items = ["Fade", "Борода", "Королевское бритьё", "Crop", "Тонировка", "Side part", "Отец + сын", "VIP Complex"];
    const row = items.map((t) => `<span>${t}<i>✂</i></span>`).join("");
    const mq = document.createElement("div");
    mq.className = "bw-marquee";
    mq.setAttribute("aria-hidden", "true");
    mq.innerHTML = `<div class="bw-marquee-track">${row}${row}</div>`;
    hero.after(mq);
  }

  /* ───── Скролл прогрессі ───── */
  const bar = document.createElement("div");
  bar.id = "bwProgress";
  document.body.appendChild(bar);
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ───── Пайда болу ───── */
  if (!still && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          el.classList.add("bw-vis");
          io.unobserve(el);
          setTimeout(() => (el.style.transitionDelay = ""), 1200);
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    const watch = () =>
      $$(".head, .note, .prow, .team .card, .contacts > div, .cta-line, .sub").forEach((el) => {
        if (el.classList.contains("bw-rv")) return;
        el.classList.add("bw-rv");
        if (el.classList.contains("prow")) el.style.setProperty("--i", [...el.parentNode.children].indexOf(el) % 16);
        if (el.matches(".team .card")) el.style.transitionDelay = ([...el.parentNode.children].indexOf(el) % 4) * 90 + "ms";
        io.observe(el);
      });
    watch();
    /* прайс табы ауысқанда жаңа жолдар бірден көрінсін */
    $$("[data-tab]").forEach((b) =>
      b.addEventListener("click", () => setTimeout(() => $$(".panel:not([hidden]) .bw-rv").forEach((el) => el.classList.add("bw-vis")), 30))
    );
  }

  /* ───── Сандарды санау ───── */
  function countUp() {
    if (still) return;
    $$(".facts b").forEach((b) => {
      const txt = b.textContent;
      const m = txt.match(/\d[\d\s ]*/);
      if (!m) return;
      const end = parseInt(m[0].replace(/\D/g, ""), 10);
      const t0 = performance.now();
      const fmt = (n) => (end >= 1000 ? n.toLocaleString("ru-RU").replace(/\s/g, " ") : String(n));
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / 1400);
        const v = Math.round(end * (1 - Math.pow(1 - p, 3)));
        b.textContent = txt.replace(m[0].trim(), fmt(v));
        if (p < 1) requestAnimationFrame(tick);
        else b.textContent = txt;
      };
      requestAnimationFrame(tick);
    });
  }

  if (!fine || still) return;

  /* ───── Курсор: нүкте + сақина, батырмада қайшы ───── */
  document.documentElement.classList.add("bw-cursor-on");
  const dot = document.createElement("div");
  const ring = document.createElement("div");
  dot.id = "bwDot";
  ring.id = "bwRing";
  document.body.append(dot, ring);
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px)`;
  });
  (function loop() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(loop);
  })();
  document.addEventListener("mouseover", (e) => ring.classList.toggle("big", !!e.target.closest("a, button, .team .card")));
  document.addEventListener("mouseleave", () => (ring.style.opacity = dot.style.opacity = 0));
  document.addEventListener("mouseenter", () => (ring.style.opacity = dot.style.opacity = 1));

  /* ───── Hero: жарық дақ + фото параллакс ───── */
  if (hero) {
    const pics = $$(".hero-pics img");
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      hero.style.setProperty("--mx", x * 100 + "%");
      hero.style.setProperty("--my", y * 100 + "%");
      pics.forEach((img, i) => {
        const k = (i + 1) * 6;
        img.style.transform = `translate(${(x - 0.5) * k}px, ${(y - 0.5) * k}px) rotateY(${(x - 0.5) * 6}deg) rotateX(${(0.5 - y) * 6}deg)`;
      });
    });
    hero.addEventListener("mouseleave", () => pics.forEach((img) => (img.style.transform = "")));
  }

  /* ───── Шеберлер: 3D еңкею ───── */
  $$(".team .card").forEach((c) => {
    c.addEventListener("mousemove", (e) => {
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.transform = `rotateY(${(x - 0.5) * 10}deg) rotateX(${(0.5 - y) * 10}deg) translateZ(0)`;
      c.style.setProperty("--gx", x * 100 + "%");
      c.style.setProperty("--gy", y * 100 + "%");
    });
    c.addEventListener("mouseleave", () => (c.style.transform = ""));
  });

  /* ───── Магнитті батырмалар ───── */
  $$(".btn").forEach((b) => {
    b.addEventListener("mousemove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    b.addEventListener("mouseleave", () => (b.style.transform = ""));
  });
})();
