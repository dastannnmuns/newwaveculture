/* newwave — маркетинг қабаты: пиксельдер, келушілерді бақылау, қайта қоңырау, пікірлер.
   script.js-тен кейін қосылады. Баптау — тек осы CONFIG пен REVIEWS блогында. */

const MK = {
  META_PIXEL_ID: "", // Meta (Instagram/Facebook) жарнама пикселі, мысалы "1234567890123456"
  TIKTOK_PIXEL_ID: "", // TikTok Ads пикселі, мысалы "CXXXXXXXXXXXXXXXXX"
  GA4_ID: "", // Google Analytics 4, мысалы "G-XXXXXXXXXX"
  CALLBACK_AFTER_SEC: 35, // осынша секундтан кейін «нөміріңізді қалдырыңыз» терезесі бір рет шығады
};

/* Нақты клиенттердің пікірлері. Толтырсаңыз ғана бөлім көрінеді.
   shot — клиент жазған хабардың скриншоты (img/reviews/ папкасына салыңыз), міндетті емес. */
const REVIEWS = [
  // { name: "Батыр", biz: "Batyr Barber · Қарағанды", text: "…клиенттің өз сөзі…", shot: "img/reviews/batyr.jpg", url: "https://batyrbarber.pages.dev/" },
];

(() => {
  const ru = () => (typeof lang !== "undefined" ? lang : "kz") === "ru";
  const L = (kz, r) => (ru() ? r : kz);
  const $ = (s, r = document) => r.querySelector(s);
  const store = (k, v) => {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) {}
  };

  /* ───── 1. Жарнама пиксельдері (ID жазылса ғана жүктеледі) ───── */
  const track = (ev, extra) => {
    try {
      window.fbq && fbq("track", ev, extra);
      window.ttq && ttq.track(ev === "Lead" ? "SubmitForm" : ev === "Contact" ? "Contact" : ev, extra);
      window.gtag && gtag("event", ev === "Lead" ? "generate_lead" : ev.toLowerCase(), extra);
    } catch (e) {}
  };
  if (MK.META_PIXEL_ID) {
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", MK.META_PIXEL_ID);
    fbq("track", "PageView");
  }
  if (MK.TIKTOK_PIXEL_ID) {
    !(function (w, d, t) {
      w.TiktokAnalyticsObject = t;
      const q = (w[t] = w[t] || []);
      q.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie"];
      q.setAndDefer = (o, m) => (o[m] = function () { o.push([m].concat([].slice.call(arguments, 0))); });
      q.methods.forEach((m) => q.setAndDefer(q, m));
      q.load = (id) => {
        const s = d.createElement("script");
        s.async = true;
        s.src = "https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=" + id + "&lib=" + t;
        d.head.appendChild(s);
      };
      q.load(MK.TIKTOK_PIXEL_ID);
      q.page();
    })(window, document, "ttq");
  }
  if (MK.GA4_ID) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + MK.GA4_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", MK.GA4_ID);
  }

  /* ───── 2. Келушіні бақылау: қайдан келді, не қарады, неге басты ───── */
  const qs = new URLSearchParams(location.search);
  const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_content"].map((k) => qs.get(k)).filter(Boolean).join(" / ");
  const ref = document.referrer && !document.referrer.includes(location.host) ? new URL(document.referrer).hostname : "";
  const adId = qs.get("fbclid") ? "Instagram/Facebook жарнамасы" : qs.get("ttclid") ? "TikTok жарнамасы" : qs.get("gclid") ? "Google жарнамасы" : "";
  if (utm || ref || adId) store("nw-src", [adId, utm, ref].filter(Boolean).join(" · "));
  const source = store("nw-src") || "тікелей (сілтеме / браузер)";
  const visits = +(store("nw-visits") || 0) + (sessionStorage.getItem("nw-counted") ? 0 : 1);
  try {
    if (!sessionStorage.getItem("nw-counted")) {
      sessionStorage.setItem("nw-counted", "1");
      store("nw-visits", visits);
    }
  } catch (e) {}

  const NAMES = {
    picker: "пакет таңдау", prices: "бағалар", works: "клиенттер", demos: "дизайндар", reviews: "пікірлер",
    addons: "қосымшалар", process: "кезеңдер", faq: "сұрақтар", insta: "Instagram", contact: "өтінім формасы",
  };
  const seen = new Set();
  const clicks = [];
  let depth = 0;
  const t0 = Date.now();
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && NAMES[e.target.id] && seen.add(NAMES[e.target.id])), { threshold: 0.35 });
    Object.keys(NAMES).forEach((id) => document.getElementById(id) && io.observe(document.getElementById(id)));
  }
  addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    depth = Math.max(depth, h > 0 ? Math.round((scrollY / h) * 100) : 0);
  }, { passive: true });
  const note = (c) => clicks.length < 12 && !clicks.includes(c) && clicks.push(c);
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a, button");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    if (href.includes("t.me/")) note("Telegram"), track("Contact");
    else if (href.includes("instagram.com")) note("Instagram");
    else if (a.closest(".work")) note("портфолио: " + (a.closest(".work").querySelector("h3")?.textContent || ""));
    else if (a.closest(".demo")) note("дизайн: " + (a.querySelector("b")?.textContent || ""));
    else if (a.closest("[id^=tier-]") || a.closest(".tier")) note("пакет: " + (a.closest(".tier, [id^=tier-]").querySelector("h3, b")?.textContent || "").trim());
    else if (href === "#contact") note("«Өтінім қалдыру»");
  });

  const payload = () => ({
    ms: Date.now() - t0, depth, seen: [...seen].join(", "), clicks, source, visits, lang: ru() ? "ru" : "kz",
  });
  let sent = false;
  const sendVisit = () => {
    if (sent || Date.now() - t0 < 4000) return; // 4 секундтан аз отырса — жібермейміз
    sent = true;
    try {
      navigator.sendBeacon("/api/visit", JSON.stringify(payload()));
    } catch (e) {}
  };
  document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && sendVisit());
  addEventListener("pagehide", sendVisit);

  /* ───── 3. Өтінімді серверге жіберу (script.js формасы да осыны шақырады) ───── */
  window.nwLead = async (lead) => {
    track("Lead", { content_name: lead.pkg || lead.type });
    const p = payload();
    try {
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...lead, source: p.source, visits: p.visits, seen: p.seen }),
      });
      return r.ok;
    } catch (e) {
      return false;
    }
  };

  /* ───── 4. «Нөміріңізді қалдырыңыз» — қайта қоңырау ───── */
  const cb = document.createElement("div");
  cb.className = "nw-cb";
  cb.hidden = true;
  cb.innerHTML = `
    <form class="nw-cb-box" novalidate>
      <button type="button" class="nw-cb-x" aria-label="✕">✕</button>
      <b class="nw-cb-h"></b>
      <p class="nw-cb-p"></p>
      <input name="name" autocomplete="given-name" required>
      <input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 7__ ___ __ __" required>
      <input name="website" tabindex="-1" autocomplete="off" class="nw-hp" aria-hidden="true">
      <button class="btn nw-cb-go" type="submit"></button>
      <small class="nw-cb-msg" hidden></small>
    </form>`;
  const fab = document.createElement("button");
  fab.className = "nw-fab";
  fab.type = "button";
  document.body.append(cb, fab);
  const f = cb.querySelector("form");
  const paint = () => {
    cb.querySelector(".nw-cb-h").textContent = L("Тегін кеңес аласыз ба?", "Хотите бесплатную консультацию?");
    cb.querySelector(".nw-cb-p").textContent = L(
      "Нөміріңізді қалдырыңыз — Дастан 15 минут ішінде хабарласып, бизнесіңізге қандай сайт керек екенін айтады.",
      "Оставьте номер — Дастан свяжется в течение 15 минут и подскажет, какой сайт нужен вашему бизнесу."
    );
    f.name.placeholder = L("Атыңыз", "Ваше имя");
    cb.querySelector(".nw-cb-go").textContent = L("Хабарласыңыз 📞", "Перезвоните мне 📞");
    fab.innerHTML = `<span>📞</span><em>${L("Тегін кеңес", "Консультация")}</em>`;
  };
  paint();
  document.addEventListener("langchange", paint);
  const open = (why) => {
    cb.hidden = false;
    note("қоңырау терезесі (" + why + ")");
    setTimeout(() => f.name.focus(), 50);
  };
  const close = () => (cb.hidden = true);
  fab.onclick = () => open("батырма");
  cb.addEventListener("click", (e) => (e.target === cb || e.target.closest(".nw-cb-x")) && close());
  addEventListener("keydown", (e) => e.key === "Escape" && close());
  f.phone.addEventListener("input", (e) => typeof fmtPhone === "function" && (e.target.value = fmtPhone(e.target.value)));
  /* бір рет өзі шығады: уақыт өткенде не сайттан кетпек болғанда */
  const autoOpen = (why) => {
    if (store("nw-cb-shown") || store("nw-lead-sent") || !$("#contact")) return;
    if (document.activeElement && document.activeElement.closest("#form")) return;
    store("nw-cb-shown", "1");
    open(why);
  };
  setTimeout(() => autoOpen("автомат"), MK.CALLBACK_AFTER_SEC * 1000);
  document.addEventListener("mouseout", (e) => !e.relatedTarget && e.clientY < 5 && Date.now() - t0 > 8000 && autoOpen("кетпек болды"));
  f.onsubmit = async (e) => {
    e.preventDefault();
    const msg = cb.querySelector(".nw-cb-msg");
    const digits = f.phone.value.replace(/\D/g, "");
    if (digits.length !== 11) {
      msg.textContent = L("Нөмірді толық жазыңыз", "Введите номер полностью");
      msg.hidden = false;
      return;
    }
    const go = cb.querySelector(".nw-cb-go");
    go.disabled = true;
    const ok = await window.nwLead({ type: "callback", name: f.name.value.trim(), phone: f.phone.value, website: f.website.value });
    go.disabled = false;
    msg.hidden = false;
    if (ok) {
      store("nw-lead-sent", "1");
      msg.textContent = L("✅ Рахмет! Жақын арада хабарласамыз.", "✅ Спасибо! Скоро свяжемся.");
      f.reset();
      setTimeout(close, 2500);
    } else {
      msg.innerHTML = L("Жіберілмеді. Telegram-ға жазыңыз: ", "Не отправилось. Напишите в Telegram: ") + `<a href="https://t.me/${typeof TG_USER !== "undefined" ? TG_USER : ""}" target="_blank" rel="noopener">@${typeof TG_USER !== "undefined" ? TG_USER : ""}</a>`;
    }
  };

  /* ───── 5. Пікірлер бөлімі (REVIEWS толтырылса ғана) ───── */
  const works = document.getElementById("works");
  if (REVIEWS.length && works) {
    const sec = document.createElement("section");
    sec.id = "reviews";
    works.after(sec);
    const draw = () => {
      sec.innerHTML = `<div class="wrap">
        <div class="label">${L("Пікірлер", "Отзывы")}</div>
        <h2>${L("Клиенттер <i>не дейді</i>", "Что говорят <i>клиенты</i>")}</h2>
        <div class="nw-revs">${REVIEWS.map(
          (r) => `<figure class="nw-rev">
            ${r.shot ? `<img src="${r.shot}" alt="" loading="lazy">` : ""}
            <blockquote>«${r.text}»</blockquote>
            <figcaption><b>${r.name}</b><span>${r.biz || ""}</span>${r.url ? `<a href="${r.url}" target="_blank" rel="noopener">${L("Сайтын көру", "Смотреть сайт")} ↗</a>` : ""}</figcaption>
          </figure>`
        ).join("")}</div></div>`;
    };
    draw();
    document.addEventListener("langchange", draw);
  }
})();
