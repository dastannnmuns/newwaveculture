/* /api/admin — newwave админ-панелінің API-і (тек құпия сөзбен: Authorization: Bearer <ADMIN_PASSWORD>).
   Variables and Secrets: ADMIN_PASSWORD — /admin бетіне кіру құпия сөзі (Secret ретінде, кемінде 10 таңба).

   ?r=leads (әдепкі)  GET → өтінімдер мен тапсырыстар;  POST {id, status?, note?} | {id, del:true}
   ?r=visits          GET → қызыққан келушілер (30 күн)
   ?r=content         GET → {packs, works};  POST {packs?, works?} → сайттағы пакеттер / портфолио
   ?r=upload          POST {data: base64, mime} → {id, url}  (сурет ≤ 1.5 МБ)
   ?r=clients         GET → клиенттер;  POST {action: create|update|reset|pay|unpay|file|unfile|delete|from_lead, ...}
   ?r=msgs            GET ?cid= → хабарлар;  POST {cid, body} → клиентке жазу */
import {
  listItems, getItem, saveItem, json, clean, STATUSES, kvJson, kvPutJson, kvList, rid2, hashCode, sameStr, limited,
  getPacks, getWorks, STAGES,
} from "./_store.js";

async function authed(request, env) {
  const pass = env.ADMIN_PASSWORD || "";
  if (pass.length < 10) return false;
  const got = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  return got.length > 0 && (await sameStr(got, pass));
}

const num = (v, max = 1e9) => Math.max(0, Math.min(max, Math.round(+v || 0)));
const pub = (c) => { if (!c) return c; const { hash, salt, ...rest } = c; return rest; };
const newCode = () => String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000));

export async function onRequest({ request, env }) {
  if ((env.ADMIN_PASSWORD || "").length < 10)
    return json({ ok: false, error: "setup", msg: "ADMIN_PASSWORD (кемінде 10 таңба) қойылмаған" }, 503);
  const ip = request.headers.get("cf-connecting-ip") || "x";
  // 15 минутта 10 қате әрекеттен кейін IP уақытша бұғатталады
  if (env.LEADS && +(await env.LEADS.get("rl:admin:" + ip)) >= 10) return json({ ok: false, error: "too_many" }, 429);
  if (!(await authed(request, env))) {
    await limited(env, "admin:" + ip, 10, 900).catch(() => {});
    await new Promise((r) => setTimeout(r, 600)); // құпия сөзді тере беруді баяулату
    return json({ ok: false, error: "auth" }, 401);
  }
  if (!env.LEADS) return json({ ok: false, error: "kv", msg: "KV байланысы LEADS қосылмаған" }, 503);

  const url = new URL(request.url);
  const r = url.searchParams.get("r") || "leads";
  let d = {};
  if (request.method === "POST") {
    try { d = await request.json(); } catch { return json({ ok: false, error: "bad json" }, 400); }
  } else if (request.method !== "GET") return json({ ok: false }, 405);

  /* ── Өтінімдер мен тапсырыстар (бұрынғы мінез өзгермеген) ── */
  if (r === "leads") {
    if (request.method === "GET") return json({ ok: true, items: await listItems(env), statuses: STATUSES });
    const id = clean(d.id, 40);
    const rec = await getItem(env, id);
    if (!rec) return json({ ok: false, error: "not found" }, 404);
    if (d.del) { await env.LEADS.delete("lead:" + id); return json({ ok: true }); }
    if (d.status && STATUSES.includes(d.status)) rec.status = d.status;
    if (typeof d.note === "string") rec.note = clean(d.note, 1000);
    rec.updated = new Date().toISOString();
    await saveItem(env, rec);
    return json({ ok: true, item: rec });
  }

  /* ── Келушілер ── */
  if (r === "visits") {
    const items = (await kvList(env, "visit:", 600)).sort((a, b) => (a.at < b.at ? 1 : -1));
    return json({ ok: true, items });
  }

  /* ── Сайт контенті: пакеттер мен портфолио ── */
  if (r === "content") {
    if (request.method === "GET") return json({ ok: true, packs: await getPacks(env), works: await getWorks(env) });
    if (Array.isArray(d.packs)) {
      const packs = d.packs.slice(0, 12).map((p, i) => ({
        id: clean(p.id, 30).replace(/[^a-z0-9_-]/gi, "") || "p" + i,
        n: clean(p.n, 40), price: num(p.price, 1e8), t: clean(p.t, 60), d: clean(p.d, 300), hot: !!p.hot, on: p.on !== false,
      })).filter((p) => p.n);
      await kvPutJson(env, "content:packs", packs);
    }
    if (Array.isArray(d.works)) {
      const okUrl = (u) => (/^https:\/\/[^\s"'<>]+$/.test(u || "") ? u : "");
      const okImg = (u) => (/^(https:\/\/[^\s"'<>]+|\/[a-z0-9/_.?=-]+)$/i.test(u || "") ? u : "");
      const works = d.works.slice(0, 40).map((w, i) => ({
        id: clean(w.id, 30).replace(/[^a-z0-9_-]/gi, "") || "w" + i,
        n: clean(w.n, 60), s: clean(w.s, 100), img: okImg(w.img), url: okUrl(w.url), real: !!w.real, on: w.on !== false,
      })).filter((w) => w.n);
      await kvPutJson(env, "content:works", works);
    }
    return json({ ok: true, packs: await getPacks(env), works: await getWorks(env) });
  }

  /* ── Сурет жүктеу ── */
  if (r === "upload" && request.method === "POST") {
    const mime = ["image/jpeg", "image/png", "image/webp"].includes(d.mime) ? d.mime : "";
    if (!mime) return json({ ok: false, error: "type" }, 400);
    let bytes;
    try { bytes = Uint8Array.from(atob(String(d.data || "")), (c) => c.charCodeAt(0)); } catch { return json({ ok: false, error: "data" }, 400); }
    if (!bytes.length || bytes.length > 1.5 * 1024 * 1024) return json({ ok: false, error: "size" }, 400);
    const id = rid2(12);
    await env.LEADS.put("img:" + id, bytes, { metadata: { t: mime } });
    return json({ ok: true, id, url: "/api/img?id=" + id });
  }

  /* ── Клиенттер ── */
  if (r === "clients") {
    if (request.method === "GET") {
      const items = (await kvList(env, "client:", 500)).map(pub).sort((a, b) => (a.created < b.created ? 1 : -1));
      return json({ ok: true, items, stages: STAGES });
    }
    const a = d.action;
    if (a === "create" || a === "from_lead") {
      let base = {};
      if (a === "from_lead") {
        const lead = await getItem(env, clean(d.leadId, 40));
        if (!lead) return json({ ok: false, error: "not found" }, 404);
        // «Business — 100 000 ₸» сияқты жазудан пакет атауы мен бағасын бөліп аламыз
        const m = String(lead.pkg || "").match(/^(.*?)\s*[—-]\s*([\d\s ]+)\s*₸/);
        const packs = await getPacks(env);
        const pk = m ? m[1].trim() : lead.pkg || "";
        const price = lead.price || (m ? +m[2].replace(/\D/g, "") : 0) || (packs.find((p) => p.n === pk) || {}).price || 0;
        base = { name: lead.name, contact: lead.tg ? "@" + lead.tg : lead.phone, pkg: pk, total: price, project: lead.about || "", lead: lead.id };
      }
      const name = clean(d.name ?? base.name, 80);
      if (name.length < 2) return json({ ok: false, error: "name" }, 400);
      let login = clean(d.login, 30).toLowerCase().replace(/[^a-z0-9._-]/g, "");
      if (!login) login = "nw" + rid2(5);
      if (await env.LEADS.get("clogin:" + login)) return json({ ok: false, error: "login_taken" }, 409);
      const code = newCode();
      const { salt, hash } = await hashCode(code);
      const now = new Date().toISOString();
      const c = {
        id: rid2(10), login, salt, hash, name,
        contact: clean(d.contact ?? base.contact, 80), pkg: clean(d.pkg ?? base.pkg, 60), project: clean(d.project ?? base.project, 800),
        total: num(d.total ?? base.total), paid: 0, payments: [], files: [], stage: 0, progress: 5, site: "", note: "",
        unread: 0, lead: base.lead || "", created: now, updated: now,
      };
      await Promise.all([kvPutJson(env, "client:" + c.id, c), env.LEADS.put("clogin:" + login, c.id)]);
      return json({ ok: true, item: pub(c), code });
    }
    const c = await kvJson(env, "client:" + clean(d.id, 20));
    if (!c) return json({ ok: false, error: "not found" }, 404);
    let code;
    if (a === "update") {
      for (const k of ["name", "contact", "pkg"]) if (typeof d[k] === "string") c[k] = clean(d[k], 80);
      if (typeof d.project === "string") c.project = clean(d.project, 800);
      if (typeof d.note === "string") c.note = clean(d.note, 1000);
      if (typeof d.site === "string") c.site = /^https:\/\/[^\s"'<>]+$/.test(d.site) ? d.site : "";
      if (d.total !== undefined) c.total = num(d.total);
      if (d.stage !== undefined) c.stage = Math.max(0, Math.min(STAGES.length - 1, Math.round(+d.stage || 0)));
      if (d.progress !== undefined) c.progress = num(d.progress, 100);
    } else if (a === "reset") {
      code = newCode();
      Object.assign(c, await hashCode(code));
    } else if (a === "pay") {
      const amount = num(d.amount);
      if (!amount) return json({ ok: false, error: "amount" }, 400);
      c.payments.push({ at: new Date().toISOString(), amount, note: clean(d.note, 120) });
      c.paid = c.payments.reduce((s, p) => s + p.amount, 0);
    } else if (a === "unpay") {
      c.payments.splice(num(d.idx, 999), 1);
      c.paid = c.payments.reduce((s, p) => s + p.amount, 0);
    } else if (a === "file") {
      const url = /^(https:\/\/[^\s"'<>]+|\/api\/img\?id=[a-z0-9]+)$/.test(d.url || "") ? d.url : "";
      if (!url) return json({ ok: false, error: "url" }, 400);
      c.files.push({ at: new Date().toISOString(), title: clean(d.title, 100) || "Файл", url });
    } else if (a === "unfile") {
      c.files.splice(num(d.idx, 999), 1);
    } else if (a === "delete") {
      await Promise.all([env.LEADS.delete("client:" + c.id), env.LEADS.delete("clogin:" + c.login), env.LEADS.delete("msgs:" + c.id)]);
      return json({ ok: true });
    } else return json({ ok: false, error: "action" }, 400);
    c.updated = new Date().toISOString();
    await kvPutJson(env, "client:" + c.id, c);
    return json({ ok: true, item: pub(c), ...(code ? { code } : {}) });
  }

  /* ── Клиентпен хабарлар ── */
  if (r === "msgs") {
    const cid = clean(request.method === "GET" ? url.searchParams.get("cid") : d.cid, 20);
    const c = await kvJson(env, "client:" + cid);
    if (!c) return json({ ok: false, error: "not found" }, 404);
    const msgs = (await kvJson(env, "msgs:" + cid)) || [];
    if (request.method === "POST") {
      const body = clean(d.body, 2000);
      if (!body) return json({ ok: false, error: "empty" }, 400);
      msgs.push({ at: new Date().toISOString(), from: "admin", body });
      await kvPutJson(env, "msgs:" + cid, msgs.slice(-300));
    }
    if (c.unread) { c.unread = 0; await kvPutJson(env, "client:" + cid, c); }
    return json({ ok: true, items: msgs });
  }

  return json({ ok: false, error: "resource" }, 404);
}
