/* newwave concept engine: one engine, many brand configs (window.B) */
import * as THREE from 'three';
import {SVGLoader} from './SVGLoader.js';
const B=window.B;
const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const money=n=>n.toLocaleString('ru-RU').replace(/,/g,' ')+' ₸';
const FD=B.fd,FW=B.fw||900;const F=s=>`${FW} ${s}px "${FD}"`;
const stretch=x=>{try{x.fontStretch=B.fst||'normal'}catch(e){}};
function shade(hex,p){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=p<0?0:255,q=Math.abs(p);r=Math.round((t-r)*q+r);g=Math.round((t-g)*q+g);b=Math.round((t-b)*q+b);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
const lum=hex=>{const n=parseInt(hex.slice(1),16);return ((n>>16)*.299+(n>>8&255)*.587+(n&255)*.114)/255};
const E=B.e;const P=B.P;

/* ───────── marquee ───────── */
const mqTxt=B.mq.map(w=>w+' <em>✦</em> ').join('');
$('#mqi')&&($('#mqi').innerHTML=(mqTxt.repeat(4)).replace(/(.*)/,'<span>$1</span><span>$1</span>'));

/* ───────── 3D product builders ───────── */
const env=(()=>{const R0=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});return R0})();
let gw=0,gh=0;const gR=env;gR.setClearColor(0,0);gR.toneMapping=THREE.ACESFilmicToneMapping;gR.outputColorSpace=THREE.SRGBColorSpace;
function envMap(r){const s=new THREE.Scene();const m=(c,i)=>new THREE.MeshBasicMaterial({color:c,side:THREE.BackSide});
 const box=new THREE.Mesh(new THREE.BoxGeometry(20,20,20),new THREE.MeshBasicMaterial({color:0x2a2a2a,side:THREE.BackSide}));s.add(box);
 [[0,8,0,14,1,14,0xffffff],[-9,2,4,1,8,8,0xfff1e0],[9,0,-3,1,6,10,0xe0ecff],[0,-2,9,10,4,1,0xffffff]].forEach(([x,y,z,w,h,d,c])=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:c}));q.position.set(x,y,z);s.add(q)});
 const pm=new THREE.PMREMGenerator(r);const t=pm.fromScene(s,.04).texture;pm.dispose();return t}
const ENV=envMap(gR);
const gS=new THREE.Scene();gS.environment=ENV;gS.environmentIntensity=.55;const gC=new THREE.PerspectiveCamera(30,4/5,.1,50);gC.position.set(0,0,10.4);
function lights(s,warm){s.add(new THREE.AmbientLight(0xffffff,.7));s.add(new THREE.HemisphereLight(0xffffff,0x332211,.7));
 const k=new THREE.DirectionalLight(0xffffff,2.4);k.position.set(-3,4,6);s.add(k);const r=new THREE.DirectionalLight(warm||0xffffff,1.3);r.position.set(5,-1,-3);s.add(r);
 const f=new THREE.DirectionalLight(0xffffff,.6);f.position.set(4,0,5);s.add(f);const b=new THREE.DirectionalLight(0xffffff,1.2);b.position.set(-5,2,-4);s.add(b)}
lights(gS,new THREE.Color(B.acc).getHex());

function fillP(x,d,col){x.fillStyle=col;x.fill(new Path2D(d))}
function seam(x,d,c,al=.55){x.save();x.strokeStyle=lum(c)>.6?`rgba(0,0,0,${al*.6})`:`rgba(255,255,255,${al*.45})`;x.lineWidth=1.4;x.setLineDash([4,3]);x.stroke(new Path2D(d));x.restore()}
function rib(x,c,rs,col){rs.forEach(([x0,y0,x1,y1])=>{x.fillStyle=col||shade(c,-.3);x.fillRect(x0,y0,x1-x0,y1-y0);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;for(let X=x0;X<x1;X+=3){x.beginPath();x.moveTo(X,y0);x.lineTo(X,y1);x.stroke()}})}
function orn(x,cx,cy,s,col,lw=6){x.save();x.translate(cx,cy);x.scale(s,s);x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';
 for(let k=0;k<4;k++){x.rotate(Math.PI/2);x.beginPath();x.moveTo(0,0);x.bezierCurveTo(0,-40,30,-60,50,-40);x.bezierCurveTo(66,-24,50,-4,36,-14);x.stroke();x.beginPath();x.moveTo(0,0);x.bezierCurveTo(0,-40,-30,-60,-50,-40);x.bezierCurveTo(-66,-24,-50,-4,-36,-14);x.stroke()}x.restore()}
// embroidery: satin stitches clipped to the glyphs, shadow, raised edge; writes the bump map too
let BUMP=null;
function emb(x,txt,cx,cy,size,thread,font){const sc=x.__s;const m=document.createElement('canvas');m.width=x.canvas.width;m.height=x.canvas.height;const mx=m.getContext('2d');mx.setTransform(x.getTransform());stretch(mx);
 if(txt==='@orn'){orn(mx,cx,cy,size/60,'#000',9)}else{mx.font=font||F(size);mx.textAlign='center';mx.textBaseline='middle';mx.fillText(txt,cx,cy);mx.lineWidth=size*(E.sw??.08);mx.lineJoin='round';mx.strokeText(txt,cx,cy)}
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

const G3={
 hoodie:{vb:[300,340],o:['M95 40c12-22 98-22 110 0l38 18c22 10 34 26 40 50l14 120c2 10-6 16-16 16h-20l-4-70-2 160c0 6-4 8-10 8H55c-6 0-10-2-10-8L43 174l-4 70H19c-10 0-18-6-16-16l14-120c6-24 18-40 40-50z'],
  det:(x,c,a)=>{fillP(x,'M98 42c4 46 100 46 104 0-8 40-96 40-104 0z',shade(c,-.55));fillP(x,'M100 214h100l10 46H90z',shade(c,-.12));seam(x,'M100 214h100l10 46H90z',c);seam(x,'M150 70v100',c,.25);
   x.strokeStyle=shade(c,.45);x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(114,72);x.lineTo(118,118);x.moveTo(186,72);x.lineTo(182,118);x.stroke();rib(x,c,[[45,312,255,328],[17,232,41,244],[259,232,283,244]]);emb(x,E.logo,150,170,E.ls||34,a)}},
 tee:{vb:[300,320],o:['M105 20c10 18 80 18 90 0l70 30 30 70-44 18-14-26v196H63V112l-14 26-44-18 30-70z'],
  det:(x,c,a)=>{x.strokeStyle=shade(c,-.45);x.lineWidth=9;x.beginPath();x.moveTo(105,22);x.bezierCurveTo(115,44,185,44,195,22);x.stroke();seam(x,'M63 112v196h174V112',c);emb(x,E.w1,150,124,E.ws||24,a);emb(x,E.w2,150,152,E.ws||24,a)}},
 cap:{vb:[300,220],o:['M40 140c0-70 50-110 115-110s105 40 105 104z','M28 140c60-14 200-16 266 6-8 26-70 40-140 34-60-4-116-14-126-40z'],bev:40,
  det:(x,c,a)=>{fillP(x,'M28 140c60-14 200-16 266 6-8 26-70 40-140 34-60-4-116-14-126-40z',shade(c,-.22));seam(x,'M152 30v108',c);seam(x,'M96 44l20 94',c);seam(x,'M210 48l-14 90',c);[150,170].forEach(y=>seam(x,`M40 ${y-2}c70-14 190-14 250 6`,c,.3));emb(x,E.logo,153,104,E.cs||28,a)}},
 bomber:{vb:[300,340],o:['M104 28h92l52 22c24 10 34 30 38 56l12 150c1 10-6 16-15 16h-22l-8-90v138H55V182l-8 90H25c-9 0-16-6-15-16l12-150c4-26 14-46 38-56z'],
  det:(x,c,a)=>{x.strokeStyle=a;x.lineWidth=12;x.beginPath();x.moveTo(104,30);x.bezierCurveTo(114,52,186,52,196,30);x.stroke();rib(x,c,[[55,284,245,298]],a);rib(x,c,[[16,256,40,266],[260,256,284,266]],a);
   x.strokeStyle='#bdbdbd';x.lineWidth=3;x.setLineDash([3,3]);x.beginPath();x.moveTo(150,46);x.lineTo(150,284);x.stroke();x.setLineDash([]);fillP(x,'M70 120l40-8v40l-40 6z',shade(c,-.18));seam(x,'M70 120l40-8v40l-40 6z',c);
   x.fillStyle=shade(c,-.25);x.fillRect(186,112,58,46);seam(x,'M186 112h58v46h-58z',c,.5);emb(x,E.mark,215,136,E.ms||26,a)}},
 pants:{vb:[240,360],o:['M40 16h160l18 330h-82l-16-220-16 220H22z'],
  det:(x,c,a)=>{x.fillStyle=shade(c,-.35);x.fillRect(40,16,160,22);seam(x,'M40 38h160',c);fillP(x,'M30 170h60v56H34z',shade(c,-.1));fillP(x,'M210 170h-60v56h56z',shade(c,-.1));seam(x,'M30 170h60v56H34z',c);seam(x,'M210 170h-60v56h56z',c);seam(x,'M120 40v80',c,.4);
   x.fillStyle=a;x.fillRect(58,24,34,10);emb(x,E.mark,180,62,(E.ms||26)*.7,a)}},
 long:{vb:[300,330],o:['M108 20c10 18 74 18 84 0l58 24c16 8 24 22 26 40l16 196h-38l-14-150v190H60V130L46 280H8l16-196c2-18 10-32 26-40z'],
  det:(x,c,a)=>{x.strokeStyle=shade(c,-.45);x.lineWidth=8;x.beginPath();x.moveTo(108,22);x.bezierCurveTo(118,44,182,44,192,22);x.stroke();rib(x,c,[[8,270,46,280],[254,270,292,280]]);
   emb(x,E.city,150,104,15,a,'500 15px "JetBrains Mono"');x.save();x.translate(262,118);x.rotate(Math.PI*.47);emb(x,E.slogan,62,0,15,a);x.restore()}}};

function knit(w,h,c,amp=6,cell=4){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');
 const bv=document.createElement('canvas');bv.width=w;bv.height=h;const bx=bv.getContext('2d');
 x.fillStyle=c;x.fillRect(0,0,w,h);const id=x.getImageData(0,0,w,h),d=id.data,bd=bx.createImageData(w,h),bb=bd.data;
 for(let y=0;y<h;y++)for(let X=0;X<w;X++){const i=(y*w+X)*4;const kn=((X%cell<cell/2)!==(((y/(cell/2))|0)%2===0)?amp:-amp)+(Math.random()-.5)*amp*1.6;d[i]+=kn;d[i+1]+=kn;d[i+2]+=kn;bb[i]=bb[i+1]=bb[i+2]=128+kn*3;bb[i+3]=255}
 x.putImageData(id,0,0);bx.putImageData(bd,0,0);return [cv,x,bv,bx]}
function tex(cv,W,H,srgb=true){const t=new THREE.CanvasTexture(cv);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.flipY=false;if(W)t.repeat.set(1/W,1/H);t.anisotropy=4;return t}
function svgShapes(paths,W,H){const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${paths.map(d=>`<path d="${d}"/>`).join('')}</svg>`;
 const data=new SVGLoader().parse(svg);const sh=[];data.paths.forEach(p=>SVGLoader.createShapes(p).forEach(s=>sh.push(s)));return sh}
const TS=4;
function garment(k,c,a){const g=G3[k];const [W,H]=g.vb;const [cv,x,bv,bx]=knit(W*TS,H*TS,c);x.__s=TS;
 x.setTransform(TS,0,0,TS,0,0);BUMP=bx;BUMP.setTransform(TS,0,0,TS,0,0);g.det(x,c,a);BUMP=null;
 const geo=new THREE.ExtrudeGeometry(svgShapes(g.o,W,H),{depth:6,bevelEnabled:true,bevelThickness:g.bev||22,bevelSize:g.bev?6:9,bevelSegments:10,curveSegments:28});
 const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:tex(cv,W,H),bumpMap:tex(bv,W,H,false),bumpScale:2.6,roughness:.9,metalness:0,envMapIntensity:.4}));
 geo.translate(-W/2,-H/2,-3);const fs=Math.min(4.2/H,3.5/W);m.scale.set(fs,-fs,fs*(g.bev?1:.9));const grp=new THREE.Group();grp.add(m);return grp}

// sneaker: knit upper + foam sole + toe cap + heel tab + side panel with embroidered mark, laces
function shoe(c,a,s2){const W=320,H=170;const sole=s2||'#f4f2ee';
 const UP='M22 120C20 96 34 74 62 64L118 40C136 32 156 34 168 48L192 74C222 80 262 86 288 98C304 106 310 116 306 124Z';
 const SO='M12 118H310C316 132 308 148 292 150H34C18 150 8 136 12 118Z';
 const PANEL='M96 112C120 92 170 72 228 84C246 88 270 96 286 106C250 104 200 106 150 116C130 120 110 120 96 112Z';
 const [cv,x,bv,bx]=knit(W*TS,H*TS,c,7,5);x.__s=TS;x.setTransform(TS,0,0,TS,0,0);bx.setTransform(TS,0,0,TS,0,0);BUMP=bx;
 fillP(x,PANEL,a);seam(x,PANEL,a,.7);fillP(x,'M22 120C20 104 26 92 40 84L62 112Z',shade(c,-.18));seam(x,'M22 120C20 104 26 92 40 84L62 112',c);
 fillP(x,'M276 96C292 100 304 108 306 124H282Z',shade(c,-.25));
 x.strokeStyle=lum(c)>.6?'#222':'#eee';x.lineWidth=3;x.lineCap='round';for(let i=0;i<6;i++){const X=176+i*13,Y=62+i*5;x.beginPath();x.moveTo(X-7,Y+9);x.lineTo(X+7,Y-3);x.stroke()}
 emb(x,E.mark,200,100,E.ss||22,lum(a)>.6?'#111':'#fff');BUMP=null;
 const g=new THREE.Group();
 const ug=new THREE.ExtrudeGeometry(svgShapes([UP],W,H),{depth:44,bevelEnabled:true,bevelThickness:26,bevelSize:10,bevelSegments:10,curveSegments:40});ug.translate(0,0,-22);
 {const q=ug.attributes.position;for(let i=0;i<q.count;i++){const X=q.getX(i),Y=q.getY(i);const t=Math.min(Math.max((124-Y)/84,0),1);const toe=X>230?1-.3*Math.min((X-230)/76,1):1;q.setZ(i,q.getZ(i)*(1-.62*t*t)*toe)}ug.computeVertexNormals()}
 const up=new THREE.Mesh(ug,[new THREE.MeshStandardMaterial({map:tex(cv,W,H),bumpMap:tex(bv,W,H,false),bumpScale:2,roughness:.85,envMapIntensity:.5}),new THREE.MeshStandardMaterial({color:c,roughness:.85,envMapIntensity:.5})]);
 up.geometry.translate(-W/2,-H/2,0);
 const col=new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,32),new THREE.MeshStandardMaterial({color:shade(c,-.6),roughness:.9}));col.scale.set(26,4,12);col.position.set(143-W/2,40-H/2,0);g.add(col);g.add(up);
 const [scv,sx]=(()=>{const cv=document.createElement('canvas');cv.width=W*2;cv.height=H*2;const x=cv.getContext('2d');x.fillStyle=sole;x.fillRect(0,0,cv.width,cv.height);x.fillStyle=shade(sole,-.12);for(let i=0;i<cv.width;i+=10)x.fillRect(i,286,5,14);x.fillStyle=a;x.fillRect(0,292,cv.width,6);return [cv,x]})();
 const so=new THREE.Mesh(new THREE.ExtrudeGeometry(svgShapes([SO],W,H),{depth:78,bevelEnabled:true,bevelThickness:14,bevelSize:6,bevelSegments:8,curveSegments:40}),
  new THREE.MeshStandardMaterial({map:(()=>{const t=new THREE.CanvasTexture(scv);t.colorSpace=THREE.SRGBColorSpace;t.flipY=false;t.repeat.set(1/W,1/H);return t})(),roughness:.55,envMapIntensity:.6}));
 so.geometry.translate(-W/2,-H/2,-39);g.add(so);
 const fs=3.9/W;g.children.forEach(m=>m.scale.set(fs,-fs,fs));const out=new THREE.Group();out.add(g);g.rotation.y=-.18;return out}

// perfume: faceted glass block, coloured juice, metal cap, engraved label
function bottle(c,a){const g=new THREE.Group();
 const rr=(w,h,r)=>{const s=new THREE.Shape();s.moveTo(-w/2+r,-h/2);s.lineTo(w/2-r,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-h/2+r);s.lineTo(w/2,h/2-r);s.quadraticCurveTo(w/2,h/2,w/2-r,h/2);s.lineTo(-w/2+r,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,h/2-r);s.lineTo(-w/2,-h/2+r);s.quadraticCurveTo(-w/2,-h/2,-w/2+r,-h/2);return s};
 const glassG=new THREE.ExtrudeGeometry(rr(2.1,2.4,.28),{depth:.9,bevelEnabled:true,bevelThickness:.12,bevelSize:.12,bevelSegments:6,curveSegments:16});glassG.translate(0,0,-.45);
 const glass=new THREE.Mesh(glassG,new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:0,roughness:.04,transparent:true,opacity:.28,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6,depthWrite:false,side:THREE.DoubleSide}));
 const juiceG=new THREE.ExtrudeGeometry(rr(1.74,1.9,.2),{depth:.56,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:4});juiceG.translate(0,-.12,-.28);
 const juice=new THREE.Mesh(juiceG,new THREE.MeshPhysicalMaterial({color:c,roughness:.15,metalness:0,transparent:true,opacity:.9,clearcoat:.6,envMapIntensity:1}));
 const neck=new THREE.Mesh(new THREE.CylinderGeometry(.2,.24,.22,24),new THREE.MeshStandardMaterial({color:0xcfcfcf,metalness:1,roughness:.25}));neck.position.y=1.36;
 const cap=new THREE.Mesh(new THREE.BoxGeometry(1.0,.78,.78,1,1,1),new THREE.MeshPhysicalMaterial({color:a,metalness:lum(a)>.45?.95:.2,roughness:lum(a)>.45?.22:.35,clearcoat:.8,envMapIntensity:1.4}));cap.position.y=1.82;
 const capG=new THREE.Mesh(new THREE.BoxGeometry(1.06,.06,.84),new THREE.MeshStandardMaterial({color:0xd8b56a,metalness:1,roughness:.2}));capG.position.y=1.44;
 const lc=document.createElement('canvas');lc.width=512;lc.height=256;const lx=lc.getContext('2d');stretch(lx);lx.fillStyle='rgba(255,255,255,0)';lx.clearRect(0,0,512,256);
 lx.fillStyle='rgba(255,250,240,.92)';lx.textAlign='center';lx.textBaseline='middle';lx.font=F(110);lx.fillText(E.logo,256,108);lx.font='500 26px "JetBrains Mono"';lx.fillText(E.city,256,196);
 const lt=new THREE.CanvasTexture(lc);lt.colorSpace=THREE.SRGBColorSpace;
 const label=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.8),new THREE.MeshBasicMaterial({map:lt,transparent:true,depthWrite:false}));label.position.set(0,-.1,.58);
 g.add(juice,neck,cap,capG,glass,label);glass.renderOrder=2;label.renderOrder=3;g.position.y=-.35;g.scale.setScalar(1.05);const out=new THREE.Group();out.add(g);return out}

// ice cream
function waffleTex(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#d99a52';x.fillRect(0,0,256,256);
 x.strokeStyle='#a8692e';x.lineWidth=7;for(let i=-256;i<512;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i+256,256);x.stroke();x.beginPath();x.moveTo(i,256);x.lineTo(i+256,0);x.stroke()}
 const im=x.getImageData(0,0,256,256);for(let i=0;i<im.data.length;i+=4){const n=(Math.random()-.5)*20;im.data[i]+=n;im.data[i+1]+=n;im.data[i+2]+=n}x.putImageData(im,0,0);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3,2);return t}
function scoop(r,col,seed){const geo=new THREE.SphereGeometry(r,64,48);const p=geo.attributes.position;const v=new THREE.Vector3();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=v.clone().normalize();let d=Math.sin(n.x*9+seed)*Math.sin(n.y*7+seed*2)*Math.sin(n.z*8)*.05+Math.sin(n.x*23+n.z*19)*.012;
  if(n.y<-.15){d+=(-.15-n.y)*.25*(.6+.4*Math.sin(Math.atan2(n.z,n.x)*7+seed));} // drips / rim
  v.addScaledVector(n,d*r);if(v.y<-r*.55)v.y=-r*.55-(v.y+r*.55)*-.15;p.setXYZ(i,v.x,v.y*.9,v.z)}
 geo.computeVertexNormals();return new THREE.Mesh(geo,new THREE.MeshPhysicalMaterial({color:col,roughness:.55,clearcoat:.35,clearcoatRoughness:.4,sheen:.4,sheenColor:new THREE.Color(0xffffff),envMapIntensity:.6}))}
function sprinkles(r,y,cols){const g=new THREE.Group();const geo=new THREE.CapsuleGeometry(.025,.09,4,8);
 for(let i=0;i<60;i++){const th=Math.random()*Math.PI*2,ph=Math.random()*Math.PI*.42;const n=new THREE.Vector3(Math.sin(ph)*Math.cos(th),Math.cos(ph),Math.sin(ph)*Math.sin(th));
  const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:cols[i%cols.length],roughness:.4}));m.position.copy(n.multiplyScalar(r*1.0));m.position.y=m.position.y*.9+y;m.lookAt(m.position.clone().multiplyScalar(2));m.rotateX(Math.PI/2);m.rotateZ(Math.random()*3);g.add(m)}return g}
function cone(c,a){const g=new THREE.Group();const cn=new THREE.Mesh(new THREE.ConeGeometry(.78,2.3,48,1,true),new THREE.MeshStandardMaterial({map:waffleTex(),roughness:.8,side:THREE.DoubleSide}));cn.rotation.x=Math.PI;cn.position.y=-1.05;
 const rim=new THREE.Mesh(new THREE.TorusGeometry(.78,.07,12,48),new THREE.MeshStandardMaterial({color:0xc98a46,roughness:.8}));rim.rotation.x=Math.PI/2;rim.position.y=.1;
 const s1=scoop(.86,c,1);s1.position.y=.52;const s2=scoop(.72,a,2.3);s2.position.y=1.42;
 g.add(cn,rim,s1,s2,sprinkles(.72,1.42,['#ffffff','#ff4f8b','#ffd23f','#5ad1ff']));g.position.y=-.15;g.rotation.z=.08;const out=new THREE.Group();out.add(g);return out}
function pop(c,a){const g=new THREE.Group();const s=new THREE.Shape();const w=1.5,h=2.5,r=.7;s.moveTo(-w/2,-h/2+.2);s.lineTo(-w/2,h/2-r);s.absarc(0,h/2-r,w/2,Math.PI,0,true);s.lineTo(w/2,-h/2+.2);s.quadraticCurveTo(w/2,-h/2,w/2-.2,-h/2);s.lineTo(-w/2+.2,-h/2);s.quadraticCurveTo(-w/2,-h/2,-w/2,-h/2+.2);
 const geo=new THREE.ExtrudeGeometry(s,{depth:.42,bevelEnabled:true,bevelThickness:.16,bevelSize:.14,bevelSegments:10,curveSegments:32});geo.translate(0,.35,-.21);
 const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);p.setZ(i,z+Math.sin(x*6+y*5)*.015)}geo.computeVertexNormals();
 const coat=new THREE.Mesh(geo,new THREE.MeshPhysicalMaterial({color:c,roughness:.32,clearcoat:.9,clearcoatRoughness:.15,envMapIntensity:.9}));
 const stick=new THREE.Mesh(new THREE.BoxGeometry(.32,1.2,.1),new THREE.MeshStandardMaterial({color:0xe2c391,roughness:.9}));stick.position.y=-1.3;
 // drizzle
 const pts=[];for(let i=0;i<9;i++){const y=1.3-i*.28;pts.push(new THREE.Vector3(i%2?.58:-.58,y,.4),new THREE.Vector3(i%2?-.58:.58,y-.14,.4))}
 const dr=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),160,.045,8,false),new THREE.MeshPhysicalMaterial({color:a,roughness:.3,clearcoat:.8}));
 g.add(stick,coat,dr);g.rotation.z=-.1;const out=new THREE.Group();out.add(g);return out}
function cup(c,a){const g=new THREE.Group();const pr=[];for(let i=0;i<=20;i++){const t=i/20;pr.push(new THREE.Vector2(.62+t*.32,-1.1+t*1.5))}
 const cc=document.createElement('canvas');cc.width=1024;cc.height=256;const x=cc.getContext('2d');x.fillStyle=a;x.fillRect(0,0,1024,256);stretch(x);x.fillStyle=lum(a)>.6?'#2a0f1c':'#fff';let fz=96;x.font=F(fz);while(x.measureText(E.logo).width>440&&fz>30){fz-=4;x.font=F(fz)}x.textAlign='center';x.textBaseline='middle';x.setTransform(1,0,0,-1,0,256);x.fillText(E.logo,256,128);x.fillText(E.logo,768,128);
 const t=new THREE.CanvasTexture(cc);t.colorSpace=THREE.SRGBColorSpace;t.flipY=false;t.wrapS=THREE.RepeatWrapping;t.offset.x=.25;
 const body=new THREE.Mesh(new THREE.LatheGeometry(pr,64),new THREE.MeshPhysicalMaterial({map:t,roughness:.45,clearcoat:.5,side:THREE.DoubleSide}));
 const s1=scoop(.9,c,3.1);s1.position.y=.6;const s2=scoop(.55,shade(c,.25),4.2);s2.position.set(.35,1.2,.2);
 g.add(body,s1,s2,sprinkles(.9,.6,['#ffffff','#ffd23f','#3a1d10']));const sp=new THREE.Mesh(new THREE.BoxGeometry(.16,1.1,.04),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.5}));sp.position.set(-.45,1.2,.2);sp.rotation.z=.5;g.add(sp);
 g.position.y=-.25;const out=new THREE.Group();out.add(g);return out}

const cache=new Map();
function mk(k,c,a){const key=k+c+a;if(cache.has(key))return cache.get(key);
 const o=k==='shoe'?shoe(c,a):k==='bottle'?bottle(c,a):k==='cone'?cone(c,a):k==='pop'?pop(c,a):k==='cup'?cup(c,a):garment(k,c,a);cache.set(key,o);return o}
// render a product to a 2D canvas (posters, cart thumbs)
function snap(k,c,a,w,h,ry=-.45){gR.setSize(w,h,false);gC.aspect=w/h;gC.updateProjectionMatrix();const o=mk(k,c,a);o.rotation.set(.05,ry,0);o.position.y=0;gS.add(o);gR.render(gS,gC);gS.remove(o);
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').drawImage(gR.domElement,0,0);gw=0;return cv}
const thumbs=new Map();function thumb(p,v){const key=p.id+'-'+v;if(!thumbs.has(key)){const [c,a]=p.c[v];thumbs.set(key,snap(p.k,c,a,144,176).toDataURL())}return thumbs.get(key)}

/* ───────── shop ───────── */
if($('#build'))P.push({id:99,n:'Свой рожок',k:'cone',cat:'_',p:990,sz:['1 шт'],c:[['#ff8fae','#6b3a2a']]});
const cats=['Все',...new Set(P.filter(p=>p.cat!=='_').map(p=>p.cat))];let cat='Все';const sel={};
const szOf=p=>p.sz||B.sizes;
function rShop(){
 $('#flt').innerHTML=cats.map(c=>`<button type="button" aria-pressed="${c===cat}">${c}</button>`).join('');
 $('#grid').innerHTML=P.filter(p=>p.cat!=='_'&&(cat==='Все'||p.cat===cat)).map(p=>{const v=sel[p.id]||0;return `<article class="pc" data-id="${p.id}"><div class="ph"><canvas class="g3" data-id="${p.id}" aria-label="3D-модель: ${p.n}"></canvas>${p.nw?`<span class="nw mono">${B.newTag}</span>`:''}<span class="h3d mono">3D · крутите</span><div class="sz">${szOf(p).map(s=>`<button type="button" data-s="${s}" aria-label="Добавить: ${s}">${s}</button>`).join('')}</div></div>
 <div class="mt"><b>${p.n}</b><em>${money(p.p)}</em><span class="mono" style="color:var(--mut)">${p.cat}</span><div class="sw">${p.c.map((x,i)=>`<button type="button" data-v="${i}" aria-pressed="${i===v}" style="background:${x[0]}" aria-label="Цвет ${i+1}"></button>`).join('')}</div></div></article>`}).join('')}
let ready3d=false;const re3d=()=>ready3d&&shop3d();
$('#flt').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.textContent;rShop();re3d()});
$('#grid').addEventListener('click',e=>{const pc=e.target.closest('.pc');if(!pc)return;const id=+pc.dataset.id;const sw=e.target.closest('[data-v]'),sz=e.target.closest('[data-s]');
 if(sw){sel[id]=+sw.dataset.v;rShop();re3d()}else if(sz){add(id,sz.dataset.s)}});
rShop();
{const nv=$('.nav');const f=()=>nv.classList.toggle('sc',scrollY>40);addEventListener('scroll',f,{passive:true});f()}


/* ───────── unique blocks ───────── */
document.querySelectorAll('[data-run]').forEach(b=>b.onclick=()=>{b.classList.toggle('on');b.textContent=b.classList.contains('on')?'Вы записаны ✓':'Записаться';if(b.classList.contains('on'))toast('Запись подтверждена — напомним в Telegram (демо)')});
{const rx=$('#rx');if(rx){let st=0,t0=0,to=0,best=1e9;const T=$('#rxT'),S=$('#rxS');
 rx.onclick=()=>{if(st===0||st===3){st=1;rx.className='rx wait in';T.textContent='Ждите…';S.textContent='Нажмите, когда станет красным';to=setTimeout(()=>{st=2;t0=performance.now();rx.className='rx go in';T.textContent='ЖМИ!';S.textContent=''},1200+Math.random()*2200)}
  else if(st===1){clearTimeout(to);st=3;rx.className='rx in';T.textContent='Рано!';S.textContent='Нажмите, чтобы попробовать снова'}
  else if(st===2){const ms=Math.round(performance.now()-t0);best=Math.min(best,ms);st=3;rx.className='rx in done';T.textContent=ms+' мс';S.textContent=(ms<250?'Быстрее среднего! ':'Средний результат — 250 мс. ')+'Лучший: '+best+' мс · ещё раз?'}}}}
{const qz=$('#qz');if(qz){const Q=[['Когда вы носите аромат?',['Днём, в городе','Вечером','Всегда, это часть меня']],['Что ближе?',['Свежесть после дождя','Цветы и ягоды','Дерево, кожа, дым']],['Какой шлейф?',['Лёгкий, для себя','Заметный','Чтобы запомнили']]];
 const ans=[];const map=[[5,3,1],[6,3,2],[7,4,4]];
 const draw=()=>{const i=ans.length;if(i<Q.length){qz.innerHTML=`<div class="qs"><span class="mono">Вопрос ${i+1} / ${Q.length}</span><h3>${Q[i][0]}</h3><div class="qo">${Q[i][1].map((o,k)=>`<button type="button" class="btn o" data-k="${k}">${o}</button>`).join('')}</div><div class="qp"><i style="width:${i/Q.length*100}%"></i></div></div>`}
  else{const sc=ans.reduce((a,k,j)=>a+k,0);const id=sc<=1?5:sc<=3?3:sc<=4?1:sc<=5?2:4;const p=P.find(q=>q.id===id);
   qz.innerHTML=`<div class="qr2"><div class="qv"><canvas class="g3" data-id="${id}" aria-label="3D: ${p.n}"></canvas></div><div><span class="mono">Ваш аромат</span><h3>${p.n}</h3><p>${p.cat} · ${money(p.p)} · пробник 2 мл в подарок</p><div class="brow"><button class="btn" type="button" id="qzA">В корзину · 50 мл</button><button class="btn o" type="button" id="qzR">Пройти ещё раз</button></div></div></div>`;
   $('#qzA').onclick=()=>add(id,'50 мл');$('#qzR').onclick=()=>{ans.length=0;draw()};re3d()}};
 qz.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){ans.push(+b.dataset.k);draw()}});draw()}}
{const bl=$('#build');if(bl){const FL=[['Клубника','#ff8fae'],['Ваниль','#fff1d6'],['Шоколад','#6b3a2a'],['Фисташка','#b9d98a'],['Манго','#ffc24b'],['Черника','#7b6bd6']];const pick=[0,2];const p=P.find(q=>q.id===99);
 const upd=()=>{p.c[0]=[FL[pick[0]][1],FL[pick[1]][1]];$('#bldN').textContent=FL[pick[0]][0]+' + '+FL[pick[1]][0];bl.querySelectorAll('.bs').forEach(r=>r.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===pick[+r.dataset.s])));re3d()};
 bl.querySelectorAll('.bs').forEach(r=>{r.innerHTML=FL.map(([n,c],i)=>`<button type="button" style="--c:${c}" aria-label="${n}"><i></i>${n}</button>`).join('');r.onclick=e=>{const b=e.target.closest('button');if(!b)return;pick[+r.dataset.s]=[...r.children].indexOf(b);upd()}});
 $('#bldA').onclick=()=>{p.n='Рожок «'+$('#bldN').textContent+'»';add(99,'1 шт')};upd()}}

/* ───────── cart ───────── */
const KEY=B.slug+'-cart';let cart=[];try{cart=JSON.parse(sessionStorage.getItem(KEY)||'[]')}catch(e){}
function add(id,s){const p=P.find(x=>x.id===id);cart.push({id,s,v:sel[id]||0});save();toast(`${p.n} · ${s} — в корзине`);bump()}
function save(){try{sessionStorage.setItem(KEY,JSON.stringify(cart))}catch(e){}rCart()}
function rCart(){$('#cartN').textContent=cart.length;const t=cart.reduce((s,x)=>s+P.find(p=>p.id===x.id).p,0);$('#tot').textContent=money(t);$('#mdSum').textContent=money(t);
 $('#ls').innerHTML=cart.length?cart.map((x,i)=>{const p=P.find(q=>q.id===x.id);return `<div class="li"><div class="th">${ready3d?`<img src="${thumb(p,x.v)}" alt="" width="72" height="88">`:''}</div><div><b>${p.n}</b><small>${B.szLabel} ${x.s}</small><br><button type="button" data-r="${i}">Удалить</button></div><b>${money(p.p)}</b></div>`}).join(''):`<div class="em">Корзина пуста.<br>${B.emptyHint}</div>`;
 $('#pay').disabled=!cart.length;$('#pay').style.opacity=cart.length?1:.4}
$('#ls').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){cart.splice(+b.dataset.r,1);save()}});
const open=v=>{$('#dr').classList.toggle('on',v);$('#ov').classList.toggle('on',v);if(v)rCart()};
$('#cartBtn').onclick=()=>open(true);$('#drX').onclick=()=>open(false);$('#ov').onclick=()=>{open(false);$('#md').classList.remove('on','paid')};
$('#pay').onclick=()=>{if(!cart.length)return;open(false);$('#ov').classList.add('on');
 try{const q=qrcode(0,'M');q.addData('https://kaspi.kz/pay/'+B.slug+'-demo-'+Date.now());q.make();$('#qr').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){}
 $('#ordN').textContent=B.ord+'-'+(1000+Math.floor(Math.random()*9000));$('#md').classList.add('on')};
$('#paid').onclick=()=>$('#md').classList.add('paid');
$('#mdX').onclick=()=>{$('#md').classList.remove('on','paid');$('#ov').classList.remove('on');cart=[];save()};
let tt;function toast(s){const t=$('#toast');t.textContent=s;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200)}
function bump(){$('#cartBtn').animate([{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:350})}
rCart();

/* ───────── countdown ───────── */
function nextFri(){const now=new Date();const al=new Date(now.toLocaleString('en-US',{timeZone:'Asia/Almaty'}));const off=al-now;
 const d=new Date(al);d.setHours(20,0,0,0);let ad=(5-d.getDay()+7)%7;if(ad===0&&al>=d)ad=7;d.setDate(d.getDate()+ad);return new Date(d-off)}
const T=nextFri();
function cd(){let s=Math.max(0,Math.floor((T-new Date())/1000));const v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];
 [...$('#cd').querySelectorAll('b')].forEach((b,i)=>b.textContent=String(v[i]).padStart(2,'0'))}
cd();setInterval(cd,1000);

/* ───────── fonts, then textures ───────── */
try{await Promise.all([F(64),'500 18px "JetBrains Mono"'].map(f=>document.fonts.load(f)))}catch(e){}

/* ───────── posters (lookbook + drop card) ───────── */
const PW=512,PH=680;const PO=B.po;
function grain(x,w,h,a){const d=x.getImageData(0,0,w,h),p=d.data;for(let i=0;i<p.length;i+=4){const n=(Math.random()-.5)*a;p[i]+=n;p[i+1]+=n;p[i+2]+=n}x.putImageData(d,0,0)}
/* ───────── poster styles per brand ───────── */
const MONO=s=>`500 ${s}px "JetBrains Mono"`;
function fit(x,t,maxW,s){x.font=F(s);while(x.measureText(t).width>maxW&&s>12){s-=3;x.font=F(s)}return s}
const KIND={
 street(x,K,fg,light){
  if(K===1||K===7){x.font=F(150);x.save();x.translate(30,PH-30);x.rotate(-Math.PI/2);x.fillText(PO.v1,0,0);x.restore();x.font=F(92);x.fillText(PO.v2,190,140);orn(x,330,420,1.5,B.acc);x.font=MONO(16);x.fillText(PO.season,190,PH-40)}
  else if(K===2){orn(x,PW/2,PH/2-40,2.6,B.acc);x.textAlign='center';fit(x,PO.cap1,PW-60,86);x.fillText(PO.cap1,PW/2,PH-110);x.font=MONO(18);x.fillText(PO.cap2,PW/2,PH-60);x.textAlign='left'}
  else if(K===3){x.font=F(230);x.fillText(PO.m[0],20,250);x.fillText(PO.m[1],200,PH-60);x.fillStyle=B.acc;x.fillRect(34,300,PW-68,10);x.fillStyle=fg;x.font=MONO(18);x.fillText(PO.line,34,350)}
  else if(K===5){let s=120;x.font=F(s);while(PO.big.some(w=>x.measureText(w).width>PW-50)&&s>40){s-=6;x.font=F(s)}PO.big.forEach((w,k)=>x.fillText(w,30,170+k*s*1.08));x.font=MONO(18);x.fillText(PO.bigs,30,PH-40)}
  else if(K===6){for(let k=0;k<14;k++){x.globalAlpha=.06+k*.05;x.fillStyle=fg;x.font=F(40+k*4);x.fillText(E.logo,20+k*3,60+k*44)}x.globalAlpha=1;x.fillStyle=B.acc;x.font=MONO(18);x.fillText(E.slogan+' ©2027',30,PH-36)}},
 sport(x,K,fg,light){ // running: numbers, routes, pace, stopwatch
  if(K===1){x.font=F(330);x.fillText('42',24,330);x.fillStyle=B.acc;x.fillRect(30,372,PW-60,14);x.fillStyle=fg;x.font=F(70);x.fillText('KILOMETRES',30,470);x.font=MONO(17);['START 07:00','ALMATY ARENA','FINISH — REPUBLIC SQ.'].forEach((t,k)=>x.fillText(t,30,540+k*30))}
  else if(K===2){x.strokeStyle=B.acc;x.lineWidth=12;x.lineJoin=x.lineCap='round';x.beginPath();const pts=[[70,560],[120,470],[210,500],[250,390],[340,360],[380,250],[300,190],[420,110]];pts.forEach(([a,b],k)=>k?x.lineTo(a,b):x.moveTo(a,b));x.stroke();
   pts.forEach(([a,b],k)=>{if(k%3)return;x.fillStyle=fg;x.beginPath();x.arc(a,b,11,0,7);x.fill()});x.fillStyle=fg;fit(x,PO.cap1,PW-60,96);x.fillText(PO.cap1,30,110);x.font=MONO(17);x.fillText(PO.cap2,30,PH-40);
   x.globalAlpha=.25;x.beginPath();x.moveTo(30,PH-70);for(let X=30;X<PW-30;X+=6)x.lineTo(X,PH-70-Math.max(0,Math.sin(X/60)*30+X/8));x.lineTo(PW-30,PH-70);x.fill();x.globalAlpha=1}
  else if(K===3){x.fillStyle=B.acc;x.fillRect(0,0,PW,PH*.52);x.fillStyle='#fff';x.font=F(250);x.fillText('RUN',24,300);x.fillStyle=fg;x.font=F(46);['SAT  07:00  MEDEU','SUN  08:00  ESPLANADE','WED  19:30  TERRENKUR'].forEach((t,k)=>{x.fillText(t,30,440+k*70);x.fillRect(30,456+k*70,PW-60,2)})}
  else if(K===5){let s=150;x.font=F(s);PO.big.forEach((w,k)=>{x.fillStyle=k===1?B.acc:fg;x.fillText(w,30,190+k*s*.95)});x.fillStyle=fg;x.font=MONO(18);x.fillText(PO.bigs,30,PH-40)}
  else if(K===6){x.font=F(120);x.fillText('PACE',30,150);x.font=MONO(22);for(let k=0;k<10;k++){const y=220+k*40;x.globalAlpha=k===6?1:.75;if(k===6){x.fillStyle=B.acc;x.fillRect(24,y-28,PW-48,38);x.fillStyle=light?'#fff':'#111'}x.fillText(`KM ${String(k+1).padStart(2,'0')}`,40,y);x.fillText(`4'${String(38+((k*7)%19)).padStart(2,'0')}"`,PW-150,y);x.fillStyle=fg}x.globalAlpha=1}
  else if(K===7){const cx=PW/2,cy=PH/2-30;x.lineWidth=26;x.strokeStyle=light?'rgba(0,0,0,.12)':'rgba(255,255,255,.14)';x.beginPath();x.arc(cx,cy,180,0,7);x.stroke();x.strokeStyle=B.acc;x.lineCap='round';x.beginPath();x.arc(cx,cy,180,-Math.PI/2,Math.PI*1.1);x.stroke();
   x.textAlign='center';x.font=F(96);x.fillText('2:58:12',cx,cy+34);x.font=MONO(18);x.fillText('PERSONAL BEST · CLUB AVG',cx,PH-60);x.textAlign='left'}},
 terrace(x,K,fg,light){ // football: scarf, pitch, ticket
  if(K===1){const cs=[B.acc,'#f6f6f4','#111'];for(let k=0;k<12;k++){x.fillStyle=cs[k%3];x.fillRect(0,k*PH/12,PW,PH/12)}x.fillStyle='#111';x.fillRect(40,PH*.36,PW-80,PH*.28);x.fillStyle='#f6f6f4';x.textAlign='center';fit(x,'ALMATY',PW-120,120);x.fillText('ALMATY',PW/2,PH*.47);x.font=F(58);x.fillText('TERRACE',PW/2,PH*.58);x.textAlign='left';
   x.fillStyle='#f6f6f4';for(let X=8;X<PW;X+=16){x.fillRect(X,PH-14,6,14);x.fillRect(X,0,6,14)}}
  else if(K===2){x.fillStyle='#1f5a2e';x.fillRect(0,0,PW,PH);for(let k=0;k<8;k++){x.fillStyle=k%2?'rgba(255,255,255,.04)':'rgba(0,0,0,.05)';x.fillRect(0,k*PH/8,PW,PH/8)}x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=4;x.strokeRect(40,40,PW-80,PH-80);x.beginPath();x.moveTo(40,PH/2);x.lineTo(PW-40,PH/2);x.stroke();x.beginPath();x.arc(PW/2,PH/2,70,0,7);x.stroke();x.strokeRect(PW/2-100,40,200,90);x.strokeRect(PW/2-100,PH-130,200,90);
   x.fillStyle='#fff';x.textAlign='center';fit(x,PO.cap1,PW-120,72);x.fillText(PO.cap1,PW/2,PH/2-90);x.font=MONO(15);x.fillText(PO.cap2,PW/2,PH/2+110);x.textAlign='left'}
  else if(K===3){x.fillStyle=light?'#111':'#f6f6f4';x.fillRect(40,120,PW-80,440);x.fillStyle=light?'#f6f6f4':'#111';x.font=MONO(16);x.fillText('MATCHDAY TICKET · SS27',70,170);x.font=F(80);x.fillText('SECTOR B',70,270);x.font=F(48);x.fillText('ROW 12 · SEAT 07',70,340);
   x.setLineDash([8,8]);x.strokeStyle=x.fillStyle;x.lineWidth=2;x.beginPath();x.moveTo(60,400);x.lineTo(PW-60,400);x.stroke();x.setLineDash([]);x.font=MONO(16);x.fillText('CENTRAL STADIUM · ALMATY',70,450);for(let X=70;X<PW-70;X+=7)x.fillRect(X,480,(X*13)%5+1,50)}
  else if(K===5){x.save();x.translate(PW/2,PH/2);x.rotate(-Math.PI/2);x.textAlign='center';fit(x,PO.v1.toLowerCase(),PH-40,220);x.fillText(PO.v1.toLowerCase(),0,70);x.restore();x.fillStyle=B.acc;x.font=MONO(18);x.fillText(PO.bigs,30,PH-36)}
  else if(K===6){for(let yy=0;yy<16;yy++)for(let xx=0;xx<12;xx++){const r=(xx+yy)/26*18+2;x.fillStyle=(xx+yy)%5?fg:B.acc;x.beginPath();x.arc(24+xx*43,24+yy*43,r,0,7);x.fill()}x.fillStyle=light?'#f2f2f0':'#0a0a0a';x.fillRect(30,PH-130,PW-60,100);x.fillStyle=fg;x.font=F(60);x.fillText(PO.v2+' · 27',50,PH-60)}
  else if(K===7){x.font=F(200);x.fillText('11',30,240);x.font=F(60);x.fillText('PLAYERS.',30,320);x.fillText('ONE CITY.',30,390);x.fillStyle=B.acc;x.fillRect(30,430,120,12);x.fillStyle=fg;x.font=MONO(17);x.fillText(PO.season,30,PH-40)}},
 speed(x,K,fg,light){ // motion streaks, skew, chevrons
  const skew=()=>x.setTransform(1,0,-.22,1,60,0);
  if(K===1){for(let k=0;k<40;k++){x.fillStyle=k%7?(light?'rgba(0,0,0,.12)':'rgba(255,255,255,.18)'):B.acc;const y=(k*37)%PH,w=80+(k*53)%300;x.fillRect((k*71)%PW,y,w,k%7?3:8)}skew();x.fillStyle=fg;fit(x,PO.v1,PW-40,140);x.fillText(PO.v1,20,PH/2+50);x.setTransform(1,0,0,1,0,0);x.font=MONO(17);x.fillText(PO.season,30,PH-40)}
  else if(K===2){x.fillStyle=B.acc;for(let k=0;k<5;k++){x.beginPath();const y0=100+k*100;x.moveTo(60,y0);x.lineTo(PW-160,y0+40);x.lineTo(60,y0+80);x.lineTo(110,y0+40);x.fill()}x.fillStyle=fg;skew();fit(x,PO.cap1,PW-80,96);x.fillText(PO.cap1,20,PH-90);x.setTransform(1,0,0,1,0,0);x.font=MONO(16);x.fillText(PO.cap2,30,PH-40)}
  else if(K===3){x.fillStyle=light?'#111':'#fff';x.beginPath();x.moveTo(0,PH);x.lineTo(PW,PH*.25);x.lineTo(PW,PH);x.fill();x.fillStyle=fg;skew();x.font=F(220);x.fillText('10.0',0,260);x.setTransform(1,0,0,1,0,0);x.fillStyle=light?'#fff':'#111';x.font=F(54);x.fillText('SECONDS',PW-300,PH-80)}
  else if(K===5){skew();let s=140;x.font=F(s);PO.big.forEach((w,k)=>{x.fillStyle=k===2?B.acc:fg;fit(x,w,PW-80,140);x.fillText(w,10,190+k*150)});x.setTransform(1,0,0,1,0,0);x.fillStyle=fg;x.font=MONO(18);x.fillText(PO.bigs,30,PH-36)}
  else if(K===6){x.fillStyle=B.acc;x.beginPath();x.moveTo(0,0);x.lineTo(PW,0);x.lineTo(0,PH);x.fill();x.fillStyle=fg;x.font=F(260);x.fillText(PO.m[0],40,280);x.fillText(PO.m[1],PW-210,PH-60)}
  else if(K===7){for(let k=0;k<26;k++){x.strokeStyle=k%5?(light?'rgba(0,0,0,.18)':'rgba(255,255,255,.22)'):B.acc;x.lineWidth=k%5?2:6;x.beginPath();x.moveTo(-40,PH-k*30);x.lineTo(PW+40,PH-k*30-240);x.stroke()}x.fillStyle=fg;skew();x.font=F(110);x.fillText(PO.v2,30,170);x.setTransform(1,0,0,1,0,0);x.font=MONO(17);x.fillText(PO.line,30,PH-40)}},
 steppe(x,K,fg,light){ // ornament, shanyrak, kazakh words
  if(K===1){for(let yy=0;yy<6;yy++)for(let xx=0;xx<4;xx++)orn(x,64+xx*128,64+yy*128,.7,(xx+yy)%2?B.acc:(light?'rgba(0,0,0,.25)':'rgba(255,255,255,.22)'),7);x.fillStyle=light?'#f3efe6':'#0b1d3a';x.fillRect(30,PH/2-80,PW-60,160);x.fillStyle=fg;x.textAlign='center';fit(x,PO.v1,PW-120,110);x.fillText(PO.v1,PW/2,PH/2+38);x.textAlign='left'}
  else if(K===2){const cx=PW/2,cy=PH/2-50,R=190;x.strokeStyle=B.acc;x.lineWidth=10;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();x.lineWidth=7;for(const a of[0,Math.PI/2]){for(const o of[-46,0,46]){x.save();x.translate(cx,cy);x.rotate(a);x.beginPath();x.moveTo(-R,o);x.quadraticCurveTo(0,o*.4-20,R,o);x.stroke();x.restore()}}
   x.fillStyle=fg;x.textAlign='center';fit(x,'ШАҢЫРАҚ',PW-80,70);x.fillText('ШАҢЫРАҚ',PW/2,PH-100);x.font=MONO(16);x.fillText(PO.cap2,PW/2,PH-56);x.textAlign='left'}
  else if(K===3){x.font=F(78);['БІЗ','ҚАЗАҚ','ПЫЗ'].forEach((w,k)=>{x.fillStyle=k===1?B.acc:fg;fit(x,w,PW-60,k===1?120:90);x.fillText(w,30,170+k*150)});x.fillStyle=fg;x.font=MONO(17);x.fillText(PO.line,30,PH-40)}
  else if(K===5){x.fillStyle=B.acc;for(let k=0;k<3;k++){const y=k*PH/3;x.beginPath();for(let X=0;X<=PW;X+=32){x.lineTo(X,y+(X/32%2?0:28))}x.lineTo(PW,y+70);x.lineTo(0,y+70);x.fill()}x.fillStyle=fg;fit(x,PO.v2,PW-60,180);x.fillText(PO.v2,30,PH*.62);x.font=MONO(17);x.fillText(PO.season,30,PH-40)}
  else if(K===6){orn(x,PW/2,PH/2,3.4,B.acc,9);orn(x,PW/2,PH/2,1.6,fg,7);x.fillStyle=fg;x.textAlign='center';x.font=MONO(18);x.fillText(E.slogan,PW/2,70);x.fillText('MADE IN KAZAKHSTAN',PW/2,PH-50);x.textAlign='left'}
  else if(K===7){x.fillStyle=B.acc;x.fillRect(PW-140,0,140,PH);for(let k=0;k<7;k++)orn(x,PW-70,60+k*95,.55,light?'#f3efe6':'#0b1d3a',7);x.fillStyle=fg;x.save();x.translate(90,PH-40);x.rotate(-Math.PI/2);fit(x,E.w2,PH-80,150);x.fillText(E.w2,0,0);x.restore()}},
 lux(x,K,fg,light){ // perfume: thin frames, serif, notes pyramid
  x.textAlign='center';const cx=PW/2;
  if(K===1){x.strokeStyle=B.acc;x.lineWidth=1.5;x.strokeRect(40,40,PW-80,PH-80);x.strokeRect(50,50,PW-100,PH-100);x.fillStyle=fg;x.font=F(130);x.fillText(PO.v1,cx,PH/2);x.font=MONO(15);x.fillText(PO.season,cx,PH/2+60);x.font=`italic ${FW} 34px "${FD}"`;x.fillText(PO.v2,cx,PH-110)}
  else if(K===2){x.fillStyle=fg;x.font=F(84);x.fillText(PO.cap1,cx,140);const L=[['TOP','бергамот · розовый перец'],['HEART','полынь · кожа · ирис'],['BASE','амбра · кедр · мускус']];L.forEach(([a,b],k)=>{const y=260+k*130,w=120+k*110;x.strokeStyle=B.acc;x.lineWidth=1.5;x.beginPath();x.moveTo(cx-w,y+40);x.lineTo(cx+w,y+40);x.stroke();x.font=MONO(14);x.fillStyle=B.acc;x.fillText(a,cx,y-10);x.fillStyle=fg;x.font=`500 26px "${FD}"`;x.fillText(b,cx,y+22)})}
  else if(K===3){for(let k=0;k<9;k++){x.strokeStyle=k%3?(light?'rgba(0,0,0,.12)':'rgba(255,255,255,.14)'):B.acc;x.lineWidth=1;x.beginPath();x.arc(cx,PH/2,40+k*34,0,7);x.stroke()}x.fillStyle=fg;x.font=F(64);x.fillText(PO.m.join(' · '),cx,PH/2+22);x.font=MONO(14);x.fillText(PO.line,cx,PH-60)}
  else if(K===5){x.fillStyle=fg;PO.big.forEach((w,k)=>{x.font=k===1?`italic ${FW} 120px "${FD}"`:F(120);x.globalAlpha=k===1?1:.55;x.fillText(w,cx,210+k*150)});x.globalAlpha=1;x.font=MONO(15);x.fillText(PO.bigs,cx,PH-50)}
  else if(K===6){const g=x.createRadialGradient(cx,PH*.42,10,cx,PH*.42,260);g.addColorStop(0,B.acc);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.globalAlpha=.55;x.fillRect(0,0,PW,PH);x.globalAlpha=1;x.fillStyle=fg;x.font=`italic ${FW} 60px "${FD}"`;x.fillText('Eau de Parfum',cx,PH-150);x.font=F(110);x.fillText(E.logo,cx,PH-60)}
  else if(K===7){x.fillStyle=fg;x.font=`italic ${FW} 46px "${FD}"`;['«Запах степи','после дождя —','это память.»'].forEach((t,k)=>x.fillText(t,cx,220+k*64));x.strokeStyle=B.acc;x.beginPath();x.moveTo(cx-40,440);x.lineTo(cx+40,440);x.stroke();x.font=MONO(14);x.fillText(PO.cap2,cx,490)}
  x.textAlign='left'},
 candy(x,K,fg,light){ // ice cream: blobs, dots, drips, rounded words
  const drip=(col,y)=>{x.fillStyle=col;x.beginPath();x.moveTo(0,0);x.lineTo(PW,0);x.lineTo(PW,y);for(let X=PW;X>=0;X-=8){const d=Math.max(0,Math.sin(X/37)*Math.sin(X/13)*70);x.lineTo(X,y+d)}x.lineTo(0,y);x.fill()};
  if(K===1){drip(B.acc,140);x.fillStyle=fg;for(let k=0;k<40;k++){x.fillStyle=['#ffd23f','#5ad1ff','#fff',B.acc][k%4];x.beginPath();x.arc((k*97)%PW,260+(k*53)%380,6+(k%3)*4,0,7);x.fill()}x.fillStyle=fg;x.textAlign='center';fit(x,PO.v1,PW-60,130);x.fillText(PO.v1,PW/2,PH-130);x.font=F(60);x.fillText(PO.v2,PW/2,PH-60);x.textAlign='left'}
  else if(K===2){for(let k=0;k<6;k++){x.fillStyle=['#ffb3c8','#fff1d6','#b9d98a','#ffc24b','#6b3a2a','#a9d4f5'][k];x.beginPath();x.arc(80+(k%3)*176,200+(k>>1&1?1:0)*0+Math.floor(k/3)*190,85,0,7);x.fill()}x.fillStyle=fg;x.textAlign='center';fit(x,PO.cap1,PW-60,72);x.fillText(PO.cap1,PW/2,PH-110);x.font=MONO(16);x.fillText(PO.cap2,PW/2,PH-60);x.textAlign='left'}
  else if(K===3){for(let yy=0;yy<14;yy++)for(let xx=0;xx<10;xx++){x.fillStyle=(xx+yy)%2?'rgba(255,255,255,.55)':'rgba(255,61,127,.25)';x.beginPath();x.arc(26+xx*52+(yy%2)*26,26+yy*50,12,0,7);x.fill()}x.fillStyle=B.acc;x.beginPath();x.ellipse(PW/2,PH/2,210,150,-.15,0,7);x.fill();x.fillStyle='#fff';x.textAlign='center';x.font=F(150);x.fillText('30',PW/2,PH/2+30);x.font=F(40);x.fillText('МИНУТ',PW/2,PH/2+90);x.textAlign='left'}
  else if(K===5){drip('#6b3a2a',90);let s=130;PO.big.forEach((w,k)=>{x.fillStyle=k===2?B.acc:fg;x.font=F(s);x.fillText(w,30,270+k*s*.95)});x.fillStyle=fg;x.font=MONO(16);x.fillText(PO.bigs,30,PH-40)}
  else if(K===6){x.fillStyle=B.acc;for(let k=0;k<7;k++){x.beginPath();x.arc(PW/2+Math.cos(k)*150,PH/2+Math.sin(k*1.3)*200,60+(k%3)*30,0,7);x.globalAlpha=.25+k*.08;x.fill()}x.globalAlpha=1;x.fillStyle=fg;x.textAlign='center';fit(x,E.logo,PW-60,90);x.fillText(E.logo,PW/2,PH/2+30);x.textAlign='left'}
  else if(K===7){x.fillStyle=light?'#fff':'#2a0f1c';x.beginPath();x.roundRect(50,90,PW-100,PH-180,50);x.fill();x.fillStyle=fg;x.textAlign='center';x.font=F(70);x.fillText('2 = 1',PW/2,260);x.font=F(34);x.fillText('второй рожок',PW/2,330);x.fillText('в подарок',PW/2,375);x.fillStyle=B.acc;x.font=MONO(16);x.fillText('ПЯТНИЦА · 20:00 · ПЕРВЫЕ 200',PW/2,PH-140);x.textAlign='left'}}
};
async function poster(i){const c=document.createElement('canvas');c.width=PW;c.height=PH;const x=c.getContext('2d');stretch(x);
 const ph=await new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=`img/${B.slug}/p${i+1}.jpg`});
 if(ph){const s=Math.max(PW/ph.width,PH/ph.height);x.drawImage(ph,(PW-ph.width*s)/2,(PH-ph.height*s)/2,ph.width*s,ph.height*s);grain(x,PW,PH,18);return c}
 const K=i%8;const bgs=PO.bgs[K];
 const g=x.createLinearGradient(0,0,PW,PH);g.addColorStop(0,bgs[0]);g.addColorStop(1,bgs[1]);x.fillStyle=g;x.fillRect(0,0,PW,PH);
 const light=lum(bgs[0])>.55;const fg=light?PO.dark:PO.light;
 x.fillStyle=fg;x.textBaseline='alphabetic';
 if(K===0||K===4){const p=P[(i>>1)%P.length];const v=i%p.c.length;
  const rg=x.createRadialGradient(PW/2,PH*.55,10,PW/2,PH*.55,PW*.7);rg.addColorStop(0,light?'rgba(255,255,255,.5)':'rgba(255,255,255,.14)');rg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=rg;x.fillRect(0,0,PW,PH);
  x.drawImage(snap(p.k,p.c[v][0],p.c[v][1],PW,PH-80,-.5+i*.2),0,60);x.fillStyle=fg;x.font=F(64);x.fillText(K?PO.t1:PO.t0,34,90);x.font='500 18px "JetBrains Mono"';x.fillText(p.n.toUpperCase(),34,PH-40)}
 else (KIND[PO.kind]||KIND.street)(x,K,fg,light);
 x.strokeStyle=light?'rgba(0,0,0,.35)':'rgba(255,255,255,.3)';x.lineWidth=2;x.strokeRect(14,14,PW-28,PH-28);
 grain(x,PW,PH,26);return c}
const posters=[];for(let i=0;i<9;i++)posters.push(await poster(i));
const LB=B.lb||'h';const look=$('#look');look.classList.add('lb-'+LB);document.body.classList.add('lay-'+(B.lay||'street'));
const fig=(c,i)=>`<figure class="it" style="--i:${i}"><img src="${c.toDataURL('image/jpeg',.85)}" alt="Лукбук ${B.name}, кадр ${i+1}"><span class="mono">${String(i+1).padStart(2,'0')} / 08</span></figure>`;
const figs=posters.slice(0,8).map(fig).join('');
$('#lbt').innerHTML=LB==='rows'?`<div class="row">${figs}${figs}</div><div class="row r2">${figs}${figs}</div>`:figs;
{const cv=$('#dropCv'),x=cv.getContext('2d');const draw=()=>{const r=cv.getBoundingClientRect();cv.width=r.width*devicePixelRatio;cv.height=r.height*devicePixelRatio;const s=Math.max(cv.width/PW,cv.height/PH);x.drawImage(posters[2],(cv.width-PW*s)/2,(cv.height-PH*s)/2,PW*s,PH*s)};draw();addEventListener('resize',draw)}

/* ───────── hero ───────── */
const cv=$('#gl');const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:B.hero.mode==='obj'});R.setPixelRatio(Math.min(devicePixelRatio,2));
R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.outputColorSpace=THREE.SRGBColorSpace;
const sc=new THREE.Scene();const cam=new THREE.PerspectiveCamera(34,1,.1,100);cam.position.set(0,0,13);
const portrait=innerWidth<innerHeight*.9;let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
let vis=true;new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
const clock=new THREE.Clock();
if(B.hero.mode==='cloth'){
 R.setClearColor(new THREE.Color(B.hero.clear||'#000'),1);
 const H=B.hero,BW=portrait?5.6:10.6,BH=portrait?8.2:6.4,NX=portrait?34:58,NY=portrait?50:36;
 function flagTex(){const w=portrait?1400:2400,h=Math.round(w*BH/BW);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');stretch(x);
  const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,H.bg[0]);g.addColorStop(1,H.bg[1]);x.fillStyle=g;x.fillRect(0,0,w,h);
  x.globalAlpha=.06;x.fillStyle='#000';for(let y=0;y<h;y+=4)x.fillRect(0,y,w,1);for(let X=0;X<w;X+=4)x.fillRect(X,0,1,h);x.globalAlpha=1;
  if(H.orn){const s=w*(portrait?.0016:.0011);[[.11,.17],[.89,.17],[.11,.83],[.89,.83]].forEach(([u,v])=>orn(x,w*u,h*v,s,H.orn,7))}
  x.fillStyle=H.fg;x.textAlign='center';x.textBaseline='middle';
  (portrait?H.p:H.l).forEach(([t,sz,y,font])=>{x.font=font==='m'?`500 ${w*sz}px "JetBrains Mono"`:F(w*sz);x.fillText(t,w/2,h*y)});
  x.setLineDash([w*.012,w*.008]);x.lineWidth=w*.003;x.strokeStyle=H.stitch||'rgba(10,10,10,.75)';x.strokeRect(w*.03,h*.045,w*.94,h*.91);
  const im=x.getImageData(0,0,w,h),d=im.data;for(let i=0;i<d.length;i+=4){const n=(Math.random()-.5)*16;d[i]+=n;d[i+1]+=n;d[i+2]+=n}x.putImageData(im,0,0);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
 const geo=new THREE.PlaneGeometry(BW,BH,NX-1,NY-1);
 const mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:flagTex(),roughness:.86,metalness:0,side:THREE.DoubleSide}));sc.add(mesh);
 sc.add(new THREE.AmbientLight(0xffffff,.35));const key=new THREE.DirectionalLight(0xfff0e6,2.4);key.position.set(-4,5,7);sc.add(key);
 const rim=new THREE.DirectionalLight(new THREE.Color(B.acc),1.4);rim.position.set(6,-2,-5);sc.add(rim);const fill=new THREE.PointLight(0xffffff,18,30);fill.position.set(3,-1,6);sc.add(fill);
 const rod=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,BW+.8,16),new THREE.MeshStandardMaterial({color:H.rod||0x1a1a1a,metalness:.8,roughness:.3}));rod.rotation.z=Math.PI/2;rod.position.y=BH/2+.02;sc.add(rod);
 const N=NX*NY,pos=geo.attributes.position.array,P0=new Float32Array(pos),cur=new Float32Array(pos),prv=new Float32Array(pos);
 const rest=BW/(NX-1),restY=BH/(NY-1);const C=[];
 for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const k=j*NX+i;if(i<NX-1)C.push(k,k+1,rest);if(j<NY-1)C.push(k,k+NX,restY);if(i<NX-1&&j<NY-1){C.push(k,k+NX+1,Math.hypot(rest,restY));C.push(k+1,k+NX,Math.hypot(rest,restY))}}
 const CA=new Float32Array(C);const pin=i=>i<NX;
 let grab=-1,gx=0,gy=0,mxw=0,myw=0,mhit=0;const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();
 function toWorld(cx,cy){const r=cv.getBoundingClientRect();ndc.set((cx-r.left)/r.width*2-1,-(cy-r.top)/r.height*2+1);ray.setFromCamera(ndc,cam);const t=-ray.ray.origin.z/ray.ray.direction.z;return ray.ray.origin.clone().addScaledVector(ray.ray.direction,t)}
 cv.addEventListener('pointerdown',e=>{const w=toWorld(e.clientX,e.clientY);let bd=1e9;for(let k=0;k<N;k++){if(pin(k))continue;const dx=cur[k*3]-w.x,dy=cur[k*3+1]-w.y,d=dx*dx+dy*dy;if(d<bd){bd=d;grab=k}}if(bd>1.2)grab=-1;else{gx=w.x;gy=w.y;cv.setPointerCapture(e.pointerId)}});
 cv.addEventListener('pointermove',e=>{const w=toWorld(e.clientX,e.clientY);mxw=w.x;myw=w.y;mhit=1;if(grab>=0){gx=w.x;gy=w.y}});
 cv.addEventListener('pointerleave',()=>mhit=0);addEventListener('pointerup',()=>grab=-1);
 let lastSy=scrollY,sv=0,TT=0;
 function step(dt){TT+=dt;const T=TT;sv+=((scrollY-lastSy)-sv)*.1;lastSy=scrollY;const gust=reduce?.2:(1+.8*Math.sin(T*.7)+.5*Math.sin(T*1.9))*(1+Math.min(Math.abs(sv)*.08,2));
  const dt2=dt*dt;
  for(let k=0;k<N;k++){const o=k*3;if(pin(k)){cur[o]=P0[o];cur[o+1]=P0[o+1];cur[o+2]=0;continue}
   const x=cur[o],y=cur[o+1],z=cur[o+2];const u=P0[o]/BW,v=P0[o+1]/BH;
   let fz=Math.sin(u*5+T*2.1+v*3)*3.4*gust+Math.sin(u*11-T*3.3+v*5)*1.4*gust+1.2*gust, fx=Math.sin(v*4+T*1.3)*.8*gust, fy=-9.8;
   if(mhit){const dx=x-mxw,dy=y-myw,d2=dx*dx+dy*dy;if(d2<1.6){const f=(1.6-d2)*14;fz-=f;fx+=dx*f*.4;fy+=dy*f*.4}}
   const nx=x+(x-prv[o])*.985+fx*dt2,ny=y+(y-prv[o+1])*.985+fy*dt2,nz=z+(z-prv[o+2])*.985+fz*dt2;prv[o]=x;prv[o+1]=y;prv[o+2]=z;cur[o]=nx;cur[o+1]=ny;cur[o+2]=nz}
  for(let it=0;it<10;it++){for(let c=0;c<CA.length;c+=3){const a=CA[c]*3,b=CA[c+1]*3,r=CA[c+2];const dx=cur[b]-cur[a],dy=cur[b+1]-cur[a+1],dz=cur[b+2]-cur[a+2];const d=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-6;if(d<=r*1.0001&&it>2)continue;const f=(d-r)/d*.5;
   const pa=pin(CA[c]),pb=pin(CA[c+1]);const fa=pa?0:(pb?2:1),fb=pb?0:(pa?2:1);
   cur[a]+=dx*f*fa;cur[a+1]+=dy*f*fa;cur[a+2]+=dz*f*fa;cur[b]-=dx*f*fb;cur[b+1]-=dy*f*fb;cur[b+2]-=dz*f*fb}
   if(grab>=0){const o=grab*3;cur[o]+=(gx-cur[o])*.5;cur[o+1]+=(gy-cur[o+1])*.5;cur[o+2]+=(1.2-cur[o+2])*.3}}
  pos.set(cur);geo.attributes.position.needsUpdate=true;geo.computeVertexNormals()}
 function rs(){const w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;const fit=Math.max((BH+(portrait?1.4:3.4))/2/Math.tan(17*Math.PI/180),(BW+(portrait?.7:3.4))/2/Math.tan(17*Math.PI/180)/cam.aspect);cam.position.z=fit;cam.updateProjectionMatrix()}
 rs();addEventListener('resize',rs);for(let i=0;i<90;i++)step(1/60);
 window.__step=n=>{for(let i=0;i<n;i++)step(1/60);R.render(sc,cam)};
 (function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),1/30);if(!vis)return;step(dt);
  const k=Math.min(scrollY/innerHeight,1);sc.rotation.y=mx*.25;sc.rotation.x=my*.12;sc.position.y=-.35+k*2.5;R.render(sc,cam)})();
}else{
 R.setClearColor(0,0);sc.environment=ENV;sc.environmentIntensity=.6;lights(sc,new THREE.Color(B.acc).getHex());
 const H=B.hero;const obj=mk(H.k,H.c,H.a).clone();const holder=new THREE.Group();holder.add(obj);sc.add(holder);const HS=H.s||({shoe:1.8,bottle:1.15,cone:1.05,pop:1.2,cup:1.2}[H.k]||1.6);holder.scale.setScalar(HS*(portrait?.56:1));
 let ry=-.5,v=0,drag=false,lx=0;const spd=$('#spd');
 cv.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(drag){v=(e.clientX-lx)*.01;ry+=v;lx=e.clientX}});addEventListener('pointerup',()=>drag=false);
 function rs(){const w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.position.z=portrait?14:13;cam.updateProjectionMatrix()}
 rs();addEventListener('resize',rs);let TT=0;
 const frame=dt=>{TT+=dt;if(!drag){v*=.95;ry+=v+(reduce?0:dt*.35)}const k=Math.min(scrollY/innerHeight,1);
  holder.rotation.set(.12+my*.25+Math.sin(TT*.8)*.04,ry+mx*.6,Math.sin(TT*.6)*.05);holder.position.y=(H.y||0)+(portrait?.2:(H.k==='shoe'?-.55:-.1))+Math.sin(TT*1.2)*.12+k*2.2;holder.position.x=portrait?0:(H.x||0);if(spd){const sp=Math.round(Math.min(Math.abs(v)*2400+(reduce?0:21),299));spd.textContent=String(sp).padStart(3,'0')}R.render(sc,cam)};
 window.__step=n=>{for(let i=0;i<n;i++)frame(1/60)};
 (function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),1/30);if(!vis)return;frame(dt)})();
}
window.__ready=true;

/* ───────── 3D shop cards ───────── */
const gState=new Map();let gList=[];
function shop3d(){gList=[...document.querySelectorAll('canvas.g3')].map(cv=>{const id=+cv.dataset.id;const p=P.find(q=>q.id===id);const [c,a]=p.c[sel[id]||0];
 const st=gState.get(id)||{ry:0,v:0,drag:false,lx:0,hov:0,tx:0};gState.set(id,st);
 cv.onpointerdown=e=>{st.drag=true;st.lx=e.clientX;cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{const r=cv.getBoundingClientRect();st.tx=((e.clientX-r.left)/r.width-.5);if(st.drag){st.v=(e.clientX-st.lx)*.012;st.ry+=st.v;st.lx=e.clientX}};
 cv.onpointerup=()=>st.drag=false;cv.onpointerenter=()=>st.hov=1;cv.onpointerleave=()=>{st.hov=0;st.drag=false};
 return {cv,ctx:cv.getContext('2d'),obj:mk(p.k,c,a),st,ph:id*1.7,vis:true,base:p.k==='shoe'?-.5:0}});
 gList.forEach(g=>gio.observe(g.cv))}
const gio=new IntersectionObserver(es=>es.forEach(e=>{const g=gList.find(q=>q.cv===e.target);if(g)g.vis=e.isIntersecting}));
function gLoop(t){requestAnimationFrame(gLoop);if(!gList.length)return;const dpr=Math.min(devicePixelRatio,2);
 for(const g of gList){if(!g.vis)continue;const r=g.cv.getBoundingClientRect();const w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(w<2)continue;
  if(w!==gw||h!==gh){gw=w;gh=h;gR.setSize(w,h,false);gC.aspect=w/h;gC.position.z=10.4*Math.max(1,.8/(w/h))/Math.max(1,(w/h)/1.6)**.0;gC.updateProjectionMatrix()}
  const s=g.st;if(!s.drag){s.v*=.93;s.ry+=s.v;const tgt=g.base+(s.hov?s.tx*1.1:Math.sin(t/1600+g.ph)*.5);if(Math.abs(s.v)<.002)s.ry+=(tgt-s.ry)*.06}
  gS.add(g.obj);g.obj.rotation.set(Math.sin(t/2100+g.ph)*.06,s.ry,0);g.obj.position.y=Math.sin(t/900+g.ph)*.05;gR.render(gS,gC);gS.remove(g.obj);
  if(g.cv.width!==w||g.cv.height!==h){g.cv.width=w;g.cv.height=h}g.ctx.clearRect(0,0,w,h);g.ctx.drawImage(gR.domElement,0,0)}}
ready3d=true;shop3d();requestAnimationFrame(gLoop);

/* ───────── lookbook horizontal + reveal ───────── */
const lb=$('#look'),tr=$('#lbt');const its=[...tr.querySelectorAll('.it')];
function lbs(){const r=lb.getBoundingClientRect();const p=Math.min(Math.max(-r.top/(r.height-innerHeight),0),1);
 if(LB==='h'){const max=tr.scrollWidth-innerWidth+40;tr.style.transform=`translateX(${-p*max}px)`;its.forEach((it,i)=>it.querySelector('img').style.transform=`scale(1.15) translateX(${(p*2-1)*-4*(i%2?1:-1)}%)`)}
 else if(LB==='ring'){tr.style.transform=`translateZ(calc(var(--R) * -1)) rotateY(${-p*315}deg)`}
 else if(LB==='fade'){const f=p*(its.length-1);its.forEach((it,i)=>{const d=Math.abs(f-i);it.style.opacity=Math.max(0,1-d*1.6);it.style.transform=`translate(-50%,-50%) scale(${1+Math.min(d,1)*.06})`})}}
addEventListener('scroll',lbs,{passive:true});lbs();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
