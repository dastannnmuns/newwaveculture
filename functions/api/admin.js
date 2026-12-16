/* /api/admin — newwave админ-панелінің API-і (тек құпия сөзбен).
   Variables and Secrets: ADMIN_PASSWORD — /admin бетіне кіру құпия сөзі (Secret ретінде, кемінде 10 таңба).
   GET  /api/admin            → өтінімдер мен тапсырыстар тізімі
   POST /api/admin {id, status?, note?} → күйін / ескертпесін өзгерту
   POST /api/admin {id, del:true}       → өшіру
   Құпия сөзді ұмытсаңыз:
   POST /api/admin?r=magic              → иесінің Telegram-ына (TG_CHAT_ID) 10 минуттық бір реттік кіру сілтемесі
   POST /api/admin?r=exchange {k}       → сілтемедегі кодты 7 күндік сессияға ауыстыру */
import { listItems, getItem, saveItem, json, clean, STATUSES } from "./_store.js";
import { tg } from "./lead.js";

const rnd = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => "abcdefghijkmnpqrstuvwxyz23456789"[b % 32]).join("");
// KV арқылы әрекет санын шектеу: key бойынша sec ішінде max рет
async function tooMany(env, key, max, sec) {
  const k = "rl:" + key, n = +(await env.LEADS.get(k)) || 0;
  if (n >= max) return true;
  await env.LEADS.put(k, String(n + 1), { expirationTtl: Math.max(60, sec) });
  return false;
}

async function same(a, b) {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([a, b].map((s) => crypto.subtle.digest("SHA-256", enc.encode(s))));
  const u = new Uint8Array(x), v = new Uint8Array(y);
  let diff = 0;
  for (let i = 0; i < u.length; i++) diff |= u[i] ^ v[i];
  return diff === 0;
}

async function authed(request, env) {
  const pass = env.ADMIN_PASSWORD || "";
  if (pass.length < 10) return false;
  const got = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  // Telegram сілтемесі арқылы алынған сессия: "s.<token>"
  if (/^s\.[a-z0-9]{32}$/.test(got) && env.LEADS) return !!(await env.LEADS.get("asess:" + got.slice(2)));
  return got.length > 0 && (await same(got, pass));
}

export async function onRequest({ request, env }) {
  if (!(env.ADMIN_PASSWORD || "").length || (env.ADMIN_PASSWORD || "").length < 10)
    return json({ ok: false, error: "setup", msg: "ADMIN_PASSWORD (кемінде 10 таңба) қойылмаған" }, 503);

  /* ── Құпия сөзсіз кіру: Telegram арқылы ── */
  const r = new URL(request.url).searchParams.get("r");
  if (request.method === "POST" && (r === "magic" || r === "exchange")) {
    if (!env.LEADS) return json({ ok: false, error: "kv" }, 503);
    const ip = request.headers.get("cf-connecting-ip") || "x";
    if (r === "magic") {
      if (!env.TG_BOT_TOKEN || !env.TG_CHAT_ID) return json({ ok: false, error: "no_tg" }, 503);
      // бір IP-ден сағатына 3, жалпы сағатына 6 сілтеме
      if ((await tooMany(env, "magic:" + ip, 3, 3600)) || (await tooMany(env, "magic:all", 6, 3600))) return json({ ok: false, error: "too_many" }, 429);
      const k = rnd(32);
      await env.LEADS.put("amagic:" + k, "1", { expirationTtl: 600 });
      const link = new URL(request.url).origin + "/admin#k=" + k;
      await tg(env, `🔐 <b>Админкаға кіру сілтемесі</b> (10 минут, бір рет)\n${link}\n\nЕгер сіз сұрамасаңыз — бұл хабарды елемеңіз.`);
      return json({ ok: true });
    }
    let d = {};
    try { d = await request.json(); } catch {}
    const k = String(d.k || "").replace(/[^a-z0-9]/g, "").slice(0, 40);
    if (await tooMany(env, "exch:" + ip, 10, 900)) return json({ ok: false, error: "too_many" }, 429);
    if (!k || !(await env.LEADS.get("amagic:" + k))) return json({ ok: false, error: "expired" }, 401);
    await env.LEADS.delete("amagic:" + k);
    const s = rnd(32);
    await env.LEADS.put("asess:" + s, "1", { expirationTtl: 60 * 60 * 24 * 7 });
    return json({ ok: true, token: "s." + s });
  }
  if (!(await authed(request, env))) {
    await new Promise((r) => setTimeout(r, 600)); // құпия сөзді тере беруді баяулату
    return json({ ok: false, error: "auth" }, 401);
  }
  if (!env.LEADS) return json({ ok: false, error: "kv", msg: "KV байланысы LEADS қосылмаған" }, 503);

  if (request.method === "GET") return json({ ok: true, items: await listItems(env), statuses: STATUSES });

  if (request.method === "POST") {
    let d;
    try {
      d = await request.json();
    } catch {
      return json({ ok: false, error: "bad json" }, 400);
    }
    const id = clean(d.id, 40);
    const rec = await getItem(env, id);
    if (!rec) return json({ ok: false, error: "not found" }, 404);
    if (d.del) {
      await env.LEADS.delete("lead:" + id);
      return json({ ok: true });
    }
    if (d.status && STATUSES.includes(d.status)) rec.status = d.status;
    if (typeof d.note === "string") rec.note = clean(d.note, 1000);
    rec.updated = new Date().toISOString();
    await saveItem(env, rec);
    return json({ ok: true, item: rec });
  }
  return json({ ok: false }, 405);
}
