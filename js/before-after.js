/* newwave — «Бұрын / Кейін» сырғытпасы: директтегі хаос vs клиенттің нақты сайты */
(() => {
  const box = document.getElementById("ba");
  if (!box || typeof texts === "undefined") return;
  const ru = () => lang === "ru";
  const $ = (id) => document.getElementById(id);

  Object.assign(texts.kz, {
    baLabel: "Бұрын және кейін",
    baTitle: "Сызықты <i>жылжытып</i> көріңіз",
    baLead: "Сайт жоқта клиент директке жазып, жауап күтеді. Сайт болғанда бағаны, мекенжайды көріп, бірден жазылады — түнде де.",
    baP1h: "Бағасы бірден көрінеді",
    baP1: "«Қанша тұрады?» деген сұраққа күн бойы жауап бермейсіз",
    baP2h: "Түнде де жазылады",
    baP2: "Сіз ұйықтап жатқанда да өтінім WhatsApp пен Telegram-ға келеді",
    baP3h: "Сенім артады",
    baP3: "Жеке сайты бар бизнес Instagram парақшасынан гөрі салмақты көрінеді",
    baBefore: "Бұрын",
    baAfter: "Сайтпен",
    baNote: "Сол жақ — мысал ретінде салынған директ, оң жақ — клиенттің нақты сайты",
  });
  Object.assign(texts.ru, {
    baLabel: "До и после",
    baTitle: "Потяните <i>линию</i>",
    baLead: "Без сайта клиент пишет в директ и ждёт ответа. С сайтом он сразу видит цены, адрес и записывается сам — даже ночью.",
    baP1h: "Цены видны сразу",
    baP1: "Не нужно весь день отвечать на «сколько стоит?»",
    baP2h: "Записываются даже ночью",
    baP2: "Пока вы спите, заявки приходят в WhatsApp и Telegram",
    baP3h: "Больше доверия",
    baP3: "Бизнес со своим сайтом выглядит солиднее, чем просто страница в Instagram",
    baBefore: "До",
    baAfter: "С сайтом",
    baNote: "Слева — пример переписки в директе, справа — настоящий сайт клиента",
  });

  /* Клиенттер: нақты сайт скриншоты + директтегі әдеттегі сұрақтар (мысал) */
  const W = [
    { id: "batyr", name: "Batyr Barber", ig: "batyrbarber", img: "img/works/batyr-m.jpg",
      kz: ["Сәлем, стрижка қанша?", "Бүгін кешке бос орын бар ма?", "Қай жерде орналасқансыздар?", "Сақалға қанша?", "??"],
      ru: ["Здравствуйте, сколько стрижка?", "Есть окно сегодня вечером?", "Где вы находитесь?", "А борода сколько?", "??"] },
    { id: "neon", name: "Neon Õmir", ig: "neon.omir", img: "img/works/neon-m.jpg",
      kz: ["Неон вывеска қанша тұрады?", "Дизайнын көрсете аласыз ба?", "Қанша күнде дайын болады?", "Орнатып бересіз бе?", "Жауап беріңізші 🙏"],
      ru: ["Сколько стоит неоновая вывеска?", "Можно посмотреть примеры?", "За сколько дней сделаете?", "Монтаж делаете?", "Ответьте пожалуйста 🙏"] },
    { id: "billionco", name: "Billion Co.", ig: "billion.co.official", img: "img/works/billionco-m.jpg",
      kz: ["Бұл худи бар ма?", "Қандай размер бар?", "Бағасы қанша?", "Каспимен төлеуге бола ма?", "Жеткізу бар ма?"],
      ru: ["Это худи есть в наличии?", "Какие размеры есть?", "Сколько стоит?", "Можно оплатить Kaspi?", "Доставка есть?"] },
  ];
  let cur = 0;

  const esc = (t) => t.replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]);
  const tabs = $("baTabs");
  const drawTabs = () =>
    (tabs.innerHTML = W.map((w, i) => `<button type="button" role="tab" aria-selected="${i === cur}" data-i="${i}">${w.name}</button>`).join(""));
  const times = ["09:12", "11:40", "14:05", "18:27", "22:51"];
  const drawBefore = () => {
    const w = W[cur];
    $("baImg").src = w.img;
    $("baImg").alt = w.name;
    $("baBefore").innerHTML = `
      <div class="ig-top"><span class="ig-back">‹</span><span class="ig-ava"></span><div><b>${w.ig}</b><small>${ru() ? "Instagram · директ" : "Instagram · директ"}</small></div></div>
      <div class="ig-chat">
        ${(ru() ? w.ru : w.kz).map((m, i) => `<div class="ig-msg" style="--i:${i}"><p>${esc(m)}</p><time>${times[i]}</time></div>`).join("")}
        <div class="ig-seen">${ru() ? "Не прочитано · 5 сообщений" : "Оқылмаған · 5 хабар"}</div>
      </div>
      <div class="ig-input">${ru() ? "Сообщение…" : "Хабар…"}</div>`;
  };
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("[data-i]");
    if (!b) return;
    cur = +b.dataset.i;
    drawTabs();
    drawBefore();
    window.nwNote && window.nwNote("бұрын/кейін: " + W[cur].name);
  });

  /* Сырғытпа: саусақпен/тышқанмен көлденең сүйреу, басқан жерге сызық келеді.
     Тігінен сүйреу бетті айналдырады (телефонда скролл бұзылмайды). Пернетақта — range арқылы. */
  const phone = $("baPhone"), range = $("baRange");
  const MIN = 6, MAX = 94;
  const set = (v) => {
    v = Math.max(MIN, Math.min(MAX, v));
    phone.style.setProperty("--p", v + "%");
    range.value = v;
  };
  range.min = MIN;
  range.max = MAX;
  range.addEventListener("input", () => set(+range.value));
  let used = false, touched = false, drag = null;
  const pct = (e) => {
    const r = phone.getBoundingClientRect();
    return ((e.clientX - r.left) / r.width) * 100;
  };
  const mark = () => {
    used = true;
    phone.classList.remove("ba-auto");
    if (!touched) {
      touched = true;
      window.nwNote && window.nwNote("бұрын/кейін сырғытты");
    }
  };
  phone.addEventListener("pointerdown", (e) => {
    drag = { x: e.clientX, y: e.clientY, on: e.pointerType === "mouse", id: e.pointerId };
    if (drag.on) {
      mark();
      set(pct(e));
      phone.setPointerCapture(e.pointerId);
    }
  });
  phone.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.on) {
      const dx = Math.abs(e.clientX - drag.x), dy = Math.abs(e.clientY - drag.y);
      if (dx < 6 && dy < 6) return;
      if (dy > dx) return (drag = null); // тігінен — бет айналады
      drag.on = true;
      mark();
      try { phone.setPointerCapture(e.pointerId); } catch (x) {}
    }
    set(pct(e));
  });
  const end = (e) => {
    if (drag && !drag.on && e.type === "pointerup" && Math.abs(e.clientX - drag.x) < 6) {
      mark();
      set(pct(e)); // жай басу — сызық сол жерге келеді
    }
    drag = null;
  };
  phone.addEventListener("pointerup", end);
  phone.addEventListener("pointercancel", () => (drag = null));

  /* Бөлімге жеткенде сызық өзі бір рет жүріп көрсетеді */
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const seq = [50, 80, 20, 50];
      let k = 0;
      const step = () => {
        if (used || k >= seq.length) return;
        phone.classList.add("ba-auto");
        set(seq[k++]);
        setTimeout(step, 900);
      };
      setTimeout(step, 400);
      setTimeout(() => phone.classList.remove("ba-auto"), 400 + seq.length * 900);
    }, { threshold: 0.5 });
    io.observe(phone);
  }

  const paint = () => {
    box.querySelectorAll("[data-text]").forEach((el) => texts[lang][el.dataset.text] !== undefined && (el.innerHTML = texts[lang][el.dataset.text]));
    drawTabs();
    drawBefore();
  };
  document.addEventListener("langchange", paint);
  paint();
  set(50);
})();
