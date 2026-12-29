/* newwave AI кеңесші — сайттағы чат виджеті. Сервер: /api/chat (Gemini). */
(function () {
  if (window.__nwChat) return;
  window.__nwChat = 1;
  var lang = function () {
    try { return localStorage.getItem("nw-lang") === "ru" ? "ru" : "kk"; } catch (e) { return "kk"; }
  };
  var T = {
    kk: {
      btn: "Сұрақ қою", title: "newwave кеңесшісі", sub: "AI · әдетте бірден жауап береді",
      hi: "Сәлеметсіз бе! Сайт не қосымша туралы кез келген сұрақ қойыңыз: бағасы, мерзімі, қай пакет сізге сай келеді.",
      ph: "Хабар жазыңыз…", send: "Жіберу", err: "Байланыс үзілді. Қайта көріңіз немесе Telegram-ға жазыңыз: @munsyzbayy19",
      chips: ["Сайт қанша тұрады?", "Кофеханаға сайт керек", "Онлайн жазылу бар ма?", "Қалай төлеймін?"],
      note: "AI қателесуі мүмкін. Нақты бағаны Дастан растайды.", close: "Жабу"
    },
    ru: {
      btn: "Задать вопрос", title: "Консультант newwave", sub: "AI · обычно отвечает сразу",
      hi: "Здравствуйте! Спросите что угодно о сайте или приложении: цена, сроки, какой пакет подойдёт.",
      ph: "Напишите сообщение…", send: "Отправить", err: "Связь прервалась. Попробуйте ещё раз или напишите в Telegram: @munsyzbayy19",
      chips: ["Сколько стоит сайт?", "Нужен сайт для кофейни", "Есть онлайн-запись?", "Как оплатить?"],
      note: "AI может ошибаться. Точную цену подтвердит Дастан.", close: "Закрыть"
    }
  };
  var css =
    "#nwc-b{position:fixed;right:18px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:60;display:flex;align-items:center;gap:10px;height:54px;padding:0 20px 0 16px;border:0;border-radius:999px;background:#fff;color:#06122b;font:600 15px/1 Inter,system-ui,sans-serif;box-shadow:0 14px 40px -12px rgba(0,20,60,.55),0 0 0 1px rgba(0,0,0,.06);cursor:pointer;transition:transform .2s}" +
    "#nwc-b:hover{transform:translateY(-2px)}#nwc-b svg{width:24px;height:24px;color:#2563ff}" +
    "#nwc-b i{position:absolute;top:8px;left:36px;width:9px;height:9px;border-radius:50%;background:#22c55e;box-shadow:0 0 0 2px #fff}" +
    "#nwc{position:fixed;right:18px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:61;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100dvh - 120px));display:flex;flex-direction:column;border-radius:24px;overflow:hidden;background:#fff;color:#0b1430;font:15px/1.5 Inter,system-ui,sans-serif;box-shadow:0 30px 80px -20px rgba(0,20,60,.6),0 0 0 1px rgba(0,0,0,.06);transform-origin:bottom right;transition:transform .25s cubic-bezier(.2,.8,.2,1),opacity .2s}" +
    "#nwc[hidden]{display:flex!important;opacity:0;transform:scale(.92) translateY(10px);pointer-events:none;visibility:hidden}" +
    "#nwc .h{display:flex;align-items:center;gap:12px;padding:14px 14px 14px 18px;background:linear-gradient(135deg,#0a2a8a,#2563ff);color:#fff}" +
    "#nwc .h b{display:block;font-size:16px}#nwc .h small{opacity:.8;font-size:12.5px}" +
    "#nwc .h button{margin-left:auto;width:40px;height:40px;border:0;border-radius:50%;background:rgba(255,255,255,.15);color:#fff;font-size:20px;cursor:pointer}" +
    "#nwc .av{width:38px;height:38px;border-radius:12px;background:rgba(255,255,255,.18);display:grid;place-items:center;font-weight:700}" +
    "#nwc .l{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:#f4f6fb;overscroll-behavior:contain}" +
    "#nwc .m{max-width:85%;padding:10px 14px;border-radius:18px;white-space:pre-wrap;word-wrap:break-word}" +
    "#nwc .m.a{align-self:flex-start;background:#fff;border:1px solid #e3e8f3;border-bottom-left-radius:6px}" +
    "#nwc .m.u{align-self:flex-end;background:#2563ff;color:#fff;border-bottom-right-radius:6px}" +
    "#nwc .m a{color:inherit;font-weight:600}" +
    "#nwc .ty{display:flex;gap:4px;padding:14px}#nwc .ty span{width:7px;height:7px;border-radius:50%;background:#9aa6c2;animation:nwcd 1s infinite}#nwc .ty span:nth-child(2){animation-delay:.15s}#nwc .ty span:nth-child(3){animation-delay:.3s}" +
    "@keyframes nwcd{0%,80%,100%{opacity:.3}40%{opacity:1}}" +
    "#nwc .c{display:flex;flex-wrap:wrap;gap:6px;padding:0 16px 10px;background:#f4f6fb}" +
    "#nwc .c button{border:1px solid #d6ddef;background:#fff;color:#0b1430;border-radius:999px;padding:8px 12px;font:500 13.5px Inter,system-ui,sans-serif;cursor:pointer;min-height:36px}" +
    "#nwc .c button:hover{border-color:#2563ff;color:#2563ff}" +
    "#nwc form{display:flex;gap:8px;padding:10px;border-top:1px solid #e6eaf4;background:#fff}" +
    "#nwc textarea{flex:1;resize:none;background:#fff;color:#0b1430;box-shadow:none;margin:0;border:1px solid #d6ddef;border-radius:16px;padding:11px 14px;font:16px/1.35 Inter,system-ui,sans-serif;max-height:110px;outline:none}" +
    "#nwc textarea:focus{border-color:#2563ff}" +
    "#nwc form button{width:46px;height:46px;flex:none;border:0;border-radius:50%;background:#2563ff;color:#fff;cursor:pointer;display:grid;place-items:center}" +
    "#nwc form button:disabled{opacity:.5}#nwc form svg{width:20px;height:20px}" +
    "#nwc .n{font-size:11.5px;color:#8892ab;text-align:center;padding:0 10px 8px;background:#fff}" +
    "@media (max-width:520px){#nwc{right:12px;left:12px;width:auto;bottom:calc(80px + env(safe-area-inset-bottom,0px));height:calc(100dvh - 110px)}#nwc-b{right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px))}#nwc-b span{display:none}#nwc-b{padding:0 15px}#nwc-b i{left:34px}}" +
    "@media (prefers-reduced-motion:reduce){#nwc,#nwc-b{transition:none}#nwc .ty span{animation:none}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>';
  var b = document.createElement("button");
  b.id = "nwc-b";
  b.type = "button";
  b.setAttribute("aria-haspopup", "dialog");
  b.innerHTML = ICON + "<span></span><i></i>";
  var w = document.createElement("div");
  w.id = "nwc";
  w.hidden = true;
  w.setAttribute("role", "dialog");
  w.innerHTML =
    '<div class="h"><span class="av">nw</span><div><b></b><small></small></div><button type="button" class="x">×</button></div>' +
    '<div class="l" aria-live="polite"></div><div class="c"></div>' +
    '<form><textarea rows="1" maxlength="1000"></textarea><button type="submit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>' +
    '<div class="n"></div>';
  document.body.appendChild(w);
  document.body.appendChild(b);

  var list = w.querySelector(".l"), chips = w.querySelector(".c"), form = w.querySelector("form"),
    ta = w.querySelector("textarea"), sendB = form.querySelector("button");
  var hist = [];
  try { hist = JSON.parse(sessionStorage.getItem("nwc-h") || "[]"); } catch (e) {}
  var busy = false;

  function esc(s) { return s.replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
  function linkify(s) {
    return esc(s)
      .replace(/(https?:\/\/[^\s<]+[^\s<.,)])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
      .replace(/(^|\s)@([A-Za-z0-9_]{5,32})/g, '$1<a href="https://t.me/$2" target="_blank" rel="noopener">@$2</a>')
      .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
  }
  function add(role, text) {
    var d = document.createElement("div");
    d.className = "m " + (role === "user" ? "u" : "a");
    d.innerHTML = linkify(text);
    list.appendChild(d);
    list.scrollTop = list.scrollHeight;
  }
  function texts() {
    var t = T[lang()];
    b.querySelector("span").textContent = t.btn;
    b.setAttribute("aria-label", t.btn);
    w.setAttribute("aria-label", t.title);
    w.querySelector(".h b").textContent = t.title;
    w.querySelector(".h small").textContent = t.sub;
    w.querySelector(".x").setAttribute("aria-label", t.close);
    ta.placeholder = t.ph;
    sendB.setAttribute("aria-label", t.send);
    w.querySelector(".n").textContent = t.note;
  }
  function render() {
    texts();
    list.innerHTML = "";
    add("model", T[lang()].hi);
    hist.forEach(function (m) { add(m.role, m.text); });
    chips.innerHTML = "";
    if (!hist.length)
      T[lang()].chips.forEach(function (c) {
        var x = document.createElement("button");
        x.type = "button";
        x.textContent = c;
        x.onclick = function () { send(c); };
        chips.appendChild(x);
      });
  }
  function save() { try { sessionStorage.setItem("nwc-h", JSON.stringify(hist.slice(-20))); } catch (e) {} }
  function send(text) {
    text = (text || "").trim();
    if (!text || busy) return;
    busy = true;
    sendB.disabled = true;
    chips.innerHTML = "";
    hist.push({ role: "user", text: text });
    save();
    add("user", text);
    ta.value = "";
    ta.style.height = "";
    var ty = document.createElement("div");
    ty.className = "m a ty";
    ty.innerHTML = "<span></span><span></span><span></span>";
    list.appendChild(ty);
    list.scrollTop = list.scrollHeight;
    fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ lang: lang() === "ru" ? "ru" : "kk", messages: hist.slice(-14), page: location.pathname }),
    })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        ty.remove();
        if (!j || !j.ok || !j.reply) throw 0;
        hist.push({ role: "model", text: j.reply });
        save();
        add("model", j.reply);
      })
      .catch(function () {
        ty.remove();
        add("model", T[lang()].err);
        hist.pop();
        save();
      })
      .then(function () {
        busy = false;
        sendB.disabled = false;
        if (matchMedia("(pointer:fine)").matches) ta.focus();
      });
  }
  function open(v) {
    w.hidden = !v;
    b.setAttribute("aria-expanded", v ? "true" : "false");
    if (v) { render(); if (matchMedia("(pointer:fine)").matches) setTimeout(function () { ta.focus(); }, 60); }
  }
  b.onclick = function () { open(w.hidden); };
  w.querySelector(".x").onclick = function () { open(false); b.focus(); };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !w.hidden) { open(false); b.focus(); } });
  form.onsubmit = function (e) { e.preventDefault(); send(ta.value); };
  ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(ta.value); } });
  ta.addEventListener("input", function () { ta.style.height = ""; ta.style.height = Math.min(110, ta.scrollHeight) + "px"; });
  // тіл ауысқанда мәтіндер жаңарсын
  window.addEventListener("storage", texts);
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-lang],.lang,#lang,.lng")) setTimeout(function () { texts(); if (!w.hidden) render(); }, 50); });
  texts();
})();
