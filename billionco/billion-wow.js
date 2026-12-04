/* Billion Co — «вау» қабаты (newwave). script.js-тен кейін қосылады. */
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const isRu = () => (typeof lang !== "undefined" ? lang : "kz") === "ru";
  const once = (k) => {
    try {
      if (sessionStorage.getItem(k)) return false;
      sessionStorage.setItem(k, "1");
    } catch (e) {}
    return true;
  };

  /* ───── Hero логотипін ораймыз (жарқыл маскасы үшін) ───── */
  const hero = $(".hero");
  const logo = $(".hero-logo");
  let wrap = null;
  if (logo) {
    wrap = document.createElement("span");
    wrap.className = "bc-logo";
    logo.before(wrap);
    wrap.appendChild(logo);
    wrap.style.setProperty("--bc-logo-src", `url("${logo.getAttribute("src")}")`);
  }

  /* ───── Hero тақырыбы: сөздер төменнен шығады ───── */
  const h1 = $(".hero h1");
  const splitTitle = () => {
    if (!h1 || still) return;
    let i = 0;
    const walk = (node) =>
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) return frag.appendChild(document.createTextNode(w));
            const o = document.createElement("span");
            o.className = "bc-w";
            o.innerHTML = `<span style="--i:${i++}"></span>`;
            o.firstChild.textContent = w;
            frag.appendChild(o);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains("bc-w")) walk(n);
      });
    h1.classList.remove("bc-go");
    walk(h1);
    requestAnimationFrame(() => requestAnimationFrame(() => h1.classList.add("bc-go")));
  };
  /* тіл ауысса, script.js мәтінді қайта жазады — соны бақылаймыз */
  if (h1 && !still) {
    new MutationObserver(() => {
      if (!h1.querySelector(".bc-w")) splitTitle();
    }).observe(h1, { childList: true });
  }

  /* ───── Интро ───── */
  const start = () => splitTitle();
  if (!still && once("bc-intro")) {
    const intro = document.createElement("div");
    intro.id = "bcIntro";
    intro.innerHTML = `<img src="img/logo-white.png" alt=""><div class="bc-intro-line"></div><div class="bc-intro-tag">Billion.co</div>`;
    document.body.appendChild(intro);
    document.documentElement.style.overflow = "hidden";
    setTimeout(() => {
      intro.classList.add("out");
      document.documentElement.style.overflow = "";
      setTimeout(start, 350);
      setTimeout(() => intro.remove(), 1100);
    }, 1900);
  } else start();

  /* ───── Алтын шаң (canvas) ───── */
  if (hero && !still) {
    const cv = document.createElement("canvas");
    cv.id = "bcDust";
    cv.setAttribute("aria-hidden", "true");
    $(".hero-shade")?.after(cv);
    const ctx = cv.getContext("2d");
    let W, H, dpr, parts = [];
    const size = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = cv.width = hero.clientWidth * dpr;
      H = cv.height = hero.clientHeight * dpr;
      parts = Array.from({ length: Math.round((hero.clientWidth * hero.clientHeight) / 16000) }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: (Math.random() * 1.6 + 0.4) * dpr,
        v: (Math.random() * 0.25 + 0.08) * dpr,
        a: Math.random() * Math.PI * 2,
      }));
    };
    size();
    addEventListener("resize", size);
    let visible = true;
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(hero);
    (function draw() {
      if (visible && !hero.closest("[hidden]")) {
        ctx.clearRect(0, 0, W, H);
        parts.forEach((p) => {
          p.y -= p.v;
          p.a += 0.02;
          p.x += Math.sin(p.a) * 0.25 * dpr;
          if (p.y < -5) (p.y = H + 5), (p.x = Math.random() * W);
          const tw = 0.35 + Math.abs(Math.sin(p.a)) * 0.55;
          ctx.beginPath();
          ctx.fillStyle = `rgba(244, 227, 181, ${tw})`;
          ctx.arc(p.x, p.y, p.r, 0, 7);
          ctx.fill();
        });
      }
      requestAnimationFrame(draw);
    })();
  }

  /* ───── Скролл прогрессі ───── */
  const bar = document.createElement("div");
  bar.id = "bcProgress";
  document.body.appendChild(bar);
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true });

  /* ───── Беттер арасындағы перде (hash ауысқанда) ───── */
  if (!still) {
    const cur = document.createElement("div");
    cur.id = "bcCurtain";
    cur.innerHTML = `<img src="img/emblem-white.png" alt="" onerror="this.remove()">`;
    document.body.appendChild(cur);
    const pageOf = (h) => (h.replace("#", "").match(/^product-/) ? "product" : h.replace("#", "") || "home");
    let last = pageOf(location.hash);
    addEventListener("hashchange", () => {
      const now = pageOf(location.hash);
      if (now !== last) {
        cur.classList.remove("go");
        void cur.offsetWidth;
        cur.classList.add("go");
      }
      last = now;
      setTimeout(onScroll, 100);
    });
  }

  if (!fine || still) return;

  /* ───── Курсор ───── */
  document.documentElement.classList.add("bc-cursor-on");
  const cursor = document.createElement("div");
  cursor.id = "bcCursor";
  cursor.innerHTML = "<b></b>";
  document.body.appendChild(cursor);
  let mx = -100, my = -100, cx = mx, cy = my;
  addEventListener("mousemove", (e) => ((mx = e.clientX), (my = e.clientY)));
  (function loop() {
    cx += (mx - cx) * 0.22;
    cy += (my - cy) * 0.22;
    cursor.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(loop);
  })();
  document.addEventListener("mouseover", (e) => {
    const onImg = e.target.closest(".card-img, .look, .cat, .ig-item");
    cursor.classList.toggle("view", !!onImg);
    cursor.classList.toggle("link", !onImg && !!e.target.closest("a, button, summary, select, label"));
    cursor.firstChild.textContent = isRu() ? "Смотреть" : "Көру";
  });
  document.addEventListener("mouseleave", () => (cursor.style.opacity = 0));
  document.addEventListener("mouseenter", () => (cursor.style.opacity = 1));

  /* ───── Hero параллакс ───── */
  if (hero) {
    const wall = $(".hero-wall");
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      if (wrap) wrap.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg) translateZ(20px)`;
      if (wall) wall.style.transform = `translate(${-x * 26}px, ${-y * 18}px) scale(1.04)`;
    });
    hero.addEventListener("mouseleave", () => {
      if (wrap) wrap.style.transform = "";
      if (wall) wall.style.transform = "";
    });
  }

  /* ───── Карточкалар: 3D еңкею (жаңа карточкаларға да істейді) ───── */
  document.addEventListener("mousemove", (e) => {
    const top = e.target.closest?.(".card .card-top");
    $$(".card .card-top.bc-tilt").forEach((t) => t !== top && ((t.style.transform = ""), t.classList.remove("bc-tilt")));
    if (!top || top.closest(".card.open")) return;
    const r = top.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    top.classList.add("bc-tilt");
    top.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
  });

  /* ───── Магнитті батырмалар ───── */
  document.addEventListener("mousemove", (e) => {
    const b = e.target.closest?.(".btn");
    $$(".btn.bc-mag").forEach((x) => x !== b && ((x.style.transform = ""), x.classList.remove("bc-mag")));
    if (!b) return;
    const r = b.getBoundingClientRect();
    b.classList.add("bc-mag");
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
  });
})();
