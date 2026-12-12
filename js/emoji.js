/* Смайликтер барлық құрылғыда iPhone стилінде көрінеді.
   iPhone / Mac-та — өз смайлигі (ештеңе өзгермейді).
   Android / Windows-та — эмодзи Apple суретіне ауыстырылады (jsDelivr CDN). */
(function () {
  "use strict";
  const ua = navigator.userAgent || "";
  if (/iPhone|iPad|iPod|Macintosh|Mac OS X/.test(ua) && !/Android/.test(ua)) return;

  const CDN = "https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.1.2/img/apple/64/";
  /* ↗ © ™ сияқты мәтін белгілеріне тимейді: тек түрлі-түсті эмодзи (немесе FE0F-пен) */
  const SRC = "(?:\\p{RI}\\p{RI}|(?:\\p{Emoji_Presentation}|\\p{Extended_Pictographic}\\uFE0F)\\p{EMod}?(?:\\u200D\\p{Extended_Pictographic}\\uFE0F?\\p{EMod}?)*|[#*0-9]\\uFE0F?\\u20E3)";
  const RE = new RegExp(SRC, "gu");
  const HAS = new RegExp(SRC, "u");
  const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "OPTION", "TITLE", "NOSCRIPT", "CODE", "PRE", "SVG"]);

  const css = document.createElement("style");
  css.textContent =
    "img.nw-emo{display:inline-block;width:1.15em;height:1.15em;margin:0 .04em;vertical-align:-0.2em;object-fit:contain;-webkit-user-drag:none;pointer-events:none}";
  document.head.appendChild(css);

  const code = (s, keepFE0F) => {
    const cps = [...s].map((c) => c.codePointAt(0).toString(16));
    const out = keepFE0F ? cps : cps.filter((c) => c !== "fe0f");
    return out.join("-");
  };

  const make = (e) => {
    const img = document.createElement("img");
    img.className = "nw-emo";
    img.alt = e;
    img.draggable = false;
    img.decoding = "async";
    const hasFE = e.includes("️");
    const tries = [code(e, true)];
    if (hasFE) tries.push(code(e, false));
    else if ([...e].length === 1) tries.push(code(e, true) + "-fe0f");
    let k = 0;
    img.onerror = () => {
      k++;
      if (k < tries.length) img.src = CDN + tries[k] + ".png";
      else img.replaceWith(document.createTextNode(e));
    };
    img.src = CDN + tries[0] + ".png";
    return img;
  };

  const fix = (node) => {
    const t = node.nodeValue;
    if (!t || !HAS.test(t)) return;
    const p = node.parentNode;
    if (!p || SKIP.has(p.nodeName.toUpperCase()) || p.closest("[contenteditable],.nw-noemo")) return;
    const frag = document.createDocumentFragment();
    let last = 0;
    t.replace(RE, (m, i) => {
      if (i > last) frag.appendChild(document.createTextNode(t.slice(last, i)));
      frag.appendChild(make(m));
      last = i + m.length;
      return m;
    });
    if (last === 0) return;
    if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
    p.replaceChild(frag, node);
  };

  const walk = (root) => {
    if (root.nodeType === 3) return fix(root);
    if (root.nodeType !== 1 || SKIP.has(root.nodeName.toUpperCase())) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const list = [];
    while (w.nextNode()) list.push(w.currentNode);
    list.forEach(fix);
  };

  const start = () => {
    walk(document.body);
    new MutationObserver((ms) => {
      for (const m of ms) {
        if (m.type === "characterData") fix(m.target);
        else m.addedNodes.forEach(walk);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
