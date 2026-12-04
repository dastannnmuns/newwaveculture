/* POST /api/visit — сайтқа кім кіргенін Telegram-ға хабарлайды.
   Келуші сайттан шыққанда бір хабар келеді: қаладан, қай құрылғыдан, қай жарнамадан келді,
   қанша уақыт отырды, не қарады, неге басты. Атын/нөмірін тек өзі формаға жазса ғана білеміз.
   Хабар керек болмаса: TG_VISITS = "off" деп қойыңыз. */
import { tg } from "./lead.js";

const esc = (s) => String(s ?? "").replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]).slice(0, 400);

export async function onRequestPost({ request, env }) {
  if (env.TG_VISITS === "off") return new Response(null, { status: 204 });
  let d;
  try {
    d = JSON.parse(await request.text()); // sendBeacon text/plain жібереді
  } catch {
    return new Response(null, { status: 400 });
  }
  const ua = request.headers.get("user-agent") || "";
  if (/bot|crawl|spider|preview|headless|lighthouse/i.test(ua)) return new Response(null, { status: 204 });

  const cf = request.cf || {};
  const where = [cf.city, cf.region, cf.country].filter(Boolean).join(", ") || "белгісіз";
  const dev = /iPhone|iPad/.test(ua) ? "iPhone" : /Android/.test(ua) ? "Android" : /Mac/.test(ua) ? "Mac" : /Windows/.test(ua) ? "Windows" : "басқа";
  const sec = Math.round((d.ms || 0) / 1000);
  const dur = sec >= 60 ? `${Math.floor(sec / 60)} мин ${sec % 60} с` : `${sec} с`;
  const hot = (d.clicks || []).length || sec > 90;

  const lines = [
    `<b>${hot ? "🟢 Қызыққан келуші" : "👀 Сайтқа кірді"}</b>${d.visits > 1 ? `  ·  🔁 ${d.visits}-ші рет` : ""}`,
    `📍 ${esc(where)}  ·  📱 ${dev}  ·  ${d.lang === "ru" ? "РУС" : "ҚАЗ"}`,
    `🔗 Қайдан: ${esc(d.source || "тікелей")}`,
    `⏱ ${dur}  ·  скролл ${d.depth || 0}%`,
    d.seen && `👀 Қарағаны: ${esc(d.seen)}`,
    d.clicks?.length && `👆 Басқаны: ${esc(d.clicks.join(", "))}`,
  ].filter(Boolean);

  await tg(env, lines.join("\n"));
  return new Response(null, { status: 204 });
}
