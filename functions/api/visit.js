/* POST /api/visit — сайтқа кім кіргенін Telegram-ға хабарлайды.
   Келуші сайттан шыққанда бір хабар келеді: қаладан, қай құрылғыдан, қай жарнамадан келді,
   қанша уақыт отырды, не қарады, неге басты. Атын/нөмірін тек өзі формаға жазса ғана білеміз.
   Хабар керек болмаса: TG_VISITS = "off" деп қойыңыз. */
import { tg } from "./lead.js";
import { kvPutJson, rid2, clean } from "./_store.js";

const esc = (s) => String(s ?? "").replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]).slice(0, 400);

export async function onRequestPost({ request, env }) {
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

  // Қызыққан келушілер (бір нәрсе басқан немесе 30 секундтан көп отырған) /admin-ге 30 күн сақталады
  if (env.LEADS && ((d.clicks || []).length || sec >= 30)) {
    const rec = {
      at: new Date().toISOString(), city: cf.city || "", country: cf.country || "", dev, lang: d.lang === "ru" ? "ru" : "kz",
      source: clean(d.source, 200), sec, depth: Math.max(0, Math.min(100, +d.depth || 0)), seen: clean(d.seen, 300),
      clicks: (d.clicks || []).slice(0, 12).map((x) => clean(x, 80)), visits: Math.max(1, Math.min(999, +d.visits || 1)), hot: !!hot,
    };
    await kvPutJson(env, "visit:" + rec.at + ":" + rid2(4), rec, { expirationTtl: 60 * 60 * 24 * 30 }).catch(() => {});
  }
  if (env.TG_VISITS !== "off") await tg(env, lines.join("\n"));
  return new Response(null, { status: 204 });
}
