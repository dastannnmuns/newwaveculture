/* newwave — анимациялы карта төлемі (ДЕМО: деректер ешқайда жіберілмейді).
   NWPay.mount(el, {amount, lang:'kz'|'ru', title, onPaid(info), autoReset})
   → { demo(), reset(), setLang(l), setAmount(n) } */
(function () {
  'use strict';
  if (window.NWPay) return;
  var TX = {
    kz: { name: 'Картадағы аты', num: 'Карта нөмірі', exp: 'Мерзімі', cvc: 'CVC', pay: 'Төлеу', holder: 'АТЫ-ЖӨНІ', valid: 'МЕРЗІМІ',
      auth: 'Банкпен тексеріп жатырмыз…', ok: 'Төленді', okSub: 'Чек Telegram-ға жіберілді', again: 'Қайта көру', demo: 'Демо толтыру',
      safe: 'Демо: карта деректері ешқайда жіберілмейді', total: 'Төлеуге', err: 'Карта деректерін толық енгізіңіз' },
    ru: { name: 'Имя на карте', num: 'Номер карты', exp: 'Срок', cvc: 'CVC', pay: 'Оплатить', holder: 'ДЕРЖАТЕЛЬ', valid: 'СРОК',
      auth: 'Проверяем с банком…', ok: 'Оплачено', okSub: 'Чек отправлен в Telegram', again: 'Ещё раз', demo: 'Заполнить демо',
      safe: 'Демо: данные карты никуда не отправляются', total: 'К оплате', err: 'Заполните данные карты' },
    en: { name: 'Name on card', num: 'Card number', exp: 'Expiry', cvc: 'CVC', pay: 'Pay', holder: 'CARDHOLDER', valid: 'VALID',
      auth: 'Checking with the bank…', ok: 'Paid', okSub: 'Receipt sent to Telegram', again: 'Try again', demo: 'Fill demo',
      safe: 'Demo: card details are not sent anywhere', total: 'Total', err: 'Fill in the card details' }
  };
  var CSS = '\
.nwp{--a:#2f8cff;--b:#36f1dc;container-type:inline-size;position:relative;width:100%;max-width:440px;margin:0 auto;padding:18px;border-radius:24px;background:#f6f8fc;color:#0c1424;font-family:Inter,system-ui,-apple-system,sans-serif;box-shadow:0 30px 80px rgba(0,0,0,.35);overflow:hidden;text-align:left}\
.nwp *{box-sizing:border-box}\
.nwp-top{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#5b6475;margin-bottom:12px;gap:8px}\
.nwp-top b{color:#0c1424;font-size:14px}\
.nwp-demo{border:0;background:#e8eefb;color:#1d4fd8;font:700 12.5px/1 inherit;font-family:inherit;padding:8px 11px;border-radius:999px;cursor:pointer;white-space:nowrap}\
.nwp-stage{perspective:1100px;margin:0 auto 16px;width:100%;transition:transform .7s cubic-bezier(.2,.8,.2,1)}\
.nwp-card{position:relative;width:100%;aspect-ratio:1.586;transform-style:preserve-3d;transition:transform .7s cubic-bezier(.3,.7,.2,1)}\
.nwp.flip .nwp-card{transform:rotateY(180deg)}\
.nwp-f,.nwp-bk{position:absolute;inset:0;border-radius:5.5cqw;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden;color:#fff;background:linear-gradient(135deg,#0b2a6b 0%,#1d5bd8 45%,#2fc2e8 100%);box-shadow:0 18px 40px rgba(20,60,160,.35),inset 0 1px 0 rgba(255,255,255,.25)}\
.nwp[data-brand=mc] .nwp-f,.nwp[data-brand=mc] .nwp-bk{background:linear-gradient(135deg,#1a1a22 0%,#3a2a3a 50%,#c2410c 120%)}\
.nwp-f:before,.nwp-bk:before{content:"";position:absolute;inset:-40%;background:radial-gradient(40% 30% at 30% 30%,rgba(255,255,255,.28),transparent 70%),repeating-linear-gradient(115deg,rgba(255,255,255,.05) 0 2px,transparent 2px 9px);pointer-events:none}\
.nwp-f:after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 30%,rgba(255,255,255,.35) 45%,transparent 60%);transform:translateX(-120%);animation:nwpSh 5s ease-in-out infinite}\
@keyframes nwpSh{0%,55%{transform:translateX(-120%)}80%,100%{transform:translateX(120%)}}\
.nwp-bk{transform:rotateY(180deg)}\
.nwp-bank{position:absolute;left:6cqw;top:5.5cqw;font-weight:800;font-size:4.2cqw;letter-spacing:-.01em;display:flex;align-items:center;gap:1.6cqw}\
.nwp-bank i{width:4.5cqw;height:4.5cqw;border-radius:50%;border:.7cqw solid #fff;border-right-color:transparent;transform:rotate(-30deg)}\
.nwp-chip{position:absolute;left:6cqw;top:17cqw;width:11cqw;height:8.4cqw;border-radius:1.6cqw;background:linear-gradient(135deg,#f6e3a1,#c9a24c);box-shadow:inset 0 0 0 .3cqw rgba(0,0,0,.15)}\
.nwp-chip:before{content:"";position:absolute;inset:1.6cqw 3.6cqw;border:.3cqw solid rgba(0,0,0,.25);border-radius:.8cqw}\
.nwp-nfc{position:absolute;left:19.5cqw;top:18cqw;width:5cqw;height:6cqw;opacity:.85}\
.nwp-no{position:absolute;left:6cqw;right:6cqw;top:32cqw;font:600 6.1cqw/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;display:flex;gap:3.2cqw;white-space:nowrap;text-shadow:0 .4cqw 1cqw rgba(0,0,0,.25)}\
.nwp-no span{display:inline-block}\
.nwp-no .nw{animation:nwpPop .35s cubic-bezier(.2,1.6,.4,1)}\
@keyframes nwpPop{0%{transform:translateY(-60%) scale(.6);opacity:0}100%{transform:none;opacity:1}}\
.nwp-lb{position:absolute;bottom:6cqw;font-size:2.4cqw;letter-spacing:.12em;opacity:.7}\
.nwp-lb b{display:block;margin-top:1cqw;font-size:4cqw;letter-spacing:.04em;opacity:1;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:46cqw;text-transform:uppercase}\
.nwp-lb.h{left:6cqw}.nwp-lb.e{left:56cqw}\
.nwp-brand{position:absolute;right:6cqw;bottom:5.5cqw;font:900 italic 6.4cqw/1 inherit;font-family:inherit;letter-spacing:-.02em;transition:opacity .3s}\
.nwp-mc{position:absolute;right:6cqw;bottom:5.5cqw;width:13cqw;height:8cqw;display:none}\
.nwp-mc:before,.nwp-mc:after{content:"";position:absolute;top:0;width:8cqw;height:8cqw;border-radius:50%}\
.nwp-mc:before{left:0;background:#eb001b}.nwp-mc:after{right:0;background:#f79e1b;mix-blend-mode:screen;opacity:.9}\
.nwp[data-brand=mc] .nwp-mc{display:block}.nwp[data-brand=mc] .nwp-brand,.nwp:not([data-brand]) .nwp-brand{opacity:0}\
.nwp-strip{position:absolute;left:0;right:0;top:9cqw;height:11cqw;background:#0b0f19}\
.nwp-sig{position:absolute;left:6cqw;right:6cqw;top:27cqw;height:10cqw;border-radius:1.2cqw;background:repeating-linear-gradient(-45deg,#fff 0 1.2cqw,#eef2f8 1.2cqw 2.4cqw);display:flex;align-items:center;justify-content:flex-end;padding-right:3cqw;color:#0c1424;font:700 5cqw/1 ui-monospace,Menlo,monospace;letter-spacing:.15em}\
.nwp-sig small{margin-right:auto;padding-left:3cqw;font:600 2.6cqw/1 inherit;font-family:Inter,sans-serif;letter-spacing:.1em;color:#5b6475}\
.nwp-bkt{position:absolute;left:6cqw;right:6cqw;bottom:6cqw;font-size:2.5cqw;opacity:.65;line-height:1.4}\
.nwp-form{display:grid;gap:10px;transition:opacity .4s,transform .4s}\
.nwp-fl{display:grid;gap:5px;font-size:12px;font-weight:600;color:#5b6475}\
.nwp-in{position:relative}\
.nwp input{width:100%;height:46px;border-radius:13px;border:1.5px solid #dde3ee;background:#fff;padding:0 14px;font:600 16px/1 inherit;font-family:inherit;color:#0c1424;outline:0;transition:border-color .2s,box-shadow .2s}\
.nwp input::placeholder{color:#a6afc0;font-weight:500}\
.nwp input:focus,.nwp input.fx{border-color:var(--a);box-shadow:0 0 0 4px rgba(47,140,255,.15)}\
.nwp input.bad{border-color:#ef4444;animation:nwpSk .4s}\
@keyframes nwpSk{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}\
.nwp-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}\
.nwp-sum{display:flex;justify-content:space-between;align-items:center;font-size:13.5px;color:#5b6475;padding:4px 2px}\
.nwp-sum b{color:#0c1424;font-size:18px}\
.nwp-btn{height:52px;border:0;border-radius:15px;background:linear-gradient(90deg,#1d5bd8,#2f8cff 60%,#36c6f1);color:#fff;font:800 16.5px/1 inherit;font-family:inherit;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 10px 26px rgba(47,140,255,.35);transition:transform .15s}\
.nwp-btn:active,.nwp-btn.pr{transform:scale(.97)}\
.nwp-btn svg{width:18px;height:18px}\
.nwp-safe{font-size:11.5px;color:#8a93a5;text-align:center;display:flex;gap:6px;justify-content:center;align-items:center}\
.nwp-safe svg{width:13px;height:13px}\
.nwp-ov{position:absolute;left:0;right:0;bottom:0;top:48%;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:24px;gap:10px;opacity:0;pointer-events:none;transition:opacity .4s;text-align:center}\
.nwp-sp{width:38px;height:38px;border-radius:50%;border:3.5px solid #dbe4f5;border-top-color:var(--a);animation:nwpR .8s linear infinite}\
@keyframes nwpR{to{transform:rotate(360deg)}}\
.nwp-ok{width:56px;height:56px;border-radius:50%;background:#16a34a;display:none;place-items:center;box-shadow:0 0 0 8px rgba(22,163,74,.15)}\
.nwp-ok svg{width:30px;height:30px;stroke:#fff;stroke-width:3;fill:none;stroke-dasharray:30;stroke-dashoffset:30}\
.nwp-ovt{font-weight:800;font-size:17px}\
.nwp-ovs{font-size:13px;color:#5b6475}\
.nwp-again{border:0;background:#e8eefb;color:#1d4fd8;font:700 13px/1 inherit;font-family:inherit;padding:10px 16px;border-radius:999px;cursor:pointer;display:none;margin-top:4px}\
.nwp[data-st=auth] .nwp-form,.nwp[data-st=ok] .nwp-form{opacity:0;transform:translateY(20px);pointer-events:none}\
.nwp[data-st=auth] .nwp-stage,.nwp[data-st=ok] .nwp-stage{transform:translateY(14%) scale(.92)}\
.nwp[data-st=auth] .nwp-f{animation:nwpGl 1.2s ease-in-out infinite}\
@keyframes nwpGl{50%{box-shadow:0 18px 60px rgba(47,140,255,.7),inset 0 1px 0 rgba(255,255,255,.25)}}\
.nwp[data-st=auth] .nwp-ov,.nwp[data-st=ok] .nwp-ov{opacity:1;pointer-events:auto}\
.nwp[data-st=auth] .nwp-ov{top:auto;bottom:22%}\
.nwp[data-st=ok] .nwp-ov{top:auto;bottom:10%}\
.nwp[data-st=ok] .nwp-sp{display:none}\
.nwp[data-st=ok] .nwp-ok{display:grid;animation:nwpPop .5s cubic-bezier(.2,1.6,.4,1)}\
.nwp[data-st=ok] .nwp-ok svg{transition:stroke-dashoffset .5s .25s;stroke-dashoffset:0}\
.nwp[data-st=ok] .nwp-f{box-shadow:0 0 0 3px #22c55e,0 18px 60px rgba(34,197,94,.55)}\
.nwp[data-st=ok] .nwp-again{display:inline-block}\
.nwp[data-st=ok] .nwp-stage{transform:translateY(4%) scale(.84)}\
.nwp-cur{position:absolute;left:0;top:0;width:22px;height:22px;z-index:5;pointer-events:none;opacity:0;transition:transform .7s cubic-bezier(.4,0,.2,1),opacity .3s;filter:drop-shadow(0 2px 4px rgba(0,0,0,.35))}\
.nwp-cur.on{opacity:1}\
@media (prefers-reduced-motion:reduce){.nwp *{animation:none!important;transition:none!important}}';

  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  var LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>';
  var NFC = '<svg class="nwp-nfc" viewBox="0 0 20 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M5 8c1.5 2.5 1.5 5.5 0 8"/><path d="M9.5 5c2.8 4.3 2.8 9.7 0 14"/><path d="M14 2c4 6 4 14 0 20"/></svg>';
  var money = function (n) { return Math.round(n).toLocaleString('ru-RU').replace(/,/g, ' ') + ' ₸'; };

  function mount(root, o) {
    o = o || {};
    if (!document.getElementById('nwp-css')) { var st = h('style'); st.id = 'nwp-css'; st.textContent = CSS; document.head.appendChild(st); }
    var L = TX[o.lang] ? o.lang : 'kz', amount = o.amount || 8100, timers = [];
    var w = h('div', 'nwp'); w.dataset.st = 'form';
    w.innerHTML =
      '<div class="nwp-top"><span><b class="nwp-ttl"></b></span><button type="button" class="nwp-demo"></button></div>' +
      '<div class="nwp-stage"><div class="nwp-card">' +
      '<div class="nwp-f"><div class="nwp-bank"><i></i>newwave pay</div><div class="nwp-chip"></div>' + NFC +
      '<div class="nwp-no"></div><div class="nwp-lb h"><span class="t-h"></span><b class="v-h">—</b></div><div class="nwp-lb e"><span class="t-e"></span><b class="v-e">MM/YY</b></div>' +
      '<div class="nwp-brand">VISA</div><div class="nwp-mc"></div></div>' +
      '<div class="nwp-bk"><div class="nwp-strip"></div><div class="nwp-sig"><small>CVC</small><span class="v-c">•••</span></div><div class="nwp-bkt">newwave pay · demo card</div></div>' +
      '</div></div>' +
      '<div class="nwp-form">' +
      '<label class="nwp-fl"><span class="t-name"></span><input class="i-name" autocomplete="off" placeholder="DASTAN M." maxlength="24"></label>' +
      '<label class="nwp-fl"><span class="t-num"></span><input class="i-num" inputmode="numeric" autocomplete="off" placeholder="0000 0000 0000 0000" maxlength="19"></label>' +
      '<div class="nwp-row"><label class="nwp-fl"><span class="t-exp"></span><input class="i-exp" inputmode="numeric" autocomplete="off" placeholder="MM/YY" maxlength="5"></label>' +
      '<label class="nwp-fl"><span class="t-cvc"></span><input class="i-cvc" inputmode="numeric" autocomplete="off" placeholder="•••" maxlength="3"></label></div>' +
      '<div class="nwp-sum"><span class="t-total"></span><b class="v-sum"></b></div>' +
      '<button type="button" class="nwp-btn">' + LOCK + '<span class="t-pay"></span></button>' +
      '<div class="nwp-safe">' + LOCK + '<span class="t-safe"></span></div></div>' +
      '<div class="nwp-ov"><div class="nwp-sp"></div><div class="nwp-ok"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><div class="nwp-ovt"></div><div class="nwp-ovs"></div><button type="button" class="nwp-again"></button></div>' +
      '<svg class="nwp-cur" viewBox="0 0 24 24"><path d="M5 3l14 8.5-6.2 1.3L9.6 19 5 3z" fill="#fff" stroke="#0c1424" stroke-width="1.5" stroke-linejoin="round"/></svg>';
    root.innerHTML = ''; root.appendChild(w);
    var q = function (s) { return w.querySelector(s); };
    var iN = q('.i-name'), iNo = q('.i-num'), iE = q('.i-exp'), iC = q('.i-cvc'), btn = q('.nwp-btn'), cur = q('.nwp-cur');
    var prevDigits = 0;

    function text() {
      var t = TX[L];
      q('.nwp-ttl').textContent = o.title || 'Checkout';
      q('.nwp-demo').textContent = t.demo;
      q('.t-name').textContent = t.name; q('.t-num').textContent = t.num; q('.t-exp').textContent = t.exp; q('.t-cvc').textContent = t.cvc;
      q('.t-total').textContent = t.total; q('.v-sum').textContent = money(amount);
      q('.t-pay').textContent = t.pay + ' ' + money(amount);
      q('.t-safe').textContent = t.safe; q('.t-h').textContent = t.holder; q('.t-e').textContent = t.valid;
      q('.nwp-again').textContent = t.again;
      if (w.dataset.st === 'auth') q('.nwp-ovt').textContent = t.auth;
      if (w.dataset.st === 'ok') { q('.nwp-ovt').textContent = t.ok + ' · ' + money(amount); q('.nwp-ovs').textContent = t.okSub; }
    }
    function renderNo() {
      var d = iNo.value.replace(/\D/g, '').slice(0, 16), html = '';
      for (var g = 0; g < 4; g++) {
        html += '<span>';
        for (var i = 0; i < 4; i++) { var k = g * 4 + i; html += k < d.length ? '<span' + (k === d.length - 1 && d.length > prevDigits ? ' class="nw"' : '') + '>' + d[k] + '</span>' : '<span>•</span>'; }
        html += '</span>';
      }
      q('.nwp-no').innerHTML = html; prevDigits = d.length;
      if (/^4/.test(d)) w.dataset.brand = 'visa'; else if (/^(5[1-5]|2[2-7])/.test(d)) w.dataset.brand = 'mc'; else delete w.dataset.brand;
    }
    function fmtNo() { var d = iNo.value.replace(/\D/g, '').slice(0, 16); iNo.value = d.replace(/(\d{4})(?=\d)/g, '$1 '); renderNo(); }
    function fmtExp() { var d = iE.value.replace(/\D/g, '').slice(0, 4); iE.value = d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d; q('.v-e').textContent = iE.value || 'MM/YY'; }
    function fmtName() { q('.v-h').textContent = iN.value.trim() || '—'; }
    function fmtC() { iC.value = iC.value.replace(/\D/g, '').slice(0, 3); q('.v-c').textContent = (iC.value + '•••').slice(0, 3); }
    iN.addEventListener('input', fmtName); iNo.addEventListener('input', fmtNo); iE.addEventListener('input', fmtExp); iC.addEventListener('input', fmtC);
    iC.addEventListener('focus', function () { w.classList.add('flip'); });
    iC.addEventListener('blur', function () { w.classList.remove('flip'); });
    [iN, iNo, iE, iC].forEach(function (i) { i.addEventListener('input', function () { i.classList.remove('bad'); }); });

    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function pay() {
      if (w.dataset.st !== 'form') return;
      var bad = [];
      if (!iN.value.trim()) bad.push(iN);
      if (iNo.value.replace(/\D/g, '').length < 16) bad.push(iNo);
      if (!/^(0[1-9]|1[0-2])\/\d\d$/.test(iE.value)) bad.push(iE);
      if (iC.value.length < 3) bad.push(iC);
      if (bad.length) { bad.forEach(function (i) { i.classList.remove('bad'); void i.offsetWidth; i.classList.add('bad'); }); return; }
      w.classList.remove('flip');
      w.dataset.st = 'auth'; text();
      later(function () {
        w.dataset.st = 'ok'; text();
        if (o.onPaid) o.onPaid({ amount: amount, last4: iNo.value.slice(-4) });
        if (o.autoReset) later(reset, o.autoReset);
      }, 1900);
    }
    btn.addEventListener('click', pay);
    q('.nwp-again').addEventListener('click', function () { reset(); });

    function reset() {
      timers.forEach(clearTimeout); timers = [];
      w.dataset.st = 'form'; w.classList.remove('flip');
      [iN, iNo, iE, iC].forEach(function (i) { i.value = ''; i.classList.remove('fx', 'bad'); });
      prevDigits = 0; fmtName(); renderNo(); fmtExp(); fmtC(); cur.classList.remove('on'); text();
    }
    // курсорды элементке жылжыту
    function point(el) {
      var a = w.getBoundingClientRect(), b = el.getBoundingClientRect();
      cur.classList.add('on');
      cur.style.transform = 'translate(' + (b.left - a.left + b.width * .72) + 'px,' + (b.top - a.top + b.height * .55) + 'px)';
    }
    function typeInto(inp, str, step, done, fmt) {
      var i = 0; inp.classList.add('fx'); if (inp === iC) w.classList.add('flip');
      (function tick() {
        if (i >= str.length) { inp.classList.remove('fx'); if (inp === iC) later(function () { w.classList.remove('flip'); }, 500); if (done) later(done, 260); return; }
        inp.value += str[i++]; fmt(); later(tick, str[i - 1] === ' ' ? 0 : step);
      })();
    }
    function demo(opt) {
      opt = opt || {};
      reset();
      var sp = opt.speed || 1, s = function (ms) { return ms / sp; };
      later(function () { point(iN); }, s(150));
      later(function () {
        typeInto(iN, 'DASTAN M.', s(70), function () {
          point(iNo);
          later(function () {
            typeInto(iNo, '4400 4301 2345 6789', s(80), function () {
              point(iE);
              later(function () {
                typeInto(iE, '12/28', s(110), function () {
                  point(iC);
                  later(function () {
                    typeInto(iC, '123', s(170), function () {
                      later(function () { point(btn); later(function () { btn.classList.add('pr'); later(function () { btn.classList.remove('pr'); cur.classList.remove('on'); pay(); }, 160); }, s(750)); }, s(500));
                    }, fmtC);
                  }, s(650));
                }, fmtExp);
              }, s(650));
            }, fmtNo);
          }, s(650));
        }, fmtName);
      }, s(800));
    }
    q('.nwp-demo').addEventListener('click', function () { demo(); });

    reset();
    return {
      el: w, demo: demo, reset: reset, pay: pay,
      setLang: function (l) { L = TX[l] ? l : 'kz'; text(); },
      setAmount: function (n) { amount = n; text(); }
    };
  }
  window.NWPay = { mount: mount };
})();
