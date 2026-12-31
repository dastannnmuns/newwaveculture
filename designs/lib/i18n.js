/* newwave concept i18n: RU (source) → KZ / EN. Dictionary-based, translates text nodes,
   placeholders, aria-labels and titles, including content the page renders later. */
(()=>{'use strict';
const D=new Map(),RX=[],W=new Map();
const I={add:a=>a.forEach(t=>D.set(t[0],[t[1],t[2]])),rx:(re,kz,en)=>RX.push([re,kz,en]),w:a=>a.forEach(t=>W.set(t[0],[t[1],t[2]])),lang:'ru'};
window.I18N=I;
const LI={kz:0,en:1};
function tr(s,L){const k=LI[L];if(k==null)return s;const t=s.trim();if(!t||!/[а-яёәіңғүұқөһ]/i.test(t))return s;
 const pre=s.slice(0,s.indexOf(t[0])),post=s.slice(s.lastIndexOf(t[t.length-1])+1);
 let r=D.get(t);if(r)return pre+r[k]+post;
 for(const[re,a,b]of RX){const m=t.match(re);if(m)return pre+(k?b:a)(m,L)+post}
 const ws=t.split(/\s+/);if(ws.length>1&&ws.every(w=>w===ws[0])){const v=D.get(ws[0]);if(v)return pre+ws.map(()=>v[k]).join(' ')+post}
 for(const sep of [' · ',' + ',', ']){if(t.includes(sep)){const ps=t.split(sep);const out=ps.map(p=>tr(p,L));if(out.some((v,i)=>v!==ps[i]))return pre+out.join(sep)+post}}
 if(W.size){const tk=t.split(/(\s+)/);let ok=true;const o=tk.map(x=>{if(!/[а-яёәіңғүұқөһ]/i.test(x))return x;const v=W.get(x.toLowerCase());if(!v){ok=false;return x}return v[k]});if(ok)return pre+o.join('')+post}
 return s}
I.t=tr;
const orig=new WeakMap(),mine=new WeakMap();
const skip=n=>{const p=n.parentElement;return!p||p.closest('script,style,[data-noi18n],[data-h-kz],[data-h-en]')};
function doText(n){if(skip(n))return;const cur=n.nodeValue;if(mine.get(n)!==cur)orig.set(n,cur);const o=orig.get(n);const v=I.lang==='ru'?o:tr(o,I.lang);if(v!==cur){mine.set(n,v);n.nodeValue=v}else mine.set(n,cur)}
const AT=['placeholder','aria-label','title','alt'];
function doEl(e){for(const a of AT){if(!e.hasAttribute(a))continue;const k='i18n'+a.replace(/-./g,x=>x[1].toUpperCase());let o=e.dataset[k];const cur=e.getAttribute(a);
 if(o==null||(e.dataset[k+'Set']!==cur)){o=cur;e.dataset[k]=o}const v=I.lang==='ru'?o:tr(o,I.lang);e.dataset[k+'Set']=v;if(v!==cur)e.setAttribute(a,v)}}
function walk(root){if(root.nodeType===3){doText(root);return}if(root.nodeType!==1)return;if(root.closest&&root.closest('script,style'))return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())doText(n);
 if(root.matches&&root.matches('[placeholder],[aria-label],[title],[alt]'))doEl(root);root.querySelectorAll&&root.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(doEl)}
let T0=null;
function htm(){document.querySelectorAll('[data-h-kz],[data-h-en]').forEach(e=>{if(e.dataset.hRu==null)e.dataset.hRu=e.innerHTML;const v=I.lang==='ru'?e.dataset.hRu:(e.dataset['h'+(I.lang==='kz'?'Kz':'En')]||e.dataset.hRu);if(e.innerHTML!==v)e.innerHTML=v})}
function apply(){if(T0==null)T0=document.title;htm();document.title=I.lang==='ru'?T0:tr(T0,I.lang);document.documentElement.lang=I.lang==='kz'?'kk':I.lang;walk(document.body)}
const mo=new MutationObserver(ms=>{if(I.lang==='ru'){for(const m of ms)if(m.type==='characterData')orig.set(m.target,m.target.nodeValue);return}
 for(const m of ms){if(m.type==='characterData'){if(mine.get(m.target)!==m.target.nodeValue)doText(m.target)}else if(m.type==='attributes'){doEl(m.target)}else m.addedNodes.forEach(walk)}});
function pick(){try{const q=new URLSearchParams(location.search).get('lang');if(q&&/^(ru|kz|en)$/.test(q))return q;const s=localStorage.getItem('nw-lang');if(s)return s}catch(e){}
 const n=(navigator.languages||[navigator.language||'ru']).join(',').toLowerCase();return /(^|,)kk/.test(n)?'kz':/(^|,)(ru|uk|be)/.test(n)?'ru':'en'}
function set(L){I.lang=L;try{localStorage.setItem('nw-lang',L)}catch(e){}apply();ui&&ui.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L))}
I.set=set;
let ui=null;
function mount(){const st=document.createElement('style');st.textContent=`.nwl{position:fixed;right:10px;top:50%;transform:translateY(-50%);z-index:75;display:flex;flex-direction:column;gap:2px;padding:4px;border-radius:99px;background:rgba(20,20,20,.86);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 8px 24px rgba(0,0,0,.18);font:700 12px/1 system-ui,-apple-system,Segoe UI,sans-serif}
.nwl button{height:30px;min-width:34px;padding:0 6px;border-radius:99px;border:0;background:none;color:rgba(255,255,255,.7);cursor:pointer;font:inherit;letter-spacing:.04em}
.nwl button[aria-pressed=true]{background:#fff;color:#111}@media print{.nwl{display:none}}`;document.head.appendChild(st);
 ui=document.createElement('div');ui.className='nwl';ui.dataset.noi18n='';ui.setAttribute('role','group');ui.setAttribute('aria-label','Language');
 ui.innerHTML=[['ru','RU'],['kz','KZ'],['en','EN']].map(([l,n])=>`<button type="button" data-l="${l}" aria-pressed="false">${n}</button>`).join('');
 ui.onclick=e=>{const b=e.target.closest('[data-l]');if(b)set(b.dataset.l)};document.body.appendChild(ui)}
function start(){mount();mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});set(pick())}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();

/* shared vocabulary for all concept shops */
I.add([
['корзина','себет','cart'],['Корзина','Себет','Cart'],['в корзину','себетке','add to cart'],['+ в корзину','+ себетке','+ add to cart'],['добавить в корзину','себетке қосу','add to cart'],
['закрыть','жабу','close'],['Закрыть','Жабу','Close'],['итого','барлығы','total'],['Итого','Барлығы','Total'],['Корзина пуста','Себет бос','Your cart is empty'],['Корзина пуста.','Себет бос.','Your cart is empty.'],
['оплатить Kaspi QR','Kaspi QR арқылы төлеу','pay with Kaspi QR'],['Оплатить Kaspi QR','Kaspi QR арқылы төлеу','Pay with Kaspi QR'],['демо — деньги не списываются','демо — ақша алынбайды','demo — no money is charged'],['Демо — деньги не списываются','Демо — ақша алынбайды','Demo — no money is charged'],
['Наведите камеру в приложении Kaspi.kz','Kaspi.kz қосымшасында камераны бағыттаңыз','Point your camera in the Kaspi.kz app'],['Сумма:','Сома:','Amount:'],['я оплатил (демо)','төледім (демо)','I have paid (demo)'],['Я оплатил (демо)','Төледім (демо)','I have paid (demo)'],
['заказ принят','тапсырыс қабылданды','order received'],['Заказ принят','Тапсырыс қабылданды','Order received'],['Номер заказа #','Тапсырыс нөмірі #','Order number #'],['. Трек-номер пришлём в Telegram.','. Трек-нөмірді Telegram-ға жібереміз.','. We will send the tracking number to Telegram.'],['. Мы пришлём трек-номер в Telegram.','. Трек-нөмірді Telegram-ға жібереміз.','. We will send the tracking number to Telegram.'],
['готово','дайын','done'],['Готово','Дайын','Done'],['Оплата Kaspi','Kaspi төлемі','Kaspi payment'],['Просмотр товара','Тауарды қарау','Product view'],['Сортировка','Сұрыптау','Sort'],
['сначала дешевле','алдымен арзаны','price: low to high'],['сначала дороже','алдымен қымбаты','price: high to low'],['популярные','танымал','popular'],['показать ещё','тағы көрсету','show more'],
['тяните, чтобы повернуть','бұру үшін тартыңыз','drag to rotate'],['размер','өлшем','size'],['все','барлығы','all'],['Все','Барлығы','All'],['новинка','жаңа','new'],
['магазин','дүкен','shop'],['сервис','сервис','services'],['помощь','көмек','help'],['концепт','концепт','concept'],['доставка','жеткізу','delivery'],['возврат','қайтару','returns'],['размеры','өлшемдер','sizes'],
['Обсудить','Талқылау','Discuss'],['обсудить в Telegram','Telegram-да талқылау','discuss on Telegram'],['Обсудить проект','Жобаны талқылау','Discuss the project'],['алматы','алматы','almaty'],['Алматы','Алматы','Almaty'],
['худи','худи','hoodies'],['Худи','Худи','Hoodies'],['низ','шалбар','bottoms'],['верх','үсті','tops'],['Аксессуары','Аксессуарлар','Accessories'],['аксессуары','аксессуарлар','accessories'],['футболки','футболкалар','t-shirts'],['Футболки','Футболкалар','T-shirts'],
['куртки','күртелер','jackets'],['Кроссовки','Кроссовкалар','Sneakers'],['Брюки','Шалбарлар','Trousers'],['Верхняя одежда','Сырт киім','Outerwear'],['Каталог','Каталог','Catalog'],['Лукбук','Лукбук','Lookbook'],['Дроп','Дроп','Drop'],
['дней','күн','days'],['часов','сағат','hours'],['минут','минут','minutes'],['секунд','секунд','seconds'],['Старт продаж','Сатылым басталады','Sales start'],['Напомнить о старте','Басталғанда еске салу','Remind me'],
['Цвет 1','Түс 1','Colour 1'],['Цвет 2','Түс 2','Colour 2'],['Цвет 3','Түс 3','Colour 3'],['3D · крутите','3D · айналдырыңыз','3D · spin it'],['Смотреть вещи','Заттарды көру','See the pieces'],['Потяните ткань · скролл','Матаны тартыңыз · скролл','Pull the fabric · scroll'],
['Выберите размер на карточке товара.','Өлшемді тауар карточкасынан таңдаңыз.','Choose a size on the product card.'],['Админка: товары и остатки','Админка: тауарлар мен қалдықтар','Admin panel: products and stock'],['Оплата Kaspi QR / карта','Kaspi QR / карта арқылы төлем','Kaspi QR / card payment'],['Каталог, размеры, корзина','Каталог, өлшемдер, себет','Catalog, sizes, cart'],
['3D-вещи с вышивкой','Кестелі 3D-заттар','3D pieces with embroidery'],['3D-ткань с физикой','Физикасы бар 3D-мата','3D fabric with physics'],['Пятница · 20:00 · Алматы. Доставка по Казахстану, оплата Kaspi.','Жұма · 20:00 · Алматы. Қазақстан бойынша жеткізу, Kaspi төлемі.','Friday · 20:00 · Almaty. Delivery across Kazakhstan, Kaspi payment.'],
['Концепт newwave — не официальный сайт','newwave концепті — ресми сайт емес','A newwave concept — not the official site'],['убрать','алып тастау','remove'],['один размер','бір өлшем','one size'],['выберите размер','өлшемді таңдаңыз','choose a size'],['корзина пуста','себет бос','cart is empty'],
['демо','демо','demo'],['ru','ru','ru']]);
I.rx(/^добавлено: (.+)$/,m=>'қосылды: '+tr(m[1],'kz'),m=>'added: '+tr(m[1],'en'));
I.rx(/^размер (.+)$/,m=>'өлшем '+m[1],m=>'size '+m[1]);
I.rx(/^Добавить: (.+)$/,m=>'Қосу: '+m[1],m=>'Add: '+m[1]);
})();
