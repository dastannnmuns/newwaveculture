import * as admin from "../functions/api/admin.js";
import * as lead from "../functions/api/lead.js";
import * as order from "../functions/api/order.js";
import * as visit from "../functions/api/visit.js";
import * as book from "../functions/api/book.js";
import * as cabinet from "../functions/api/cabinet.js";
import * as content from "../functions/api/content.js";
import * as geo from "../functions/api/geo.js";
import * as img from "../functions/api/img.js";

const API = {
  "/api/admin": admin, "/api/lead": lead, "/api/order": order, "/api/visit": visit, "/api/book": book,
  "/api/cabinet": cabinet, "/api/content": content, "/api/geo": geo, "/api/img": img,
};
const VERSION = "__VERSION__";
// жол → мазмұн хэші (deploy.sh толтырады); файлдар KV-де "h:<хэш>" кілтімен
const MANIFEST = __MANIFEST__;
const TYPES = {
  html: "text/html; charset=utf-8", css: "text/css; charset=utf-8", js: "text/javascript; charset=utf-8",
  json: "application/json", svg: "image/svg+xml", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg",
  webp: "image/webp", avif: "image/avif", gif: "image/gif", ico: "image/x-icon", mp4: "video/mp4",
  webm: "video/webm", woff2: "font/woff2", woff: "font/woff", ttf: "font/ttf", txt: "text/plain; charset=utf-8",
  xml: "application/xml", pdf: "application/pdf", webmanifest: "application/manifest+json",
};

async function api(m, request, env, ctx) {
  const h = m["onRequest" + request.method[0] + request.method.slice(1).toLowerCase()] || m.onRequest;
  if (!h) return new Response("Method Not Allowed", { status: 405 });
  try {
    return await h({ request, env, ctx, waitUntil: (x) => ctx.waitUntil(x) });
  } catch (e) {
    return new Response(JSON.stringify({ ok: false, error: "server" }), { status: 500, headers: { "content-type": "application/json" } });
  }
}

function candidates(path) {
  let p = decodeURIComponent(path).replace(/^\/+/, "");
  if (p === "" ) return ["index.html"];
  if (p.endsWith("/")) return [p + "index.html"];
  const out = [p];
  if (!/\.[a-z0-9]+$/i.test(p)) out.push(p + ".html", p + "/index.html");
  return out;
}

async function asset(request, env, ctx) {
  const url = new URL(request.url);
  if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method Not Allowed", { status: 405 });
  // /x.html → /x (Pages сияқты әдемі сілтеме)
  if (url.pathname.endsWith(".html") && url.pathname !== "/index.html") {
    const clean = url.pathname.slice(0, -5);
    return Response.redirect(url.origin + (clean.endsWith("/index") ? clean.slice(0, -5) : clean) + url.search, 308);
  }
  if (url.pathname === "/index.html") return Response.redirect(url.origin + "/" + url.search, 308);

  const cache = caches.default;
  const ckey = new Request(url.origin + url.pathname + "?__v=" + VERSION + "&" + url.search.slice(1), { method: "GET" });
  let hit = await cache.match(ckey);
  if (hit) return request.method === "HEAD" ? new Response(null, hit) : hit;

  for (const key of candidates(url.pathname)) {
    const h = MANIFEST[key];
    if (!h) continue;
    const { value, metadata } = await env.SITE.getWithMetadata("h:" + h, { type: "arrayBuffer" });
    if (value === null) continue;
    // каталог сияқты ашылса (/designs/x/ → x/index.html) — сілтемелер дұрыс болуы үшін слэшпен
    if (key.endsWith("/index.html") && !url.pathname.endsWith("/") && key !== "index.html")
      return Response.redirect(url.origin + url.pathname + "/" + url.search, 308);
    const ext = key.split(".").pop().toLowerCase();
    const isHtml = ext === "html";
    const res = new Response(value, {
      headers: {
        "content-type": (metadata && metadata.t) || TYPES[ext] || "application/octet-stream",
        "cache-control": isHtml ? "public, max-age=0, must-revalidate" : url.search ? "public, max-age=31536000, immutable" : "public, max-age=3600",
        "x-content-type-options": "nosniff",
      },
    });
    ctx.waitUntil(cache.put(ckey, res.clone()));
    return request.method === "HEAD" ? new Response(null, res) : res;
  }
  const nf = MANIFEST["404.html"] ? await env.SITE.get("h:" + MANIFEST["404.html"], { type: "arrayBuffer" }) : null;
  return new Response(nf || "404 — бет табылмады", { status: 404, headers: { "content-type": "text/html; charset=utf-8" } });
}

export default {
  async fetch(request, env, ctx) {
    const p = new URL(request.url).pathname.replace(/\/+$/, "");
    const m = API[p];
    if (m) return api(m, request, env, ctx);
    return asset(request, env, ctx);
  },
};
