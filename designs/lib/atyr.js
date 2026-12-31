/* ATYR — demo perfume concept (newwave). SVG bottles, CSS transforms, one rAF loop. */
(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=n=>Math.round(n).toLocaleString('ru-RU').replace(/\s/g,' ')+' ₸';
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const fine=matchMedia('(pointer:fine)').matches,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const S=[
 {k:'dala',n:'Dala',pl:'степь',c1:'#6f5a1f',c2:'#d9ae55',bg:'#2a2216',x:.62,y:.58,t:'полынь, бергамот',h:'кожа, шалфей',b:'амбра, ветивер',d:'Степь после дождя: полынь, тёплая кожа и ветер.',cap:'g'},
 {k:'alatau',n:'Alatau',pl:'горы',c1:'#5f8fa8',c2:'#dcecf2',bg:'#16222a',x:.14,y:.2,t:'снег, мята',h:'кедр, можжевельник',b:'белый мускус',d:'Утро в горах над Алматы: снег, хвоя и чистый воздух.',cap:'s'},
 {k:'tun',n:'Tún',pl:'ночь',c1:'#3b1530',c2:'#a2507a',bg:'#1a0f18',x:.88,y:.86,t:'слива, розовый перец',h:'уд, роза',b:'ваниль, табак',d:'Ночной город: уд, тёмная роза и тёплая ваниль.',cap:'b'},
 {k:'alma',n:'Alma',pl:'сад',c1:'#b2333f',c2:'#f2a39c',bg:'#2b1416',x:.3,y:.32,t:'зелёное яблоко, груша',h:'жасмин, пион',b:'мускус, кедр',d:'Алматинский апорт и белые цветы. Лёгкий, на каждый день.',cap:'g'},
 {k:'shai',n:'Shai',pl:'дастархан',c1:'#8e4a12',c2:'#eab06a',bg:'#24170c',x:.76,y:.46,t:'бергамот, кардамон',h:'чёрный чай, инжир',b:'мёд, бобы тонка',d:'Чай с молоком в дастархане: специи, мёд и тепло.',cap:'g'},
 {k:'qum',n:'Qum',pl:'пески',c1:'#a88a5c',c2:'#f3e5c9',bg:'#26211a',x:.48,y:.3,t:'мандарин, розовый перец',h:'ирис, кашемир',b:'сандал, мускус',d:'Пески Алтын-Эмеля: сандал и мягкий кашемир.',cap:'s'}];
const VOL=[[30,24990],[50,34990],[100,49990]];
const byK=k=>S.find(s=>s.k===k);
let uid=0;
const CAP={g:['#7a5a28','#f1d9a0','#a8823f','#ecd39c','#6e5024'],s:['#6d7176','#f2f4f6','#9aa0a6','#e6e9ec','#5d6166'],b:['#0c0c0c','#4a4a4a','#141414','#3a3a3a','#080808']};
function bottle(s,o={}){const u='b'+(uid++),cp=CAP[s.cap],eng=o.eng||'',ff=o.font||"'Cormorant Garamond'";
 const fst=o.fst||'italic',fz=o.fz||17,ls=o.ls||0;
 return`<svg viewBox="0 0 200 300" aria-hidden="true"><defs>
<linearGradient id="${u}g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".14" stop-color="#fff" stop-opacity=".14"/><stop offset=".5" stop-color="#fff" stop-opacity=".04"/><stop offset=".86" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></linearGradient>
<linearGradient id="${u}l" x1="0" y1="0" x2="0" y2="1"><stop class="lq lq2" offset="0" stop-color="${s.c2}"/><stop class="lq lq1" offset="1" stop-color="${s.c1}"/></linearGradient>
<linearGradient id="${u}s" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".25" stop-color="#000" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
<linearGradient id="${u}c" x1="0" x2="1">${cp.map((c,i)=>`<stop offset="${i/4}" stop-color="${c}"/>`).join('')}</linearGradient>
<radialGradient id="${u}r" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="100" cy="292" rx="92" ry="9" fill="url(#${u}r)"/>
<rect x="38" y="122" width="124" height="158" rx="14" fill="url(#${u}l)"/>
<rect x="38" y="122" width="124" height="158" rx="14" fill="url(#${u}s)"/>
<ellipse cx="100" cy="124" rx="60" ry="4" fill="#fff" opacity=".28"/>
<rect x="28" y="96" width="144" height="192" rx="22" fill="url(#${u}g)" stroke="#fff" stroke-opacity=".45" stroke-width="1.2"/>
<rect x="30" y="262" width="140" height="24" rx="12" fill="#fff" opacity=".14"/>
<rect x="44" y="106" width="9" height="160" rx="4.5" fill="#fff" opacity=".42"/>
<rect x="58" y="106" width="3" height="150" rx="1.5" fill="#fff" opacity=".25"/>
<rect x="156" y="110" width="4" height="150" rx="2" fill="#fff" opacity=".22"/>
<rect x="84" y="76" width="32" height="24" fill="url(#${u}c)"/>
<rect x="60" y="8" width="80" height="72" rx="5" fill="url(#${u}c)"/>
<rect x="60" y="8" width="80" height="6" rx="3" fill="#fff" opacity=".35"/>
<rect x="60" y="72" width="80" height="8" fill="#000" opacity=".18"/>
<rect x="68" y="164" width="64" height="66" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".55" stroke-width=".7"/>
<text x="100" y="186" text-anchor="middle" font-family="'Cormorant Garamond',serif" font-size="11" letter-spacing="4.5" fill="#fff">ATYR</text>
<line x1="86" y1="194" x2="114" y2="194" stroke="#fff" stroke-opacity=".6" stroke-width=".6"/>
<text x="100" y="214" text-anchor="middle" font-family="'Cormorant Garamond',serif" font-style="italic" font-size="17" fill="#fff">${esc(s.n)}</text>
<text x="100" y="225" text-anchor="middle" font-family="Manrope,sans-serif" font-size="4.6" letter-spacing="1.6" fill="#fff" opacity=".8">EAU DE PARFUM</text>
${eng?`<text class="eng" x="100" y="256" text-anchor="middle" font-family="${ff}" font-style="${fst}" font-size="${fz}" letter-spacing="${ls}" fill="#fff" opacity=".92" style="paint-order:stroke" stroke="#000" stroke-opacity=".12" stroke-width=".6">${esc(eng)}</text>`:''}
</svg>`}
function vial(s){const u='v'+(uid++);return`<svg viewBox="0 0 60 160" aria-hidden="true"><defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.c2}"/><stop offset="1" stop-color="${s.c1}"/></linearGradient></defs><ellipse cx="30" cy="156" rx="22" ry="3" fill="#000" opacity=".15"/><rect x="18" y="4" width="24" height="26" rx="3" fill="#1a1612"/><rect x="16" y="28" width="28" height="126" rx="10" fill="#fff" stroke="rgba(0,0,0,.12)"/><rect x="19" y="56" width="22" height="95" rx="8" fill="url(#${u})"/><rect x="21" y="34" width="4" height="110" rx="2" fill="#fff" opacity=".6"/></svg>`}

/* cart */
let cart=[];try{cart=JSON.parse(sessionStorage.getItem('atyr-concept-cart')||'[]')}catch(e){}
const save=()=>{try{sessionStorage.setItem('atyr-concept-cart',JSON.stringify(cart))}catch(e){}};
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),1800)}
function rCart(){$('#cartN').textContent=cart.length;$('#tot').textContent=money(cart.reduce((a,b)=>a+b.p,0));
 $('#ls').innerHTML=cart.length?cart.map((c,i)=>`<div class="li"><div class="th">${c.v?vial(byK(c.k)):bottle(byK(c.k))}</div><div><b>${esc(c.n)}</b><small>${esc(c.s)}</small><small>${money(c.p)}</small></div><button type="button" data-rm="${i}">убрать</button></div>`).join(''):'<p class="em">Корзина пуста</p>'}
function add(it){cart.push(it);save();rCart();const b=$('#cartBtn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');toast('добавлено: '+it.n)}
const ov=$('#ov'),dr=$('#dr'),md=$('#md');
const closeAll=()=>[ov,dr,md].forEach(e=>e.classList.remove('on'));
$('#cartBtn').onclick=()=>{closeAll();ov.classList.add('on');dr.classList.add('on')};
$('#drX').onclick=closeAll;ov.onclick=closeAll;addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
$('#ls').onclick=e=>{const b=e.target.closest('[data-rm]');if(b){cart.splice(+b.dataset.rm,1);save();rCart()}};
$('#pay').onclick=()=>{if(!cart.length){toast('корзина пуста');return}$('#mdSum').textContent=money(cart.reduce((a,b)=>a+b.p,0));
 try{const q=qrcode(0,'M');q.addData('https://kaspi.kz/pay/atyr-concept-demo-'+Date.now());q.make();$('#qr').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){}
 md.classList.remove('paid');dr.classList.remove('on');ov.classList.add('on');md.classList.add('on')};
$('#paid').onclick=()=>{$('#ordN').textContent=Math.floor(100000+Math.random()*899999);md.classList.add('paid');cart=[];save();rCart()};
$('#mdX').onclick=closeAll;rCart();
const addB=(s,vi=1)=>add({k:s.k,n:s.n,s:VOL[vi][0]+' мл · eau de parfum',p:VOL[vi][1]});

/* hero */
const H=S.slice(0,4),hero=$('#hero'),hw=$('.hwrap'),hTl=$('#hTl'),hBt=$('#hBt');
hTl.innerHTML=bottle(H[0]);
$('#dots').innerHTML=H.map((s,i)=>`<button type="button" data-hd="${i}" aria-label="${s.n}" aria-current="${i===0}"></button>`).join('');
$('#dots').onclick=e=>{const b=e.target.closest('[data-hd]');if(!b)return;const r=hw.getBoundingClientRect(),tot=r.height-innerHeight;scrollTo({top:scrollY+r.top+tot*(+b.dataset.hd+.5)/4,behavior:'smooth'})};
let act=-1;
function setAct(i){if(i===act)return;act=i;const s=H[i];
 hero.style.setProperty('--c1',s.c1);hero.style.setProperty('--c2',s.c2);hero.style.setProperty('--bg',s.bg);
 hTl.querySelectorAll('.lq1').forEach(e=>e.setAttribute('stop-color',s.c1));hTl.querySelectorAll('.lq2').forEach(e=>e.setAttribute('stop-color',s.c2));
 const lab=hTl.querySelectorAll('text')[1];if(lab)lab.textContent=s.n;
 $('#hNm').textContent=s.n;$('#hT').textContent=s.n;$('#hK').textContent='eau de parfum · 0'+(i+1)+' · '+s.pl;$('#hP').textContent=s.d;$('#hPr').textContent=money(VOL[1][1]);
 [['#n1',s.t],['#n2',s.h],['#n3',s.b]].forEach(([q,t])=>{const el=$(q);el.style.opacity=0;setTimeout(()=>{el.querySelector('span').textContent=t;el.style.opacity=1},260)});
 $$('#dots button').forEach((b,k)=>b.setAttribute('aria-current',k===i))}
$('#hAdd').onclick=()=>addB(H[act]);
function hFrame(){const r=hw.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const tot=r.height-innerHeight,p=cl(-r.top/tot,0,1),g=p*4;
 setAct(cl(Math.floor(g),0,3));const t=g-Math.floor(Math.min(g,3.999)),w=Math.sin(t*Math.PI);
 hBt.style.transform=`translate(-50%,-48%) translateY(${(-w*14).toFixed(1)}px) rotateZ(${((t-.5)*-6).toFixed(2)}deg) scale(${(1+w*.04).toFixed(3)})`;
 $('#hNm').style.transform=`translate(calc(-50% + ${((.5-t)*24).toFixed(2)}vw),-50%)`;
 $('#n1').style.transform=`translate3d(0,${((t-.5)*-90).toFixed(1)}px,0)`;$('#n2').style.transform=`translate3d(0,${((t-.5)*-160).toFixed(1)}px,0)`;$('#n3').style.transform=`translate3d(0,${((t-.5)*-60).toFixed(1)}px,0)`;
 $('#glow').style.transform=`translate3d(${((t-.5)*-60).toFixed(1)}px,${((t-.5)*40).toFixed(1)}px,0) scale(${(1+w*.25).toFixed(3)})`;
 hTl.style.setProperty('--ry',((t-.5)*36+pr.x*18).toFixed(2)+'deg');hTl.style.setProperty('--rx',(pr.y*-10).toFixed(2)+'deg')}
const pr={x:0,y:0};
if(fine&&!reduce)hero.addEventListener('pointermove',e=>{pr.x=e.clientX/innerWidth-.5;pr.y=e.clientY/innerHeight-.5;kick()},{passive:true});

/* scent map */
const mapEl=$('#mapEl'),pt=$('#pt');
mapEl.insertAdjacentHTML('beforeend',S.map(s=>`<span class="sp" data-k="${s.k}" style="left:${s.x*100}%;top:${s.y*100}%;background:radial-gradient(circle at 35% 30%,${s.c2},${s.c1})">${s.n}</span>`).join(''));
let mSel=null;
function mPick(x,y){pt.style.left=x*100+'%';pt.style.top=y*100+'%';let best=S[0],bd=9;S.forEach(s=>{const d=(s.x-x)**2+(s.y-y)**2;if(d<bd){bd=d;best=s}});
 if(best===mSel)return;mSel=best;$$('.map .sp').forEach(e=>e.classList.toggle('on',e.dataset.k===best.k));
 $('#mBx').innerHTML=bottle(best);$('#mN').textContent=best.n;$('#mK').textContent='ваш аромат · '+best.pl;
 $('#mPy').innerHTML=`<div><span>верх</span>${best.t}</div><div><span>сердце</span>${best.h}</div><div><span>база</span>${best.b}</div><div><span>о нём</span>${best.d}</div>`}
{let dn=false;const mv=e=>{const r=mapEl.getBoundingClientRect();mPick(cl((e.clientX-r.left)/r.width,.04,.96),cl((e.clientY-r.top)/r.height,.04,.96))};
 mapEl.addEventListener('pointerdown',e=>{dn=true;mapEl.setPointerCapture(e.pointerId);mv(e)});mapEl.addEventListener('pointermove',e=>{if(dn)mv(e)});mapEl.addEventListener('pointerup',()=>dn=false)}
mPick(S[0].x,S[0].y);
$('#mAdd').onclick=()=>addB(mSel);

/* collection */
const vsel={};
$('#cg').innerHTML=S.map(s=>{vsel[s.k]=1;return`<div class="cc rv" style="--cc:${s.c2}" data-k="${s.k}"><span class="cap" style="color:var(--gold)">${s.pl}</span><div class="im">${bottle(s)}</div><h4>${s.n}</h4><div class="n">${s.t} · ${s.h} · ${s.b}</div><div class="vl">${VOL.map((v,i)=>`<button type="button" data-v="${i}" aria-pressed="${i===1}">${v[0]} мл</button>`).join('')}</div><div class="ft"><b>${money(VOL[1][1])}</b><button type="button" data-ad>в корзину</button></div></div>`}).join('');
$('#cg').onclick=e=>{const c=e.target.closest('.cc');if(!c)return;const s=byK(c.dataset.k),v=e.target.closest('[data-v]');
 if(v){vsel[s.k]=+v.dataset.v;c.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b===v));c.querySelector('.ft b').textContent=money(VOL[vsel[s.k]][1]);return}
 if(e.target.closest('[data-ad]')){addB(s,vsel[s.k]);return}
 const r=mapEl.getBoundingClientRect();mPick(s.x,s.y);scrollTo({top:scrollY+r.top-120,behavior:'smooth'})};

/* engraving */
const FON=[['классика',"'Cormorant Garamond'",'italic',17,0],['модерн','Manrope','normal',9,2.4],['печатная',"'Courier New',monospace",'normal',11,1]];
let eF=0,eS=S[0];
$('#eF').innerHTML=FON.map((f,i)=>`<button type="button" data-f="${i}" aria-pressed="${i===0}">${f[0]}</button>`).join('');
$('#eS').innerHTML=S.map((s,i)=>`<button type="button" class="sw" data-s="${s.k}" aria-pressed="${i===0}" aria-label="${s.n}" title="${s.n}" style="background:radial-gradient(circle at 35% 30%,${s.c2},${s.c1})"></button>`).join('');
function rEng(){let t=$('#eTx').value.trim()||' ';const f=FON[eF];if(eF===1)t=t.toUpperCase();const o={eng:t,font:f[1],fst:f[2],fz:t.length>10?f[3]*.78:f[3],ls:f[4]};
 $('#eTl').innerHTML=bottle(eS,o);$('#zm').innerHTML=bottle(eS,o);$('#eP').textContent=money(VOL[1][1]+3000);
 const z=$('#zm'),zs=z.offsetWidth||150,sv=z.querySelector('svg');sv.style.left=(zs/2-210)+'px';sv.style.top=(zs/2-537)+'px'}
$('#eTx').oninput=rEng;
$('#eF').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;eF=+b.dataset.f;$$('#eF button').forEach(x=>x.setAttribute('aria-pressed',x===b));rEng()};
$('#eS').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;eS=byK(b.dataset.s);$$('#eS button').forEach(x=>x.setAttribute('aria-pressed',x===b));rEng()};
$('#eAdd').onclick=()=>{const t=$('#eTx').value.trim();if(!t){toast('напишите надпись');return}add({k:eS.k,n:eS.n+' · гравировка',s:'50 мл · «'+t+'»',p:VOL[1][1]+3000})};
rEng();
{const stg=$('#stg'),tl=$('#eTl');if(fine&&!reduce){stg.addEventListener('pointermove',e=>{const r=stg.getBoundingClientRect();tl.classList.add('mv');tl.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*30).toFixed(1)+'deg');tl.style.setProperty('--rx',((.5-(e.clientY-r.top)/r.height)*14).toFixed(1)+'deg')});
 stg.addEventListener('pointerleave',()=>{tl.classList.remove('mv');tl.style.setProperty('--ry','0deg');tl.style.setProperty('--rx','0deg')})}}

/* discovery set */
let pick=[];
$('#dsg').innerHTML=S.map(s=>`<button type="button" class="vi" data-k="${s.k}" aria-pressed="false"><i>+</i>${vial(s)}<b>${s.n}</b><span>${s.pl} · 2 мл</span></button>`).join('');
function rSet(){$$('#dsg .vi').forEach(v=>{const on=pick.includes(v.dataset.k);v.setAttribute('aria-pressed',on);v.querySelector('i').textContent=on?'✓':'+'});
 $$('#dsl span').forEach((sp,i)=>{const s=byK(pick[i]);sp.className=s?'f':'';sp.style.background=s?`radial-gradient(circle at 35% 30%,${s.c2},${s.c1})`:'';sp.textContent=s?s.n:i+1})}
$('#dsg').onclick=e=>{const v=e.target.closest('.vi');if(!v)return;const k=v.dataset.k,i=pick.indexOf(k);if(i>=0)pick.splice(i,1);else{if(pick.length>=3)pick.shift();pick.push(k)}rSet()};
$('#dsAdd').onclick=()=>{if(pick.length<3){toast('выберите три аромата');return}add({k:pick[0],v:1,n:'Набор пробников',s:pick.map(k=>byK(k).n).join(' · ')+' · 3 × 2 мл',p:4990});pick=[];rSet()};
rSet();

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
$$('.rv').forEach(e=>io.observe(e));

/* loop */
let rq=0;function frame(){rq=0;if(!reduce)hFrame();else setAct(0)}
function kick(){if(!rq)rq=requestAnimationFrame(frame)}
addEventListener('scroll',kick,{passive:true});addEventListener('resize',()=>{rEng();kick()});
setAct(0);frame();
window.__ready=true;
})();
