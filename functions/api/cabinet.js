/* /api/cabinet — клиент кабинеті.
   POST {action:"login", login, code}  → сессия cookie (nw_c, 30 күн)
   GET                                  → клиенттің жобасы, төлемдері, файлдары, хабарлары
   POST {action:"msg", body}            → студияға хабар (Telegram-ға да келеді)
   POST {action:"logout"}
   Логин мен 6 таңбалы кодты админ /admin → Клиенттер бөлімінде береді. */
import { json, clean, kvJson, kvPutJson, rid2, hashCode, sameStr, limited, cookie, esc, STAGES } from "./_store.js";
import { tg } from "./lead.js";
import { payInfo } from "./order.js";

const TTL = 60 * 60 * 24 * 30;
const setCookie = (v, maxAge) =>
  `nw_c=${v}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;

async function session(request, env) {
  const tok = cookie(request, "nw_c").replace(/[^a-z0-9]/g, "");
  if (!tok) return null;
  const s = await kvJson(env, "sess:" + tok);
  if (!s) return null;
  const c = await kvJson(env, "client:" + s.id);
  return c ? { tok, c } : null;
}

const view = (c, msgs, env) => ({
  name: c.name, project: c.project, pkg: c.pkg, site: c.site, stage: c.stage, stages: STAGES, progress: c.progress,
  total: c.total, paid: c.paid, payments: c.payments, files: c.files, updated: c.updated, msgs,
  pay: c.total > c.paid ? ["Kaspi", "Freedom"].map((b) => payInfo(env, b)).filter(Boolean) : [],
});

export async function onRequestGet({ request, env }) {
  if (!env.LEADS) return json({ ok: false, error: "kv" }, 503);
  const s = await session(request, env);
  if (!s) return json({ ok: false, error: "auth" }, 401);
  const msgs = (await kvJson(env, "msgs:" + s.c.id)) || [];
  return json({ ok: true, client: view(s.c, msgs, env) });
}

export async function onRequestPost({ request, env }) {
  if (!env.LEADS) return json({ ok: false, error: "kv" }, 503);
  let d;
  try { d = await request.json(); } catch { return json({ ok: false, error: "bad json" }, 400); }
  const ip = request.headers.get("cf-connecting-ip") || "x";

  if (d.action === "login") {
    const login = clean(d.login, 30).toLowerCase().replace(/[^a-z0-9._-]/g, "");
    const code = clean(d.code, 12).replace(/\s/g, "");
    if (+(await env.LEADS.get("rl:cab:" + ip)) >= 8) return json({ ok: false, error: "too_many" }, 429);
    const id = login && (await env.LEADS.get("clogin:" + login));
    const c = id && (await kvJson(env, "client:" + id));
    const good = c && (await sameStr((await hashCode(code, c.salt)).hash, c.hash));
    if (!good) {
      await limited(env, "cab:" + ip, 8, 900);
      await new Promise((r) => setTimeout(r, 500));
      return json({ ok: false, error: "auth" }, 401);
    }
    const tok = rid2(32);
    await kvPutJson(env, "sess:" + tok, { id: c.id, at: new Date().toISOString() }, { expirationTtl: TTL });
    const msgs = (await kvJson(env, "msgs:" + c.id)) || [];
    return new Response(JSON.stringify({ ok: true, client: view(c, msgs, env) }), {
      headers: { "content-type": "application/json", "cache-control": "no-store", "set-cookie": setCookie(tok, TTL) },
    });
  }

  const s = await session(request, env);
  if (d.action === "logout") {
    if (s) await env.LEADS.delete("sess:" + s.tok);
    return new Response(JSON.stringify({ ok: true }), { headers: { "content-type": "application/json", "set-cookie": setCookie("", 0) } });
  }
  if (!s) return json({ ok: false, error: "auth" }, 401);

  if (d.action === "msg") {
    const body = clean(d.body, 2000);
    if (!body) return json({ ok: false, error: "empty" }, 400);
    if (await limited(env, "msg:" + s.c.id, 40, 3600)) return json({ ok: false, error: "too_many" }, 429);
    const msgs = (await kvJson(env, "msgs:" + s.c.id)) || [];
    msgs.push({ at: new Date().toISOString(), from: "client", body });
    s.c.unread = (s.c.unread || 0) + 1;
    await Promise.all([kvPutJson(env, "msgs:" + s.c.id, msgs.slice(-300)), kvPutJson(env, "client:" + s.c.id, s.c)]);
    await tg(env, `💬 <b>Кабинеттен хабар</b>\n👤 ${esc(s.c.name)} · ${esc(s.c.pkg || "")}\n\n${esc(body)}\n\n🗂 /admin → Клиенттер`).catch(() => {});
    return json({ ok: true, msgs });
  }
  return json({ ok: false, error: "action" }, 400);
}
