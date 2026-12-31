/* NIKE · Алматы — concept shop (newwave). CSS transforms only, one rAF loop. */
(()=>{'use strict';
const P=[{"id": 1, "n": "Nike Air Force 1 '07", "st": "Shoes", "cat": "обувь", "p": 57990, "o": 0, "c": "White/White", "b": "Best Seller"}, {"id": 2, "n": "Nike Air VaporMax Plus", "st": "Shoes", "cat": "обувь", "p": 110990, "o": 0, "c": "Black/Black/Dark Grey", "b": "Best Seller"}, {"id": 3, "n": "Nike Varsity Elite", "st": "Backpack (32L)", "cat": "аксессуары", "p": 47990, "o": 0, "c": "Black/Black/Metallic Silver", "b": "Best Seller"}, {"id": 4, "n": "Air Jordan 6 Retro \"Black and White\"", "st": "Shoes", "cat": "обувь", "p": 108990, "o": 0, "c": "White/Black", "b": "Best Seller"}, {"id": 5, "n": "Nike Dri-FIT", "st": "9\" Woven Training Shorts", "cat": "низ", "p": 13990, "o": 17990, "c": "Black/Black/White", "b": "Recycled Materials"}, {"id": 6, "n": "Nike Killshot 2 Leather", "st": "Shoes", "cat": "обувь", "p": 49990, "o": 0, "c": "Sail/Gum Yellow/Midnight Navy", "b": "Best Seller"}, {"id": 7, "n": "Nike Zoom Vomero 5", "st": "Shoes", "cat": "обувь", "p": 85990, "o": 0, "c": "Vast Grey/Black/Sail/Vast Grey", "b": "Best Seller"}, {"id": 8, "n": "Nike Air Max Plus", "st": "Shoes", "cat": "обувь", "p": 65990, "o": 95990, "c": "Black/Black/Black", "b": "Best Seller"}, {"id": 9, "n": "Air Jordan 1 Low OG \"Laser\"", "st": "Shoes", "cat": "обувь", "p": 82990, "o": 0, "c": "Black/Summit White/Summit White/Varsity Red", "b": ""}, {"id": 10, "n": "Air Jordan 1 Mid SE", "st": "Shoes", "cat": "обувь", "p": 44990, "o": 70990, "c": "White/White/White/Field Silver", "b": ""}, {"id": 11, "n": "Air Jordan 14 Retro \"Chartreuse\"", "st": "Shoes", "cat": "обувь", "p": 108990, "o": 0, "c": "Light Graphite/Black/Metallic Silver/Chartreuse", "b": "Coming Soon"}, {"id": 12, "n": "Jordan Brooklyn", "st": "Oversized Fleece Pullover Hoodie", "cat": "худи", "p": 37990, "o": 0, "c": "Light Liquid Lime/Light Army", "b": "Just In"}, {"id": 13, "n": "Jordan", "st": "Monogram Backpack (20.8L)", "cat": "аксессуары", "p": 55990, "o": 0, "c": "Black", "b": "Just In"}, {"id": 14, "n": "Jordan Brooklyn", "st": "T-Shirt", "cat": "футболки", "p": 19990, "o": 0, "c": "Black", "b": "Just In"}, {"id": 15, "n": "Jordan Brooklyn Essentials", "st": "Off-Court Pants", "cat": "низ", "p": 44990, "o": 0, "c": "Black/University Red", "b": "Just In"}, {"id": 16, "n": "Nike Solo Fleece", "st": "Loose 1/4-Zip Top", "cat": "худи", "p": 39990, "o": 0, "c": "Dark Grey Heather/Sail", "b": "Just In"}, {"id": 17, "n": "Nike Solo Fleece", "st": "Pullover Hoodie", "cat": "худи", "p": 37990, "o": 0, "c": "Dark Grey Heather/Sail", "b": "Best Seller"}, {"id": 18, "n": "Nike Tech", "st": "Fleece Windrunner Full-Zip Jacket", "cat": "куртки", "p": 70990, "o": 0, "c": "Dark Grey Heather/Black", "b": ""}, {"id": 19, "n": "Nike Solo Fleece", "st": "Crew-Neck Sweatshirt", "cat": "худи", "p": 30990, "o": 39990, "c": "Fir", "b": ""}, {"id": 20, "n": "Nike Air", "st": "Fleece Pullover Hoodie", "cat": "худи", "p": 31990, "o": 42990, "c": "Smoke Grey/White/White", "b": ""}, {"id": 21, "n": "Nike Solo Swoosh", "st": "Pullover Hoodie", "cat": "худи", "p": 33990, "o": 44990, "c": "Football Grey/White", "b": ""}, {"id": 22, "n": "Nike Tech Boreas", "st": "Therma-FIT Full-Zip Hoodie", "cat": "худи", "p": 97990, "o": 0, "c": "Velvet Brown/Baroque Brown/Black", "b": "Best Seller"}, {"id": 23, "n": "Nike Tech", "st": "Full-Zip Fleece Windrunner Hoodie", "cat": "худи", "p": 47990, "o": 72990, "c": "Shadow Brown", "b": ""}, {"id": 24, "n": "Nike Solo Fleece", "st": "Full-Zip Hoodie", "cat": "худи", "p": 30990, "o": 39990, "c": "Velvet Brown/Sail", "b": "Best Seller"}, {"id": 25, "n": "Nike Sportswear Club", "st": "Full-Zip Fleece Hoodie", "cat": "худи", "p": 45990, "o": 60990, "c": "Off Noir/Picante Red", "b": ""}, {"id": 26, "n": "Nike Tech", "st": "Color-Block Full-Zip Fleece Windrunner Jacket", "cat": "куртки", "p": 51990, "o": 75990, "c": "Baroque Brown/Palomino/Black", "b": ""}, {"id": 27, "n": "Nike Project F.R.O.G.", "st": "Fuzzy Loose Full-Zip Hooded Jacket", "cat": "куртки", "p": 66990, "o": 87990, "c": "Deep Royal Blue/Star Blue/Baltic Blue/Hyper Turquoise", "b": ""}, {"id": 28, "n": "Nike Air", "st": "Varsity Jacket", "cat": "куртки", "p": 65990, "o": 0, "c": "Fir/University Gold/Sail", "b": "Recycled Materials"}, {"id": 29, "n": "Nike Tech", "st": "Loose Fleece Full-Zip Windrunner Jacket", "cat": "куртки", "p": 39990, "o": 70990, "c": "Fir/Vintage Green/Black", "b": ""}, {"id": 30, "n": "Nike Club", "st": "Winterized Fleece Full-Zip Vest", "cat": "куртки", "p": 42990, "o": 57990, "c": "Dusty Olive", "b": ""}, {"id": 31, "n": "Nike Tech", "st": "Therma-FIT Loose Shori Knit Jacket", "cat": "куртки", "p": 72990, "o": 0, "c": "Palomino/Black", "b": ""}, {"id": 32, "n": "Nike Windrunner PrimaLoft®", "st": "Storm-FIT ADV Vest", "cat": "куртки", "p": 77990, "o": 113990, "c": "Black/Light Boulder/Black/Volt", "b": "Recycled Materials"}, {"id": 33, "n": "ACG Lava Flow", "st": "Therma-FIT ADV Vest", "cat": "куртки", "p": 120990, "o": 0, "c": "Light Chocolate/Summit White", "b": "Recycled Materials"}, {"id": 34, "n": "Nike Solo Fleece", "st": "Bungee Pants", "cat": "низ", "p": 37990, "o": 0, "c": "Midnight Navy/Sail", "b": "Best Seller"}, {"id": 35, "n": "Nike Tech Boreas", "st": "Loose Therma-FIT Open-Hem Pants", "cat": "низ", "p": 82990, "o": 0, "c": "New Slate/Anthracite/Black", "b": "Best Seller"}, {"id": 36, "n": "Nike Tech", "st": "Open-Hem Fleece Pants", "cat": "низ", "p": 65990, "o": 0, "c": "Dark Grey Heather/Black", "b": "Best Seller"}, {"id": 37, "n": "Nike Solo Fleece", "st": "Cuffed Pants", "cat": "низ", "p": 30990, "o": 39990, "c": "Gridiron", "b": ""}, {"id": 38, "n": "Nike Vomero Plus", "st": "Road Running Shoes", "cat": "обувь", "p": 90990, "o": 0, "c": "Natural/Sail/Light Bone/Black", "b": "Just In"}, {"id": 39, "n": "Nike Pegasus Premium", "st": "Road Running Shoes", "cat": "обувь", "p": 110990, "o": 0, "c": "Medium Khaki/Medium Olive/Laser Crimson/Black", "b": "Just In"}, {"id": 40, "n": "Nike Pegasus 42", "st": "Road Running Shoes", "cat": "обувь", "p": 72990, "o": 0, "c": "Phantom/Pewter/Charcoal/Blue Eclipse", "b": "Just In"}, {"id": 41, "n": "Nike Vomero Premium", "st": "Road Running Shoes", "cat": "обувь", "p": 115990, "o": 0, "c": "Grey Mist/Smokey Blue/Barely Green/Racer Blue", "b": ""}, {"id": 42, "n": "Nike Vomero 18", "st": "Road Running Shoes", "cat": "обувь", "p": 82990, "o": 0, "c": "Football Grey/Metallic Cool Grey/Bright Spruce/Black", "b": "Best Seller"}, {"id": 43, "n": "Nike Pegasus Plus 2", "st": "Road Running Shoes", "cat": "обувь", "p": 85990, "o": 0, "c": "Natural/Sail/Black", "b": "Just In"}, {"id": 44, "n": "Nike Sportswear", "st": "Loose T-Shirt", "cat": "футболки", "p": 17990, "o": 20990, "c": "White", "b": ""}, {"id": 45, "n": "Nike Sportswear", "st": "T-Shirt", "cat": "футболки", "p": 11990, "o": 15990, "c": "White", "b": ""}, {"id": 46, "n": "Nike", "st": "Basketball T-Shirt", "cat": "футболки", "p": 20990, "o": 27990, "c": "Off White", "b": ""}, {"id": 47, "n": "Kobe \"Christmas\"", "st": "Dri-FIT Basketball T-Shirt", "cat": "футболки", "p": 27990, "o": 0, "c": "White", "b": "Recycled Materials"}, {"id": 48, "n": "Nike", "st": "Loose Golf T-Shirt", "cat": "футболки", "p": 22990, "o": 0, "c": "White", "b": ""}];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const HD=[2,4,38,39,40,41,43];
const IMG=p=>`img/nike/${String(p.id).padStart(2,'0')}.webp`;
const IMGL=p=>HD.includes(p.id)?`img/nike/hd/${String(p.id).padStart(2,'0')}.webp`:IMG(p);
const byId=id=>P.find(p=>p.id===id);
const money=n=>Math.round(n).toLocaleString('ru-RU').replace(/\s/g,' ')+' ₸';
const isSh=p=>p.cat==='обувь';
const SZ=p=>isSh(p)?['40','40.5','41','42','42.5','43','44','45']:p.cat==='аксессуары'?['one size']:['S','M','L','XL'];
const CATN={'обувь':'обувь','худи':'худи','куртки':'куртки','футболки':'футболки','низ':'брюки и шорты','аксессуары':'аксессуары'};
const fine=matchMedia('(pointer:fine)').matches,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* cart */
let cart=[];try{cart=JSON.parse(sessionStorage.getItem('nike-concept-cart')||'[]')}catch(e){}
const save=()=>{try{sessionStorage.setItem('nike-concept-cart',JSON.stringify(cart))}catch(e){}};
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),1800)}
function rCart(){$('#cartN').textContent=cart.length;$('#tot').textContent=money(cart.reduce((a,b)=>a+b.p,0));
 $('#ls').innerHTML=cart.length?cart.map((c,i)=>`<div class="li"><div class="th"><img src="${c.img}" alt=""></div><div><b>${esc(c.n)}</b><small>${esc(c.s)}</small><small>${money(c.p)}</small></div><button type="button" data-rm="${i}">убрать</button></div>`).join(''):'<p class="em">Корзина пуста</p>'}
function addP(p,s){cart.push({n:p.n,s:s==='one size'?'один размер':'размер '+s,p:p.p,img:IMG(p)});save();rCart();const b=$('#cartBtn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');toast('добавлено: '+p.n)}
const ov=$('#ov'),dr=$('#dr'),md=$('#md'),qv=$('#qv');
const closeAll=()=>{[ov,dr,md,qv].forEach(e=>e.classList.remove('on'))};
$('#cartBtn').onclick=()=>{closeAll();ov.classList.add('on');dr.classList.add('on')};
$('#drX').onclick=closeAll;ov.onclick=closeAll;addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
$('#ls').onclick=e=>{const b=e.target.closest('[data-rm]');if(b){cart.splice(+b.dataset.rm,1);save();rCart()}};
$('#pay').onclick=()=>{if(!cart.length){toast('корзина пуста');return}$('#mdSum').textContent=money(cart.reduce((a,b)=>a+b.p,0));
 try{const q=qrcode(0,'M');q.addData('https://kaspi.kz/pay/nike-concept-demo-'+Date.now());q.make();$('#qr').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){}
 md.classList.remove('paid');dr.classList.remove('on');ov.classList.add('on');md.classList.add('on')};
$('#paid').onclick=()=>{$('#ordN').textContent=Math.floor(100000+Math.random()*899999);md.classList.add('paid');cart=[];save();rCart()};
$('#mdX').onclick=closeAll;rCart();

/* quick view */
let qp=null,qs=null;
function openQ(id){const p=byId(id);if(!p)return;qp=p;qs=null;$('#qvImg').src=IMGL(p);$('#qvImg').alt=p.n;$('#qvCat').textContent=CATN[p.cat]+' · '+p.st;$('#qvN').textContent=p.n;
 $('#qvP').innerHTML=money(p.p)+(p.o?`<s>${money(p.o)}</s>`:'');const z=SZ(p);if(z.length===1)qs=z[0];
 $('#qvS').innerHTML=z.map(s=>`<button type="button" data-s="${s}" aria-pressed="${s===qs}">${s}</button>`).join('');
 $('#ob').style.transform='';closeAll();ov.classList.add('on');qv.classList.add('on')}
$('#qvS').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;qs=b.dataset.s;$$('#qvS button').forEach(x=>x.setAttribute('aria-pressed',x===b))};
$('#qvAdd').onclick=()=>{if(!qs){toast('выберите размер');return}addP(qp,qs);closeAll()};
$('#qvX').onclick=closeAll;
{let dn=false,sx=0,a=0;const vw=$('#vw'),ob=$('#ob');
 vw.addEventListener('pointerdown',e=>{dn=true;sx=e.clientX;ob.classList.add('mv')});
 addEventListener('pointermove',e=>{if(!dn)return;a=Math.max(-45,Math.min(45,(e.clientX-sx)*.4));ob.style.transform=`rotateY(${a}deg) rotateZ(${-a*.08}deg)`});
 addEventListener('pointerup',()=>{if(!dn)return;dn=false;ob.classList.remove('mv');ob.style.transform=''})}

/* global clicks */
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a){e.stopPropagation();const p=byId(+a.dataset.add);addP(p,a.dataset.s||SZ(p)[Math.min(2,SZ(p).length-1)]);return}
 const q=e.target.closest('[data-q]');if(q){if(rmv>6)return;openQ(+q.dataset.q)}});

/* hero theatre */
const ST=[{id:41,c:'st1',w:'ЛЕГЧЕ',k:'беговая · новинка',t:'мягче<br>каждый км',p:'Сезон бега в Алматы. Подберём пару под ваш темп, доставим за день, оплата Kaspi Red 0·0·12.',a:['ZoomX','мягкая пена'],b:['Air Zoom','упругий отклик']},
 {id:39,c:'st2',w:'ДАЛЬШЕ',k:'беговая · premium',t:'дальше<br>без устали',p:'Для длинных воскресных пробежек по Терренкуру. Примерка перед оплатой.',a:['ReactX','энергия'],b:['Air Zoom','капсулы']},
 {id:2,c:'st3',w:'ГРОМЧЕ',k:'улица · икона',t:'улица<br>на воздухе',p:'Подошва целиком на воздушной подушке. Чёрная классика на каждый день.',a:['VaporMax','подошва Air'],b:['Plus','верх с волнами']}];
const stage=$('#stage'),hero=$('#hero'),hw=$('.hwrap');
stage.innerHTML=ST.map(s=>`<div class="sh" data-q="${s.id}"><span class="fl"><img src="${IMGL(byId(s.id))}" alt="${esc(byId(s.id).n)}" ${s.id===41?'':'loading="lazy"'}></span></div>`).join('');
const shs=$$('#stage .sh');let act=-1;
function setAct(i){if(i===act)return;act=i;const s=ST[i],p=byId(s.id);hero.className='hero '+s.c;$('#bgw').textContent=(s.w+' ').repeat(4);
 $('#hK').textContent=s.k;$('#hT').innerHTML=s.t;$('#hP').textContent=s.p;$('#hPr').textContent=money(p.p);$('#hN').textContent=p.n;$('#hcN').textContent='0'+(i+1);
 $('#sp1b').textContent=s.a[0];$('#sp1s').textContent=s.a[1];$('#sp2b').textContent=s.b[0];$('#sp2s').textContent=s.b[1]}
$('#hAdd').onclick=()=>{const p=byId(ST[act].id);addP(p,'42')};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
function hFrame(){const r=hw.getBoundingClientRect(),tot=r.height-innerHeight,p=cl(-r.top/tot,0,1);if(r.bottom<0||r.top>innerHeight)return;
 const g=p*3,mob=innerWidth<760;setAct(cl(Math.floor(g),0,2));$('#hcB').style.width=(p*100)+'%';
 $('#bgw').style.transform=`translate3d(${-g*26}vw,-50%,0)`;
 let showSpec=false;
 shs.forEach((el,i)=>{let u=g-i-.5;if(i===0)u=Math.max(u,-.3);if(i===2)u=Math.min(u,.3);
  let x=0,ry=0,rz=-8,s=1,o=1,y=0;
  if(u<-.3){const e=cl((-u-.3)/.4,0,1);x=e*90;ry=e*-50;rz=-8-e*25;s=1-e*.35;o=1-e*e}
  else if(u>.3){const e=cl((u-.3)/.4,0,1);x=-e*90;ry=e*40;rz=-8+e*30;s=1+e*.2;y=-e*20;o=1-e}
  else{const h=(u+.3)/.6;rz=-12+h*8;s=1+h*.04;if(i===act)showSpec=true}
  el.style.transform=`translate3d(${x}vw,${y}vh,0) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${s})`;el.style.opacity=o});
 $('#sp1').classList.toggle('on',showSpec&&!mob);$('#sp2').classList.toggle('on',showSpec&&!mob)}
setAct(0);

/* ticker speed */
const tks=$$('.tick div').map(d=>d.getAnimations?d.getAnimations()[0]:null).filter(Boolean);

/* finder */
const SH=P.filter(isSh);
const TAG={1:'s1l',2:'s0d',4:'c1d',6:'s1l',7:'s0l',8:'s1d',9:'c1b',10:'c1l',11:'c2b',38:'r0l',39:'r2d',40:'r2l',41:'r0b',42:'r0l',43:'r2l'};
const Q=[{k:'где',h:'где будете<br>носить?',o:[['r','бег','асфальт, парк, стадион',41],['s','улица','каждый день, город',1],['c','зал','баскетбол, стиль court',11]]},
 {k:'что важнее',h:'что для вас<br>важнее?',o:[['0','мягкость','ноги не устают',38],['2','скорость','лёгкие и упругие',43],['1','стиль','чтобы смотрелось',9]]},
 {k:'цвет',h:'какой<br>цвет?',o:[['l','светлые','белый, бежевый, серый',6],['d','тёмные','чёрный, графит',2],['b','яркие','цвет и акценты',41]]}];
let ans=[],qi=0;
function rSteps(){$('#steps').innerHTML=Q.map((q,i)=>`<button type="button" data-st="${i}" aria-current="${i===qi}" class="${ans[i]!=null?'dn':''}"><i>${ans[i]!=null?'✓':i+1}</i><span>${q.k}<small>${ans[i]!=null?Q[i].o.find(o=>o[0]===ans[i])[1]:'—'}</small></span></button>`).join('')+`<button type="button" data-st="3" aria-current="${qi===3}" class="${qi===3?'dn':''}"><i>★</i><span>результат<small>3 пары</small></span></button>`}
function rQ(){rSteps();const b=$('#qbox');
 if(qi<3){const q=Q[qi];b.innerHTML=`<h3 class="d">${q.h}</h3><div class="opts">${q.o.map(o=>`<button class="opt" type="button" data-o="${o[0]}"><span class="k">0${qi+1}</span><img src="${IMG(byId(o[3]))}" alt="" loading="lazy"><b>${o[1]}</b><span>${o[2]}</span></button>`).join('')}</div>${qi?'<div class="qnav"><button class="btn o" type="button" data-back>назад</button></div>':''}`}
 else{const sc=SH.map(p=>{const t=TAG[p.id];let m=0;if(t[0]===ans[0])m+=3;else if(ans[0]==='s'&&t[0]==='c'||ans[0]==='c'&&t[0]==='s')m+=1.2;if(t[1]===ans[1])m+=2;if(t[2]===ans[2])m+=1.5;return{p,m:Math.min(98,Math.round(52+m*6.6+(p.id%5)))}}).sort((a,b)=>b.m-a.m).slice(0,3);
  b.innerHTML=`<h3 class="d">ваши<br>три пары</h3><div class="res">${sc.map(x=>`<div class="rc"><div class="im" data-q="${x.p.id}" style="cursor:pointer"><img src="${IMG(x.p)}" alt="${esc(x.p.n)}"></div><div class="m">совпадение ${x.m}%<i><b style="width:${x.m}%"></b></i></div><h4>${esc(x.p.n)}</h4><div class="pr">${money(x.p.p)}</div><button class="btn" type="button" data-q="${x.p.id}">выбрать размер</button></div>`).join('')}</div><div class="qnav"><button class="btn o" type="button" data-reset>пройти заново</button></div>`}}
$('#qbox').onclick=e=>{const o=e.target.closest('[data-o]');if(o){ans[qi]=o.dataset.o;qi++;rQ();return}
 if(e.target.closest('[data-back]')){qi=Math.max(0,qi-1);rQ()}if(e.target.closest('[data-reset]')){ans=[];qi=0;rQ()}};
$('#steps').onclick=e=>{const b=e.target.closest('[data-st]');if(!b)return;const i=+b.dataset.st;if(i<=ans.length&&i<=3&&(i<3||ans.length===3)){qi=i;rQ()}};
rQ();

/* shoe wall (pinned horizontal) */
const ww=$('#wall'),wl=$('#wallEl');
wl.innerHTML=SH.map(p=>`<div class="wc" data-q="${p.id}">${p.o?`<span class="bd">−${Math.round((1-p.p/p.o)*100)}%</span>`:p.b?`<span class="bd">${esc(p.b)}</span>`:''}<div class="t"><b>${esc(p.n)}</b><span>${esc(p.c.split('/').slice(0,2).join(' / '))}</span></div><img src="${IMG(p)}" alt="" loading="lazy"><div class="bt"><b>${money(p.p)}</b><button type="button" data-add="${p.id}" data-s="42">+ 42</button></div></div>`).join('');
let wmax=0;function wSize(){wmax=Math.max(0,wl.scrollWidth-innerWidth);ww.style.height=(innerHeight+wmax)+'px'}
let wlast=0;
function wFrame(){const r=ww.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const tot=r.height-innerHeight+1,p=cl(-r.top/tot,0,1);
 wl.style.transform=`translate3d(${-p*wmax}px,0,0)`;$('#wbar').style.width=p*100+'%';const v=cl((p-wlast)*900,-14,14);wlast=p;wl.style.setProperty('--sk',v.toFixed(2)+'deg');$$('.wc').forEach(c=>c.style.setProperty('--sk',v.toFixed(2)+'deg'))}

/* editorial */
const ED=[[12,'fleece'],[18,'tech'],[28,'varsity'],[33,'acg'],[35,'boreas'],[32,'storm']];
$('#ed').innerHTML=ED.map(([id,w])=>{const p=byId(id);return`<div class="ec rv" data-q="${id}"><span class="bgt">${w}</span><img src="${IMG(p)}" alt="${esc(p.n)}" loading="lazy"><div class="lb"><b>${esc(p.n)}<br><small style="color:var(--mut);font-weight:500">${esc(p.st)}</small></b><span>${money(p.p)}</span></div></div>`}).join('');
const ecs=$$('.ec');
function eFrame(){if(innerWidth<760)return;ecs.forEach((c,i)=>{const r=c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const k=(r.top+r.height/2-innerHeight/2)/innerHeight;c.firstElementChild.nextElementSibling.style.setProperty('--py',(k*(i%2?-40:40)).toFixed(1)+'px')})}

/* shop */
const CH=[['all','все'],['обувь','обувь'],['худи','худи'],['куртки','куртки'],['футболки','футболки'],['низ','низ'],['аксессуары','аксессуары'],['sale','sale']];
let fc='all',lim=12;
function card(p){const sale=p.o>0;return`<div class="cd" data-q="${p.id}"><div class="ph tl">${sale?`<span class="bd s">−${Math.round((1-p.p/p.o)*100)}%</span>`:p.b?`<span class="bd">${esc(p.b)}</span>`:''}<img class="${isSh(p)?'sh':''}" src="${IMG(p)}" alt="${esc(p.n)}" loading="lazy"><div class="qs">${SZ(p).slice(0,isSh(p)?5:4).map(s=>`<button type="button" data-add="${p.id}" data-s="${s}">${s==='one size'?'+ в корзину':s}</button>`).join('')}</div></div><h4>${esc(p.n)}</h4><div class="st">${esc(p.st)}</div><div class="pr${sale?' s':''}"><b>${money(p.p)}</b>${sale?`<s>${money(p.o)}</s>`:''}</div></div>`}
function rShop(){let L=P.filter(p=>fc==='all'||(fc==='sale'?p.o>0:p.cat===fc));const s=$('#sort').value;if(s==='lo')L=[...L].sort((a,b)=>a.p-b.p);if(s==='hi')L=[...L].sort((a,b)=>b.p-a.p);
 $('#cnt').textContent=L.length;$('#grid').innerHTML=L.slice(0,lim).map(card).join('');$('#more').style.display=L.length>lim?'':'none'}
$('#chips').innerHTML=CH.map(([k,n])=>`<button type="button" data-c="${k}" aria-pressed="${k===fc}">${n}</button>`).join('');
$('#chips').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;fc=b.dataset.c;lim=12;$$('#chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));rShop()};
$('#sort').onchange=rShop;$('#more').onclick=()=>{lim+=12;rShop()};rShop();

/* card tilt */
let tEl=null,tEv=null,tR=0;
function tilt(){tR=0;if(!tEl)return;const r=tEl.getBoundingClientRect(),x=(tEv.clientX-r.left)/r.width,y=(tEv.clientY-r.top)/r.height;tEl.style.setProperty('--ry',((x-.5)*14).toFixed(2)+'deg');tEl.style.setProperty('--rx',((.5-y)*10).toFixed(2)+'deg')}
if(fine&&!reduce)document.addEventListener('pointermove',e=>{const t=e.target.closest&&e.target.closest('.tl');if(t!==tEl){if(tEl){tEl.classList.remove('mv');tEl.style.setProperty('--rx','0deg');tEl.style.setProperty('--ry','0deg')}tEl=t;if(t)t.classList.add('mv')}tEv=e;if(t&&!tR)tR=requestAnimationFrame(tilt)},{passive:true});

/* run club */
const DS=[[5,'5 км',18,45,43],[10,'10 км',38,90,40],[21.1,'полумарафон',80,180,38],[42.2,'марафон',170,360,41]];
let di=1;
const fmt=m=>{const h=Math.floor(m/60),mm=Math.floor(m%60),ss=Math.round((m*60)%60);return(h?h+':'+String(mm).padStart(2,'0'):mm)+':'+String(ss===60?0:ss).padStart(2,'0')};
function rRun(){const d=DS[di],t=d[2]+(d[3]-d[2])*$('#tr').value/100,pace=t/d[0];$('#tv').textContent=fmt(t);$('#o1').textContent=fmt(pace).replace(/^0:/,'');$('#o2').textContent=(d[0]/(t/60)).toFixed(1);$('#o3').textContent=Math.round(d[0]*68);
 const sid=pace<4.6&&d[0]<=10?39:d[4],p=byId(sid);$('#rec').dataset.q=sid;$('#rec').innerHTML=`<img src="${IMG(p)}" alt=""><div><span>сайт советует под эту дистанцию</span><b>${esc(p.n)}</b><span>${money(p.p)} · нажмите, чтобы открыть</span></div>`}
$('#ds').innerHTML=DS.map((d,i)=>`<button type="button" data-d="${i}" aria-pressed="${i===di}">${d[1]}</button>`).join('');
$('#ds').onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;di=+b.dataset.d;$$('#ds button').forEach(x=>x.setAttribute('aria-pressed',x===b));rRun()};
$('#tr').oninput=rRun;rRun();
const RUNS=[['ср','19:00','Терренкур, Весновка','7 км · лёгкий темп · все уровни'],['чт','20:00','Стадион, интервалы','6 × 800 м · с тренером'],['сб','08:00','Парк Первого Президента','10 км · темп 5:30'],['вс','09:00','Ботанический сад','5 км · для новичков']];
$('#sched').innerHTML='<span class="mono" style="color:rgba(255,255,255,.5);margin-bottom:4px">клубные пробежки · демо-расписание</span>'+RUNS.map((r,i)=>`<div class="sc"><div class="dt">${r[1]}<small>${r[0]}</small></div><div><b>${r[2]}</b><span>${r[3]}</span></div><button type="button" data-rn="${i}" aria-pressed="false">записаться</button></div>`).join('');
$('#sched').onclick=e=>{const b=e.target.closest('[data-rn]');if(!b)return;const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.textContent=on?'вы записаны ✓':'записаться';if(on)toast('напомним в Telegram за 2 часа')};

/* language */
$$('[data-kz]').forEach(e=>e.dataset.ru=e.textContent);
$$('.lang button').forEach(b=>b.onclick=()=>{const kz=b.dataset.l==='kz';$$('.lang button').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-kz]').forEach(e=>e.textContent=kz?e.dataset.kz:e.dataset.ru);document.documentElement.lang=kz?'kk':'ru'});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});
$$('.rv,.hd').forEach(e=>io.observe(e));

/* loop */
let rq=0,lastY=scrollY,vel=0;const rmvT={};let rmv=0;
function frame(){rq=0;const y=scrollY;vel=vel*.8+(y-lastY)*.2;lastY=y;
 if(!reduce){hFrame();wFrame();eFrame();tks.forEach(a=>a.playbackRate=1+Math.min(4,Math.abs(vel)/12))}
 if(Math.abs(vel)>.5)kick()}
function kick(){if(!rq)rq=requestAnimationFrame(frame)}
addEventListener('scroll',kick,{passive:true});addEventListener('resize',()=>{wSize();kick()});
document.addEventListener('pointerdown',()=>{rmv=0});
wSize();if(reduce){shs.forEach((el,i)=>el.style.opacity=i===0?1:0)}frame();
addEventListener('load',()=>{wSize();kick()});
window.__ready=true;
})();
