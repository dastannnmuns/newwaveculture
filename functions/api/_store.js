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
