/* POST /api/order — сайттан пакетке онлайн тапсырыс.
   Тапсырыс нөмірі беріледі, Telegram-ға хабар келеді, /admin панелінде сақталады.
   Төлем реквизиті (міндетті емес, Variables and Secrets):
     KASPI_PHONE — Kaspi аударымына нөмір, мысалы +7 7XX XXX XX XX
     KASPI_NAME  — алушының аты, мысалы «Дастан М.»
     FREEDOM_PHONE, FREEDOM_NAME — Freedom-ға аудару үшін (дәл солай)
     Телефон көрінбесін десеңіз, оның орнына:
     KASPI_IBAN / FREEDOM_IBAN — шот нөмірі (KZ...), KASPI_LINK / FREEDOM_LINK — төлем сілтемесі (https://...)
     IBAN не сілтеме қойылса, телефон клиентке көрсетілмейді.
   Реквизит жазылмаса — клиентке «Дастан Telegram-да төлем сілтемесін жібереді» деп шығады.

   POST /api/order { id, action: "paid" } — клиент «Төледім» басты. */
import { tg } from "./lead.js";
import { saveItem, getItem, json, esc, clean, getPacks } from "./_store.js";

const PACKS = {
  Start: 50000, Business: 100000, Pro: 150000, Store: 200000, Premium: 350000, Lux: 500000,
};

export async function onRequestPost({ request, env }) {
  let d;
  try {
    d = await request.json();
  } catch {
    return json({ ok: false, error: "bad json" }, 400);
  }
  if (d.website) return json({ ok: true, id: "0" });

  /* Клиент «Төледім» басты */
  if (d.action === "paid") {
    const bank = ["Kaspi", "Freedom"].includes(d.bank) ? d.bank : "";
    const rec = await getItem(env, clean(d.id, 40));
    if (!rec || rec.type !== "order") return json({ ok: false, error: "not found" }, 404);
    if (rec.status === "wait_pay" || rec.status === "new") {
      rec.status = "wait_pay";
      rec.claimed = new Date().toISOString();
      if (bank) rec.bank = bank;
      await saveItem(env, rec);
    }
    await tg(env, `💳 <b>Клиент «Төледім» басты</b>\n🧾 #${esc(rec.id)} · ${esc(rec.pkg)}\n👤 ${esc(rec.name)} ${rec.tg ? "@" + esc(rec.tg) : esc(rec.phone)}\n🏦 ${bank || "банк"}-ті тексеріп, /admin-де «Төленді» деп белгілеңіз.`);
    return json({ ok: true });
  }

  // Бағалар админкадан өзгертілсе — соларды аламыз; әйтпесе әдепкі PACKS
  const live = Object.fromEntries((await getPacks(env)).filter((p) => p.on !== false && p.price > 0).map((p) => [p.n, p.price]));
  const PRICES = Object.keys(live).length ? { ...PACKS, ...live } : PACKS;
  const pkg = Object.keys(PRICES).includes(d.pkg) ? d.pkg : "";
  if (!pkg) return json({ ok: false, error: "pkg" }, 400);
  const name = clean(d.name, 80);
  const tgUser = /^[A-Za-z][A-Za-z0-9_]{4,31}$/.test(d.tg || "") ? d.tg : "";
  const digits = String(d.phone || "").replace(/\D/g, "");
  if (name.length < 2) return json({ ok: false, error: "name" }, 400);
  if (!tgUser && (digits.length < 10 || digits.length > 12)) return json({ ok: false, error: "contact" }, 400);

  const price = PRICES[pkg];
  const prepay = Math.round(price / 2);
  const extras = Array.isArray(d.extras) ? d.extras.map((x) => clean(x, 60)).slice(0, 12) : [];
  const cf = request.cf || {};
  const where = [cf.city, cf.country].filter(Boolean).join(", ");

  const rec = (await saveItem(env, {
    type: "order",
    status: "wait_pay",
    pkg,
    price,
    prepay,
    extras,
    name,
    tg: tgUser,
    phone: digits ? clean(d.phone, 30) : "",
    about: clean(d.about, 800),
    where,
    source: clean(d.source, 200),
  }).catch(() => null)) || { id: Date.now().toString(36) };

  const money = (n) => n.toLocaleString("ru-RU") + " ₸";
  await tg(
    env,
    [
      `🧾 <b>Онлайн тапсырыс #${esc(rec.id)}</b>`,
      `📦 ${esc(pkg)} · ${money(price)} (алдын ала ${money(prepay)})`,
      extras.length && `➕ ${esc(extras.join(", "))}`,
      `👤 ${esc(name)}`,
      tgUser && `✈️ <a href="https://t.me/${tgUser}">@${tgUser}</a>`,
      digits && `📱 ${esc(d.phone)}`,
      d.about && `💬 ${esc(d.about)}`,
      where && `📍 ${esc(where)}`,
    ].filter(Boolean).join("\n"),
  );

  return json({
    ok: true,
    id: rec.id,
    price,
    prepay,
    pay: ["Kaspi", "Freedom"].map((bank) => payInfo(env, bank)).filter(Boolean),
  });
}

/* Бір банктің реквизиті: IBAN / сілтеме болса, телефон жасырылады */
export function payInfo(env, bank) {
  const k = bank.toUpperCase();
  const iban = String(env[k + "_IBAN"] || "").replace(/\s+/g, "").toUpperCase();
  const link = /^https:\/\/[^\s"'<>]+$/.test(env[k + "_LINK"] || "") ? env[k + "_LINK"] : "";
  const phone = iban || link ? "" : env[k + "_PHONE"] || "";
  if (!iban && !link && !phone) return null;
  return { bank, iban, link, phone, name: env[k + "_NAME"] || "" };
}
