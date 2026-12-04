/* POST /api/lead — сайттағы өтінімді Telegram-ға жібереді.
   Cloudflare Pages → Settings → Variables and Secrets:
     TG_BOT_TOKEN  — @BotFather берген токен
     TG_CHAT_ID    — хабар келетін чат (өз ID-іңіз, @userinfobot көрсетеді)
   KV байланысы LEADS болса, өтінім /admin панеліне де сақталады. */
import { saveItem, clean } from "./_store.js";

const esc = (s) => String(s ?? "").replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]).slice(0, 800);

export async function onRequestPost({ request, env }) {
  let d;
  try {
    d = await request.json();
  } catch {
    return json({ ok: false, error: "bad json" }, 400);
  }
  if (d.website) return json({ ok: true }); // бот-тұзақ (honeypot)

  const digits = String(d.phone || "").replace(/\D/g, "");
  const tgUser = /^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(d.tg || "") ? d.tg : "";
  if (!tgUser && (digits.length < 10 || digits.length > 12)) return json({ ok: false, error: "contact" }, 400);

  const cf = request.cf || {};
  const where = [cf.city, cf.region, cf.country].filter(Boolean).join(", ");
  const kind = d.type === "telegram" ? "✈️ Telegram-да жазуды сұрады" : "🔥 Жаңа өтінім";
  const lines = [
    `<b>${kind}</b>`,
    d.name && `👤 ${esc(d.name)}`,
    tgUser && `✈️ <a href="https://t.me/${tgUser}">@${tgUser}</a> — басып, жазыңыз`,
    digits && `📱 ${esc(d.phone)}  ·  <a href="https://t.me/+${digits}">Telegram-да ашу</a>`,
    d.email && `✉️ ${esc(d.email)}`,
    d.pkg && `📦 ${esc(d.pkg)}`,
    d.about && `💬 ${esc(d.about)}`,
    "",
    where && `📍 ${esc(where)}`,
    d.source && `🔗 Қайдан: ${esc(d.source)}`,
    d.visits > 1 && `🔁 ${d.visits}-ші рет келіп тұр`,
    d.seen && `👀 Қараған бөлімдері: ${esc(d.seen)}`,
  ].filter((x) => x !== false && x !== undefined && x !== null);

  const saved = await saveItem(env, {
    type: d.type === "telegram" ? "callback" : "lead",
    name: clean(d.name, 80),
    tg: tgUser,
    phone: digits ? clean(d.phone, 30) : "",
    pkg: clean(d.pkg, 120),
    about: clean(d.about, 800),
    where,
    source: clean(d.source, 200),
  }).catch(() => null);
  const sent = await tg(env, lines.join("\n") + (saved ? `\n🗂 /admin · #${saved.id}` : ""));
  const ok = sent || !!saved;
  return json({ ok }, ok ? 200 : 502);
}

export async function tg(env, text) {
  if (!env.TG_BOT_TOKEN || !env.TG_CHAT_ID) return false;
  const r = await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: env.TG_CHAT_ID, text, parse_mode: "HTML", disable_web_page_preview: true }),
  });
  return r.ok;
}

const json = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json" } });
