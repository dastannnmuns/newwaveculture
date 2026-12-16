/* newwave — өтінімдер мен тапсырыстар қоймасы (Cloudflare KV).
   Cloudflare Pages → Settings → Bindings → KV namespace: аты LEADS.
   KV қосылмаса — бәрі бұрынғыдай тек Telegram-ға келеді. */

export const STATUSES = ["new", "talk", "wait_pay", "paid", "work", "done", "lost"];

const rid = () => Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);

export async function saveItem(env, item) {
  if (!env.LEADS) return null;
  const id = item.id || rid();
  const rec = { status: "new", note: "", ...item, id, at: item.at || new Date().toISOString() };
  await env.LEADS.put("lead:" + id, JSON.stringify(rec));
  return rec;
}

export async function getItem(env, id) {
  if (!env.LEADS) return null;
  const v = await env.LEADS.get("lead:" + id);
  return v ? JSON.parse(v) : null;
}

export async function listItems(env, limit = 300) {
  if (!env.LEADS) return [];
  const out = [];
  let cursor;
  do {
    const r = await env.LEADS.list({ prefix: "lead:", cursor, limit: 1000 });
    const vals = await Promise.all(r.keys.map((k) => env.LEADS.get(k.name)));
    vals.forEach((v) => v && out.push(JSON.parse(v)));
    cursor = r.list_complete ? null : r.cursor;
  } while (cursor && out.length < limit);
  return out.sort((a, b) => (a.at < b.at ? 1 : -1)).slice(0, limit);
}

export const json = (o, status = 200) =>
  new Response(JSON.stringify(o), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export const esc = (s, n = 800) =>
  String(s ?? "").replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]).slice(0, n);

export const clean = (s, n = 800) => String(s ?? "").trim().slice(0, n);

/* ───────── Фулстак: контент, клиенттер, сессиялар (бәрі сол LEADS KV-де, префикстермен) ─────────
   content:packs / content:works  — сайттағы пакеттер мен портфолио (админкадан өзгертіледі)
   img:<id>                        — жүктелген сурет (метадерек t = mime)
   client:<id>, clogin:<login>     — клиент кабинеті және логин индексі
   msgs:<clientId>                 — клиент пен студия арасындағы хабарлар
   sess:<token>                    — клиент сессиясы (30 күн)
   visit:<ts>                      — қызыққан келушілер (30 күн сақталады)
   rl:<key>                        — кіру әрекеттерін шектеу */

export const rid2 = (n = 10) => {
  const a = new Uint8Array(n);
  crypto.getRandomValues(a);
  return [...a].map((b) => "abcdefghijkmnpqrstuvwxyz23456789"[b % 32]).join("");
};

export async function kvJson(env, key, fallback = null) {
  if (!env.LEADS) return fallback;
  const v = await env.LEADS.get(key);
  if (v === null) return fallback;
  try { return JSON.parse(v); } catch { return fallback; }
}
export async function kvPutJson(env, key, val, opts) {
  if (!env.LEADS) return false;
  await env.LEADS.put(key, JSON.stringify(val), opts);
  return true;
}
export async function kvList(env, prefix, limit = 500) {
  if (!env.LEADS) return [];
  const out = [];
  let cursor;
  do {
    const r = await env.LEADS.list({ prefix, cursor, limit: 1000 });
    const vals = await Promise.all(r.keys.map((k) => env.LEADS.get(k.name)));
    vals.forEach((v) => { if (v) try { out.push(JSON.parse(v)); } catch {} });
    cursor = r.list_complete ? null : r.cursor;
  } while (cursor && out.length < limit);
  return out;
}

/* Құпия кодты PBKDF2 арқылы хэштеу (код ашық сақталмайды) */
const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
export async function hashCode(code, salt) {
  salt = salt || rid2(16);
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode(salt), iterations: 100000 }, key, 256);
  return { salt, hash: b64(bits) };
}
export async function sameStr(a, b) {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([a, b].map((s) => crypto.subtle.digest("SHA-256", enc.encode(String(s)))));
  const u = new Uint8Array(x), v = new Uint8Array(y);
  let diff = 0;
  for (let i = 0; i < u.length; i++) diff |= u[i] ^ v[i];
  return diff === 0;
}

/* Әрекет санын шектеу: key бойынша windowSec ішінде max рет */
export async function limited(env, key, max = 8, windowSec = 900) {
  if (!env.LEADS) return false;
  const k = "rl:" + key;
  const n = +(await env.LEADS.get(k)) || 0;
  if (n >= max) return true;
  await env.LEADS.put(k, String(n + 1), { expirationTtl: Math.max(60, windowSec) });
  return false;
}

export const cookie = (request, name) => {
  const m = (request.headers.get("cookie") || "").match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"));
  return m ? decodeURIComponent(m[1]) : "";
};

/* Әдепкі контент: админка әлі ештеңе өзгертпесе, осылар көрсетіледі */
export const DEFAULT_PACKS = [
  { id: "start", n: "Start", price: 50000, t: "1 күн · 1 бет", d: "Визитка, прайс, WhatsApp/Telegram батырмасы", hot: false, on: true },
  { id: "business", n: "Business", price: 100000, t: "3 күн · 2–3 бет", d: "Қызметтер, өтінім формасы Telegram-ға, екі тіл", hot: true, on: true },
  { id: "pro", n: "Pro", price: 150000, t: "1 апта · 3–4 бет", d: "Жеке макет, калькулятор, аналитика, 1 ай қолдау", hot: false, on: true },
  { id: "store", n: "Store", price: 200000, t: "7–8 күн · 5–6 бет", d: "Каталог, корзина, Kaspi төлем, админка", hot: false, on: true },
  { id: "lux", n: "Lux", price: 500000, t: "8–9 күн · 8+ бет", d: "Толық жеке дизайн, 3D әсерлер, Store мүмкіндіктері", hot: false, on: true },
];
export const DEFAULT_WORKS = [
  { id: "neon", n: "Neon Õmir", s: "Неон вывескалар · Алматы", img: "/img/works/neon.jpg", url: "https://neonomirkz.vercel.app/", real: true, on: true },
  { id: "billion", n: "Billion Co.", s: "Киім дүкені", img: "/img/works/billionco.jpg", url: "https://billionco.pages.dev/", real: true, on: true },
  { id: "batyr", n: "Batyr Barber", s: "Барбершоп · Қарағанды", img: "/img/works/batyr.jpg", url: "https://batyrbarber.pages.dev/", real: true, on: true },
];
export const getPacks = async (env) => (await kvJson(env, "content:packs")) || DEFAULT_PACKS;
export const getWorks = async (env) => (await kvJson(env, "content:works")) || DEFAULT_WORKS;

/* Клиент жобасының кезеңдері */
export const STAGES = ["Өтінім қабылданды", "Макет", "Дизайн бекітілді", "Сайт жасалып жатыр", "Тексеру", "Іске қосылды"];
