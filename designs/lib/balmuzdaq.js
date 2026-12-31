/* BALMUZDAQ — demo ice-cream concept (newwave). SVG scoops, CSS transforms, one rAF loop. */
(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=n=>Math.round(n).toLocaleString('ru-RU').replace(/\s/g,' ')+' ₸';
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const F=[
 {k:'plombir',n:'Пломбир',d:'сливки и ваниль',c:'#fff4dc',s:'#ecd7a8',bg:'#fff1d6',bits:null},
 {k:'choco',n:'Шоколад',d:'бельгийское какао',c:'#7a4429',s:'#4d2817',bg:'#f0dccb',bits:'#2e170c'},
 {k:'berry',n:'Горная клубника',d:'ягоды из Талгара',c:'#ff8fab',s:'#e5607f',bg:'#ffd9e3',bits:'#c93a5c',nw:1},
 {k:'pist',n:'Фисташка',d:'сицилийская паста',c:'#bcd982',s:'#8fb152',bg:'#e6f2cf',bits:'#6e8f37'},
 {k:'kurt',n:'Солёная карамель',d:'карамель с щепоткой соли',c:'#f4b65f',s:'#d98d2c',bg:'#fde6c4',bits:'#b8701c'},
 {k:'aport',n:'Апорт-сорбет',d:'алматинское яблоко',c:'#ff6f5e',s:'#e1483a',bg:'#ffe0da',bits:null,nw:1},
 {k:'blue',n:'Черника',d:'черника и йогурт',c:'#8c7ae6',s:'#6150c4',bg:'#e7e2fb',bits:'#3f2f9e'},
 {k:'honey',n:'Мёд и сливки',d:'горный мёд',c:'#ffd36b',s:'#efae2c',bg:'#fff0c8',bits:null}];
const byK=k=>F.find(f=>f.k===k);
const SC=690,BASE={cone:['вафельный рожок',300],cup:['стаканчик',200]},TP=[['spr','посыпка',250],['syr','шоколадный сироп',250],['nut','орешки',300]];
let uid=0;
function scoop(f,top){const u='s'+(uid++);const bits=f.bits?[[60,58],[118,44],[90,82],[140,78],[44,90],[104,30],[150,52]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="${3+i%3}" ry="${2+i%2}" fill="${f.bits}" opacity=".55" transform="rotate(${i*37} ${x} ${y})"/>`).join(''):'';
 let tp='';if(top){if(top.includes('syr'))tp+=`<path d="M30 70 C40 20 160 20 170 70 C168 82 160 84 156 76 C152 96 140 98 138 80 C130 92 118 90 116 78 C108 110 92 108 92 80 C84 92 70 90 68 78 C62 96 48 94 48 80 C42 86 32 82 30 70Z" fill="#4a2414" opacity=".92"/><ellipse cx="80" cy="38" rx="16" ry="5" fill="#fff" opacity=".25"/>`;
  if(top.includes('spr'))tp+=[[50,40,'#ff5d8f'],[70,26,'#5ec8ff'],[96,20,'#ffd23f'],[120,26,'#7be07b'],[140,40,'#ff5d8f'],[84,44,'#5ec8ff'],[110,48,'#fff'],[62,58,'#ffd23f'],[130,60,'#7be07b'],[98,36,'#ff8c42'],[150,64,'#fff'],[40,64,'#5ec8ff']].map(([x,y,c],i)=>`<rect x="${x}" y="${y}" width="10" height="3.6" rx="1.8" fill="${c}" transform="rotate(${(i*53)%180} ${x+5} ${y+2})"/>`).join('');
  if(top.includes('nut'))tp+=[[60,34],[86,22],[112,28],[136,42],[74,52],[124,58],[98,44]].map(([x,y],i)=>`<polygon points="${x},${y} ${x+7},${y-3} ${x+11},${y+3} ${x+5},${y+7}" fill="#e2b77a" stroke="#b8844a" stroke-width=".8" transform="rotate(${i*41} ${x+5} ${y+2})"/>`).join('')}
 return`<svg viewBox="0 0 200 150" aria-hidden="true"><defs><radialGradient id="${u}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="${f.c}"/><stop offset="1" stop-color="${f.s}"/></radialGradient></defs>
<path d="M14 104 C4 44 54 6 100 6 C146 6 196 44 186 104 C184 118 170 122 162 112 C156 130 136 132 130 116 C120 136 98 136 92 118 C84 136 62 134 58 116 C50 130 32 128 28 112 C22 120 14 116 14 104Z" fill="url(#${u})"/>
<path d="M28 112 C32 128 50 130 58 116 C62 134 84 136 92 118 C98 136 120 136 130 116 C136 132 156 130 162 112 C170 122 184 118 186 104 C186 118 176 128 164 122 C156 140 134 140 128 124 C118 144 96 144 90 126 C80 142 60 140 56 124 C48 136 30 134 28 112Z" fill="${f.s}" opacity=".7"/>
${bits}<ellipse cx="70" cy="34" rx="22" ry="10" fill="#fff" opacity=".38" transform="rotate(-18 70 34)"/><ellipse cx="52" cy="54" rx="6" ry="4" fill="#fff" opacity=".35"/>${tp}</svg>`}
function cone(){const u='c'+(uid++);return`<svg viewBox="0 0 200 250" aria-hidden="true"><defs><clipPath id="${u}"><path d="M8 14 L192 14 L106 244 Q100 254 94 244Z"/></clipPath><linearGradient id="${u}g" x1="0" x2="1"><stop offset="0" stop-color="#d98f41"/><stop offset=".5" stop-color="#f0b56a"/><stop offset="1" stop-color="#c47a2f"/></linearGradient></defs>
<g clip-path="url(#${u})"><rect width="200" height="250" fill="url(#${u}g)"/>${Array.from({length:14},(_,i)=>`<line x1="${-120+i*30}" y1="0" x2="${80+i*30}" y2="250" stroke="#b66d27" stroke-width="5" opacity=".55"/><line x1="${320-i*30}" y1="0" x2="${120-i*30}" y2="250" stroke="#b66d27" stroke-width="5" opacity=".55"/>`).join('')}<rect x="0" y="0" width="70" height="250" fill="#fff" opacity=".08"/></g>
<rect x="0" y="4" width="200" height="22" rx="11" fill="#e8a65a"/><rect x="0" y="4" width="200" height="8" rx="4" fill="#fff" opacity=".25"/></svg>`}
function cup(){return`<svg viewBox="0 0 200 170" aria-hidden="true"><path d="M6 10 L194 10 L170 164 Q168 170 160 170 L40 170 Q32 170 30 164Z" fill="#fff"/><path d="M6 10 L194 10 L190 36 L10 36Z" fill="#ff7aa2"/>${[0,1,2,3,4,5].map(i=>`<path d="M${30+i*28} 36 L${40+i*24} 170 L${50+i*24} 170 L${44+i*28} 36Z" fill="#ff7aa2" opacity=".18"/>`).join('')}<text x="100" y="110" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="20" fill="#2b1a33">BALMUZDAQ</text><rect x="6" y="10" width="188" height="6" fill="#000" opacity=".06"/></svg>`}

/* stack renderer: scoops array of flavour keys */
function stack(el,fmt,list,top){el.classList.toggle('cup',fmt==='cup');const W=el.offsetWidth||300;
 const base=fmt==='cup'?{h:.714,first:.36,z:2}:{h:.85,first:.64,z:0};el.style.height=(W*2.25)+'px';
 let h=`<div class="cn" style="z-index:${base.z}">${fmt==='cup'?cup():cone()}</div>`;
 list.forEach((k,i)=>{h+=`<div class="sc" data-i="${i}" style="bottom:${(base.first+i*.44)*W}px;z-index:${1+i}">${scoop(byK(k),i===list.length-1?top:null)}</div>`});el.innerHTML=h}
function burst(box,color){if(reduce)return;const c=['#ff5d8f','#5ec8ff','#ffd23f','#7be07b','#fff',color];box.innerHTML=Array.from({length:18},(_,i)=>{const a=i/18*Math.PI*2,r=80+Math.random()*90;return`<i style="left:50%;top:${box.dataset.y||'40%'};background:${c[i%c.length]};--dx:${Math.cos(a)*r}px;--dy:${Math.sin(a)*r-40}px;--r:${Math.random()*540}deg"></i>`}).join('');box.classList.remove('go');void box.offsetWidth;box.classList.add('go')}

/* cart */
let cart=[];try{cart=JSON.parse(sessionStorage.getItem('bmz-concept-cart')||'[]')}catch(e){}
const save=()=>{try{sessionStorage.setItem('bmz-concept-cart',JSON.stringify(cart))}catch(e){}};
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),1800)}
function rCart(){$('#cartN').textContent=cart.length;$('#tot').textContent=money(cart.reduce((a,b)=>a+b.p,0));
 $('#ls').innerHTML=cart.length?cart.map((c,i)=>{const f=byK(c.k);return`<div class="li"><div class="th" style="background:${f.bg}">${scoop(f)}</div><div><b>${esc(c.n)}</b><small>${esc(c.s)}</small><small>${money(c.p)}</small></div><button type="button" data-rm="${i}">убрать</button></div>`}).join(''):'<p class="em">Корзина пуста</p>'}
function add(it){cart.push(it);save();rCart();const b=$('#cartBtn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');toast('добавлено: '+it.n)}
const ov=$('#ov'),dr=$('#dr'),md=$('#md');
const closeAll=()=>[ov,dr,md].forEach(e=>e.classList.remove('on'));
$('#cartBtn').onclick=()=>{closeAll();ov.classList.add('on');dr.classList.add('on')};
$('#drX').onclick=closeAll;ov.onclick=closeAll;addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
$('#ls').onclick=e=>{const b=e.target.closest('[data-rm]');if(b){cart.splice(+b.dataset.rm,1);save();rCart()}};
$('#pay').onclick=()=>{if(!cart.length){toast('корзина пуста');return}$('#mdSum').textContent=money(cart.reduce((a,b)=>a+b.p,0));
 try{const q=qrcode(0,'M');q.addData('https://kaspi.kz/pay/balmuzdaq-concept-demo-'+Date.now());q.make();$('#qr').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){}
 md.classList.remove('paid');dr.classList.remove('on');ov.classList.add('on');md.classList.add('on')};
$('#paid').onclick=()=>{$('#ordN').textContent=Math.floor(100000+Math.random()*899999);md.classList.add('paid');cart=[];save();rCart()};
$('#mdX').onclick=closeAll;rCart();

/* hero: scoops drop with scroll */
const HS=[['berry','ЛЕТО','#ffd6e2'],['pist','ХОЛОД','#dff0c4'],['choco','ВКУСНО','#f1dccb']];
const hw=$('.hwrap'),hero=$('#hero'),hStk=$('#hStk');
stack(hStk,'cone',HS.map(h=>h[0]));
$('#hFl').innerHTML=HS.map(h=>`<span style="background:${byK(h[0]).bg}">${byK(h[0]).n}</span>`).join('');
const hsc=()=>$$('#hStk .sc');let landed=-1;
const bounce=t=>{const n=7.5625,d=2.75;if(t<1/d)return n*t*t;if(t<2/d)return n*(t-=1.5/d)*t+.75;if(t<2.5/d)return n*(t-=2.25/d)*t+.9375;return n*(t-=2.625/d)*t+.984375};
function hFrame(){const r=hw.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const tot=r.height-innerHeight,p=cl(-r.top/tot,0,1);
 let n=0;hsc().forEach((el,i)=>{const L=.12+i*.3,e=cl((p-(L-.2))/.2,0,1),b=bounce(e);if(e>=1)n=i+1;el.style.transform=`translate3d(0,${(-(1-b)*innerHeight*1.1).toFixed(1)}px,0) rotate(${((1-b)*(i%2?-24:24)).toFixed(1)}deg)`});
 if(n!==landed){if(n>landed&&n>0){const sp=$('#spk');sp.dataset.y=(100-(.64+(n-1)*.44+.4)*100/2.25)+'%';burst(sp,byK(HS[n-1][0]).c)}landed=n;const i=cl(n-1,0,2);
  hero.style.setProperty('--bg',n?HS[i][2]:'#fff1d6');$('#bw').textContent=n?HS[i][1]:'BALMUZDAQ';
  $$('#hFl span').forEach((s,k)=>s.classList.toggle('on',k<n));$('#hPr').textContent=money(BASE.cone[1]+SC*Math.max(1,n));$('#hCnt').textContent=n<3?`скролл — шарик ${n+1} / 3`:'готово — 3 шарика'}
 $('#bw').style.transform=`translate3d(${((.5-p)*30).toFixed(1)}vw,-50%,0)`}
$('#hAdd').onclick=()=>{const n=Math.max(1,landed);add({k:HS[0][0],n:'Рожок · '+n+(n>1?' шарика':' шарик'),s:HS.slice(0,n).map(h=>byK(h[0]).n).join(' + '),p:BASE.cone[1]+SC*n})};

/* builder */
let bF='cone',bL=[],bT=[];
const bStk=$('#bStk');
$('#bFm').innerHTML=Object.entries(BASE).map(([k,v])=>`<button type="button" data-f="${k}" aria-pressed="${k===bF}">${v[0]} · ${money(v[1])}</button>`).join('');
$('#bFl').innerHTML=F.map(f=>`<button type="button" data-k="${f.k}">${scoop(f)}${f.n}</button>`).join('');
$('#bTp').innerHTML=TP.map(t=>`<button type="button" data-t="${t[0]}" aria-pressed="false">${t[1]} +${t[2]}</button>`).join('');
const bPrice=()=>BASE[bF][1]+bL.length*SC+bT.reduce((a,k)=>a+TP.find(t=>t[0]===k)[2],0);
function rB(drop){stack(bStk,bF,bL,bT);$('#bPx').textContent=bL.length?money(bPrice()):'0 ₸';$('#bNm').textContent=bL.length?bL.map(k=>byK(k).n).join(' + '):'выберите вкус';$('#bCt').textContent=bL.length+' / 3';
 $('#bst').style.setProperty('--bg2',bL.length?byK(bL[bL.length-1]).bg:'#ffe3ec');
 if(drop&&!reduce){const el=bStk.querySelector(`.sc[data-i="${bL.length-1}"]`);if(el){el.animate([{transform:'translateY(-110vh) rotate(30deg)'},{transform:'translateY(0) rotate(0)',offset:.7},{transform:'translateY(-18px) rotate(-3deg)',offset:.85},{transform:'none'}],{duration:800,easing:'cubic-bezier(.5,0,.75,0)'}).onfinish=()=>{const sp=$('#bSpk');const W=bStk.offsetWidth;sp.dataset.y=($('#bst').offsetHeight-((bF==='cup'?.36:.64)+(bL.length-1)*.44+.45)*W)+'px';burst(sp,byK(bL[bL.length-1]).c)}}}}
$('#bFl').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;if(bL.length>=3){toast('максимум 3 шарика');return}bL.push(b.dataset.k);rB(true)};
$('#bFm').onclick=e=>{const b=e.target.closest('[data-f]');if(!b)return;bF=b.dataset.f;$$('#bFm button').forEach(x=>x.setAttribute('aria-pressed',x===b));rB()};
$('#bTp').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;const k=b.dataset.t,i=bT.indexOf(k);if(i>=0)bT.splice(i,1);else bT.push(k);b.setAttribute('aria-pressed',i<0);rB()};
$('#bClr').onclick=()=>{bL=[];bT=[];$$('#bTp button').forEach(x=>x.setAttribute('aria-pressed','false'));rB()};
$('#bAdd').onclick=()=>{if(!bL.length){toast('добавьте хотя бы один шарик');return}add({k:bL[0],n:(bF==='cup'?'Стаканчик':'Рожок')+' · своё',s:bL.map(k=>byK(k).n).join(' + ')+(bT.length?' · '+bT.map(k=>TP.find(t=>t[0]===k)[1]).join(', '):''),p:bPrice()})};
bL=['plombir'];rB();

/* flavours */
$('#fg').innerHTML=F.map(f=>`<div class="fc rv" style="background:${f.bg}">${f.nw?'<span class="tg">новинка</span>':''}<div class="ic">${scoop(f)}</div><div><h4>${f.n}</h4><div class="n">${f.d}</div></div><div class="ft"><b>${money(SC)}</b><button type="button" data-tub="${f.k}">банка 500 мл · 2 990 ₸</button></div></div>`).join('');
$('#fg').onclick=e=>{const b=e.target.closest('[data-tub]');if(b){const f=byK(b.dataset.tub);add({k:f.k,n:f.n+' · банка',s:'500 мл',p:2990})}};

/* delivery map */
const DS=[['Алмалинский',22,.47,.36],['Медеуский',26,.68,.5],['Бостандыкский',25,.44,.62],['Ауэзовский',30,.24,.5],['Жетысуский',32,.46,.16],['Турксибский',35,.7,.12],['Алатауский',38,.12,.24],['Наурызбайский',42,.12,.8]],SHOP=[.56,.44];
const dm=$('#dmap');
dm.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${Array.from({length:11},(_,i)=>`<line x1="${i*10}" y1="0" x2="${i*10}" y2="100" stroke="#fff" stroke-opacity=".06" stroke-width=".4"/><line x1="0" y1="${i*10}" x2="100" y2="${i*10}" stroke="#fff" stroke-opacity=".06" stroke-width=".4"/>`).join('')}
<path d="M30 0 C34 30 26 60 32 100" stroke="#5fb3ff" stroke-opacity=".35" stroke-width="1.2" fill="none"/><path d="M78 0 C74 30 82 60 76 100" stroke="#5fb3ff" stroke-opacity=".3" stroke-width="1" fill="none"/>
<path d="M0 100 L0 88 L10 80 L18 86 L28 74 L38 84 L48 70 L58 82 L68 72 L78 84 L88 76 L100 86 L100 100Z" fill="#4c3558"/><path d="M28 74 L32 78 L26 79Z M48 70 L52 75 L45 75Z M68 72 L72 77 L65 77Z" fill="#fff" opacity=".6"/>
<path id="dPath" d="" stroke="#ffd36b" stroke-width=".6" stroke-dasharray="1.6 1.4" fill="none"/></svg>`+
 DS.map((d,i)=>`<button type="button" class="dt" data-d="${i}" aria-label="${d[0]}" style="left:${d[2]*100}%;top:${d[3]*100}%"></button>`).join('')+`<span style="position:absolute;left:${SHOP[0]*100}%;top:${SHOP[1]*100}%;transform:translate(-50%,-50%);width:54px;height:54px;border-radius:50%;background:#fff;display:grid;place-items:center;font:800 9px Unbounded;color:#2b1a33;box-shadow:0 0 0 10px rgba(255,255,255,.12)">кафе</span><i class="cr" id="cr">30</i>`;
$('#dds').innerHTML=DS.map((d,i)=>`<button type="button" data-d="${i}" aria-pressed="${i===0}">${d[0]}</button>`).join('');
let dI=0,dAnim=0;const cr=$('#cr');
const ctrl=d=>[(SHOP[0]+d[2])/2+(d[3]-SHOP[1])*.25,(SHOP[1]+d[3])/2-(d[2]-SHOP[0])*.25];
const qp=(a,c,b,t)=>(1-t)*(1-t)*a+2*(1-t)*t*c+t*t*b;
function setD(i){dI=i;const d=DS[i];$('#dEta').textContent=d[1]+' мин';$('#dTx').textContent=d[0]+' район · курьер выезжает через 5 минут после оплаты';
 $$('#dds button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));$$('#dmap .dt').forEach((b,k)=>b.style.background=k===i?'#ff7aa2':'');
 const c=ctrl(d);$('#dPath').setAttribute('d',`M${SHOP[0]*100} ${SHOP[1]*100} Q${c[0]*100} ${c[1]*100} ${d[2]*100} ${d[3]*100}`);
 cancelAnimationFrame(dAnim);cr.style.left=SHOP[0]*100+'%';cr.style.top=SHOP[1]*100+'%';cr.textContent=d[1]}
function go(){const d=DS[dI],c=ctrl(d),t0=performance.now(),T=2600;cancelAnimationFrame(dAnim);
 const st=n=>{const t=Math.min(1,(n-t0)/T),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;cr.style.left=qp(SHOP[0],c[0],d[2],e)*100+'%';cr.style.top=qp(SHOP[1],c[1],d[3],e)*100+'%';cr.textContent=Math.max(0,Math.round(d[1]*(1-e)));if(t<1)dAnim=requestAnimationFrame(st);else toast('курьер на месте — приятного аппетита')};dAnim=requestAnimationFrame(st)}
dm.onclick=e=>{const b=e.target.closest('[data-d]');if(b)setD(+b.dataset.d)};$('#dds').onclick=e=>{const b=e.target.closest('[data-d]');if(b)setD(+b.dataset.d)};
$('#dGo').onclick=go;setD(0);

/* b2b */
$('#b2r').oninput=e=>$('#b2v').textContent=e.target.value+' кг';
$('#b2f').onsubmit=e=>{e.preventDefault();toast('заявка принята — это демо, данные никуда не отправлены');e.target.reset();$('#b2v').textContent='40 кг'};

/* reveal + loop */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
$$('.rv').forEach(e=>io.observe(e));
let rq=0;function frame(){rq=0;if(reduce){hsc().forEach(el=>el.style.transform='none');return}hFrame()}
function kick(){if(!rq)rq=requestAnimationFrame(frame)}
addEventListener('scroll',kick,{passive:true});
addEventListener('resize',()=>{stack(hStk,'cone',HS.map(h=>h[0]));rB();landed=-1;kick()});
addEventListener('load',()=>{stack(hStk,'cone',HS.map(h=>h[0]));rB();landed=-1;kick()});
frame();
window.__ready=true;
})();
