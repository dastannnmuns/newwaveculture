/* /api/app — Fullstack демо-қосымша «Tez Tamaq» (тамақ жеткізу) (designs/app.html).
   Клиент тіркеледі, тапсырыс береді, бонус жинайды; ас үй тапсырысты дайындайды, курьер
   алып кетіп жеткізеді, клиент курьерді картадан бақылайды; админ статусты, мәзірдегі бағаны/стоп-листті өзгертеді. Бәрі серверде (LEADS KV) сақталады.

   Әр келуші өз «мейрамханасын» ашады (r), админ кілті (k) тек соны ашқан адамда болады —
   басқалардың тапсырысы мен телефоны көрінбейді. Деректер 3 күннен соң өзі өшеді.

   GET  /api/app?r=ROOM[&t=TOKEN][&k=KEY]   → { ok, v, menu, me?, mine?, orders?, users? }
   POST /api/app { a:"new" }                         → { ok, r, k }
   POST /api/app { a:"login", r, name, phone }       → { ok, t, me }
   POST /api/app { a:"order", r, t, items:{id:qty}, bonus, note } → { ok, order, me }
   POST /api/app { a:"status", r, k, id, st }        → { ok }
   POST /api/app { a:"menu", r, k, id, p?, off? }    → { ok } */
import { json, clean } from "./_store.js";

const MENU = [
  { id: "burger", e: "🍔", kk: "Дала бургер", ru: "Бургер «Дала»", p: 2900 },
  { id: "lavash", e: "🌯", kk: "Тауық лаваш", ru: "Лаваш с курицей", p: 2200 },
  { id: "pizza", e: "🍕", kk: "Пицца пепперони", ru: "Пицца пепперони", p: 4500 },
  { id: "sushi", e: "🍣", kk: "Суши сет · 16 дана", ru: "Суши-сет · 16 шт", p: 5900 },
  { id: "samsa", e: "🥟", kk: "Тандыр самса · 3", ru: "Самса тандырная · 3", p: 1500 },
  { id: "fries", e: "🍟", kk: "Фри картоп", ru: "Картофель фри", p: 1200 },
  { id: "cola", e: "🥤", kk: "Кола 0,5", ru: "Кола 0,5", p: 700 },
  { id: "chak", e: "🍯", kk: "Шақ-шақ", ru: "Чак-чак", p: 1300 },
];
const ADDR = 6; // картадағы мекенжай нүктелері (клиент таңдайды)
const STATUS = ["new", "cook", "ready", "way", "done", "cancel"];
const TTL = 60 * 60 * 24 * 3;
const BONUS = 0.05; // әр тапсырыстан 5% бонус
const MAX_BONUS = 0.5; // бонуспен соманың жартысына дейін төлеуге болады
const mem = new Map(); // KV қосылмаған жағдайда (жергілікті тест)

const rnd = (n) => {
  const a = crypto.getRandomValues(new Uint8Array(n));
  return Array.from(a, (b) => "abcdefghjkmnpqrstuvwxyz23456789"[b % 31]).join("");
};
const key = (r) => "app:" + r;
const okRoom = (r) => /^[a-z0-9]{6}$/.test(r || "");

async function load(env, r) {
  if (!env.LEADS) return mem.get(key(r)) || null;
  const v = await env.LEADS.get(key(r));
  return v ? JSON.parse(v) : null;
}
async function save(env, r, s) {
  s.v = (s.v || 0) + 1;
  if (!env.LEADS) return void mem.set(key(r), JSON.parse(JSON.stringify(s)));
  await env.LEADS.put(key(r), JSON.stringify(s), { expirationTtl: TTL });
}
const wait = (ms) => new Promise((res) => setTimeout(res, ms));

/* Жазу: өзгертеміз → сақтаймыз → қайта оқып тексереміз.
   Клиент пен админ бір сәтте жазса, біреуінің өзгерісі жоғалмауы үшін қайта қолданамыз. */
async function mutate(env, r, apply, has) {
  let s = await load(env, r);
  if (!s) return { err: "room" };
  const out = apply(s);
  if (out && out.err) return out;
  await save(env, r, s);
  if (!env.LEADS) return out;
  await wait(350);
  const s2 = await load(env, r);
  if (s2 && !has(s2)) {
    const again = apply(s2);
    if (again && again.err) return again;
    await save(env, r, s2);
    return again;
  }
  return out;
}

const menuOf = (s) =>
  MENU.map((m) => {
    const o = (s.ov && s.ov[m.id]) || {};
    return { ...m, p: o.p || m.p, off: !!o.off, was: o.p && o.p !== m.p ? m.p : 0 };
  });
const pubUser = (u) => u && { name: u.name, pts: u.pts, n: u.n || 0 };
const userByTok = (s, t) => (t && s.users ? Object.values(s.users).find((u) => u.t === t) : null);

export async function onRequestGet({ request, env }) {
  const u = new URL(request.url);
  const r = u.searchParams.get("r");
  if (!okRoom(r)) return json({ ok: false, error: "room" }, 400);
  const s = await load(env, r);
  if (!s) return json({ ok: false, error: "room" }, 404);
  const out = { ok: true, v: s.v, now: Date.now(), menu: menuOf(s) };
  const me = userByTok(s, u.searchParams.get("t"));
  if (me) {
    out.me = pubUser(me);
    out.mine = s.orders.filter((o) => o.uid === me.id).slice(0, 10);
  }
  if (u.searchParams.get("k") === s.k) {
    out.admin = true;
    out.orders = s.orders.slice(0, 40);
    out.users = Object.keys(s.users || {}).length;
  }
  return json(out);
}

export async function onRequestPost({ request, env }) {
  let d;
  try {
    d = await request.json();
  } catch {
    return json({ ok: false, error: "bad json" }, 400);
  }
  if (d.website) return json({ ok: true });

  if (d.a === "new") {
    const r = rnd(6), k = rnd(10);
    const s = { k, at: new Date().toISOString(), n: 100, ov: {}, users: {}, orders: [] };
    await save(env, r, s);
    return json({ ok: true, r, k });
  }

  const r = d.r;
  if (!okRoom(r)) return json({ ok: false, error: "room" }, 400);

  if (d.a === "login") {
    const name = clean(d.name, 40);
    const phone = clean(d.phone, 24);
    const digits = phone.replace(/\D/g, "");
    if (name.length < 2) return json({ ok: false, error: "name" }, 400);
    if (digits.length < 10 || digits.length > 12) return json({ ok: false, error: "phone" }, 400);
    const id = "u" + digits.slice(-10);
    const t = rnd(16);
    const res = await mutate(
      env,
      r,
      (s) => {
        s.users = s.users || {};
        if (!s.users[id] && Object.keys(s.users).length >= 30) return { err: "full" };
        const prev = s.users[id];
        // Бір нөмірмен қайта кірсе — бонусы мен тарихы сақталады
        s.users[id] = { id, name, phone, pts: prev ? prev.pts : 300, n: prev ? prev.n : 0, t, at: prev ? prev.at : new Date().toISOString() };
        return { me: s.users[id] };
      },
      (s) => s.users && s.users[id] && s.users[id].t === t,
    );
    if (res.err) return json({ ok: false, error: res.err }, res.err === "room" ? 404 : 400);
    return json({ ok: true, t, me: pubUser(res.me) });
  }

  if (d.a === "order") {
    const items = d.items && typeof d.items === "object" ? d.items : {};
    const note = clean(d.note, 120);
    const addr = Math.max(0, Math.min(ADDR - 1, Math.floor(Number(d.addr) || 0)));
    const oid = rnd(8);
    const res = await mutate(
      env,
      r,
      (s) => {
        const me = userByTok(s, d.t);
        if (!me) return { err: "auth" };
        const menu = menuOf(s);
        const lines = [];
        for (const m of menu) {
          const q = Math.floor(Number(items[m.id]) || 0);
          if (q <= 0) continue;
          if (m.off) return { err: "off", item: m.id };
          lines.push([m.id, Math.min(q, 20), m.p]);
        }
        if (!lines.length) return { err: "empty" };
        // Бағаны клиент емес, сервер есептейді
        const sum = lines.reduce((a, l) => a + l[1] * l[2], 0);
        const use = d.bonus ? Math.min(me.pts, Math.floor(sum * MAX_BONUS)) : 0;
        const pay = sum - use;
        const earn = Math.round(pay * BONUS);
        me.pts = me.pts - use + earn;
        me.n = (me.n || 0) + 1;
        s.n = (s.n || 100) + 1;
        const now = new Date().toISOString();
        const o = { oid, no: s.n, uid: me.id, name: me.name, phone: me.phone, lines, sum, use, pay, earn, note, addr, st: "new", at: now, upd: now };
        s.orders.unshift(o);
        s.orders = s.orders.slice(0, 60);
        return { order: o, me };
      },
      (s) => s.orders.some((o) => o.oid === oid),
    );
    if (res.err) return json({ ok: false, error: res.err, item: res.item }, res.err === "room" ? 404 : res.err === "auth" ? 401 : 400);
    return json({ ok: true, order: res.order, me: pubUser(res.me) });
  }

  if (d.a === "status" || d.a === "menu") {
    const res = await mutate(
      env,
      r,
      (s) => {
        if (d.k !== s.k) return { err: "auth" };
        if (d.a === "status") {
          if (!STATUS.includes(d.st)) return { err: "bad" };
          const o = s.orders.find((x) => x.oid === d.id);
          if (!o) return { err: "nf" };
          // Бас тартса — бонус қайтарылады
          if (d.st === "cancel" && o.st !== "cancel") {
            const u = s.users[o.uid];
            if (u) u.pts = Math.max(0, u.pts + o.use - o.earn);
          }
          o.st = d.st;
          o.upd = new Date().toISOString();
          if (d.st === "way") o.wayAt = Date.now();
          return {};
        }
        const m = MENU.find((x) => x.id === d.id);
        if (!m) return { err: "nf" };
        const o = (s.ov[m.id] = s.ov[m.id] || {});
        if (d.off !== undefined) o.off = !!d.off;
        if (d.p !== undefined) {
          const p = Math.round(Number(d.p));
          if (!(p >= 100 && p <= 50000)) return { err: "price" };
          o.p = p;
        }
        return {};
      },
      (s) => {
        if (d.a === "status") {
          const o = s.orders.find((x) => x.oid === d.id);
          return !o || o.st === d.st;
        }
        const o = s.ov[d.id] || {};
        return (d.off === undefined || !!o.off === !!d.off) && (d.p === undefined || o.p === Math.round(Number(d.p)));
      },
    );
    if (res.err) return json({ ok: false, error: res.err }, res.err === "auth" ? 401 : res.err === "room" ? 404 : 400);
    return json({ ok: true });
  }

  return json({ ok: false, error: "action" }, 400);
}
