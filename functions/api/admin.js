/* /api/admin — newwave админ-панелінің API-і (тек құпия сөзбен).
   Variables and Secrets: ADMIN_PASSWORD — /admin бетіне кіру құпия сөзі (Secret ретінде, кемінде 10 таңба).
   GET  /api/admin            → өтінімдер мен тапсырыстар тізімі
   POST /api/admin {id, status?, note?} → күйін / ескертпесін өзгерту
   POST /api/admin {id, del:true}       → өшіру */
import { listItems, getItem, saveItem, json, clean, STATUSES } from "./_store.js";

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
  return got.length > 0 && (await same(got, pass));
}

export async function onRequest({ request, env }) {
  if (!(env.ADMIN_PASSWORD || "").length || (env.ADMIN_PASSWORD || "").length < 10)
    return json({ ok: false, error: "setup", msg: "ADMIN_PASSWORD (кемінде 10 таңба) қойылмаған" }, 503);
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
