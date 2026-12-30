/* newwave AI кеңесші — сайттағы чат виджеті. Сервер: /api/chat (Gemini). */
(function () {
  if (window.__nwChat) return;
  window.__nwChat = 1;
  var lang = function () {
    try { var v = localStorage.getItem("nw-lang"); return v === "ru" || v === "en" ? v : "kk"; } catch (e) { return "kk"; }
  };
  var T = {
    kk: {
      btn: "Сұрақ қою", title: "newwave кеңесшісі", sub: "AI · әдетте бірден жауап береді",
      hi: "Сәлеметсіз бе! Сайт не қосымша туралы кез келген сұрақ қойыңыз: бағасы, мерзімі, қай пакет сізге сай келеді.",
      ph: "Хабар жазыңыз…", send: "Жіберу", err: "Байланыс үзілді. Қайта көріңіз немесе Telegram-ға жазыңыз: @munsyzbayy19",
      chips: ["Сайт қанша тұрады?", "Кофеханаға сайт керек", "Онлайн жазылу бар ма?", "Қалай төлеймін?"],
      note: "AI қателесуі мүмкін. Нақты бағаны Дастан растайды.", close: "Жабу", tg: "Дастанға Telegram-да жазу"
    },
    ru: {
      btn: "Задать вопрос", title: "Консультант newwave", sub: "AI · обычно отвечает сразу",
      hi: "Здравствуйте! Спросите что угодно о сайте или приложении: цена, сроки, какой пакет подойдёт.",
      ph: "Напишите сообщение…", send: "Отправить", err: "Связь прервалась. Попробуйте ещё раз или напишите в Telegram: @munsyzbayy19",
      chips: ["Сколько стоит сайт?", "Нужен сайт для кофейни", "Есть онлайн-запись?", "Как оплатить?"],
      note: "AI может ошибаться. Точную цену подтвердит Дастан.", close: "Закрыть", tg: "Написать Дастану в Telegram"
    },
    en: {
      btn: "Ask a question", title: "newwave assistant", sub: "AI · usually replies instantly",
      hi: "Hi! Ask anything about a website or app: price, timing, which package fits you.",
      ph: "Type a message…", send: "Send", err: "Connection lost. Try again or message on Telegram: @munsyzbayy19",
      chips: ["How much is a website?", "I need a site for a café", "Do you do online booking?", "How do I pay?"],
      note: "AI can make mistakes. Dastan confirms the final price.", close: "Close", tg: "Message Dastan on Telegram"
    }
  };
  var css =
    "#nwc-b{position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:60;display:flex;align-items:center;gap:10px;height:58px;padding:0 22px 0 8px;border:0;border-radius:999px;color:#fff;font:700 15px/1 Manrope,Inter,system-ui,sans-serif;letter-spacing:.01em;cursor:pointer;background:linear-gradient(120deg,#22e1d2,#2b8bff 55%,#2563ff);box-shadow:0 18px 44px -14px rgba(37,99,255,.85),inset 0 1px 0 rgba(255,255,255,.35);transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s}" +
    "#nwc-b:hover{transform:translateY(-3px);box-shadow:0 24px 54px -14px rgba(37,99,255,.95),inset 0 1px 0 rgba(255,255,255,.35)}" +
    "#nwc-b .o{position:relative;width:42px;height:42px;border-radius:50%;background:#061633;display:grid;place-items:center}" +
    "#nwc-b .o svg{width:34px;height:34px}" +
    "#nwc-b .o:after{content:'';position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 0 rgba(54,241,220,.55);animation:nwcp 2.8s ease-out infinite}" +
    "@keyframes nwcp{0%{box-shadow:0 0 0 0 rgba(54,241,220,.55)}100%{box-shadow:0 0 0 12px rgba(54,241,220,0)}}" +
    "#nwc-b[aria-expanded=true] .o:after{display:none}" +
    ".nwc-r{transform-origin:24px 24px;animation:nwcr 6s linear infinite}@keyframes nwcr{to{transform:rotate(360deg)}}" +
    ".nwc-c{stroke-dasharray:100;animation:nwcc 6s cubic-bezier(.65,0,.35,1) infinite}@keyframes nwcc{0%{stroke-dashoffset:100}22%,88%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}" +
    ".nwc-d{transform-origin:15.5px 33px;animation:nwcdt 3s ease-in-out infinite}@keyframes nwcdt{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.5);opacity:.7}}" +
    "#nwc{position:fixed;right:20px;bottom:calc(92px + env(safe-area-inset-bottom,0px));z-index:61;width:min(400px,calc(100vw - 24px));height:min(600px,calc(100dvh - 124px));display:flex;flex-direction:column;border-radius:28px;overflow:hidden;color:#e8f0ff;font:15px/1.5 Manrope,Inter,system-ui,sans-serif;background:radial-gradient(120% 60% at 100% 0%,rgba(37,99,255,.28),transparent 60%),radial-gradient(90% 50% at 0% 100%,rgba(34,225,210,.14),transparent 60%),#071229;border:1px solid rgba(120,170,255,.18);box-shadow:0 40px 100px -24px rgba(0,8,30,.9);transform-origin:bottom right;transition:transform .32s cubic-bezier(.2,.8,.2,1),opacity .22s}" +
    "#nwc[hidden]{display:flex!important;opacity:0;transform:scale(.9) translateY(16px);pointer-events:none;visibility:hidden}" +
    "#nwc .h{position:relative;display:flex;align-items:center;gap:12px;padding:18px 16px 26px 18px;background:linear-gradient(120deg,#0b3bb8,#2563ff 60%,#1fb7e0)}" +
    "#nwc .h>svg{position:absolute;left:0;right:0;bottom:-1px;width:100%;height:22px}" +
    "#nwc .h b{display:block;font-size:16.5px;font-weight:800;color:#fff}#nwc .h small{display:flex;align-items:center;gap:6px;color:rgba(255,255,255,.85);font-size:12.5px}" +
    "#nwc .h small:before{content:'';width:8px;height:8px;border-radius:50%;background:#3df08a;box-shadow:0 0 0 3px rgba(61,240,138,.25)}" +
    "#nwc .h button{margin-left:auto;width:40px;height:40px;border:0;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;font-size:22px;line-height:1;cursor:pointer;transition:background .2s}#nwc .h button:hover{background:rgba(255,255,255,.28)}" +
    "#nwc .av{width:44px;height:44px;border-radius:14px;background:#061633;display:grid;place-items:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.15)}#nwc .av svg{width:34px;height:34px}" +
    "#nwc .l{flex:1;overflow-y:auto;padding:14px 16px 8px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:rgba(120,170,255,.25) transparent}" +
    "#nwc .m{max-width:86%;padding:11px 15px;border-radius:20px;white-space:pre-wrap;word-wrap:break-word;animation:nwci .3s cubic-bezier(.2,.8,.2,1)}" +
    "@keyframes nwci{from{opacity:0;transform:translateY(8px)}}" +
    "#nwc .m.a{align-self:flex-start;background:rgba(255,255,255,.06);border:1px solid rgba(140,180,255,.14);border-bottom-left-radius:6px;color:#e8f0ff}" +
    "#nwc .m.u{align-self:flex-end;background:linear-gradient(120deg,#2563ff,#2b8bff);color:#fff;border-bottom-right-radius:6px;box-shadow:0 8px 22px -12px rgba(37,99,255,.9)}" +
    "#nwc .m a{color:#5ff0e2;font-weight:700}#nwc .m.u a{color:#fff}" +
    "#nwc .ty{display:flex;gap:5px;padding:15px 16px}#nwc .ty span{width:7px;height:7px;border-radius:50%;background:#5ff0e2;animation:nwcd 1.1s infinite}#nwc .ty span:nth-child(2){animation-delay:.15s}#nwc .ty span:nth-child(3){animation-delay:.3s}" +
    "@keyframes nwcd{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}" +
    "#nwc .c{display:flex;flex-wrap:wrap;gap:7px;padding:4px 16px 12px}" +
    "#nwc .c button{border:1px solid rgba(95,240,226,.35);background:rgba(95,240,226,.07);color:#cffcf7;border-radius:999px;padding:8px 13px;font:600 13.5px Manrope,Inter,system-ui,sans-serif;cursor:pointer;min-height:38px;transition:background .2s,border-color .2s}" +
    "#nwc .c button:hover{background:rgba(95,240,226,.16);border-color:#5ff0e2}" +
    "#nwc form{display:flex;gap:8px;align-items:flex-end;margin:0 12px;padding:6px;border-radius:22px;background:rgba(255,255,255,.06);border:1px solid rgba(140,180,255,.18);transition:border-color .2s}" +
    "#nwc form:focus-within{border-color:rgba(95,240,226,.6)}" +
    "#nwc textarea{flex:1;resize:none;border:0;background:transparent;color:#fff;box-shadow:none;margin:0;padding:10px 10px;font:16px/1.35 Manrope,Inter,system-ui,sans-serif;max-height:110px;outline:none}" +
    "#nwc textarea::placeholder{color:rgba(200,215,255,.5)}" +
    "#nwc form button{width:44px;height:44px;flex:none;border:0;border-radius:50%;background:linear-gradient(120deg,#22e1d2,#2563ff);color:#fff;cursor:pointer;display:grid;place-items:center;transition:transform .2s,opacity .2s}" +
    "#nwc form button:hover{transform:scale(1.06)}#nwc form button:disabled{opacity:.45;transform:none}#nwc form svg{width:20px;height:20px}" +
    "#nwc .cta{align-self:flex-start;display:inline-flex;align-items:center;gap:10px;padding:12px 18px;border-radius:16px;background:linear-gradient(120deg,#22e1d2,#2563ff);color:#fff;font-weight:800;text-decoration:none;box-shadow:0 12px 28px -12px rgba(37,99,255,.9);animation:nwci .3s cubic-bezier(.2,.8,.2,1);transition:transform .2s}#nwc .cta:hover{transform:translateY(-2px)}#nwc .cta svg{width:20px;height:20px}" +
    "#nwc .n{font-size:11.5px;color:rgba(200,215,255,.5);text-align:center;padding:8px 12px 12px}" +
    "@media (max-width:520px){#nwc{right:10px;left:10px;width:auto;bottom:calc(84px + env(safe-area-inset-bottom,0px));height:calc(100dvh - 104px);border-radius:24px}#nwc-b{right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));padding:0 8px}#nwc-b>span{display:none}}" +
    "@media (prefers-reduced-motion:reduce){#nwc,#nwc-b,#nwc .m{transition:none;animation:none}#nwc .ty span,#nwc-b .o:after,.nwc-r,.nwc-c,.nwc-d{animation:none}}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var ICON = '<svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="nwcg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#36f1dc"/><stop offset=".5" stop-color="#2fb6ff"/><stop offset="1" stop-color="#2f5bff"/></linearGradient></defs><circle class="nwc-r" cx="24" cy="24" r="21" stroke="url(#nwcg)" stroke-width="3.4"/><path class="nwc-c" pathLength="100" d="M9 32.5 C14.5 32.5 16.5 22 24 18.3 C30.6 15 37 18.4 36.1 24 C35.2 28.6 29 29 28.1 25.4 C27.5 22.8 29.8 21.4 31.6 22.7" stroke="url(#nwcg)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle class="nwc-d" cx="15.5" cy="33" r="2.2" fill="#36f1dc"/></svg>';
  var b = document.createElement("button");
  b.id = "nwc-b";
  b.type = "button";
  b.setAttribute("aria-haspopup", "dialog");
  b.innerHTML = '<span class="o">' + ICON + "</span><span></span>";
  var w = document.createElement("div");
  w.id = "nwc";
  w.hidden = true;
  w.setAttribute("role", "dialog");
  w.innerHTML =
    '<div class="h"><span class="av">' + ICON.replace(/nwcg/g,'nwcg2') + '</span><div><b></b><small></small></div><button type="button" class="x">×</button><svg viewBox="0 0 400 22" preserveAspectRatio="none"><path d="M0 12C60 0 110 22 200 11S330 2 400 12V22H0z" fill="#071229"/></svg></div>' +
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
    b.querySelector("span:not(.o)").textContent = t.btn;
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
    hist.forEach(function (m) { if (m.role === "cta") cta(m.text); else add(m.role, m.text); });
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
  function cta(text) {
    var a = document.createElement("a");
    a.className = "cta";
    a.target = "_blank";
    a.rel = "noopener";
    a.href = "https://t.me/munsyzbayy19?text=" + encodeURIComponent(text);
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.6 18.7 19.7c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.2 13.4l-4.8-1.5c-1-.3-1-1 .2-1.5L20.5 3.4c.9-.3 1.6.2 1.4 1.2z"/></svg>';
    a.appendChild(document.createTextNode(T[lang()].tg));
    list.appendChild(a);
    list.scrollTop = list.scrollHeight;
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
      body: JSON.stringify({ lang: lang(), messages: hist.filter(function (m) { return m.role !== "cta"; }).slice(-14), saved: hist.some(function (m) { return m.role === "cta"; }), page: location.pathname }),
    })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        ty.remove();
        if (!j || !j.ok || !j.reply) throw 0;
        hist.push({ role: "model", text: j.reply });
        add("model", j.reply);
        if (j.lead && j.lead.text) {
          hist = hist.filter(function (m) { return m.role !== "cta"; });
          hist.push({ role: "cta", text: j.lead.text });
          list.querySelectorAll(".cta").forEach(function (x) { x.remove(); });
          cta(j.lead.text);
        }
        save();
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
