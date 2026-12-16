#!/usr/bin/env node
/* Жергілікті тексеру сервері: Cloudflare-сіз сайт + /api/* + KV.
   Іске қосу:  node deploy/dev.mjs   →  http://localhost:8788
   Құпия сөздер: .dev.vars файлы (KEY=VALUE әр жолда), мысалы ADMIN_PASSWORD=devpassword123
   KV деректері .dev/kv.json-да сақталады (git-ке кірмейді). Telegram токені болмаса, хабарлар консольге шығады. */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = +process.env.PORT || 8788;
const DIR = path.join(ROOT, ".dev");
fs.mkdirSync(DIR, { recursive: true });

/* ── KV эмуляциясы ── */
const KVF = path.join(DIR, "kv.json");
let store = {};
try { store = JSON.parse(fs.readFileSync(KVF, "utf8")); } catch {}
const save = () => fs.writeFileSync(KVF, JSON.stringify(store));
const alive = (k) => store[k] && (!store[k].exp || store[k].exp > Date.now());
const KV = {
  async get(k, o) {
    if (!alive(k)) return null;
    const e = store[k], t = typeof o === "string" ? o : o && o.type;
    if (t === "arrayBuffer") return Uint8Array.from(Buffer.from(e.b64 ?? Buffer.from(e.v).toString("base64"), "base64")).buffer;
    if (t === "json") return JSON.parse(e.v);
    return e.v ?? Buffer.from(e.b64, "base64").toString();
  },
  async getWithMetadata(k, o) { return { value: await KV.get(k, o), metadata: alive(k) ? store[k].m || null : null }; },
  async put(k, v, o = {}) {
    const e = { m: o.metadata || null, exp: o.expirationTtl ? Date.now() + o.expirationTtl * 1000 : 0 };
    if (typeof v === "string") e.v = v; else e.b64 = Buffer.from(v instanceof ArrayBuffer ? new Uint8Array(v) : v).toString("base64");
    store[k] = e; save();
  },
  async delete(k) { delete store[k]; save(); },
  async list({ prefix = "" } = {}) { return { keys: Object.keys(store).filter((k) => k.startsWith(prefix) && alive(k)).sort().map((name) => ({ name })), list_complete: true }; },
};

/* ── Айнымалылар ── */
const env = { LEADS: KV, ADMIN_PASSWORD: "devpassword123" };
try {
  for (const line of fs.readFileSync(path.join(ROOT, ".dev.vars"), "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/); if (m) env[m[1]] = m[2].replace(/^"|"$/g, "");
  }
} catch {}

/* ── API модульдері (worker.js-тегідей) ── */
const API = {};
for (const n of ["admin", "lead", "order", "visit", "book", "cabinet", "content", "geo", "img"]) {
  const f = path.join(ROOT, "functions/api", n + ".js");
  if (fs.existsSync(f)) API["/api/" + n] = await import(pathToFileURL(f).href);
}
// Telegram-ды консольге бағыттау (токен жоқта)
const realFetch = globalThis.fetch;
globalThis.fetch = async (u, init) => {
  if (String(u).startsWith("https://api.telegram.org/")) { console.log("\n[telegram]", JSON.parse(init.body).text, "\n"); return new Response("{}", { status: 200 }); }
  return realFetch(u, init);
};
if (!env.TG_BOT_TOKEN) { env.TG_BOT_TOKEN = "dev"; env.TG_CHAT_ID = "dev"; }

const TYPES = { html: "text/html; charset=utf-8", css: "text/css", js: "text/javascript", json: "application/json", svg: "image/svg+xml", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", ico: "image/x-icon", mp4: "video/mp4", woff2: "font/woff2", woff: "font/woff" };

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const p = url.pathname.replace(/\/+$/, "");
  const mod = API[p];
  if (mod) {
    const body = ["GET", "HEAD"].includes(req.method) ? undefined : await new Promise((r) => { const c = []; req.on("data", (x) => c.push(x)); req.on("end", () => r(Buffer.concat(c))); });
    const request = new Request(url, { method: req.method, headers: req.headers, body });
    // Cloudflare геолокациясының үлгісі (тексеру үшін — Алматы)
    Object.defineProperty(request, "cf", { value: { city: "Almaty", region: "Almaty", country: "KZ", latitude: "43.25", longitude: "76.92", timezone: "Asia/Almaty" } });
    const h = mod["onRequest" + req.method[0] + req.method.slice(1).toLowerCase()] || mod.onRequest;
    let out;
    try { out = h ? await h({ request, env, waitUntil: () => {} }) : new Response("Method Not Allowed", { status: 405 }); }
    catch (e) { console.error(e); out = new Response(JSON.stringify({ ok: false, error: "server" }), { status: 500 }); }
    const hdrs = {}; out.headers.forEach((v, k) => (hdrs[k] = v));
    res.writeHead(out.status, hdrs); res.end(Buffer.from(await out.arrayBuffer()));
    return;
  }
  let rel = decodeURIComponent(url.pathname).replace(/^\/+/, "");
  const cands = rel === "" ? ["index.html"] : rel.endsWith("/") ? [rel + "index.html"] : [rel, rel + ".html", rel + "/index.html"];
  for (const c of cands) {
    const f = path.join(ROOT, c);
    if (f.startsWith(ROOT) && fs.existsSync(f) && fs.statSync(f).isFile()) {
      res.writeHead(200, { "content-type": TYPES[c.split(".").pop().toLowerCase()] || "application/octet-stream", "cache-control": "no-store" });
      fs.createReadStream(f).pipe(res);
      return;
    }
  }
  res.writeHead(404, { "content-type": "text/plain; charset=utf-8" }); res.end("404");
}).listen(PORT, () => console.log(`newwave dev → http://localhost:${PORT}   (админ құпия сөзі: ${env.ADMIN_PASSWORD === "devpassword123" ? "devpassword123" : ".dev.vars ішінде"})`));
