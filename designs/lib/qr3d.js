/* newwave — Qazaq Republic concept: 3D yurt showroom, 3D catalog, embroidery atelier, 3D gift box */
import * as THREE from 'three';
import {SVGLoader} from './SVGLoader.js';

const $=s=>document.querySelector(s);
const PF=window.__prof={};const pf=(k,t0)=>{PF[k]=(PF[k]||0)+performance.now()-t0};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const money=n=>n.toLocaleString('ru-RU').replace(/,/g,' ')+' ₸';
const F=s=>`800 ${s}px Onest`;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ss=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
const lerp=(a,b,t)=>a+(b-a)*t;
function shade(hex,p){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=p<0?0:255,q=Math.abs(p);r=Math.round((t-r)*q+r);g=Math.round((t-g)*q+g);b=Math.round((t-b)*q+b);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
const lum=hex=>{const n=parseInt(hex.slice(1),16);return ((n>>16)*.299+(n>>8&255)*.587+(n&255)*.114)/255};
const portrait=innerWidth<innerHeight*.9;
const DPR=Math.min(devicePixelRatio,1)*(portrait?.85:1);

/* ───────── data ───────── */
const W='#f3f2ee',N='#1d2a48',INK='#111111';
const P=[
 {id:1,n:'футболка jaqsy künder',cat:'футболка',img:'tee-kunder',p:11690,o:12990,nw:1,c:[['#e6b545','','жёлтая']]},
 {id:2,n:'рубашка qrc basic',cat:'рубашка',img:'shirt-qrc',p:13290,o:18990,nw:1,c:[['#9fb3e0','','голубая']]},
 {id:3,n:'свитшот qrc',cat:'свитшот',img:'sweat-qrc',p:16090,o:22990,nw:1,c:[['#1f4fc4','','синий']]},
 {id:4,n:'худи bornqazaq',cat:'худи',img:'hoodie-bornqazaq',p:21590,o:26990,nw:1,c:[['#b4b6b8','','серый меланж']]},
 {id:5,n:'бомбер qr',cat:'верх',img:'bomber',p:44990,o:49990,nw:1,c:[['#3c3e41','','графит']]},
 {id:6,n:'джинсы baggy',cat:'низ',img:'jeans',p:23990,o:29990,c:[['#8fb0d6','','голубые']],sz:['28','30','32','34']},
 {id:7,n:'футболка düisenbi',cat:'футболка',img:'tee-duisenbi',p:10790,o:11990,nw:1,c:[['#efe9d9','','молочная']]},
 {id:8,n:'кепка qr',cat:'головной убор',img:'cap-qr',p:10790,o:11990,nw:1,c:[['#7d1f2a','','бордовая']],sz:['one size']},
 {id:9,n:'шоппер sömke',cat:'сумка',img:'tote-somke',p:8990,o:9990,c:[['#1b2238','','тёмно-синий']],sz:['one size']}];
const P2=[{"id": 101, "n": "шапка basic т. зелёная", "cat": "головной убор", "img": "all/01", "p": 6390, "o": 7990, "nw": 1, "c": [["#888", "", ""]], "sz": ["one size"]}, {"id": 102, "n": "куртка puffer морской синий", "cat": "верх", "img": "all/02", "p": 39990, "o": 49990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 103, "n": "худи kunder серый меланж", "cat": "худи", "img": "all/03", "p": 24290, "o": 26990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 104, "n": "шапка striped т. синяя-т. зелёная", "cat": "головной убор", "img": "all/04", "p": 8090, "o": 8990, "nw": 1, "c": [["#888", "", ""]], "sz": ["one size"]}, {"id": 105, "n": "шапка basic небесно голубая", "cat": "головной убор", "img": "all/05", "p": 6390, "o": 7990, "nw": 1, "c": [["#888", "", ""]], "sz": ["one size"]}, {"id": 106, "n": "куртка long серая", "cat": "верх", "img": "all/06", "p": 53990, "o": 59990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 107, "n": "брюки jogger basic qrc темно-зелёные", "cat": "низ", "img": "all/07", "p": 19190, "o": 23990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 108, "n": "куртка puffer черная", "cat": "верх", "img": "all/08", "p": 44990, "o": 49990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 109, "n": "кепка denim синяя", "cat": "головной убор", "img": "all/09", "p": 10790, "o": 11990, "nw": 1, "c": [["#888", "", ""]], "sz": ["one size"]}, {"id": 110, "n": "футболка sandwich белая", "cat": "футболка", "img": "all/10", "p": 8390, "o": 13990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 111, "n": "сумка messenger чёрная", "cat": "сумка", "img": "all/11", "p": 11990, "o": 14990, "nw": 1, "c": [["#888", "", ""]], "sz": ["one size"]}, {"id": 112, "n": "кепка basic синяя", "cat": "головной убор", "img": "all/12", "p": 8090, "o": 8990, "nw": 1, "c": [["#888", "", ""]], "sz": ["one size"]}, {"id": 113, "n": "футболка polo qrc темно-синяя", "cat": "футболка", "img": "all/13", "p": 9790, "o": 13990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 114, "n": "брюки jogger basic qrc чёрные", "cat": "низ", "img": "all/14", "p": 23990, "o": 23990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 115, "n": "жилетка terry bear темно-синяя", "cat": "дети", "img": "all/15", "p": 17090, "o": 18990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 116, "n": "брюки jogger basic qrc темно-синие", "cat": "низ", "img": "all/16", "p": 19190, "o": 23990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 117, "n": "брюки jogger basic qrc серый меланж", "cat": "низ", "img": "all/17", "p": 23990, "o": 23990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 118, "n": "рубашка qrc basic голубая", "cat": "рубашка", "img": "all/18", "p": 13290, "o": 18990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 119, "n": "рубашка qrc basic морской синий", "cat": "рубашка", "img": "all/19", "p": 13290, "o": 18990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 120, "n": "свитшот polo basic qrd темно-синий", "cat": "свитшот", "img": "all/20", "p": 16090, "o": 22990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 121, "n": "свитшот polo basic qrd серый меланж", "cat": "свитшот", "img": "all/21", "p": 18390, "o": 22990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 122, "n": "свитшот polo basic qrd бордовый", "cat": "свитшот", "img": "all/22", "p": 20690, "o": 22990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 123, "n": "худи basic qrd жёлтый", "cat": "худи", "img": "all/23", "p": 20690, "o": 22990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 124, "n": "худи basic qrd темно зелёный", "cat": "худи", "img": "all/24", "p": 20690, "o": 22990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 125, "n": "худи bear коричневый", "cat": "худи", "img": "all/25", "p": 22490, "o": 24990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 126, "n": "худи collective морской синий", "cat": "худи", "img": "all/26", "p": 21590, "o": 26990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 127, "n": "худи collective чёрный", "cat": "худи", "img": "all/27", "p": 13500, "o": 26990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 128, "n": "худи overfit basic qrc голубой", "cat": "худи", "img": "all/28", "p": 26090, "o": 28990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 129, "n": "худи overfit basic qrc темно-серый", "cat": "худи", "img": "all/29", "p": 26090, "o": 28990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 130, "n": "худи overfit basic qrc темно-зелёный", "cat": "худи", "img": "all/30", "p": 26090, "o": 28990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 131, "n": "худи overfit basic qrc темно-синий", "cat": "худи", "img": "all/31", "p": 26090, "o": 28990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 132, "n": "худи overfit buginemes темно-серый", "cat": "худи", "img": "all/32", "p": 22390, "o": 27990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 133, "n": "свитшот basic qrd темно-зелёный", "cat": "свитшот", "img": "all/33", "p": 17990, "o": 19990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 134, "n": "свитшот kunder серый меланж", "cat": "свитшот", "img": "all/34", "p": 16090, "o": 22990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 135, "n": "свитшот kunder жёлтый", "cat": "свитшот", "img": "all/35", "p": 18390, "o": 22990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 136, "n": "свитшот overfit basic qrm антрацит", "cat": "свитшот", "img": "all/36", "p": 13000, "o": 25990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 137, "n": "свитшот overfit basic qrm синий", "cat": "свитшот", "img": "all/37", "p": 18190, "o": 25990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 138, "n": "свитшот overfit basic qrc жёлтый", "cat": "свитшот", "img": "all/38", "p": 24290, "o": 26990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 139, "n": "свитшот overfit basic qrc темно-серый", "cat": "свитшот", "img": "all/39", "p": 18890, "o": 26990, "nw": 1, "c": [["#888", "", ""]]}, {"id": 140, "n": "свитшот overfit basic qrc синий", "cat": "свитшот", "img": "all/40", "p": 24290, "o": 26990, "nw": 1, "c": [["#888", "", ""]]}];
P.push(...P2);
const sel={};const szOf=p=>p.sz||['XS','S','M','L','XL'];

/* ───────── fabric + embroidery ───────── */
function fillP(x,d,col){x.fillStyle=col;x.fill(new Path2D(d))}
function seam(x,d,c,al=.55){x.save();x.strokeStyle=lum(c)>.6?`rgba(0,0,0,${al*.6})`:`rgba(255,255,255,${al*.45})`;x.lineWidth=1.4;x.setLineDash([4,3]);x.stroke(new Path2D(d));x.restore()}
function rib(x,c,rs,col){rs.forEach(([x0,y0,x1,y1])=>{x.fillStyle=col||shade(c,-.18);x.fillRect(x0,y0,x1-x0,y1-y0);x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=1;for(let X=x0+2;X<x1;X+=3.2){x.beginPath();x.moveTo(X,y0);x.lineTo(X,y1);x.stroke()}
 if(BUMP){BUMP.fillStyle='#5a5a5a';BUMP.fillRect(x0,y0,x1-x0,y1-y0);BUMP.fillStyle='#b0b0b0';for(let X=x0+1;X<x1;X+=3.2)BUMP.fillRect(X,y0,1.4,y1-y0)}})}
function orn(x,cx,cy,s,col,lw=6){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';
 for(let k=0;k<4;k++){x.rotate(Math.PI/2);x.beginPath();x.moveTo(0,0);x.bezierCurveTo(0,-40,30,-60,50,-40);x.bezierCurveTo(66,-24,50,-4,36,-14);x.stroke();x.beginPath();x.moveTo(0,0);x.bezierCurveTo(0,-40,-30,-60,-50,-40);x.bezierCurveTo(-66,-24,-50,-4,-36,-14);x.stroke()}x.restore()}
let BUMP=null;
const mc=document.createElement('canvas').getContext('2d');
function fitSize(t,maxW,s){mc.font=F(s);const w=mc.measureText(t).width;return w>maxW?s*maxW/w:s}
function emb(x,txt,cx,cy,size,thread){const sc=x.__s;const m=document.createElement('canvas');m.width=x.canvas.width;m.height=x.canvas.height;const mx=m.getContext('2d');mx.setTransform(x.getTransform());
 if(txt==='@orn')orn(mx,cx,cy,size/60,'#000',9);else{mx.font=F(size);mx.textAlign='center';mx.textBaseline='middle';mx.fillText(txt,cx,cy);mx.lineWidth=size*.05;mx.lineJoin='round';mx.strokeText(txt,cx,cy)}
 const st=document.createElement('canvas');st.width=m.width;st.height=m.height;const sx=st.getContext('2d');
 sx.fillStyle=thread;sx.fillRect(0,0,st.width,st.height);const step=Math.max(2,sc*.9);
 for(let k=-st.height;k<st.width;k+=step){const l=Math.random()*.28-.14;sx.strokeStyle=l>0?`rgba(255,255,255,${l+.05})`:`rgba(0,0,0,${-l+.08})`;sx.lineWidth=step*.55;sx.beginPath();sx.moveTo(k,st.height);sx.lineTo(k+st.height*.55,0);sx.stroke()}
 sx.globalCompositeOperation='destination-in';sx.drawImage(m,0,0);
 x.save();x.setTransform(1,0,0,1,0,0);
 const sh=document.createElement('canvas');sh.width=m.width;sh.height=m.height;const shx=sh.getContext('2d');shx.drawImage(m,0,0);shx.globalCompositeOperation='source-in';shx.fillStyle='#000';shx.fillRect(0,0,sh.width,sh.height);
 x.globalAlpha=.45;x.filter=`blur(${sc*.5}px)`;x.drawImage(sh,sc*.5,sc*.9);x.filter='none';x.globalAlpha=1;x.drawImage(st,0,0);
 const hl=document.createElement('canvas');hl.width=m.width;hl.height=m.height;const hx=hl.getContext('2d');hx.drawImage(m,0,0);hx.globalCompositeOperation='source-in';hx.fillStyle='rgba(255,255,255,.35)';hx.fillRect(0,0,hl.width,hl.height);hx.globalCompositeOperation='destination-out';hx.drawImage(m,sc*.8,sc*.8);
 x.drawImage(hl,0,0);x.restore();
 if(BUMP){BUMP.save();BUMP.setTransform(1,0,0,1,0,0);BUMP.globalAlpha=.9;BUMP.drawImage(st,0,0);BUMP.globalCompositeOperation='lighter';BUMP.globalAlpha=.55;BUMP.drawImage(m,0,0);BUMP.restore()}}
// multi-line text fitted into a width
function embT(x,t,cx,cy,maxW,size,thread){if(!t)return;const L=t.split('\n');const s=Math.min(...L.map(l=>fitSize(l,maxW,size)));L.forEach((l,i)=>emb(x,l,cx,cy+(i-(L.length-1)/2)*s*1.05,s,thread))}
function stripes(x,col,y0,y1,step,w){x.fillStyle=col;for(let y=y0;y<y1;y+=step)x.fillRect(0,y,400,w)}

const G3={
 hoodie:{vb:[300,340],o:['M95 40c12-22 98-22 110 0l38 18c22 10 34 26 40 50l14 120c2 10-6 16-16 16h-20l-4-70-2 160c0 6-4 8-10 8H55c-6 0-10-2-10-8L43 174l-4 70H19c-10 0-18-6-16-16l14-120c6-24 18-40 40-50z'],
  det:(x,c,a,t)=>{fillP(x,'M98 42c4 46 100 46 104 0-8 40-96 40-104 0z',shade(c,-.5));fillP(x,'M100 214h100l10 46H90z',shade(c,-.1));seam(x,'M100 214h100l10 46H90z',c);
   x.strokeStyle=shade(c,.45);x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(114,72);x.lineTo(118,118);x.moveTo(186,72);x.lineTo(182,118);x.stroke();rib(x,c,[[45,312,255,328],[17,232,41,244],[259,232,283,244]]);embT(x,t,150,166,150,t.includes('\n')?30:36,a)}},
 tee:{vb:[300,320],o:['M105 20c10 18 80 18 90 0l70 30 30 70-44 18-14-26v196H63V112l-14 26-44-18 30-70z'],
  det:(x,c,a,t)=>{x.strokeStyle=shade(c,-.4);x.lineWidth=9;x.beginPath();x.moveTo(105,22);x.bezierCurveTo(115,44,185,44,195,22);x.stroke();seam(x,'M63 112v196h174V112',c);embT(x,t,150,128,140,34,a)}},
 sweat:{vb:[300,330],o:['M104 26c12 14 80 14 92 0l46 18c20 9 32 24 38 48l16 152c1 10-6 16-15 16h-22l-6-100v148c0 6-4 8-10 8H55c-6 0-10-2-10-8V158l-6 100H17c-9 0-16-6-15-16L18 92c6-24 18-39 38-48z'],
  det:(x,c,a,t,st)=>{if(st){stripes(x,st,70,300,26,9)}x.strokeStyle=shade(c,-.25);x.lineWidth=11;x.beginPath();x.moveTo(104,28);x.bezierCurveTo(116,44,184,44,196,28);x.stroke();
   rib(x,c,[[45,298,255,316],[16,244,40,258],[259,246,283,260]]);seam(x,'M56 44l-2 116M244 44l2 116',c,.3);embT(x,t,150,128,140,32,a)}},
 puffer:{vb:[320,350],bev:30,bs:7,rough:.42,o:['M116 18h88v24l58 16c24 9 36 28 40 54l14 172c1 10-6 16-15 16h-26l-8-112v152c0 6-4 8-10 8H71c-6 0-10-2-10-8V188l-8 112H27c-9 0-16-6-15-16l14-172c4-26 16-45 40-54l50-16z'],
  det:(x,c,a,t)=>{for(let y=52;y<350;y+=30){const g=x.createLinearGradient(0,y,0,y+30);g.addColorStop(0,shade(c,-.16));g.addColorStop(.5,shade(c,.05));g.addColorStop(1,shade(c,-.16));x.fillStyle=g;x.fillRect(0,y,320,30);
    if(BUMP){const b=BUMP.createLinearGradient(0,y,0,y+30);b.addColorStop(0,'#202020');b.addColorStop(.5,'#e0e0e0');b.addColorStop(1,'#202020');BUMP.fillStyle=b;BUMP.fillRect(0,y,320,30)}
    x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1.2;x.beginPath();x.moveTo(0,y);x.lineTo(320,y);x.stroke()}
   fillP(x,'M116 18h88v24h-88z',shade(c,-.15));seam(x,'M116 30h88',c);x.strokeStyle='#9a9a9a';x.lineWidth=3.5;x.beginPath();x.moveTo(160,18);x.lineTo(160,348);x.stroke();x.fillStyle='#c9c9c9';x.fillRect(156,40,8,16);
   embT(x,t,112,92,70,13,a)}},
 shirt:{vb:[300,330],o:['M112 18l38 14 38-14 58 24c16 8 24 22 26 40l16 196h-38l-14-150v186H60V128L46 278H8l16-196c2-18 10-32 26-40z'],
  det:(x,c,a,t)=>{x.strokeStyle='rgba(0,0,0,.06)';x.lineWidth=1;for(let X=0;X<300;X+=5){x.beginPath();x.moveTo(X,0);x.lineTo(X,330);x.stroke()}
   fillP(x,'M112 18l38 14-18 34z',shade(c,.12));fillP(x,'M188 18l-38 14 18 34z',shade(c,.12));seam(x,'M112 18l38 14-18 34z',c);seam(x,'M188 18l-38 14 18 34z',c);
   x.fillStyle=shade(c,-.06);x.fillRect(143,34,14,280);seam(x,'M143 34v280M157 34v280',c,.4);[64,104,144,184,224,264,300].forEach(y=>{x.fillStyle='#efece4';x.beginPath();x.arc(150,y,4.2,0,7);x.fill();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;x.stroke()});
   fillP(x,'M80 112h44v50l-22 8-22-8z',shade(c,-.04));seam(x,'M80 112h44v50l-22 8-22-8z',c);rib(x,c,[[9,264,47,278],[249,264,287,278]],shade(c,-.08));embT(x,t,102,100,40,11,a)}},
 beanie:{vb:[300,230],bev:34,o:['M40 214V130c0-66 50-104 110-104s110 38 110 104v84z'],
  det:(x,c,a,t)=>{x.strokeStyle='rgba(0,0,0,.14)';x.lineWidth=2;for(let X=40;X<262;X+=6){x.beginPath();x.moveTo(X,20);x.lineTo(X,214);x.stroke()}
   if(BUMP){BUMP.fillStyle='#d0d0d0';for(let X=40;X<262;X+=6)BUMP.fillRect(X+1,20,3,200)}
   rib(x,c,[[40,140,260,214]],shade(c,-.06));x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=1.5;x.beginPath();x.moveTo(40,140);x.lineTo(260,140);x.stroke();
   fillP(x,'M124 160h52v30h-52z',shade(c,-.32));seam(x,'M126 162h48v26h-48z',c,.6);embT(x,t,150,175,44,13,a)}},
 cap:{vb:[300,220],bev:40,o:['M40 140c0-70 50-110 115-110s105 40 105 104z','M28 140c60-14 200-16 266 6-8 26-70 40-140 34-60-4-116-14-126-40z'],
  det:(x,c,a,t)=>{fillP(x,'M28 140c60-14 200-16 266 6-8 26-70 40-140 34-60-4-116-14-126-40z',shade(c,-.2));seam(x,'M152 30v108',c);seam(x,'M96 44l20 94',c);seam(x,'M210 48l-14 90',c);[150,170].forEach(y=>seam(x,`M40 ${y-2}c70-14 190-14 250 6`,c,.3));embT(x,t,153,102,110,30,a)}},
 pants:{vb:[240,360],o:['M40 16h160l18 330h-82l-16-220-16 220H22z'],
  det:(x,c,a,t)=>{x.fillStyle=shade(c,-.3);x.fillRect(40,16,160,22);seam(x,'M40 38h160',c);fillP(x,'M30 170h60v56H34z',shade(c,-.08));fillP(x,'M210 170h-60v56h56z',shade(c,-.08));seam(x,'M30 170h60v56H34z',c);seam(x,'M210 170h-60v56h56z',c);seam(x,'M120 40v80',c,.4);
   x.strokeStyle='#e8e4d8';x.lineWidth=2.5;x.beginPath();x.moveTo(112,38);x.bezierCurveTo(108,60,100,64,96,74);x.moveTo(128,38);x.bezierCurveTo(132,60,140,64,144,74);x.stroke();rib(x,c,[[22,326,104,346],[136,326,218,346]]);embT(x,t,176,64,50,14,a)}}};

function knit(w,h,c,amp=6,cell=4){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');
 const bv=document.createElement('canvas');bv.width=w;bv.height=h;const bx=bv.getContext('2d');
 x.fillStyle=c;x.fillRect(0,0,w,h);const id=x.getImageData(0,0,w,h),d=id.data,bd=bx.createImageData(w,h),bb=bd.data;const mel=c==='#a9abad';
 for(let y=0;y<h;y++)for(let X=0;X<w;X++){const i=(y*w+X)*4;let kn=((X%cell<cell/2)!==(((y/(cell/2))|0)%2===0)?amp:-amp)+(Math.random()-.5)*amp*1.6;if(mel)kn+=(Math.random()-.5)*26;d[i]+=kn;d[i+1]+=kn;d[i+2]+=kn;bb[i]=bb[i+1]=bb[i+2]=128+kn*3;bb[i+3]=255}
 x.putImageData(id,0,0);bx.putImageData(bd,0,0);return [cv,x,bv,bx]}
function tex(cv,W,H,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.flipY=false;if(W)t.repeat.set(1/W,1/H);t.anisotropy=4;return t}
const shapeCache={};
function svgShapes(k){if(shapeCache[k])return shapeCache[k];const g=G3[k],[W,H]=g.vb;const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${g.o.map(d=>`<path d="${d}"/>`).join('')}</svg>`;
 const data=new SVGLoader().parse(svg);const sh=[];data.paths.forEach(p=>SVGLoader.createShapes(p).forEach(s=>sh.push(s)));return shapeCache[k]=sh}
const TS=4;const geoCache={};
function garGeo(k){if(geoCache[k])return geoCache[k];const g=G3[k],[W,H]=g.vb;
 const geo=new THREE.ExtrudeGeometry(svgShapes(k),{depth:6,bevelEnabled:true,bevelThickness:g.bev||22,bevelSize:g.bev?6:9,bevelSegments:10,curveSegments:28});
 // split lid group: first half = back faces, second half = front faces (three.js builds bottom lids first)
 const g0=geo.groups[0],g1=geo.groups[1];const half=g0.count/2;geo.clearGroups();geo.addGroup(0,half,1);geo.addGroup(half,half,0);geo.addGroup(g1.start,g1.count,1);
 geo.translate(-W/2,-H/2,-3);return geoCache[k]=geo}
function garment(k,c,a,t='',st=''){const g=G3[k];const [W,H]=g.vb;const [cv,x,bv,bx]=knit(W*TS,H*TS,c);x.__s=TS;
 x.setTransform(TS,0,0,TS,0,0);BUMP=bx;BUMP.setTransform(TS,0,0,TS,0,0);g.det(x,c,a,t,st);BUMP=null;
 const [bc,bxx]=knit(W,H,shade(c,-.06),4,2);
 const front=new THREE.MeshStandardMaterial({map:tex(cv,W,H),bumpMap:tex(bv,W,H,false),bumpScale:g.bs||2.6,roughness:g.rough||.9,metalness:0,envMapIntensity:g.rough?.8:.4});
 const back=new THREE.MeshStandardMaterial({map:tex(bc,W,H),roughness:g.rough||.92,metalness:0,envMapIntensity:.35});
 const m=new THREE.Mesh(garGeo(k),[front,back]);const fs=Math.min(4.2/H,3.5/W);m.scale.set(fs,-fs,fs*(g.bev?1:.9));const grp=new THREE.Group();grp.add(m);grp.userData.mats=[front,back];return grp}
// real product photo -> inflated 3D: alpha mask, distance field, pillow profile; blurred photo on the back
const loadImg=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
async function photoObj(p){const _t=performance.now();try{return await photoObj0(p)}finally{pf('photo',_t)}}
async function photoObj0(p){const im=await loadImg('img/qazaqrepublic/'+p.img+'.webp');const w=im.width,h=im.height;
 const GW=120,GH=Math.round(GW*h/w);const [sc,sx]=cvsP(GW,GH);sx.drawImage(im,0,0,GW,GH);const al=sx.getImageData(0,0,GW,GH).data;
 const n=GW*GH,d=new Float32Array(n);for(let i=0;i<n;i++)d[i]=al[i*4+3]>110?1e9:0;
 const S2=1.4142;for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const i=y*GW+x;if(!d[i])continue;let v=d[i];if(x>0)v=Math.min(v,d[i-1]+1);if(y>0){v=Math.min(v,d[i-GW]+1);if(x>0)v=Math.min(v,d[i-GW-1]+S2);if(x<GW-1)v=Math.min(v,d[i-GW+1]+S2)}if(x===0||y===0||x===GW-1||y===GH-1)v=Math.min(v,1);d[i]=v}
 for(let y=GH-1;y>=0;y--)for(let x=GW-1;x>=0;x--){const i=y*GW+x;if(!d[i])continue;let v=d[i];if(x<GW-1)v=Math.min(v,d[i+1]+1);if(y<GH-1){v=Math.min(v,d[i+GW]+1);if(x<GW-1)v=Math.min(v,d[i+GW+1]+S2);if(x>0)v=Math.min(v,d[i+GW-1]+S2)}d[i]=v}
 const fs=Math.min(4.2/h,3.6/w),W3=w*fs,H3=h*fs,RC=14,DEP=.24;
 const geo=new THREE.PlaneGeometry(W3,H3,GW-1,GH-1);const pa=geo.attributes.position;const z=new Float32Array(n);
 for(let i=0;i<n;i++){const t=Math.min(d[i]/RC,1);z[i]=DEP*Math.sqrt(1-(1-t)*(1-t))}
 for(let k=0;k<2;k++)for(let y=1;y<GH-1;y++)for(let x=1;x<GW-1;x++){const i=y*GW+x;if(d[i])z[i]=(z[i]*4+z[i-1]+z[i+1]+z[i-GW]+z[i+GW])/8}
 for(let i=0;i<n;i++)pa.setZ(i,z[i]);geo.computeVertexNormals();
 const ft=new THREE.Texture(im);ft.needsUpdate=true;ft.colorSpace=THREE.SRGBColorSpace;ft.anisotropy=8;
 const [mc2,mx2]=cvsP(GW,GH);const md=mx2.createImageData(GW,GH);for(let i=0;i<n;i++){const v=clamp((d[i]-9)/8)*255;md.data[i*4+3]=v}mx2.putImageData(md,0,0);
 const [sm,smx]=cv2(Math.ceil(w/14),Math.ceil(h/14));smx.drawImage(im,0,0,sm.width,sm.height);const [bl,blx]=cv2(w,h);blx.imageSmoothingQuality='high';blx.drawImage(sm,0,0,w,h);blx.globalCompositeOperation='destination-in';blx.imageSmoothingEnabled=true;blx.drawImage(mc2,0,0,w,h);
 const [bc,bx]=cv2(w,h);bx.translate(w,0);bx.scale(-1,1);bx.drawImage(im,0,0);bx.drawImage(bl,0,0);const bt=new THREE.CanvasTexture(bc);bt.colorSpace=THREE.SRGBColorSpace;
 const front=new THREE.MeshStandardMaterial({map:ft,alphaTest:.5,roughness:.88,metalness:0,envMapIntensity:.3});const back=new THREE.MeshStandardMaterial({map:bt,alphaTest:.5,roughness:.92,envMapIntensity:.25,color:'#d8d8d8'});
 const grp=new THREE.Group();const mf=new THREE.Mesh(geo,front);const mb=new THREE.Mesh(geo,back);mb.scale.z=-1;mb.rotation.y=0;grp.add(mf,mb);grp.userData.mats=[front,back];return grp}
function cv2(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')]}
function cvsP(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d',{willReadFrequently:true})]}
function disposeG(o){o.userData.mats?.forEach(m=>{m.map?.dispose();m.bumpMap?.dispose();m.dispose()})}

/* ───────── shared offscreen renderer (cards, snaps) ───────── */
function envMap(r){const s=new THREE.Scene();s.add(new THREE.Mesh(new THREE.BoxGeometry(20,20,20),new THREE.MeshBasicMaterial({color:0x2a2a2a,side:THREE.BackSide})));
 [[0,8,0,14,1,14,0xffffff],[-9,2,4,1,8,8,0xfff1e0],[9,0,-3,1,6,10,0xe0ecff],[0,-2,9,10,4,1,0xffffff]].forEach(([x,y,z,w,h,d,c])=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:c}));q.position.set(x,y,z);s.add(q)});
 const pm=new THREE.PMREMGenerator(r);const t=pm.fromScene(s,.04).texture;pm.dispose();return t}
function lights(s){s.add(new THREE.AmbientLight(0xffffff,.7));s.add(new THREE.HemisphereLight(0xffffff,0x332211,.7));
 [[-3,4,6,2.4],[5,-1,-3,1.1],[4,0,5,.6],[-5,2,-4,1.2]].forEach(([x,y,z,i])=>{const l=new THREE.DirectionalLight(0xffffff,i);l.position.set(x,y,z);s.add(l)})}
function mkR(canvas,alpha=true){const r=new THREE.WebGLRenderer({canvas:canvas||undefined,antialias:false,powerPreference:'high-performance',alpha,preserveDrawingBuffer:!canvas});r.toneMapping=THREE.ACESFilmicToneMapping;r.outputColorSpace=THREE.SRGBColorSpace;if(alpha)r.setClearColor(0,0);return r}
const gR=mkR(null);let gw=0,gh=0;const gS=new THREE.Scene();gS.environment=envMap(gR);gS.environmentIntensity=.55;lights(gS);
const gC=new THREE.PerspectiveCamera(30,4/5,.1,50);gC.position.set(0,0,10.4);
const cache=new Map();
function mk(p,v=0){return cache.get(p.id)}
const building=new Map();function ensure(p){if(cache.has(p.id))return Promise.resolve(cache.get(p.id));if(!building.has(p.id))building.set(p.id,photoObj(p).then(o=>{cache.set(p.id,o);return o}));return building.get(p.id)}
function snap(o,w,h,ry=-.4){gR.setSize(w,h,false);gw=gh=0;gC.aspect=w/h;gC.updateProjectionMatrix();o.rotation.set(.05,ry,0);o.position.set(0,0,0);gS.add(o);gR.render(gS,gC);gS.remove(o);return gR.domElement.toDataURL('image/png')}
const thumbs=new Map();function thumb(p,v){const k=p.id+'-'+v;if(!thumbs.has(k))thumbs.set(k,snap(mk(p,v),144,176));return thumbs.get(k)}

/* ───────── cart + toast ───────── */
const KEY='qr-concept-cart';let cart=[];try{cart=JSON.parse(sessionStorage.getItem(KEY)||'[]')}catch(e){}
let tt;function toast(s){const t=$('#toast');t.textContent=s;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200)}
function addItem(it){cart.push(it);save();toast(`${it.n} — в корзине`);$('#cartBtn').animate([{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:350})}
function save(){try{sessionStorage.setItem(KEY,JSON.stringify(cart))}catch(e){}rCart()}
function rCart(){$('#cartN').textContent=cart.length;const t=cart.reduce((s,x)=>s+x.p,0);$('#tot').textContent=money(t);$('#mdSum').textContent=money(t);
 $('#ls').innerHTML=cart.length?cart.map((x,i)=>`<div class="li"><div class="th">${x.img?`<img src="${x.img}" alt="" width="72" height="88">`:''}</div><div><b>${x.n}</b><small>${x.s}</small><button type="button" data-r="${i}">удалить</button></div><b>${money(x.p)}</b></div>`).join(''):'<div class="em">Корзина пуста.<br>Добавьте вещь из каталога или из юрты.</div>';
 $('#pay').disabled=!cart.length;$('#pay').style.opacity=cart.length?1:.4}
$('#ls').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){cart.splice(+b.dataset.r,1);save()}});
const open=v=>{$('#dr').classList.toggle('on',v);$('#ov').classList.toggle('on',v);if(v)rCart()};
$('#cartBtn').onclick=()=>open(true);$('#drX').onclick=()=>open(false);$('#ov').onclick=()=>{open(false);$('#md').classList.remove('on','paid')};
$('#pay').onclick=()=>{if(!cart.length)return;open(false);$('#ov').classList.add('on');
 try{const q=qrcode(0,'M');q.addData('https://kaspi.kz/pay/qazaqrepublic-demo-'+Date.now());q.make();$('#qr').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){}
 $('#ordN').textContent='QR-'+(1000+Math.floor(Math.random()*9000));$('#md').classList.add('on')};
$('#paid').onclick=()=>$('#md').classList.add('paid');
$('#mdX').onclick=()=>{$('#md').classList.remove('on','paid');$('#ov').classList.remove('on');cart=[];save()};
addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);$('#md').classList.remove('on','paid')}});
rCart();

/* ───────── language ───────── */
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{const kz=b.dataset.l==='kz';document.documentElement.lang=kz?'kk':'ru';
 document.querySelectorAll('.lang button').forEach(q=>q.setAttribute('aria-pressed',q===b));
 document.querySelectorAll('[data-kz]').forEach(el=>{if(!el.dataset.ru)el.dataset.ru=el.textContent;el.textContent=kz?el.dataset.kz:el.dataset.ru})});

/* ───────── reveal ───────── */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

await document.fonts.load(F(64),'qazaq republic әөүұқғңіһ');await document.fonts.load('500 12px "JetBrains Mono"');
const frameYield=()=>new Promise(r=>requestAnimationFrame(()=>r()));

for(const p of P.filter(p=>p.id<100)){await ensure(p);await new Promise(r=>setTimeout(r,0))}
/* ───────── catalog ───────── */
const cats=['все',...new Set(P.map(p=>p.cat))];let cat='все',shown=12;
function rShop(){const L=P.filter(p=>cat==='все'||p.cat===cat);$('#more').hidden=L.length<=shown;$('#more').textContent=`показать ещё · ${L.length-shown}`;$('#grid').innerHTML=L.slice(0,shown).map(p=>{const v=sel[p.id]||0;const off=Math.round((1-p.p/p.o)*100);
 return `<article class="pc" id="p-${p.id}"><div class="ph"><div class="bd">${p.nw?'<span>новинка</span>':''}<span class="s">-${off}%</span></div><span class="h3 mono">3D</span>
  <img class="pi" src="img/qazaqrepublic/${p.img}.webp" alt="${p.n}" loading="lazy" decoding="async" draggable="false"><canvas class="g3" data-id="${p.id}" aria-label="3D-модель: ${p.n}, ${p.c[v][2]}. Тяните, чтобы повернуть"></canvas>
  <div class="q">${szOf(p).map(s=>`<button type="button" data-add="${p.id}" data-s="${s}" aria-label="Добавить ${p.n}, размер ${s}">${s}</button>`).join('')}</div></div>
  <div class="nm">${p.n} ${p.c[v][2]}</div><div class="pr"><b>${money(p.p)}</b><s>${money(p.o)}</s></div>
  <div class="sw">${p.c.length<2?'':p.c.map((c,i)=>`<button type="button" style="--c:${c[0]}" data-sw="${p.id}" data-v="${i}" aria-pressed="${i===v}" aria-label="Цвет: ${c[2]}"></button>`).join('')}</div></article>`}).join('');shop3d()}
$('#grid').addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a){const p=P.find(q=>q.id===+a.dataset.add);const v=sel[p.id]||0;addItem({n:`${p.n} ${p.c[v][2]}`.trim(),s:'размер '+a.dataset.s,p:p.p,img:mk(p)?thumb(p,v):`img/qazaqrepublic/${p.img}.webp`});return}
 const s=e.target.closest('[data-sw]');if(s){sel[+s.dataset.sw]=+s.dataset.v;rShop()}});
$('#more').onclick=()=>{shown+=12;rShop()};
// category circles — rendered 3D thumbnails
$('#cats').innerHTML=cats.map(c=>{const p=P.find(q=>q.cat===c);return `<button class="cat" type="button" data-c="${c}" aria-pressed="${c===cat}"><i class="${p?'':'all'}">${p?`<img alt="" src="img/qazaqrepublic/${p.img}.webp" loading="lazy">`:'QR'}</i>${c}</button>`}).join('');
$('#cats').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;shown=12;document.querySelectorAll('.cat').forEach(q=>q.setAttribute('aria-pressed',q===b));rShop();$('#shop').scrollIntoView({behavior:reduce?'auto':'smooth'})});

const gState=new Map();let gList=[];
const gio=new IntersectionObserver(es=>es.forEach(e=>{const g=gList.find(q=>q.cv===e.target);if(g)g.vis=e.isIntersecting}));
function shop3d(){gList.forEach(g=>gio.unobserve(g.cv));gList=[...document.querySelectorAll('canvas.g3')].map(cv=>{const id=+cv.dataset.id;const p=P.find(q=>q.id===id);
 const st=gState.get(id)||{ry:-.25,v:0,drag:false,lx:0,hov:0,tx:0};gState.set(id,st);const ph=cv.parentElement;
 const g={cv,ctx:null,obj:mk(p),st,vis:true,live:false};
 const wake=()=>{if(g.live)return;g.live=true;ensure(p).then(o=>{g.obj=o;g.ctx=g.ctx||cv.getContext('2d');ph.classList.add('live')})};
 cv.onpointerdown=e=>{wake();st.drag=true;st.lx=e.clientX;cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{const r=cv.getBoundingClientRect();st.tx=(e.clientX-r.left)/r.width-.5;if(st.drag){st.v=(e.clientX-st.lx)*.012;st.ry+=st.v;st.lx=e.clientX}};
 cv.onpointerup=()=>st.drag=false;cv.onpointerenter=e=>{if(e.pointerType==='mouse'){wake();st.hov=1}};cv.onpointerleave=()=>{st.hov=0;st.drag=false};
 return g});gList.forEach(g=>gio.observe(g.cv))}
// a card stays a flat photo until touched or hovered; then it turns into the live 3D model
function gLoop(t){requestAnimationFrame(gLoop);const _t=performance.now();try{gLoop0(t)}finally{pf('cards',_t)}}
function gLoop0(t){const dpr=Math.min(devicePixelRatio,1.5);
 for(const g of gList){if(!g.live||!g.vis||!g.obj||!g.ctx)continue;const s=g.st;const tgt=s.hov?s.tx*1.1:-.25;
  if(!s.drag){s.v*=.9;s.ry+=s.v;if(Math.abs(s.v)<.002)s.ry+=(tgt-s.ry)*.14}
  const r=g.cv.getBoundingClientRect();const w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(w<2)continue;const resized=g.cv.width!==w||g.cv.height!==h;
  if(!(s.drag||Math.abs(s.v)>.0015||Math.abs(tgt-s.ry)>.004||resized||!g.drawn))continue;g.drawn=true;
  if(w!==gw||h!==gh){gw=w;gh=h;gR.setSize(w,h,false);gC.aspect=w/h;gC.updateProjectionMatrix()}
  gS.add(g.obj);g.obj.rotation.set(.04,s.ry,0);g.obj.position.set(0,0,0);gR.render(gS,gC);gS.remove(g.obj);
  if(resized){g.cv.width=w;g.cv.height=h}g.ctx.clearRect(0,0,w,h);g.ctx.drawImage(gR.domElement,0,0)}}
rShop();requestAnimationFrame(gLoop);

/* ───────── YURT showroom ───────── */
function cvs(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')]}
function noise(x,w,h,a){const d=x.getImageData(0,0,w,h),p=d.data;for(let i=0;i<p.length;i+=4){const n=(Math.random()-.5)*a;p[i]+=n;p[i+1]+=n;p[i+2]+=n}x.putImageData(d,0,0)}
function rugTex(){const S=1024;const [c,x]=cvs(S,S);x.fillStyle='#cdb990';x.fillRect(0,0,S,S);
 x.fillStyle='#8e1d22';x.beginPath();x.arc(S/2,S/2,S*.33,0,7);x.fill();x.strokeStyle='#f1e6cf';x.lineWidth=10;[.31,.25].forEach(r=>{x.beginPath();x.arc(S/2,S/2,S*r,0,7);x.stroke()});
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2;orn(x,S/2+Math.cos(a)*S*.28,S/2+Math.sin(a)*S*.28,.42,'#f1e6cf',8)}
 orn(x,S/2,S/2,1.7,'#f1e6cf',9);x.strokeStyle='#8e1d22';x.lineWidth=14;x.beginPath();x.arc(S/2,S/2,S*.46,0,7);x.stroke();
 for(let i=0;i<40;i++){const a=i/40*Math.PI*2;x.fillStyle='#8e1d22';x.beginPath();x.arc(S/2+Math.cos(a)*S*.42,S/2+Math.sin(a)*S*.42,6,0,7);x.fill()}
 noise(x,S,S,22);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
function latticeTex(){const S=256;const [c,x]=cvs(S,S);x.lineCap='round';
 for(const dir of [1,-1])for(let i=-4;i<=8;i++){const x0=i*64;x.strokeStyle='#6e4523';x.lineWidth=13;x.beginPath();x.moveTo(x0,dir>0?0:S);x.lineTo(x0+S,dir>0?S:0);x.stroke();x.strokeStyle='#b47b46';x.lineWidth=8;x.beginPath();x.moveTo(x0,dir>0?0:S);x.lineTo(x0+S,dir>0?S:0);x.stroke()}
 x.fillStyle='#2b1a0d';for(let i=0;i<=4;i++)for(let j=0;j<=4;j++){x.beginPath();x.arc(i*64,j*64,4,0,7);x.fill();x.beginPath();x.arc(i*64+32,j*64+32,4,0,7);x.fill()}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(18,1);t.anisotropy=8;return t}
function feltTex(band){const [c,x]=cvs(1024,256);x.fillStyle='#e6d8bd';x.fillRect(0,0,1024,256);
 if(band){x.fillStyle='#8e1d22';x.fillRect(0,0,1024,46);for(let i=0;i<8;i++)orn(x,64+i*128,23,.26,'#f1e6cf',7);x.fillStyle='#2a1c12';x.fillRect(0,46,1024,5)}
 noise(x,1024,256,26);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;t.repeat.set(band?6:4,1);return t}
function skyTex(){const [c,x]=cvs(256,256);const g=x.createRadialGradient(128,128,10,128,128,128);g.addColorStop(0,'#ffffff');g.addColorStop(.35,'#d6e9fb');g.addColorStop(1,'#7fb2e6');x.fillStyle=g;x.fillRect(0,0,256,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
function dotTex(){const [c,x]=cvs(64,64);const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.4,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)}
function shaftTex(){const [c,x]=cvs(4,256);const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'rgba(255,248,230,.9)');g.addColorStop(1,'rgba(255,248,230,0)');x.fillStyle=g;x.fillRect(0,0,4,256);return new THREE.CanvasTexture(c)}
function shadowTex(){const [c,x]=cvs(128,128);const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(0,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}

const yc=$('#yc');const yR=mkR(yc,false);yR.setPixelRatio(DPR);yR.toneMappingExposure=1.08;
const yS=new THREE.Scene();yS.background=new THREE.Color('#1b130d');yS.environment=envMap(yR);yS.environmentIntensity=.45;yS.fog=new THREE.Fog('#2a1c12',12,26);
const yCam=new THREE.PerspectiveCamera(portrait?72:52,1,.05,60);
const RY=7,KH=2.4,TOP=5.2,SR=1.5;
const wood=new THREE.MeshStandardMaterial({color:'#8a5a2b',roughness:.55,metalness:.05});
const floor=new THREE.Mesh(new THREE.CircleGeometry(RY+.4,96),new THREE.MeshStandardMaterial({map:rugTex(),roughness:1}));floor.rotation.x=-Math.PI/2;yS.add(floor);
const kerege=new THREE.Mesh(new THREE.CylinderGeometry(RY,RY,KH,128,1,true),new THREE.MeshStandardMaterial({map:latticeTex(),alphaTest:.5,side:THREE.DoubleSide,roughness:.6}));kerege.position.y=KH/2;yS.add(kerege);
const wall=new THREE.Mesh(new THREE.CylinderGeometry(RY+.3,RY+.3,KH+.05,96,1,true),new THREE.MeshStandardMaterial({map:feltTex(true),side:THREE.BackSide,roughness:1}));wall.position.y=KH/2;wall.material.map.rotation=Math.PI;wall.material.map.center.set(.5,.5);yS.add(wall);
{const pts=[];for(let i=0;i<=24;i++){const t=i/24;pts.push(new THREE.Vector2(lerp(RY+.3,SR+.05,Math.pow(t,.85)),KH+(TOP+.06-KH)*Math.sin(t*Math.PI/2)))}
 const dome=new THREE.Mesh(new THREE.LatheGeometry(pts,96),new THREE.MeshStandardMaterial({map:feltTex(false),side:THREE.DoubleSide,roughness:1,color:'#d9c6a4'}));yS.add(dome)}
{const N=72,geo=new THREE.CylinderGeometry(.045,.05,1,6),im=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({color:'#b4532a',roughness:.5}),N);const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0);
 for(let i=0;i<N;i++){const a=i/N*Math.PI*2;const A=new THREE.Vector3(Math.cos(a)*(RY-.05),KH,Math.sin(a)*(RY-.05)),Bv=new THREE.Vector3(Math.cos(a)*SR,TOP,Math.sin(a)*SR);const d=Bv.clone().sub(A);const L=d.length();q.setFromUnitVectors(up,d.normalize());
  m4.compose(A.clone().add(Bv).multiplyScalar(.5),q,new THREE.Vector3(1,L,1));im.setMatrixAt(i,m4)}yS.add(im)}
const shan=new THREE.Group();shan.position.y=TOP;yS.add(shan);
{const ring=new THREE.Mesh(new THREE.TorusGeometry(SR,.14,16,96),wood);ring.rotation.x=Math.PI/2;shan.add(ring);
 for(const rot of [0,Math.PI/2])for(const d of [-.55,0,.55]){const r=Math.sqrt(SR*SR-d*d);const arc=new THREE.Mesh(new THREE.TorusGeometry(r,.055,8,48,Math.PI),wood);arc.scale.set(1,.34,1);arc.position.z=d;const g=new THREE.Group();g.add(arc);g.rotation.y=rot;shan.add(g)}}
const sky=new THREE.Mesh(new THREE.CircleGeometry(4,48),new THREE.MeshBasicMaterial({map:skyTex(),fog:false}));sky.rotation.x=Math.PI/2;sky.position.y=TOP+2.2;yS.add(sky);
const shaft=new THREE.Mesh(new THREE.CylinderGeometry(SR*.92,2.9,TOP,48,1,true),new THREE.MeshBasicMaterial({map:shaftTex(),transparent:true,opacity:.2,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));shaft.position.y=TOP/2;yS.add(shaft);
// snow through the shaңyraq
const SN=reduce?0:portrait?120:220;const snowG=new THREE.BufferGeometry();const sp=new Float32Array(SN*3),sv=new Float32Array(SN);
for(let i=0;i<SN;i++){const r=Math.sqrt(Math.random())*2.2,a=Math.random()*7;sp[i*3]=Math.cos(a)*r;sp[i*3+1]=Math.random()*(TOP+2.5);sp[i*3+2]=Math.sin(a)*r;sv[i]=.25+Math.random()*.45}
snowG.setAttribute('position',new THREE.BufferAttribute(sp,3));const snow=new THREE.Points(snowG,new THREE.PointsMaterial({size:.06,map:dotTex(),transparent:true,depthWrite:false,opacity:.9,fog:false}));yS.add(snow);
// podium + garments ring
const pod=new THREE.Mesh(new THREE.CylinderGeometry(2.7,2.85,.28,96),new THREE.MeshStandardMaterial({color:'#efe9df',roughness:.8}));pod.position.y=.14;yS.add(pod);
const podR=new THREE.Mesh(new THREE.TorusGeometry(2.78,.03,8,128),new THREE.MeshStandardMaterial({color:'#e1251b',roughness:.4}));podR.rotation.x=Math.PI/2;podR.position.y=.29;yS.add(podR);
yS.add(new THREE.AmbientLight('#ffe9cf',.38));yS.add(new THREE.HemisphereLight('#d6e9fb','#5a3a20',.55));
const spot=new THREE.SpotLight('#fff4e0',90,16,.62,.7,1.4);spot.position.set(0,TOP+1.5,0);spot.target.position.set(0,0,0);yS.add(spot,spot.target);
const hearth=new THREE.PointLight('#ff9a4a',7,11,1.6);hearth.position.set(0,.9,3.6);yS.add(hearth);
const ring=new THREE.Group();yS.add(ring);const RIDS=[4,1,3,5,7,2];const pickables=[];const shadowM=new THREE.MeshBasicMaterial({map:shadowTex(),transparent:true,depthWrite:false});
for(let i=0;i<RIDS.length;i++){const p=P.find(q=>q.id===RIDS[i]);const a=i/RIDS.length*Math.PI*2;const h=new THREE.Group();const o=mk(p).clone();o.scale.setScalar(.42);h.add(o);
 h.position.set(Math.sin(a)*1.95,1.32,Math.cos(a)*1.95);h.rotation.y=a;h.userData={p,ph:i*1.3};ring.add(h);pickables.push(h);
 const s=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.7),shadowM);s.rotation.x=-Math.PI/2;s.position.set(h.position.x,.3,h.position.z);s.rotation.z=-a;ring.add(s);await frameYield()}
// pointer: drag to spin, hover for price, click opens card
let ry=0,rv=0,drag=false,lx=0,moved=0,mx=0,my=0,hover=null;const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();const tip=$('#tip');
yc.addEventListener('pointerdown',e=>{drag=true;moved=0;lx=e.clientX;if(e.pointerType!=='touch')yc.setPointerCapture(e.pointerId)});
yc.addEventListener('pointermove',e=>{const r=yc.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5;ndc.set(mx*2,-my*2);
 if(drag){const dx=e.clientX-lx;moved+=Math.abs(dx);rv=dx*.004;ry+=rv;lx=e.clientX}
 ray.setFromCamera(ndc,yCam);const hit=ray.intersectObjects(pickables,true)[0];let g=hit?.object;while(g&&!pickables.includes(g))g=g.parent;hover=g||null;yc.style.cursor=hover?'pointer':drag?'grabbing':'grab';
 if(hover){const p=hover.userData.p;tip.innerHTML=`<b>${p.n}</b><em>${money(p.p)}</em><s>${money(p.o)}</s>`;tip.style.left=e.clientX-r.left+'px';tip.style.top=e.clientY-r.top+'px';tip.style.opacity=1}else tip.style.opacity=0});
addEventListener('pointerup',()=>{if(drag&&moved<6&&hover){const p=hover.userData.p;const el=$('#p-'+p.id);if(el){el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});el.animate([{outline:'3px solid #e1251b'},{outline:'3px solid transparent'}],{duration:1800})}}drag=false});
yc.addEventListener('pointerleave',()=>{hover=null;tip.style.opacity=0});
function yrs(){const w=yc.clientWidth,h=yc.clientHeight;yR.setSize(w,h,false);yCam.aspect=w/h;yCam.updateProjectionMatrix()}yrs();addEventListener('resize',yrs);
let yvis=true;new IntersectionObserver(e=>yvis=e[0].isIntersecting).observe(yc);
const ysec=$('.yurt'),yt1=$('#yt1'),yt2=$('#yt2'),yprog=$('#yprog');const look=new THREE.Vector3();let YT=0;
function yFrame(dt){const _t=performance.now();yFrame0(dt);pf('yurt',_t)}
function yFrame0(dt){YT+=dt;const r=ysec.getBoundingClientRect();const p=clamp(-r.top/(r.height-innerHeight));const e=ss(.28,.95,p);
 if(!drag){rv*=.95;ry+=rv+(reduce?0:dt*.16)}ring.rotation.y=ry;
 pickables.forEach(h=>{const u=h.userData;h.children[0].position.y=Math.sin(YT*1.3+u.ph)*.06;h.children[0].rotation.y=(h===hover?Math.sin(YT*3)*.25:0)});
 const z0=portrait?6.6:6.5,orbit=-mx*.35+p*.9;const rad=lerp(z0,portrait?4.4:4.4,e);
 yCam.position.set(Math.sin(orbit)*rad,lerp(1.6,1.05,e)-my*.25,Math.cos(orbit)*rad);look.set(0,lerp(1.3,TOP+1.2,e),0);yCam.lookAt(look);
 if(SN){const a=snowG.attributes.position.array;for(let i=0;i<SN;i++){a[i*3+1]-=sv[i]*dt;a[i*3]+=Math.sin(YT+i)*.002;if(a[i*3+1]<.3)a[i*3+1]=TOP+2.4}snowG.attributes.position.needsUpdate=true}
 shaft.material.opacity=.16+Math.sin(YT*.7)*.03;hearth.intensity=7+Math.sin(YT*9)*.6+Math.sin(YT*23)*.4;
 yt1.style.opacity=1-ss(.05,.28,p);yt1.style.transform=`translateY(${-p*80}px)`;yt2.style.opacity=ss(.7,.92,p);yprog.style.width=p*100+'%';
 yR.render(yS,yCam)}
window.__step=n=>{for(let i=0;i<n;i++)yFrame(1/60)};
// 30 fps cap + auto quality: if frames take too long, the yurt renders at lower resolution
const clock=new THREE.Clock();let yacc=0,yq=1,yslow=0;
(function loop(){requestAnimationFrame(loop);const d=clock.getDelta();if(!yvis||document.hidden)return;yacc+=d;if(yacc<1/31)return;const dt=Math.min(yacc,1/20);yacc=0;
 const t0=performance.now();yFrame(dt);const ms=performance.now()-t0;yslow=yslow*.9+(ms>22?1:0)*.1;
 if(yslow>.5&&yq>.55){yq-=.15;yslow=0;yR.setPixelRatio(DPR*yq);yrs()}})();

/* ───────── ATELIER: live embroidery ───────── */
const ac=$('#ac');const aR=mkR(ac);aR.setPixelRatio(DPR);const aS=new THREE.Scene();aS.environment=envMap(aR);aS.environmentIntensity=.55;lights(aS);
const aCam=new THREE.PerspectiveCamera(28,1,.1,50);aCam.position.set(0,0,10.6);
const AC=[['#1d2a48','морской синий'],['#6b1f2b','бордовый'],['#a9abad','серый меланж'],['#161616','чёрный'],['#f2f1ec','белый']];
const AT=[['#f3f2ee','белая'],['#e1251b','красная'],['#d9a441','золотая'],['#111111','чёрная'],['#8fc1e8','голубая']];
let ac0=0,at0=0,aObj=null,ary=-.35,arv=0,adrag=false,alx=0;
$('#acol').innerHTML=AC.map(([c,n],i)=>`<button type="button" style="--c:${c}" data-i="${i}" aria-pressed="${i===0}"><i></i>${n}</button>`).join('');
$('#athr').innerHTML=AT.map(([c,n],i)=>`<button type="button" style="--c:${c}" data-i="${i}" aria-pressed="${i===0}"><i></i>${n}</button>`).join('');
function aBuild(){const _t=performance.now();aBuild0();pf('atelierBuild',_t)}
function aBuild0(){const t=($('#atx').value||'').toLowerCase().trim()||'qazaq';let c=AC[ac0][0],a=AT[at0][0];if(lum(c)>.6&&lum(a)>.6)a='#1d2a48';if(lum(c)<.15&&lum(a)<.15)a='#f3f2ee';
 const o=garment('hoodie',c,a,t);if(aObj){aS.remove(aObj);disposeG(aObj)}aObj=o;aS.add(o)}
let atm;$('#atx').addEventListener('input',()=>{clearTimeout(atm);atm=setTimeout(aBuild,180)});
const chip=(id,set)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;set(+b.dataset.i);$(id).querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q===b));aBuild()});
chip('#acol',i=>ac0=i);chip('#athr',i=>at0=i);
ac.addEventListener('pointerdown',e=>{adrag=true;alx=e.clientX;ac.setPointerCapture(e.pointerId)});ac.addEventListener('pointermove',e=>{if(adrag){arv=(e.clientX-alx)*.01;ary+=arv;alx=e.clientX}});addEventListener('pointerup',()=>adrag=false);
$('#aadd').onclick=()=>{const t=($('#atx').value||'qazaq').toLowerCase();aObj.rotation.set(0,-.3,0);const img=snap(aObj,144,176,-.3);aS.add(aObj);addItem({n:`худи с вышивкой «${t}»`,s:`${AC[ac0][1]} · нить ${AT[at0][1]}`,p:27990,img})};
function ars(){const w=ac.clientWidth,h=ac.clientHeight;aR.setSize(w,h,false);aCam.aspect=w/h;aCam.updateProjectionMatrix()}ars();addEventListener('resize',ars);
let avis=false;new IntersectionObserver(e=>{avis=e[0].isIntersecting;if(avis&&!aObj)aBuild()},{rootMargin:'300px'}).observe(ac);let AT0=0;
let aacc=0,alt=0;(function aloop(t){requestAnimationFrame(aloop);if(!avis||!aObj||document.hidden)return;aacc+=t-alt;alt=t;if(aacc<32)return;aacc=0;if(!adrag){arv*=.94;ary+=arv;if(Math.abs(arv)<.001)ary+=(Math.sin(t/2400)*.45-ary)*.02}
 const _t=performance.now();aObj.rotation.set(Math.sin(t/2000)*.05,ary,0);aObj.position.y=Math.sin(t/900)*.06;aR.render(aS,aCam);pf('atelier',_t)})(0);

/* ───────── GIFT BOX ───────── */
const gc=$('#gc');const bR=mkR(gc);bR.setPixelRatio(DPR);const bS=new THREE.Scene();bS.environment=envMap(bR);bS.environmentIntensity=.6;lights(bS);
const bCam=new THREE.PerspectiveCamera(32,1,.1,60);
function boxTex(lid){const [c,x]=cvs(1024,lid?768:440);const w=c.width,h=c.height;x.fillStyle='#141414';x.fillRect(0,0,w,h);
 x.globalAlpha=.9;const s=lid?.9:.55;for(let i=0;i<(lid?6:7);i++)for(let j=0;j<(lid?4:2);j++)orn(x,90+i*(lid?170:150),lid?100+j*190:110+j*220,s,'#2c2c2c',8);x.globalAlpha=1;
 x.fillStyle='#f3f2ee';x.textAlign='center';x.textBaseline='middle';x.font=F(lid?120:80);x.fillText('qazaq republic',w/2,h/2);x.font='500 22px "JetBrains Mono"';x.fillStyle='#e1251b';x.fillText('GIFTBOX · ӨЗІМІЗДІКІ',w/2,h/2+(lid?100:66));
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
const BW=3.4,BH=1.25,BD=2.5,TH=.06;
const kraft=new THREE.MeshStandardMaterial({color:'#c8a877',roughness:.9}),blk=new THREE.MeshStandardMaterial({color:'#151515',roughness:.6}),sideM=new THREE.MeshStandardMaterial({map:boxTex(false),roughness:.6});
const box=new THREE.Group();bS.add(box);const base=new THREE.Group();box.add(base);
{const bot=new THREE.Mesh(new THREE.BoxGeometry(BW,TH,BD),[blk,blk,kraft,blk,blk,blk]);bot.position.y=TH/2;base.add(bot);
 const fw=new THREE.Mesh(new THREE.BoxGeometry(BW,BH,TH),[blk,blk,blk,blk,sideM,kraft]);fw.position.set(0,BH/2,BD/2-TH/2);base.add(fw);
 const bw=new THREE.Mesh(new THREE.BoxGeometry(BW,BH,TH),[blk,blk,blk,blk,kraft,sideM]);bw.position.set(0,BH/2,-BD/2+TH/2);base.add(bw);
 const lw=new THREE.Mesh(new THREE.BoxGeometry(TH,BH,BD-TH*2),[kraft,blk,blk,blk,blk,blk]);lw.position.set(-BW/2+TH/2,BH/2,0);base.add(lw);
 const rw=new THREE.Mesh(new THREE.BoxGeometry(TH,BH,BD-TH*2),[blk,kraft,blk,blk,blk,blk]);rw.position.set(BW/2-TH/2,BH/2,0);base.add(rw);
 const tg=new THREE.PlaneGeometry(BW-.14,BD-.14,40,30);const tp=tg.attributes.position;for(let i=0;i<tp.count;i++)tp.setZ(i,(Math.random()-.5)*.07+Math.sin(tp.getX(i)*5)*.03);tg.computeVertexNormals();
 const tissue=new THREE.Mesh(tg,new THREE.MeshStandardMaterial({color:'#e1251b',roughness:.85,side:THREE.DoubleSide}));tissue.rotation.x=-Math.PI/2;tissue.position.y=BH-.18;base.add(tissue)}
const lidP=new THREE.Group();box.add(lidP);lidP.position.set(0,BH,-BD/2-.04);
const lid=new THREE.Group();lid.position.set(0,0,BD/2+.04);lidP.add(lid);
{const top=new THREE.Mesh(new THREE.BoxGeometry(BW+.1,.32,BD+.1),[blk,blk,new THREE.MeshStandardMaterial({map:boxTex(true),roughness:.55}),kraft,blk,blk]);top.position.y=.12;lid.add(top)}
const red=new THREE.MeshStandardMaterial({color:'#e1251b',roughness:.45,metalness:.05});const ribbon=new THREE.Group();lid.add(ribbon);
{const r1=new THREE.Mesh(new THREE.BoxGeometry(.26,.34,BD+.14),red);r1.position.set(BW*.28,.12,0);ribbon.add(r1);const r2=new THREE.Mesh(new THREE.BoxGeometry(BW+.14,.34,.26),red);r2.position.set(0,.12,-.3);ribbon.add(r2);
 [-1,1].forEach(s=>{const l=new THREE.Mesh(new THREE.TorusGeometry(.26,.07,12,32),red);l.scale.set(1.3,.7,1);l.rotation.set(Math.PI/2,0,s*.5);l.position.set(BW*.28+s*.3,.33,-.3);ribbon.add(l)})}
const baseRib=new THREE.Group();base.add(baseRib);{const a=new THREE.Mesh(new THREE.BoxGeometry(.26,BH,.02),red);a.position.set(BW*.28,BH/2,BD/2+.005);baseRib.add(a);const b=new THREE.Mesh(new THREE.BoxGeometry(.02,BH,.26),red);b.position.set(BW/2+.005,BH/2,-.3);baseRib.add(b)}
const GS=[{n:'гифтбокс s',d:'футболка + кепка',p:14480,ids:[1,8]},{n:'гифтбокс m',d:'худи + кепка + шоппер',p:36990,ids:[4,8,9]},{n:'гифтбокс l',d:'бомбер + свитшот + кепка + шоппер',p:79990,ids:[5,3,8,9]}];
let gsel=1,items=[];
function setItems(){items.forEach(o=>box.remove(o));items=GS[gsel].ids.map((id,i,arr)=>{const p=P.find(q=>q.id===id);const o=mk(p).clone();const h=new THREE.Group();h.add(o);o.scale.setScalar(.34);
  const n=arr.length;h.userData.tx=(i-(n-1)/2)*(n>3?1.25:1.45);h.userData.tz=Math.abs(i-(n-1)/2)*-.25;h.userData.d=i*.06;box.add(h);return h})}
$('#gsz').innerHTML=GS.map((g,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===gsel}"><div><b>${g.n}</b><br><span>${g.d}</span></div><em>${i?'':'от '}${money(g.p)}</em></button>`).join('');
$('#gsz').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;gsel=+b.dataset.i;document.querySelectorAll('#gsz button').forEach(q=>q.setAttribute('aria-pressed',q===b));setItems()});
$('#gadd').onclick=()=>{const g=GS[gsel];addItem({n:g.n,s:g.d,p:g.p,img:''})};setItems();
function brs(){const w=gc.clientWidth,h=gc.clientHeight;bR.setSize(w,h,false);bCam.aspect=w/h;bCam.updateProjectionMatrix()}brs();addEventListener('resize',brs);
let bvis=false;new IntersectionObserver(e=>bvis=e[0].isIntersecting).observe(gc);
const gsec=$('#gift'),steps=[...document.querySelectorAll('.gsteps i')];let BT=0;
function bFrame(dt){const _t=performance.now();bFrame0(dt);pf('gift',_t)}
function bFrame0(dt){BT+=dt;const r=gsec.getBoundingClientRect();const p=clamp(-r.top/(r.height-innerHeight));
 const untie=ss(.02,.16,p),opn=ss(.14,.48,p),rise=ss(.42,.86,p);
 ribbon.scale.setScalar(1-untie*.999);baseRib.scale.set(1,1-untie*.999,1);ribbon.visible=baseRib.visible=untie<.99;
 lidP.rotation.x=-opn*1.95;lidP.position.y=BH+opn*.25;
 items.forEach(h=>{const u=h.userData;const k=ss(u.d,u.d+.7,rise);h.position.set(u.tx*k,lerp(.5,BH+1.25,k)+Math.sin(BT*1.4+u.tx)*.05*k,lerp(0,u.tz+.5,k));h.scale.setScalar(lerp(.55,1,k));h.rotation.y=lerp(0,-u.tx*.18,k)+Math.sin(BT*.8+u.tx)*.08});
 box.rotation.y=-.55+p*.9+(reduce?0:Math.sin(BT*.4)*.05);
 bCam.position.set(0,lerp(4.4,3.3,p),portrait?13:lerp(9.4,10.6,p));bCam.lookAt(0,lerp(.7,1.5,p),0);
 steps.forEach((s,i)=>s.classList.toggle('on',[untie,opn,rise][i]>.5));bR.render(bS,bCam)}
window.__gift=n=>bFrame(n);
const bclock=new THREE.Clock();let bacc=0;(function bloop(){requestAnimationFrame(bloop);const d=bclock.getDelta();if(!bvis||document.hidden)return;bacc+=d;if(bacc<1/31)return;const dt=Math.min(bacc,1/20);bacc=0;bFrame(dt)})();

/* ───────── LOOKBOOK posters (canvas + 3D snaps) ───────── */
const LK=[['street','#d9d5cc',4,'#111'],['graphic','#e6b545',1,'#1d2a48'],['top','#1d2a48',5,'#fff'],['basic','#ecebe7',2,'#111'],['collective','#e1251b',3,'#fff']];
function mkPosters(){const _t=performance.now();mkPosters0();pf('posters',_t)}
function mkPosters0(){const posters=LK.map(([name,bg,id,ink],i)=>{const [c,x]=cvs(720,960);const g=x.createLinearGradient(0,0,0,960);g.addColorStop(0,shade(bg,.08));g.addColorStop(1,shade(bg,-.12));x.fillStyle=g;x.fillRect(0,0,720,960);
 x.globalAlpha=.08;orn(x,360,430,4.2,ink,10);x.globalAlpha=1;
 x.fillStyle=ink;x.font=F(150);x.textBaseline='alphabetic';x.textAlign='left';x.fillText(name,36,190);x.font='500 22px "JetBrains Mono"';x.fillText('QAZAQ REPUBLIC · LOOKBOOK 0'+(i+1),40,236);
 const p=P.find(q=>q.id===id);const im=new Image();const src=`img/qazaqrepublic/${p.img}.webp`;
 return new Promise(res=>{im.onload=()=>{const sh=x.createRadialGradient(360,880,10,360,880,260);sh.addColorStop(0,'rgba(0,0,0,.35)');sh.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sh;x.fillRect(80,820,560,120);
  {const k=Math.min(560/im.width,640/im.height),w=im.width*k,h=im.height*k;x.drawImage(im,360-w/2,270+(640-h)/2,w,h)}x.fillStyle='#e1251b';x.beginPath();x.arc(610,840,62,0,7);x.fill();x.fillStyle='#fff';x.textAlign='center';x.font=F(30);x.fillText('-'+Math.round((1-p.p/p.o)*100)+'%',610,852);
  noise(x,720,960,14);res(c.toDataURL('image/jpeg',.86))};im.src=src})});
Promise.all(posters).then(srcs=>{$('#lbk').innerHTML=srcs.map((s,i)=>`<figure><img src="${s}" alt="Лукбук ${LK[i][0]}" loading="lazy"></figure>`).join('');window.__look=true})}
const lio=new IntersectionObserver(e=>{if(e[0].isIntersecting){lio.disconnect();setTimeout(mkPosters,50)}},{rootMargin:'700px'});lio.observe($('#look'));window.__ready=true;

/* ───────── save photos from the console: savePhotos() / saveScene() ───────── */
const dl=(url,name)=>{const a=document.createElement('a');a.download=name;a.href=url;document.body.appendChild(a);a.click();a.remove()};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
window.savePhotos=async(w=1200,h=1500)=>{let n=0;for(const p of P)for(let v=0;v<p.c.length;v++){const url=snap(mk(p,v),w,h,-.35);dl(url,`qr-${p.id}-${p.n.replace(/\s+/g,'-')}-${p.c[v][2].replace(/[\s.]+/g,'-')}.png`);n++;await wait(450)}gw=gh=0;return n+' фото сохранено'};
window.saveScene=()=>{yFrame(0);dl(yR.domElement.toDataURL('image/png'),'qr-yurt.png');bFrame(0);dl(bR.domElement.toDataURL('image/png'),'qr-giftbox.png');aR.render(aS,aCam);dl(aR.domElement.toDataURL('image/png'),'qr-atelier.png');return 'юрта, гифтбокс, вышивка сохранены'};
window.saveLookbook=async()=>{if(!window.__look){mkPosters();await wait(1500)}const im=[...document.querySelectorAll('#lbk img')];for(let i=0;i<im.length;i++){dl(im[i].src,`qr-lookbook-${i+1}.jpg`);await wait(450)}return im.length+' постеров'};
