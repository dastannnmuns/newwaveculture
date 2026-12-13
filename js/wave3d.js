/* newwave v3 — 3D толқын (WebGL нүктелер мұхиты).
   Hero мен байланыс бөлімінің фонында. Экраннан тыс болса тоқтайды. */
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const VS = `
attribute vec2 a;
uniform float t;
uniform vec2 m;
uniform float asp;
varying float vD;
varying float vX;
void main(){
  float x = a.x;            // -1..1
  float z = a.y;            //  0..1 (алыс → жақын)
  float wx = x * 9.0;
  float wz = z * 12.0;
  float y = sin(wx*0.55 + t*0.9) * 0.45
          + sin(wz*0.7 - t*1.1 + wx*0.2) * 0.35
          + sin((wx+wz)*0.35 + t*0.6) * 0.25;
  y += m.y * 0.25 * (1.0 - z);
  vec3 p = vec3(x * 7.0 + m.x * 0.6, y - 0.7, -z * 14.0 - 1.5);
  float f = 1.0 / (-p.z * 0.42);
  gl_Position = vec4(p.x * f / asp, p.y * f + 0.25, 0.0, 1.0);
  gl_PointSize = clamp(f * 10.0, 1.6, 7.0) * ${Math.min(devicePixelRatio || 1, 2).toFixed(1)};
  vD = z; vX = clamp(gl_Position.x, -1.0, 1.0);
}`;
  const FS = `
precision mediump float;
varying float vD;
varying float vX;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  vec3 c1 = vec3(0.37,0.96,0.86), c2 = vec3(0.13,0.72,1.0), c3 = vec3(0.48,0.38,1.0);
  float k = vX*0.5+0.5;
  vec3 col = k < 0.5 ? mix(c1,c2,k*2.0) : mix(c2,c3,(k-0.5)*2.0);
  float fade = smoothstep(1.0, 0.55, vD) * smoothstep(0.0, 0.06, vD);
  gl_FragColor = vec4(col, pow(1.0 - r*2.0, 1.5) * fade);
}`;

  function mount(host, opts) {
    const cv = document.createElement("canvas");
    cv.className = "wave3d";
    cv.setAttribute("aria-hidden", "true");
    host.prepend(cv);
    const gl = cv.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false });
    if (!gl) { cv.remove(); return; }
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.remove(); return; }
    gl.useProgram(pr);
    const small = innerWidth < 700;
    const NX = small ? 90 : opts.nx, NZ = small ? 50 : opts.nz;
    const pts = new Float32Array(NX * NZ * 2);
    let i = 0;
    for (let z = 0; z < NZ; z++) for (let x = 0; x < NX; x++) { pts[i++] = (x / (NX - 1)) * 2 - 1; pts[i++] = z / (NZ - 1); }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, pts, gl.STATIC_DRAW);
    const la = gl.getAttribLocation(pr, "a");
    gl.enableVertexAttribArray(la);
    gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
    const ut = gl.getUniformLocation(pr, "t"), um = gl.getUniformLocation(pr, "m"), ua = gl.getUniformLocation(pr, "asp");
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.clearColor(0, 0, 0, 0);

    let w = 0, h = 0, vis = false, raf = 0, mx = 0, my = 0, cx = 0, cy = 0;
    const t0 = performance.now();
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = Math.max(1, w * d); cv.height = Math.max(1, h * d);
      gl.viewport(0, 0, cv.width, cv.height);
    };
    const draw = (now) => {
      raf = 0;
      if (cv.clientWidth !== w || cv.clientHeight !== h) size();
      cx += (mx - cx) * 0.05; cy += (my - cy) * 0.05;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(ut, reduce ? 2.0 : (now - t0) / 1000 * opts.speed);
      gl.uniform2f(um, cx, cy);
      gl.uniform1f(ua, w / Math.max(h, 1) / 1.6);
      gl.drawArrays(gl.POINTS, 0, NX * NZ);
      if (vis && !reduce) raf = requestAnimationFrame(draw);
    };
    size();
    addEventListener("resize", size, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(size).observe(cv);
    addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
    new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis && !raf) raf = requestAnimationFrame(draw);
    }).observe(cv);
    requestAnimationFrame(draw);
  }

  const go = () => {
    const hero = document.getElementById("hero");
    if (hero) mount(hero, { nx: 170, nz: 90, speed: 1 });
    const ct = document.getElementById("contact");
    if (ct) mount(ct, { nx: 130, nz: 70, speed: 0.7 });
  };
  // Интро (N. тиыны) ойнап тұрғанда WebGL-ді қоспаймыз — тиын тежелмесін
  const start = () => {
    const intro = document.getElementById("intro");
    if (!intro) return go();
    const mo = new MutationObserver(() => { if (!document.getElementById("intro")) { mo.disconnect(); clearTimeout(tm); setTimeout(go, 60); } });
    mo.observe(document.body, { childList: true });
    const tm = setTimeout(() => { mo.disconnect(); go(); }, 3400);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
