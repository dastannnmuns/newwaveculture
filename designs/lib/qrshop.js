/* QR · qazaq republic — concept shop (newwave). No WebGL: CSS 3D only, fast on phones. */
(()=>{'use strict';
const P=[{"id": 1, "n": "футболка jaqsy künder", "cat": "футболка", "img": "tee-kunder", "p": 11690, "o": 12990, "nw": 1}, {"id": 2, "n": "рубашка qrc basic", "cat": "рубашка", "img": "shirt-qrc", "p": 13290, "o": 18990, "nw": 1}, {"id": 3, "n": "свитшот qrc", "cat": "свитшот", "img": "sweat-qrc", "p": 16090, "o": 22990, "nw": 1}, {"id": 4, "n": "худи bornqazaq", "cat": "худи", "img": "hoodie-bornqazaq", "p": 21590, "o": 26990, "nw": 1}, {"id": 5, "n": "бомбер qr", "cat": "верх", "img": "bomber", "p": 44990, "o": 49990, "nw": 1}, {"id": 6, "n": "джинсы baggy", "cat": "низ", "img": "jeans", "p": 23990, "o": 29990, "nw": 0, "sz": ["28", "30", "32", "34"]}, {"id": 7, "n": "футболка düisenbi", "cat": "футболка", "img": "tee-duisenbi", "p": 10790, "o": 11990, "nw": 1}, {"id": 8, "n": "кепка qr", "cat": "головной убор", "img": "cap-qr", "p": 10790, "o": 11990, "nw": 1, "sz": ["one size"]}, {"id": 9, "n": "шоппер sömke", "cat": "сумка", "img": "tote-somke", "p": 8990, "o": 9990, "nw": 0, "sz": ["one size"]}, {"id": 101, "n": "шапка basic т. зелёная", "cat": "головной убор", "img": "all/01", "p": 6390, "o": 7990, "nw": 1, "sz": ["one size"]}, {"id": 102, "n": "куртка puffer морской синий", "cat": "верх", "img": "all/02", "p": 39990, "o": 49990, "nw": 1}, {"id": 103, "n": "худи kunder серый меланж", "cat": "худи", "img": "all/03", "p": 24290, "o": 26990, "nw": 1}, {"id": 104, "n": "шапка striped т. синяя-т. зелёная", "cat": "головной убор", "img": "all/04", "p": 8090, "o": 8990, "nw": 1, "sz": ["one size"]}, {"id": 105, "n": "шапка basic небесно голубая", "cat": "головной убор", "img": "all/05", "p": 6390, "o": 7990, "nw": 1, "sz": ["one size"]}, {"id": 106, "n": "куртка long серая", "cat": "верх", "img": "all/06", "p": 53990, "o": 59990, "nw": 1}, {"id": 107, "n": "брюки jogger basic qrc темно-зелёные", "cat": "низ", "img": "all/07", "p": 19190, "o": 23990, "nw": 1}, {"id": 108, "n": "куртка puffer черная", "cat": "верх", "img": "all/08", "p": 44990, "o": 49990, "nw": 1}, {"id": 109, "n": "кепка denim синяя", "cat": "головной убор", "img": "all/09", "p": 10790, "o": 11990, "nw": 1, "sz": ["one size"]}, {"id": 110, "n": "футболка sandwich белая", "cat": "футболка", "img": "all/10", "p": 8390, "o": 13990, "nw": 1}, {"id": 111, "n": "сумка messenger чёрная", "cat": "сумка", "img": "all/11", "p": 11990, "o": 14990, "nw": 1, "sz": ["one size"]}, {"id": 112, "n": "кепка basic синяя", "cat": "головной убор", "img": "all/12", "p": 8090, "o": 8990, "nw": 1, "sz": ["one size"]}, {"id": 113, "n": "футболка polo qrc темно-синяя", "cat": "футболка", "img": "all/13", "p": 9790, "o": 13990, "nw": 1}, {"id": 114, "n": "брюки jogger basic qrc чёрные", "cat": "низ", "img": "all/14", "p": 23990, "o": 23990, "nw": 1}, {"id": 115, "n": "жилетка terry bear темно-синяя", "cat": "дети", "img": "all/15", "p": 17090, "o": 18990, "nw": 1}, {"id": 116, "n": "брюки jogger basic qrc темно-синие", "cat": "низ", "img": "all/16", "p": 19190, "o": 23990, "nw": 1}, {"id": 117, "n": "брюки jogger basic qrc серый меланж", "cat": "низ", "img": "all/17", "p": 23990, "o": 23990, "nw": 1}, {"id": 118, "n": "рубашка qrc basic голубая", "cat": "рубашка", "img": "all/18", "p": 13290, "o": 18990, "nw": 1}, {"id": 119, "n": "рубашка qrc basic морской синий", "cat": "рубашка", "img": "all/19", "p": 13290, "o": 18990, "nw": 1}, {"id": 120, "n": "свитшот polo basic qrd темно-синий", "cat": "свитшот", "img": "all/20", "p": 16090, "o": 22990, "nw": 1}, {"id": 121, "n": "свитшот polo basic qrd серый меланж", "cat": "свитшот", "img": "all/21", "p": 18390, "o": 22990, "nw": 1}, {"id": 122, "n": "свитшот polo basic qrd бордовый", "cat": "свитшот", "img": "all/22", "p": 20690, "o": 22990, "nw": 1}, {"id": 123, "n": "худи basic qrd жёлтый", "cat": "худи", "img": "all/23", "p": 20690, "o": 22990, "nw": 1}, {"id": 124, "n": "худи basic qrd темно зелёный", "cat": "худи", "img": "all/24", "p": 20690, "o": 22990, "nw": 1}, {"id": 125, "n": "худи bear коричневый", "cat": "худи", "img": "all/25", "p": 22490, "o": 24990, "nw": 1}, {"id": 126, "n": "худи collective морской синий", "cat": "худи", "img": "all/26", "p": 21590, "o": 26990, "nw": 1}, {"id": 127, "n": "худи collective чёрный", "cat": "худи", "img": "all/27", "p": 13500, "o": 26990, "nw": 1}, {"id": 128, "n": "худи overfit basic qrc голубой", "cat": "худи", "img": "all/28", "p": 26090, "o": 28990, "nw": 1}, {"id": 129, "n": "худи overfit basic qrc темно-серый", "cat": "худи", "img": "all/29", "p": 26090, "o": 28990, "nw": 1}, {"id": 130, "n": "худи overfit basic qrc темно-зелёный", "cat": "худи", "img": "all/30", "p": 26090, "o": 28990, "nw": 1}, {"id": 131, "n": "худи overfit basic qrc темно-синий", "cat": "худи", "img": "all/31", "p": 26090, "o": 28990, "nw": 1}, {"id": 132, "n": "худи overfit buginemes темно-серый", "cat": "худи", "img": "all/32", "p": 22390, "o": 27990, "nw": 1}, {"id": 133, "n": "свитшот basic qrd темно-зелёный", "cat": "свитшот", "img": "all/33", "p": 17990, "o": 19990, "nw": 1}, {"id": 134, "n": "свитшот kunder серый меланж", "cat": "свитшот", "img": "all/34", "p": 16090, "o": 22990, "nw": 1}, {"id": 135, "n": "свитшот kunder жёлтый", "cat": "свитшот", "img": "all/35", "p": 18390, "o": 22990, "nw": 1}, {"id": 136, "n": "свитшот overfit basic qrm антрацит", "cat": "свитшот", "img": "all/36", "p": 13000, "o": 25990, "nw": 1}, {"id": 137, "n": "свитшот overfit basic qrm синий", "cat": "свитшот", "img": "all/37", "p": 18190, "o": 25990, "nw": 1}, {"id": 138, "n": "свитшот overfit basic qrc жёлтый", "cat": "свитшот", "img": "all/38", "p": 24290, "o": 26990, "nw": 1}, {"id": 139, "n": "свитшот overfit basic qrc темно-серый", "cat": "свитшот", "img": "all/39", "p": 18890, "o": 26990, "nw": 1}, {"id": 140, "n": "свитшот overfit basic qrc синий", "cat": "свитшот", "img": "all/40", "p": 24290, "o": 26990, "nw": 1}];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const IMG=p=>`img/qazaqrepublic/${p.img}.webp`;
const HD={101:'01',102:'02',103:'03',108:'08',109:'09',123:'23',124:'24',125:'25',130:'30',135:'35'};
const IMGL=p=>HD[p.id]?`img/qazaqrepublic/hd/${HD[p.id]}.webp`:IMG(p);
const byId=id=>P.find(p=>p.id===id);
const money=n=>Math.round(n).toLocaleString('ru-RU').replace(/\s/g,' ')+' ₸';
const off=p=>Math.round((1-p.p/p.o)*100);
const SZ=p=>p.sz||(p.cat==='низ'?['28','30','32','34']:['S','M','L','XL']);
const fine=matchMedia('(pointer:fine)').matches,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ── cart ── */
let cart=[];try{cart=JSON.parse(sessionStorage.getItem('qr-concept-cart')||'[]')}catch(e){}
const save=()=>{try{sessionStorage.setItem('qr-concept-cart',JSON.stringify(cart))}catch(e){}};
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),1800)}
function rCart(){$('#cartN').textContent=cart.length;const tot=cart.reduce((a,b)=>a+b.p,0);$('#tot').textContent=money(tot);
 $('#ls').innerHTML=cart.length?cart.map((c,i)=>`<div class="li"><div class="th"><img src="${c.img}" alt=""></div><div><b>${c.n}</b><small>${c.s}</small><small>${money(c.p)}</small></div><button type="button" data-rm="${i}">убрать</button></div>`).join(''):'<p class="em">Корзина пуста</p>'}
function add(it,silent){cart.push(it);save();rCart();const b=$('#cartBtn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');setTimeout(()=>b.classList.remove('bump'),300);if(!silent)toast('добавлено: '+it.n)}
const addP=(p,s)=>add({n:p.n,s:'размер '+s,p:p.p,img:IMG(p)});
const ov=$('#ov'),dr=$('#dr'),md=$('#md'),qv=$('#qv');
const closeAll=()=>{[ov,dr,md,qv].forEach(e=>e.classList.remove('on'));document.body.style.overflow=''};
const openDr=()=>{closeAll();ov.classList.add('on');dr.classList.add('on')};
$('#cartBtn').onclick=openDr;$('#drX').onclick=closeAll;ov.onclick=closeAll;addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
$('#ls').onclick=e=>{const b=e.target.closest('[data-rm]');if(b){cart.splice(+b.dataset.rm,1);save();rCart()}};
$('#pay').onclick=()=>{if(!cart.length){toast('корзина пуста');return}const s=cart.reduce((a,b)=>a+b.p,0);$('#mdSum').textContent=money(s);
 try{const q=qrcode(0,'M');q.addData('https://kaspi.kz/pay/qazaqrepublic-demo-'+Date.now());q.make();$('#qr').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){}
 md.classList.remove('paid');dr.classList.remove('on');ov.classList.add('on');md.classList.add('on')};
$('#paid').onclick=()=>{$('#ordN').textContent=Math.floor(100000+Math.random()*899999);md.classList.add('paid');cart=[];save();rCart()};
$('#mdX').onclick=closeAll;
rCart();

/* ── 3D tilt (mouse only, one rAF) ── */
let tEl=null,tEv=null,tRaf=0;
function tilt(){tRaf=0;if(!tEl)return;const r=tEl.getBoundingClientRect();const x=(tEv.clientX-r.left)/r.width,y=(tEv.clientY-r.top)/r.height;const m=+(tEl.dataset.max||10);
 tEl.style.setProperty('--ry',((x-.5)*m*2).toFixed(2)+'deg');tEl.style.setProperty('--rx',((.5-y)*m*1.6).toFixed(2)+'deg');tEl.style.setProperty('--gx',x*100+'%');tEl.style.setProperty('--gy',y*100+'%')}
if(fine&&!reduce){document.addEventListener('pointermove',e=>{const t=e.target.closest&&e.target.closest('.tl');if(t!==tEl){if(tEl){tEl.classList.remove('mv');tEl.style.setProperty('--rx','0deg');tEl.style.setProperty('--ry','0deg')}tEl=t;if(t)t.classList.add('mv')}tEv=e;if(t&&!tRaf)tRaf=requestAnimationFrame(tilt)},{passive:true})}

/* ── hero vitrine ── */
const HERO=[{id:102,x:0,y:10,w:47,z:-80,d:.15},{id:135,x:56,y:4,w:42,z:-50,d:.25},{id:103,x:25,y:17,w:50,z:40,d:.35},{id:101,x:6,y:63,w:22,z:90,d:.5},{id:109,x:70,y:64,w:25,z:70,d:.55}];
const TAGS=[{id:103,x:54,y:40,d:1},{id:102,x:4,y:22,d:1.15},{id:135,x:56,y:10,d:1.3},{id:101,x:6,y:86,d:1.45},{id:109,x:56,y:84,d:1.6}];
const L=$('#layers');
L.innerHTML=HERO.map(h=>{const p=byId(h.id);return `<div class="it" data-q="${p.id}" style="left:${h.x}%;top:${h.y}%;width:${h.w}%;transform:translateZ(${h.z}px);animation-delay:${h.d}s"><div class="fly" style="animation-delay:${-h.d*3}s"><img src="${IMGL(p)}" alt="${p.n}" ${h.id===103?'fetchpriority="high"':'loading="lazy"'} decoding="async"></div></div>`}).join('')+
 TAGS.map(t=>{const p=byId(t.id);return `<button class="tag" type="button" data-q="${p.id}" style="left:${t.x}%;top:${t.y}%;transform:translateZ(70px);animation-delay:${t.d}s"><i>+</i>${p.n.split(' ').slice(0,2).join(' ')} · ${money(p.p)}<s>${money(p.o)}</s></button>`}).join('');
const fl=document.createElement('style');fl.textContent='.fly{animation:fly 7s ease-in-out infinite}@keyframes fly{50%{transform:translateY(-14px) rotate(-1.2deg)}}@media (prefers-reduced-motion:reduce){.fly{animation:none}}';document.head.append(fl);
let hx=0,hy=0,hRaf=0;const scene=$('#scene');
const hApply=()=>{hRaf=0;L.style.transform=`rotateY(${hx*9}deg) rotateX(${-hy*6}deg)`};
if(!reduce){
 if(fine)$('.hero').addEventListener('pointermove',e=>{hx=e.clientX/innerWidth-.5;hy=e.clientY/innerHeight-.5;if(!hRaf)hRaf=requestAnimationFrame(hApply)},{passive:true});
 else addEventListener('deviceorientation',e=>{if(e.gamma==null)return;hx=Math.max(-.5,Math.min(.5,e.gamma/40));hy=Math.max(-.5,Math.min(.5,(e.beta-45)/50));if(!hRaf)hRaf=requestAnimationFrame(hApply)},{passive:true});
}

/* ── categories ── */
const CATS=[['худи','30','#e3e7df'],['свитшот','38','#f2e6c4'],['верх','08','#e2e5ea'],['футболка','10','#f1e1dc'],['низ','07','#e1e8df'],['головной убор','04','#e8e2ee']];
$('#catGrid').innerHTML=CATS.map(([c,im,bg])=>`<button class="ct tl" data-max="12" type="button" data-cat="${c}" style="--c:${bg}"><b>${c}</b><span>${P.filter(p=>p.cat===c).length} вещей</span><img src="img/qazaqrepublic/all/${im}.webp" alt="" loading="lazy" decoding="async"><span class="gl"></span></button>`).join('');
$('#catGrid').onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;setCat(b.dataset.cat);$('#shop').scrollIntoView({behavior:reduce?'auto':'smooth'})};
$$('[data-sale]').forEach(a=>a.addEventListener('click',()=>setCat('sale')));

/* ── product card ── */
const card=p=>`<article class="pc" data-q="${p.id}" id="p-${p.id}"><div class="ph tl" data-max="9"><div class="bd">${p.nw?'<span>новинка</span>':''}${off(p)>0?`<span class="s">−${off(p)}%</span>`:''}</div><img src="${IMG(p)}" alt="${p.n}" loading="lazy" decoding="async"><div class="q">${SZ(p).slice(0,4).map(s=>`<button type="button" data-add="${p.id}" data-s="${s}" aria-label="добавить размер ${s}">${s.replace('one size','в корзину')}</button>`).join('')}</div><span class="gl"></span></div><div class="nm">${p.n}</div><div class="pr"><b>${money(p.p)}</b>${p.o>p.p?`<s>${money(p.o)}</s>`:''}</div></article>`;
$('#rail').innerHTML=[4,103,102,128,1,108,135,6,125].map(id=>card(byId(id))).join('').replace(/id="p-\d+"/g,'');

/* ── shop ── */
const CL=['все',...new Set(P.map(p=>p.cat))];let cat='все',shown=12,sort='';
function setCat(c){cat=c;shown=12;rChips();rShop()}
function list(){let L=P.filter(p=>cat==='все'||(cat==='sale'?off(p)>=20:p.cat===cat));if(sort==='lo')L=[...L].sort((a,b)=>a.p-b.p);if(sort==='hi')L=[...L].sort((a,b)=>b.p-a.p);if(sort==='sale')L=[...L].sort((a,b)=>off(b)-off(a));return L}
function rChips(){$('#chips').innerHTML=[...CL,'sale'].map(c=>`<button type="button" data-c="${c}" aria-pressed="${c===cat}">${c==='sale'?'sale −20%+':c}<sup>${c==='все'?P.length:c==='sale'?P.filter(p=>off(p)>=20).length:P.filter(p=>p.cat===c).length}</sup></button>`).join('')}
function rShop(){const l=list();$('#grid').innerHTML=l.slice(0,shown).map(card).join('');const m=$('#more');m.hidden=l.length<=shown;m.textContent=`показать ещё · ${l.length-shown}`}
$('#chips').onclick=e=>{const b=e.target.closest('[data-c]');if(b)setCat(b.dataset.c)};
$('#sort').onchange=e=>{sort=e.target.value;rShop()};
$('#more').onclick=()=>{shown+=12;rShop()};
rChips();rShop();

/* ── click routing: quick add / quick view ── */
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a){e.stopPropagation();addP(byId(+a.dataset.add),a.dataset.s);return}
 const q=e.target.closest('[data-q]');if(q)openQV(byId(+q.dataset.q))});

/* ── quick view with drag-to-turn ── */
let qp=null,qs='',qry=0,qdrag=false,qlx=0;const ob=$('#ob');
function openQV(p){qp=p;qs=SZ(p)[1]||SZ(p)[0];$('#qvImg').src=IMGL(p);$('#qvImg').alt=p.n;$('#qvCat').textContent=p.cat+(p.nw?' · новинка':'');$('#qvN').textContent=p.n;
 $('#qvP').innerHTML=`<b>${money(p.p)}</b>${p.o>p.p?`<s>${money(p.o)}</s>`:''}`;rQS();qry=-18;ob.style.transform=`rotateY(${qry}deg)`;setTimeout(()=>{qry=0;ob.style.transform='rotateY(0deg)'},60);
 closeAll();ov.classList.add('on');qv.classList.add('on')}
function rQS(){$('#qvS').innerHTML=SZ(qp).map(s=>`<button type="button" data-qs="${s}" aria-pressed="${s===qs}">${s}</button>`).join('')}
$('#qvS').onclick=e=>{const b=e.target.closest('[data-qs]');if(b){qs=b.dataset.qs;rQS()}};
$('#qvAdd').onclick=()=>{addP(qp,qs);closeAll()};$('#qvX').onclick=closeAll;
const vw=$('#vw');
vw.addEventListener('pointerdown',e=>{qdrag=true;qlx=e.clientX;ob.classList.add('mv');vw.setPointerCapture(e.pointerId)});
vw.addEventListener('pointermove',e=>{if(!qdrag)return;qry=Math.max(-42,Math.min(42,qry+(e.clientX-qlx)*.35));qlx=e.clientX;ob.style.transform=`rotateY(${qry}deg) translateZ(${Math.abs(qry)*.6}px)`});
const qup=()=>{if(!qdrag)return;qdrag=false;ob.classList.remove('mv');qry=0;ob.style.transform='rotateY(0deg)'};vw.addEventListener('pointerup',qup);vw.addEventListener('pointercancel',qup);

/* ── atelier: embroidery preview (SVG satin stitch over real photo) ── */
const HC=[[124,'тёмно-зелёный','#24392c'],[123,'жёлтый','#e1b43c'],[125,'коричневый','#4a3328']];
const TC=[['#f3efe6','белая'],['#e1251b','красная'],['#d9a441','золото'],['#161616','чёрная'],['#9cc3e6','голубая']];
let h0=0,t0=0;
const shade=(hex,k)=>{const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));return '#'+((1<<24)+(f(r)<<16)+(f(g)<<8)+f(b)).toString(16).slice(1)};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function embSVG(uid){const t=($('#atx').value.trim()||'qazaq').toLowerCase();const c=TC[t0][0];const n=[...t].length;const fs=Math.min(96,470/(n*.6));
 return `<defs><pattern id="sat${uid}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(58)"><rect width="5" height="5" fill="${c}"/><rect width="1.6" height="5" fill="${shade(c,-.28)}" opacity=".55"/><rect x="2.6" width="1" height="5" fill="${shade(c,.45)}" opacity=".7"/></pattern>
 <filter id="em${uid}" x="-10%" y="-30%" width="120%" height="160%"><feDropShadow dx="0" dy="2.2" stdDeviation="1.4" flood-color="#000" flood-opacity=".45"/></filter></defs>
 <text x="364" y="572" text-anchor="middle" font-family="Onest,sans-serif" font-weight="900" font-size="${fs.toFixed(1)}" letter-spacing="-1" fill="url(#sat${uid})" stroke="${shade(c,-.35)}" stroke-width="2.4" stroke-dasharray="3 2" paint-order="stroke" filter="url(#em${uid})">${esc(t)}</text>`}
function rEmb(){$('#emb').innerHTML=embSVG('a');$('#emb2').innerHTML=embSVG('b');
 const lens=$('#lens'),lz=$('#lz');const W=lens.clientWidth;const w=W*4.2,h=w*918/729;lz.style.left=(W/2-w*.5)+'px';lz.style.top=(W/2-h*(560/918))+'px';
 const p=byId(HC[h0][0]);$('#aprice').textContent=money(p.p+5000)}
$('#hcol').innerHTML=HC.map(([id,n,c],i)=>`<button type="button" data-h="${i}" aria-pressed="${i===0}" style="--c:${c}"><i></i>${n}</button>`).join('');
$('#tcol').innerHTML=TC.map(([c,n],i)=>`<button type="button" data-t="${i}" aria-pressed="${i===0}" style="--c:${c}"><i></i>${n}</button>`).join('');
$('#hcol').onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;h0=+b.dataset.h;$$('#hcol button').forEach(x=>x.setAttribute('aria-pressed',x===b));const src=IMGL(byId(HC[h0][0]));const im=$('#himg');im.style.opacity=.3;const n=new Image();n.onload=()=>{im.src=src;$('#limg').src=src;im.style.opacity=1};n.src=src;rEmb()};
$('#tcol').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;t0=+b.dataset.t;$$('#tcol button').forEach(x=>x.setAttribute('aria-pressed',x===b));rEmb()};
$('#atx').addEventListener('input',rEmb);addEventListener('resize',rEmb);
$('#aadd').onclick=()=>{const p=byId(HC[h0][0]);const t=($('#atx').value.trim()||'qazaq').toLowerCase();add({n:`худи с вышивкой «${t}»`,s:`${HC[h0][1]} · нить ${TC[t0][1]}`,p:p.p+5000,img:IMGL(p)})};
document.fonts&&document.fonts.ready.then(rEmb);rEmb();

/* ── outfit builder ── */
const OF=[['top','верх',P.filter(p=>['худи','свитшот','верх','рубашка','футболка'].includes(p.cat))],['bot','низ',P.filter(p=>p.cat==='низ')],['hat','головной убор',P.filter(p=>p.cat==='головной убор')]];
const oi=[OF[0][2].findIndex(p=>p.id===103),0,0];
function rOF(changed){$('#ofRows').innerHTML=OF.map(([k,lab,l],i)=>{const p=l[oi[i]];return `<div class="row"><button type="button" data-of="${i}" data-d="-1" aria-label="предыдущий">‹</button><div><small>${lab}</small><span>${p.n}</span><b>${money(p.p)}</b></div><button type="button" data-of="${i}" data-d="1" aria-label="следующий">›</button></div>`}).join('');
 OF.forEach(([k,,l],i)=>{const el=$('#ofStage .'+k),im=el.querySelector('img'),p=l[oi[i]];const src=IMGL(p);if(im.getAttribute('src')===src)return;
  if(changed===i){el.classList.add('out');setTimeout(()=>{im.src=src;im.onload=()=>el.classList.remove('out')},220)}else im.src=src});
 const s=OF.reduce((a,[,,l],i)=>a+l[oi[i]].p,0);$('#ofSum').textContent=money(s*.9);$('#ofOld').textContent=money(s)}
$('#ofRows').onclick=e=>{const b=e.target.closest('[data-of]');if(!b)return;const i=+b.dataset.of,l=OF[i][2];oi[i]=(oi[i]+ +b.dataset.d+l.length)%l.length;rOF(i)};
$('#ofRnd').onclick=()=>{OF.forEach(([,,l],i)=>oi[i]=Math.floor(Math.random()*l.length));[0,1,2].forEach(i=>setTimeout(()=>rOF(i),i*120))};
$('#ofAdd').onclick=()=>{OF.forEach(([,,l],i)=>{const p=l[oi[i]];add({n:p.n,s:'образ −10% · размер '+(SZ(p)[1]||SZ(p)[0]),p:Math.round(p.p*.9),img:IMG(p)},true)});toast('образ добавлен в корзину')};
rOF();

/* ── lookbook ── */
const LK=[['street',4,'#d9d5cc','#121212'],['graphic',1,'#e6b545','#1d2a48'],['puffer',102,'#1d2a48','#ffffff'],['basic',118,'#ecebe7','#121212'],['collective',126,'#e1251b','#ffffff']];
const ORN='<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 180c-44 0-76-32-76-76 0-32 22-54 50-54 22 0 36 14 36 34 0 14-10 24-22 24-10 0-16-6-16-14M100 180c44 0 76-32 76-76 0-32-22-54-50-54-22 0-36 14-36 34 0 14 10 24 22 24 10 0 16-6 16-14"/></svg>';
$('#lbk').innerHTML=LK.map(([n,id,bg,ink],i)=>{const p=byId(id);return `<figure class="lk tl" data-max="8" data-q="${id}" style="--c:${bg};--ink:${ink}"><h3>${n}</h3><div class="mono">QR · lookbook 0${i+1}</div>${ORN}<img src="${IMGL(p)}" alt="${p.n}" loading="lazy" decoding="async">${off(p)>0?`<span class="st">−${off(p)}%</span>`:''}<span class="gl"></span></figure>`}).join('');

/* ── language ── */
$$('.lang button').forEach(b=>b.onclick=()=>{const kz=b.dataset.l==='kz';$$('.lang button').forEach(x=>x.setAttribute('aria-pressed',x===b));document.documentElement.lang=kz?'kk':'ru';
 $$('[data-kz]').forEach(el=>{if(!el.dataset.ru)el.dataset.ru=el.textContent;el.textContent=kz?el.dataset.kz:el.dataset.ru})});

/* ── reveal ── */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv').forEach(el=>io.observe(el));

/* ════ 10D motion: scroll-driven 3D, one rAF ════ */
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const prog=el=>{const r=el.getBoundingClientRect();return Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)))};
const inV=el=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
/* hero dolly */
const hw=$('.hwrap'),hl=$('.hl'),bgq=$('.hero .bgq'),hx2=$('#hx2'),orn=$('.hero .orn'),its=$$('#layers .it'),tags=$$('#layers .tag');
[...its,...tags].forEach(el=>el.addEventListener('animationend',e=>{if(e.target!==el)return;el.style.animation='none';el.style.opacity=el.style.opacity||1;kick()}));
its.forEach((el,i)=>{el.dataset.z=HERO[i].z;el.dataset.x=HERO[i].x+HERO[i].w/2-50;el.dataset.y=HERO[i].y-35});
function hFrame(){if(innerWidth<=900||reduce)return;const p=prog(hw);const e=ss(0,.75,p);
 hl.style.transform=`translate3d(0,${-e*140}px,0)`;hl.style.opacity=1-ss(0,.35,p);
 its.forEach(el=>{const z=+el.dataset.z,x=+el.dataset.x,y=+el.dataset.y;el.style.transform=`translate3d(${x*e*9}px,${y*e*5}px,${z+e*900}px)`;el.style.opacity=1-ss(.45,.8,p)});
 tags.forEach(t=>t.style.opacity=1-ss(0,.25,p));orn.style.transform=`scale(${1+e*1.4})`;orn.style.opacity=1-ss(.3,.7,p);
 bgq.style.transform=`translateY(-52%) scale(${1+e*.5})`;hx2.style.opacity=ss(.6,.9,p);hx2.style.transform=`scale(${.85+ss(.6,1,p)*.15})`;$('#hbar').style.width=p*100+'%'}
/* 360 ring */
const RIDS=[103,102,4,135,101,128,108,1,125,109,6,123];
const ringEl=$('#ringEl'),rsc=$('#rsc'),rw=$('#ring');let R=480,ra=0,rdrag=0,rvel=0,rlx=0,rsel=-1;
ringEl.innerHTML=RIDS.map((id,i)=>{const p=byId(id);return `<div class="ri" data-q="${id}" style="transform:rotateY(${i*30}deg) translateZ(var(--R))"><img src="${IMGL(p)}" alt="${p.n}" loading="lazy" decoding="async"></div>`}).join('');
rsc.insertAdjacentHTML('afterbegin','<div class="rfl"></div>');
function rSize(){const w=innerWidth,mob=w<760;R=Math.round(mob?w*.6:Math.min(w*.4,560));const cw=Math.round(mob?w*.36:Math.min(w*.26,260));rw.style.setProperty('--R',R+'px');rw.style.setProperty('--cw',cw+'px')}
rSize();addEventListener('resize',rSize);
const ris=$$('.ri');
function rFrame(){if(!inV(rw))return;const p=prog(rw);if(!rdrag){rvel*=.92;ra+=rvel}
 const ang=-p*360+ra;ringEl.style.transform=`translateZ(${-R}px) rotateX(-8deg) rotateY(${ang}deg)`;
 let idx=Math.round(-ang/30)%12;if(idx<0)idx+=12;
 if(idx!==rsel){rsel=idx;ris.forEach((r,i)=>r.classList.toggle('on',i===idx));const pr=byId(RIDS[idx]);$('#rcC').textContent=pr.cat;$('#rcN').textContent=pr.n;$('#rcP').innerHTML=`${money(pr.p)} <s style="opacity:.55">${money(pr.o)}</s>`;$('#rnum').textContent=String(idx+1).padStart(2,'0')+' / 12'}
 return Math.abs(rvel)>.01}
let rmv=0;rsc.addEventListener('click',e=>{if(rmv>6){e.stopPropagation();e.preventDefault()}},true);
rsc.addEventListener('pointerdown',e=>{rdrag=1;rmv=0;rlx=e.clientX;rvel=0;rsc.setPointerCapture(e.pointerId);rsc.style.cursor='grabbing'});
rsc.addEventListener('pointermove',e=>{if(!rdrag)return;const d=(e.clientX-rlx)*.25;rmv+=Math.abs(e.clientX-rlx);ra+=d;rvel=d;rlx=e.clientX;kick()});
const rup=()=>{rdrag=0;rsc.style.cursor=''};rsc.addEventListener('pointerup',rup);rsc.addEventListener('pointercancel',rup);
/* horizontal lookbook */
const lw=$('#look'),lt=$('#lbk');let lmax=0;
function lSize(){lmax=Math.max(0,lt.scrollWidth-innerWidth);lw.style.height=`calc(${innerHeight}px + ${lmax*1.15}px)`}
addEventListener('resize',lSize);addEventListener('load',lSize);lSize();
let lastY=scrollY,vel=0;
function lFrame(){if(!inV(lw))return;const p=prog(lw);lt.style.transform=`translate3d(${-p*lmax}px,0,0)`;$('#lbar').style.width=p*100+'%';
 const sk=Math.max(-8,Math.min(8,vel*.25));$$('.lst .lk').forEach(k=>k.style.setProperty('--ry',sk+'deg'))}
/* ticker reacts to scroll speed */
const tk=$('.tick div');const tkA=tk.getAnimations?tk.getAnimations()[0]:null;
/* loop */
let raf=0;function kick(){if(!raf)raf=requestAnimationFrame(frame)}
function frame(){raf=0;vel=scrollY-lastY;lastY=scrollY;hFrame();const more=rFrame();lFrame();
 if(tkA)tkA.playbackRate=1+Math.min(6,Math.abs(vel)*.12);
 if(more||Math.abs(vel)>.5)kick();else if(tkA)tkA.playbackRate=1}
if(!reduce){addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);kick()}else rFrame();
/* cursor + magnetic buttons */
if(fine&&!reduce){const cur=$('#cur'),cl=cur.querySelector('span');let cx=innerWidth/2,cy=innerHeight/2,tx=cx,ty=cy,craf=0;
 const cmove=()=>{cx+=(tx-cx)*.22;cy+=(ty-cy)*.22;cur.style.transform=`translate3d(${cx}px,${cy}px,0)`;craf=Math.abs(tx-cx)+Math.abs(ty-cy)>.3?requestAnimationFrame(cmove):0};
 document.addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;if(!craf)craf=requestAnimationFrame(cmove);
  const t=e.target.closest?e.target:null;const q=t&&t.closest('[data-q],#rsc,#vw'),l=t&&t.closest('a,button,select,input,label');
  if(q&&!l){cur.className='cur big';cl.textContent=q.id==='rsc'||q.id==='vw'?'тяни':'смотреть'}else if(l){cur.className='cur ln'}else cur.className='cur';
  const b=t&&t.closest('.btn');$$('.btn.mg').forEach(x=>{if(x!==b){x.classList.remove('mg');x.style.translate=''}});
  if(b){const r=b.getBoundingClientRect();b.classList.add('mg');b.style.translate=`${(e.clientX-r.left-r.width/2)*.25}px ${(e.clientY-r.top-r.height/2)*.35}px`}},{passive:true});
 document.addEventListener('pointerleave',()=>cur.style.opacity=0);document.addEventListener('pointerenter',()=>cur.style.opacity=1)}
window.__ready=true;
})();
