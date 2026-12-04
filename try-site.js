/* newwave — «Сайтыңызды 5 секундта көріңіз»: аты мен саласы бойынша сайт үлгісін салады.
   script.js пен marketing.js-тен кейін қосылады. */
(() => {
  const box = document.getElementById("try");
  if (!box || typeof texts === "undefined") return;
  const ru = () => lang === "ru";
  const $ = (id) => document.getElementById(id);

  Object.assign(texts.kz, {
    tryLabel: "Тегін сынап көріңіз",
    tryTitle: "Сайтыңызды <i>5 секундта</i> көріңіз",
    tryLead: "Бизнесіңіздің атын жазып, саласын таңдаңыз — сайтыңыздың үлгісі дәл қазір құрастырылады.",
    tryName: "Бизнесіңіздің аты",
    tryPh: "Мысалы: Aru Style",
    tryNiche: "Саласы",
    tryColor: "Түсі",
    tryGo: "Маған осындай сайт керек →",
    tryNote: "Telegram ашылады, хабар мәтіні көшіріледі — тек қойып жіберіңіз",
    tryCopied: "Мәтін көшірілді — Telegram-да қойып жіберіңіз",
  });
  Object.assign(texts.ru, {
    tryLabel: "Попробуйте бесплатно",
    tryTitle: "Посмотрите свой сайт <i>за 5 секунд</i>",
    tryLead: "Впишите название бизнеса и выберите сферу — макет вашего сайта соберётся прямо сейчас.",
    tryName: "Название бизнеса",
    tryPh: "Например: Aru Style",
    tryNiche: "Сфера",
    tryColor: "Цвет",
    tryGo: "Хочу такой сайт →",
    tryNote: "Откроется Telegram, текст сообщения скопируется — просто вставьте",
    tryCopied: "Текст скопирован — вставьте в Telegram",
  });

  /* Салалар: эмодзи, атауы, тақырып, батырма, 3 қызмет [kz, ru, баға] */
  const N = {
    barber: { e: "💈", kz: "Барбершоп", ru: "Барбершоп", def: "Batyr Barber", hKz: "Ерлер шаштаразы", hRu: "Мужские стрижки", bKz: "Жазылу", bRu: "Записаться",
      s: [["Стрижка", "Стрижка", 5000], ["Сақал түзету", "Борода", 3000], ["Стрижка + сақал", "Стрижка + борода", 7500]], c: 1 },
    cafe: { e: "☕", kz: "Кофехана", ru: "Кофейня", def: "Dala Coffee", hKz: "Хош иісті кофе мен таңғы ас", hRu: "Кофе и завтраки", bKz: "Мәзірді көру", bRu: "Смотреть меню",
      s: [["Капучино", "Капучино", 1200], ["Круассан", "Круассан", 900], ["Таңғы ас", "Завтрак", 2500]], c: 2 },
    shop: { e: "👕", kz: "Киім дүкені", ru: "Магазин одежды", def: "QALA Wear", hKz: "Жаңа коллекция", hRu: "Новая коллекция", bKz: "Каталог", bRu: "Каталог",
      s: [["Футболка", "Футболка", 9900], ["Худи", "Худи", 18900], ["Кроссовка", "Кроссовки", 34900]], c: 0 },
    beauty: { e: "💅", kz: "Сұлулық салоны", ru: "Салон красоты", def: "Aru Nails", hKz: "Маникюр және күтім", hRu: "Маникюр и уход", bKz: "Онлайн жазылу", bRu: "Онлайн-запись",
      s: [["Маникюр", "Маникюр", 6000], ["Педикюр", "Педикюр", 8000], ["Қас пен кірпік", "Брови и ресницы", 4000]], c: 3 },
    food: { e: "🍔", kz: "Тамақ жеткізу", ru: "Доставка еды", def: "Burger Bar", hKz: "30 минутта жеткіземіз", hRu: "Доставим за 30 минут", bKz: "Тапсырыс беру", bRu: "Заказать",
      s: [["Бургер", "Бургер", 2500], ["Пицца", "Пицца", 4500], ["Комбо", "Комбо", 5900]], c: 2 },
    auto: { e: "🚗", kz: "Автосервис", ru: "Автосервис", def: "Auto Doctor", hKz: "Жөндеу және диагностика", hRu: "Ремонт и диагностика", bKz: "Жазылу", bRu: "Записаться",
      s: [["Диагностика", "Диагностика", 5000], ["Май ауыстыру", "Замена масла", 8000], ["Шина ауыстыру", "Шиномонтаж", 6000]], c: 0 },
  };
  /* Дайын түстер: [негізгі, екінші, фон] */
  const C = [
    ["#2ee6d6", "#3b5bff", "#0b0f1a"],
    ["#f6d27a", "#c8902a", "#121010"],
    ["#ff7a59", "#ff3d7f", "#140b10"],
    ["#ff5fa2", "#9b5cff", "#120a16"],
    ["#4cd964", "#1fa2ff", "#08130d"],
    ["#ff4d4d", "#ffb347", "#150909"],
    ["#a78bfa", "#60a5fa", "#0d0b18"],
    ["#ffffff", "#9ca3af", "#111111"],
  ];
  /* Клиент өзі таңдаған түстен екінші түс пен қараңғы фон жасаймыз */
  const hex2hsl = (h) => {
    let r = parseInt(h.slice(1, 3), 16) / 255, g = parseInt(h.slice(3, 5), 16) / 255, b = parseInt(h.slice(5, 7), 16) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
    let hh = 0, ss = 0;
    if (mx !== mn) {
      const d = mx - mn;
      ss = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      hh *= 60;
    }
    return [hh, ss * 100, l * 100];
  };
  const fromCustom = (h) => {
    const [hh, ss] = hex2hsl(h);
    return [h, `hsl(${(hh + 35) % 360} ${Math.max(ss, 55)}% 55%)`, `hsl(${hh} ${Math.min(ss, 40)}% 6%)`];
  };
  let custom = null;
  let niche = "barber", color = null, typed = "";

  /* Чиптер мен түстер */
  const chips = $("tryNiches"), sw = $("tryColors");
  const drawChips = () => {
    chips.innerHTML = Object.entries(N)
      .map(([k, n]) => `<button type="button" data-n="${k}" aria-pressed="${k === niche}"><span>${n.e}</span>${ru() ? n.ru : n.kz}</button>`)
      .join("");
  };
  sw.innerHTML =
    C.map((c, i) => `<button type="button" data-c="${i}" aria-label="${i + 1}" style="--a:${c[0]};--b:${c[1]}"></button>`).join("") +
    `<label class="try-own" title="🎨"><input type="color" id="tryOwn" value="#2ee6d6" aria-label="🎨"><span class="try-own-dot"></span><em></em></label>`;
  const own = $("tryOwn");
  own.addEventListener("input", () => {
    custom = own.value;
    color = "own";
    sw.querySelector(".try-own").style.setProperty("--own", custom);
    build(false);
  });
  own.addEventListener("change", () => window.nwNote && window.nwNote("өз түсін таңдады: " + own.value));
  chips.addEventListener("click", (e) => {
    const b = e.target.closest("[data-n]");
    if (!b) return;
    niche = b.dataset.n;
    drawChips();
    build(true);
  });
  sw.addEventListener("click", (e) => {
    const b = e.target.closest("[data-c]");
    if (!b) return;
    color = +b.dataset.c;
    build(false);
  });

  const money = (n) => n.toLocaleString("ru-RU").replace(/\s/g, " ") + " ₸";
  const esc = (t) => t.replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" })[c]);
  const name = () => esc($("tryName").value.trim() || N[niche].def);

  /* Үлгіні салу: anim=true болса, блоктар бір-бірлеп пайда болады */
  const screen = $("tryScreen");
  function build(anim) {
    const n = N[niche];
    const c = color === "own" && custom ? fromCustom(custom) : C[color ?? n.c];
    sw.querySelectorAll("[data-c]").forEach((b) => b.setAttribute("aria-pressed", color !== "own" && +b.dataset.c === (color ?? n.c)));
    sw.querySelector(".try-own").classList.toggle("on", color === "own");
    screen.style.setProperty("--ta", c[0]);
    screen.style.setProperty("--tb", c[1]);
    screen.style.setProperty("--tbg", c[2]);
    screen.classList.toggle("anim", anim);
    screen.innerHTML = `
      <div class="ts-nav" style="--d:0"><b class="ts-logo">${name()}</b><i class="ts-burger"><span></span><span></span></i></div>
      <div class="ts-hero" style="--d:1">
        <div class="ts-emoji">${n.e}</div>
        <div class="ts-tag">${ru() ? n.ru : n.kz}</div>
        <h3 class="ts-h">${name()}</h3>
        <p class="ts-sub">${ru() ? n.hRu : n.hKz}</p>
        <span class="ts-btn">${ru() ? n.bRu : n.bKz}</span>
      </div>
      <div class="ts-list" style="--d:2">
        <div class="ts-lt">${ru() ? "Услуги и цены" : "Қызметтер мен бағалар"}</div>
        ${n.s.map((x, i) => `<div class="ts-row" style="--d:${2.4 + i * 0.35}"><span>${ru() ? x[1] : x[0]}</span><b>${money(x[2])}</b></div>`).join("")}
      </div>
      <div class="ts-pay" style="--d:3.6"><span>Kaspi</span><span>Visa</span><span>Mastercard</span></div>
      <div class="ts-bar" style="--d:4"><span>WhatsApp</span><span>Telegram</span></div>`;
    if (anim) {
      screen.classList.remove("go");
      void screen.offsetWidth;
      screen.classList.add("go");
    }
    updateLink();
  }

  /* Атауды жазғанда тек ат өзгереді (анимациясыз), кідіріс болса қайта құрастыру */
  let t = 0;
  $("tryName").addEventListener("input", () => {
    screen.querySelectorAll(".ts-logo, .ts-h").forEach((el) => (el.innerHTML = name()));
    updateLink();
    clearTimeout(t);
    t = setTimeout(() => {
      const v = $("tryName").value.trim();
      if (v && v !== typed) {
        typed = v;
        window.nwNote && window.nwNote(`сайт үлгісі: «${v}» (${N[niche].kz})`);
      }
    }, 1200);
  });

  /* «Маған осындай сайт керек» → мәтін көшіріліп, Telegram ашылады */
  const colorTxt = () => (color === "own" && custom ? (ru() ? `, цвет ${custom}` : `, түсі ${custom}`) : "");
  const msg = () => {
    const n = N[niche];
    const nm = $("tryName").value.trim() || n.def;
    return ru()
      ? `Здравствуйте! Посмотрел макет на сайте. Хочу сайт для «${nm}» (${n.ru.toLowerCase()})${colorTxt()}. Сколько будет стоить?`
      : `Сәлеметсіз бе! Сайттағы үлгіні көрдім. «${nm}» (${n.kz.toLowerCase()}) үшін сайт керек${colorTxt()}. Бағасы қанша болады?`;
  };
  function updateLink() {
    $("tryGo").href = "https://t.me/" + (typeof TG_USER !== "undefined" ? TG_USER : "munsyzbayy19");
  }
  $("tryGo").addEventListener("click", () => {
    try {
      navigator.clipboard && navigator.clipboard.writeText(msg());
    } catch (e) {}
    typeof toast === "function" && toast(tr("tryCopied"));
    window.nwNote && window.nwNote(`«осындай сайт керек»: ${$("tryName").value.trim() || "—"} (${N[niche].kz})`);
    try {
      window.fbq && fbq("track", "Contact");
    } catch (e) {}
  });

  /* Тіл ауысса — мәтіндер мен үлгі */
  const paint = () => {
    box.querySelectorAll("[data-text]").forEach((el) => texts[lang][el.dataset.text] !== undefined && (el.innerHTML = texts[lang][el.dataset.text]));
    box.querySelectorAll("[data-ph]").forEach((el) => texts[lang][el.dataset.ph] !== undefined && (el.placeholder = texts[lang][el.dataset.ph]));
    drawChips();
    sw.querySelector(".try-own em").textContent = ru() ? "Свой цвет" : "Өз түсіңіз";
    build(false);
  };
  document.addEventListener("langchange", paint);
  paint();

  /* Бөлімге жеткенде бір рет анимациямен құрастыру + атауды «теріп» көрсету */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      build(true);
    }, { threshold: 0.35 });
    io.observe(box);
  }
})();
