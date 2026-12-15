/* /api/book — демо-сайттардағы нақты онлайн бронь (LEADS KV).
   GET  /api/book?site=nazik&date=2026-12-15  → { ok, taken: ["0|10:00", ...] }  (шебер|уақыт)
   POST /api/book { site, date, m, t, s, name, phone } → { ok, code } | 409 { error: "taken" }
   Бір күннің броньдары бір кілтте: "bk:<site>:<date>". Жазғаннан кейін қайта оқып тексереміз —
   бір уақытты екі адам қатар басса, біреуі ғана қабылданады. Жазбалар 10 күннен соң өзі өшеді. */
import { tg } from "./lead.js";
import { json, esc, clean } from "./_store.js";

const SITES = {
  nazik: {
    name: "Nazik Beauty",
    masters: ["Аружан", "Дана", "Сабина", "Мөлдір"],
    times: ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00"],
  },
};
const TTL = 60 * 60 * 24 * 10;
const mem = new Map(); // KV қосылмаған жағдайда (жергілікті тест)

const key = (site, date) => `bk:${site}:${date}`;
async function load(env, k) {
  if (!env.LEADS) return mem.get(k) || {};
  const v = await env.LEADS.get(k);
  return v ? JSON.parse(v) : {};
}
async function store(env, k, v) {
  if (!env.LEADS) return void mem.set(k, v);
  await env.LEADS.put(k, JSON.stringify(v), { expirationTtl: TTL });
}

function validDate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s || "")) return false;
  const d = Date.parse(s + "T00:00:00Z");
  const now = Date.now();
  return d > now - 2 * 864e5 && d < now + 15 * 864e5;
}

const pub = (day) => Object.keys(day);

export async function onRequestGet({ request, env }) {
  const u = new URL(request.url);
  const site = u.searchParams.get("site");
  const date = u.searchParams.get("date");
  if (!SITES[site] || !validDate(date)) return json({ ok: false, error: "bad" }, 400);
  return json({ ok: true, taken: pub(await load(env, key(site, date))) });
}

export async function onRequestPost({ request, env }) {
  let d;
  try {
    d = await request.json();
  } catch {
    return json({ ok: false, error: "bad json" }, 400);
  }
  if (d.website) return json({ ok: true, code: "0" });
  const cfg = SITES[d.site];
  if (!cfg || !validDate(d.date)) return json({ ok: false, error: "bad" }, 400);
  const m = Number(d.m);
  if (!Number.isInteger(m) || !cfg.masters[m] || !cfg.times.includes(d.t)) return json({ ok: false, error: "slot" }, 400);
  const name = clean(d.name, 60);
  const digits = String(d.phone || "").replace(/\D/g, "");
  if (name.length < 2) return json({ ok: false, error: "name" }, 400);
  if (digits.length < 10 || digits.length > 12) return json({ ok: false, error: "phone" }, 400);

  const k = key(d.site, d.date);
  const slot = `${m}|${d.t}`;
  const code = Math.random().toString(36).slice(2, 8).toUpperCase();
  let day = await load(env, k);
  if (day[slot]) return json({ ok: false, error: "taken", taken: pub(day) }, 409);
  day[slot] = { code, name, phone: clean(d.phone, 30), s: clean(d.s, 80), at: new Date().toISOString() };
  await store(env, k, day);

  // Қатар келген броньды тексеру: соңғы жазылған нұсқада біздің код тұруы керек
  await new Promise((r) => setTimeout(r, 400));
  day = await load(env, k);
  if (!day[slot] || day[slot].code !== code) {
    if (day[slot]) return json({ ok: false, error: "taken", taken: pub(day) }, 409);
    day[slot] = { code, name, phone: clean(d.phone, 30), s: clean(d.s, 80), at: new Date().toISOString() };
    await store(env, k, day);
  }

  await tg(
    env,
    [
      `📅 <b>Демо-бронь · ${esc(cfg.name)}</b>`,
      `💇 ${esc(clean(d.s, 80))} · ${esc(cfg.masters[m])}`,
      `🗓 ${esc(d.date)} · ${esc(d.t)}`,
      `👤 ${esc(name)} · ${esc(clean(d.phone, 30))}`,
      `🔖 ${code}`,
    ].join("\n"),
  ).catch(() => {});
  return json({ ok: true, code, taken: pub(day) });
}
