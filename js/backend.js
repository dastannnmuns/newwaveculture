/* newwave — «Backend» бөлімі (клиенттерге сату) + пакетке онлайн тапсырыс терезесі.
   script.js-тен кейін қосылады. Бағаларды осы жердегі BK тізімінен өзгертіңіз. */
(() => {
  if (typeof texts === "undefined") return;
  const ru = () => lang === "ru";
  const L = (kz, r) => (ru() ? r : kz);
  const money = (n) => n.toLocaleString("ru-RU") + " ₸";
  const esc = (t) => String(t ?? "").replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" })[c]);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Backend мүмкіндіктері: [кілт, иконка, kz, ru, kz сипаттама, ru сипаттама, баға] */
  const BK = [
    ["admin", "🗂\uFE0F", "Админ-панель", "Админ-панель", "Тауар, баға, мәтінді өзіңіз өзгертесіз", "Сами меняете товары, цены и тексты", 30000],
    ["db", "🗄\uFE0F", "Дерекқор + API", "База данных + API", "Тапсырыс, клиент, тауар — бәрі сақталады", "Заказы, клиенты, товары — всё хранится", 25000],
    ["pay", "💳", "Онлайн төлем", "Онлайн-оплата", "Kaspi, Visa, Mastercard — тексеру автомат", "Kaspi, Visa, Mastercard — проверка автоматом", 20000],
    ["bot", "🤖", "Telegram-бот", "Telegram-бот", "Клиенттеріңізге бот: тапсырыс, мәзір, хабарлама", "Бот для ваших клиентов: заказы, меню, уведомления", 15000],
    ["cab", "👤", "Жеке кабинет", "Личный кабинет", "Тіркелу, тапсырыс тарихы, бонустар", "Регистрация, история заказов, бонусы", 35000],
    ["crm", "📊", "CRM және есеп", "CRM и отчёты", "Өтінім күйлері, түсім, клиенттер базасы", "Статусы заявок, выручка, база клиентов", 25000],
  ];

  Object.assign(texts.kz, { bkLabel: "Backend · сайттың миы", bkTitle: "Сайтқа <i>backend</i> қосамыз" });
  Object.assign(texts.ru, { bkLabel: "Backend · мозг сайта", bkTitle: "Подключаем <i>backend</i> к сайту" });

  /* ═══ 1. Бөлім ═══ */
  const addons = document.getElementById("addons");
  let sec = document.getElementById("backend");
  if (!sec && addons) {
    sec = document.createElement("section");
    sec.id = "backend";
    addons.after(sec);
  }
  const pick = new Set(["admin", "db", "pay"]);
  /* Қай пакеттен бастап модуль бағаға кіреді */
  const INC = { admin: "Store", db: "Store", pay: "Store", bot: "Store", cab: "Premium", crm: "Lux" };

  const FEED = [
    ["Айгерім", "Pro", 150000, "kz"], ["Ержан", "Store", 200000, "kz"], ["Дана", "Start", 50000, "kz"],
    ["Нұрлан", "Business", 100000, "kz"], ["Мадина", "Premium", 300000, "kz"], ["Арман", "Pro", 150000, "kz"],
  ];
  const STS = [["paid", "Төленді", "Оплачено"], ["new", "Жаңа", "Новый"], ["work", "Жұмыста", "В работе"]];

  function draw() {
    if (!sec) return;
    sec.innerHTML = `<div class="wrap">
      <div class="label" data-text="bkLabel">${texts[lang].bkLabel}</div>
      <h2 data-text="bkTitle">${texts[lang].bkTitle}</h2>
      <p class="demo-lead">${L(
        "Сайт тек көрініс емес. Тапсырыстар базада сақталады, төлем өзі тексеріледі, ал сіз бәрін телефоннан бір панельмен басқарасыз.",
        "Сайт — не только витрина. Заказы хранятся в базе, оплата проверяется сама, а вы управляете всем с телефона из одной панели."
      )}</p>
      <div class="bk">
        <div class="bk-dash" aria-hidden="true">
          <div class="bk-top"><i></i><i></i><i></i><span>admin · ${L("тірі көрініс", "живой пример")}</span></div>
          <div class="bk-stats">
            <div><small>${L("Бүгін тапсырыс", "Заказов сегодня")}</small><b id="bkN">12</b></div>
            <div><small>${L("Бүгінгі түсім", "Выручка сегодня")}</small><b id="bkSum">1 450 000 ₸</b></div>
            <div><small>${L("Конверсия", "Конверсия")}</small><b>4.8%</b></div>
          </div>
          <div class="bk-chart">${Array.from({ length: 14 }, (_, i) => `<i style="--h:${22 + ((i * 37) % 70)}%;--i:${i}"></i>`).join("")}</div>
          <div class="bk-feed" id="bkFeed"></div>
        </div>
        <div class="bk-calc">
          <b class="bk-h">${L("Не керек екенін белгілеңіз", "Отметьте, что нужно")}</b>
          <div class="bk-opts">${BK.map(
            ([k, ic, kz, r, dkz, dru, p]) => `<label class="bk-opt"><input type="checkbox" value="${k}" ${pick.has(k) ? "checked" : ""}>
              <span class="bk-ic">${ic}</span><span class="bk-t"><b>${ru() ? r : kz}</b><small>${ru() ? dru : dkz}</small>${INC[k] ? `<i class="bk-inc">✓ ${L(INC[k] === "Lux" ? "Lux пакетінде тегін" : `${INC[k]}+ пакеттерінде тегін`, INC[k] === "Lux" ? "Бесплатно в пакете Lux" : `Бесплатно в пакетах ${INC[k]}+`)}</i>` : ""}</span><em>+${money(p)}</em></label>`
          ).join("")}</div>
          <div class="bk-sum"><div><small id="bkNote"></small><b id="bkTotal"></b></div>
            <a class="btn" href="#contact" id="bkGo">${L("Осы backend-ті сұрау →", "Запросить такой backend →")}</a></div>
          <small class="bk-fine">${L("Бұл — модулі жоқ пакетке қосу бағасы. Үлкен пакеттерде бұл модульдер бағаға кіріп тұр, бөлек төлемейсіз. «Telegram-ға өтінім» (форма → сіздің чат, 15 000 ₸) мен клиентке арналған Telegram-бот — екі бөлек нәрсе.", "Это цена, если модуля нет в вашем пакете. В старших пакетах эти модули уже входят в цену — отдельно не платите. «Заявки в Telegram» (форма → ваш чат, 15 000 ₸) и Telegram-бот для клиентов — разные вещи.")}</small>
        </div>
      </div></div>`;
    sec.querySelectorAll(".bk-opt input").forEach((c) =>
      c.addEventListener("change", () => {
        c.checked ? pick.add(c.value) : pick.delete(c.value);
        total();
      })
    );
    sec.querySelector("#bkGo").addEventListener("click", () => {
      const names = BK.filter((b) => pick.has(b[0])).map((b) => (ru() ? b[3] : b[2]));
      const m = document.getElementById("m");
      if (m && names.length) m.value = (ru() ? "Нужен backend: " : "Backend керек: ") + names.join(", ") + ". " + (m.value || "");
      window.nwNote && window.nwNote("backend: " + names.join(", "));
    });
    total();
    feedInit();
  }

  function total() {
    const ch = BK.filter((b) => pick.has(b[0]));
    const sum = ch.reduce((s, b) => s + b[6], 0);
    const t = sec.querySelector("#bkTotal"), n = sec.querySelector("#bkNote");
    t.textContent = ch.length ? money(sum) : "—";
    n.textContent = ch.length
      ? L(`${ch.length} модуль таңдалды`, `Выбрано модулей: ${ch.length}`)
      : L("Ештеңе таңдалмады", "Ничего не выбрано");
    sec.querySelector("#bkGo").classList.toggle("off", !ch.length);
  }

  /* Тірі админка: тапсырыстар өзі қосылып тұрады */
  let fi = 0, timer = 0, n = 12, sumV = 1450000;
  function row(f, k) {
    const st = STS[k % STS.length];
    return `<div class="bk-row"><span class="bk-av">${f[0][0]}</span><span><b>${f[0]}</b><small>${f[1]} · ${money(f[2])}</small></span><em class="s-${st[0]}">${ru() ? st[2] : st[1]}</em></div>`;
  }
  function feedInit() {
    const box = sec.querySelector("#bkFeed");
    box.innerHTML = [0, 1, 2].map((i) => row(FEED[(fi + i) % FEED.length], fi + i)).join("");
    clearInterval(timer);
    if (still) return;
    timer = setInterval(() => {
      if (document.hidden || !vis) return;
      fi++;
      const f = FEED[fi % FEED.length];
      box.insertAdjacentHTML("afterbegin", row(f, fi).replace("bk-row", "bk-row in"));
      while (box.children.length > 3) box.lastElementChild.remove();
      n++;
      sumV += f[2];
      sec.querySelector("#bkN").textContent = n;
      sec.querySelector("#bkSum").textContent = money(sumV);
    }, 2600);
  }
  let vis = false;
  if (sec && "IntersectionObserver" in window) new IntersectionObserver(([e]) => (vis = e.isIntersecting)).observe(sec);
  draw();
  document.addEventListener("langchange", draw);

  /* ═══ 2. Пакетке онлайн тапсырыс ═══ */
  const modal = document.createElement("div");
  modal.className = "nw-ord";
  modal.hidden = true;
  document.body.append(modal);
  let cur = null;

  function addButtons() {
    document.querySelectorAll("#tiers .tier").forEach((card, i) => {
      if (card.querySelector(".ord-btn")) return;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn sm ord-btn";
      b.textContent = L("Онлайн тапсырыс беру →", "Заказать онлайн →");
      b.addEventListener("click", () => open(i));
      (card.querySelector(".body") || card).append(b);
    });
  }
  const tiers = document.getElementById("tiers");
  if (tiers) {
    addButtons();
    new MutationObserver(addButtons).observe(tiers, { childList: true });
  }

  function open(i) {
    const t = T[i];
    cur = { i, k: t.k, p: t.p };
    modal.innerHTML = `<form class="nw-ord-box" novalidate>
      <button type="button" class="nw-ord-x" aria-label="✕">✕</button>
      <small class="nw-ord-k">${L("Онлайн тапсырыс", "Онлайн-заказ")}</small>
      <b class="nw-ord-h">${esc(t.k)} · ${money(t.p)}${t.from ? "+" : ""}</b>
      <p class="nw-ord-p">${L(
        `Алдын ала төлем — 50% (${money(t.p / 2)}). Қалғаны сайт дайын болғанда. Тапсырыстан кейін Дастан бір сағат ішінде жазады.`,
        `Предоплата — 50% (${money(t.p / 2)}). Остальное — когда сайт готов. После заказа Дастан напишет в течение часа.`
      )}</p>
      <label><span>${L("Атыңыз", "Ваше имя")}</span><input name="name" autocomplete="given-name" required></label>
      <label><span>Telegram</span><input name="contact" placeholder="${L("@username немесе нөмір", "@username или номер")}" autocomplete="off" autocapitalize="off" spellcheck="false" required></label>
      <label><span>${L("Бизнесіңіз туралы (міндетті емес)", "О бизнесе (необязательно)")}</span><textarea name="about" rows="2"></textarea></label>
      <input name="website" tabindex="-1" autocomplete="off" class="nw-hp" aria-hidden="true">
      <div class="nw-ord-err" hidden></div>
      <button class="btn" type="submit">${L("Тапсырыс беру", "Оформить заказ")}</button>
    </form>`;
    modal.hidden = false;
    document.documentElement.classList.add("nw-lock");
    modal.querySelector("[name=name]").focus();
    modal.querySelector("form").addEventListener("submit", submit);
    window.nwNote && window.nwNote("онлайн тапсырыс ашты: " + t.k);
  }
  const close = () => {
    modal.hidden = true;
    document.documentElement.classList.remove("nw-lock");
  };
  modal.addEventListener("click", (e) => (e.target === modal || e.target.closest(".nw-ord-x")) && close());
  addEventListener("keydown", (e) => e.key === "Escape" && !modal.hidden && close());

  async function submit(e) {
    e.preventDefault();
    const f = e.target, err = f.querySelector(".nw-ord-err");
    const name = f.name.value.trim(), c = f.contact.value.trim();
    const user = c.replace(/^@|^https?:\/\/t\.me\//i, "");
    const isUser = /^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(user);
    const digits = c.replace(/\D/g, "");
    const bad = [];
    if (name.length < 2) bad.push(L("Атыңызды жазыңыз", "Укажите имя"));
    if (!isUser && (digits.length < 10 || digits.length > 12)) bad.push(L("Telegram @username-ді немесе нөмірді жазыңыз", "Укажите @username в Telegram или номер"));
    if (bad.length) {
      err.innerHTML = bad.join("<br>");
      err.hidden = false;
      return;
    }
    err.hidden = true;
    const btn = f.querySelector("[type=submit]");
    btn.disabled = true;
    let d = null;
    try {
      const r = await fetch("/api/order", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          pkg: cur.k, name, ...(isUser ? { tg: user } : { phone: c }), about: f.about.value.trim(),
          website: f.website.value, source: (() => { try { return localStorage.getItem("nw-src") || ""; } catch (x) { return ""; } })(),
        }),
      });
      d = await r.json();
      if (!r.ok || !d.ok) d = null;
    } catch (x) {}
    btn.disabled = false;
    try { window.fbq && fbq("track", "InitiateCheckout", { content_name: cur.k, value: cur.p, currency: "KZT" }); } catch (x) {}
    d ? done(d, name) : fallback(name, c, f.about.value.trim());
  }

  function done(d, name) {
    const box = modal.querySelector(".nw-ord-box");
    const banks = Array.isArray(d.pay) ? d.pay : d.kaspi ? [{ bank: "Kaspi", ...d.kaspi }] : [];
    let bank = banks[0] && banks[0].bank;
    const card = (b) =>
      `<small>${esc(b.bank)} ${b.link ? L("арқылы төлеу", "оплата") : L("аударымы", "перевод")}</small>` +
      (b.iban ? `<small>IBAN</small><b class="nw-ord-iban">${esc(b.iban.replace(/(.{4})/g, "$1 ").trim())}</b><button type="button" class="nw-ord-copy" data-copy="${esc(b.iban)}">${L("Көшіру", "Скопировать")}</button>` : "") +
      (b.phone ? `<b>${esc(b.phone)}</b>` : "") +
      (b.name ? `<span>${esc(b.name)}</span>` : "") +
      `<em>${money(d.prepay)}</em>` +
      (b.link ? `<a class="btn nw-ord-link" href="${esc(b.link)}" target="_blank" rel="noopener">${L(`${esc(b.bank)}-пен төлеу →`, `Оплатить через ${esc(b.bank)} →`)}</a>` : "") +
      `<small>${L("Төлем түсініктемесіне жазыңыз:", "В комментарии к платежу укажите:")} <b>#${esc(d.id)}</b></small>`;
    const pay = banks.length
      ? (banks.length > 1
          ? `<div class="nw-ord-banks" role="tablist">${banks.map((b, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-bank="${esc(b.bank)}">${esc(b.bank)}</button>`).join("")}</div>`
          : "") +
        `<div class="nw-ord-pay">${card(banks[0])}</div>
         <button type="button" class="btn" id="ordPaid">${L("Төледім ✓", "Я оплатил ✓")}</button>`
      : `<p class="nw-ord-p">${L("Дастан Telegram-да төлем сілтемесін жібереді.", "Дастан пришлёт ссылку на оплату в Telegram.")}</p>`;
    box.innerHTML = `<button type="button" class="nw-ord-x" aria-label="✕">✕</button>
      <div class="nw-ord-ok">✓</div>
      <b class="nw-ord-h">${L(`Рақмет, ${esc(name)}!`, `Спасибо, ${esc(name)}!`)}</b>
      <p class="nw-ord-p">${L(`Тапсырыс нөмірі <b>#${esc(d.id)}</b>. Алдын ала төлем: <b>${money(d.prepay)}</b>.`, `Номер заказа <b>#${esc(d.id)}</b>. Предоплата: <b>${money(d.prepay)}</b>.`)}</p>
      ${pay}`;
    try { localStorage.setItem("nw-lead-sent", "1"); } catch (x) {}
    box.querySelectorAll(".nw-ord-banks button").forEach((t) =>
      t.addEventListener("click", () => {
        bank = t.dataset.bank;
        box.querySelectorAll(".nw-ord-banks button").forEach((x) => x.setAttribute("aria-selected", x === t));
        box.querySelector(".nw-ord-pay").innerHTML = card(banks.find((b) => b.bank === bank));
      }),
    );
    box.addEventListener("click", (e) => {
      const c = e.target.closest(".nw-ord-copy");
      if (!c) return;
      try { navigator.clipboard.writeText(c.dataset.copy); } catch (x) {}
      c.textContent = L("Көшірілді ✓", "Скопировано ✓");
    });
    const pb = box.querySelector("#ordPaid");
    pb && pb.addEventListener("click", async () => {
      pb.disabled = true;
      try { await fetch("/api/order", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "paid", id: d.id, bank }) }); } catch (x) {}
      pb.outerHTML = `<p class="nw-ord-p">✅ ${L("Төлемді тексеріп, Telegram-да жазамыз.", "Проверим оплату и напишем в Telegram.")}</p>`;
    });
  }

  function fallback(name, c, about) {
    const text = `🧾 ${L("Онлайн тапсырыс", "Онлайн-заказ")}: ${cur.k} · ${money(cur.p)}\n👤 ${name}\n✈️ ${c}` + (about ? `\n💬 ${about}` : "");
    try { navigator.clipboard && navigator.clipboard.writeText(text); } catch (x) {}
    modal.querySelector(".nw-ord-box").innerHTML = `<button type="button" class="nw-ord-x" aria-label="✕">✕</button>
      <b class="nw-ord-h">${L("Telegram-да жіберіңіз", "Отправьте в Telegram")}</b>
      <p class="nw-ord-p">${L("Тапсырыс мәтіні көшірілді. Telegram-ды ашып, қойып жіберіңіз — Дастан өзі жауап береді.", "Текст заказа скопирован. Откройте Telegram, вставьте и отправьте — Дастан ответит лично.")}</p>
      <a class="btn" href="https://t.me/${typeof TG_USER !== "undefined" ? TG_USER : "munsyzbayy19"}" target="_blank" rel="noopener">${L("Telegram-да жазу →", "Написать в Telegram →")}</a>`;
  }
  document.addEventListener("langchange", addButtons);
  document.addEventListener("langchange", () => document.querySelectorAll(".ord-btn").forEach((b) => (b.textContent = L("Онлайн тапсырыс беру →", "Заказать онлайн →"))));
})();
