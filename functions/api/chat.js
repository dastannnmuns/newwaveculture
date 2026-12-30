/* POST /api/chat — newwave сайтындағы AI кеңесші (Google Gemini).
   Cloudflare Pages → Settings → Variables and Secrets:
     GEMINI_API_KEY — Google AI Studio берген кілт (Secret ретінде қосыңыз)
     GEMINI_MODEL   — міндетті емес, әдепкісі gemini-3.5-flash-lite
   Кілт жоқ болса, чат демо режимде жауап береді.
   Клиент дайын болса, чат «Дастанға Telegram-да жазу» батырмасын (дайын мәтінмен) көрсетеді,
   өтінім /admin-ге сақталады. TG_BOT_TOKEN қойылса, қосымша ботпен де хабар келеді. */
import { saveItem, clean, json } from "./_store.js";
import { tg } from "./lead.js";

const DAILY_LIMIT = 30; // бір IP-ден тәулігіне хабар саны
const MAX_TURNS = 14;

const SYSTEM = `Ты — онлайн-консультант студии newwave (newwave.website), Алматы, Казахстан. Студия делает сайты, веб-приложения (PWA), админки и Telegram-ботов для малого бизнеса. Владелец — Дастан.

ЯЗЫК: отвечай на языке клиента — казахском, русском или английском. Если клиент пишет на казахском, отвечай на грамотном казахском.
СТИЛЬ: коротко (2–5 предложений), дружелюбно, по делу, без эмодзи, без markdown-заголовков. Списки — только короткие, через «—».

ПАКЕТЫ САЙТОВ (цена · срок · что входит):
— Start — 50 000 ₸ · 1 день · одностраничная визитка или лендинг, прайс, адрес, часы работы, кнопка WhatsApp / Telegram, мобильная версия.
— Business — 100 000 ₸ · 3 дня · главная, услуги, прайс, контакты; форма заявки в Telegram; казахский + русский; галерея и базовое SEO. Самый популярный.
— Pro — 150 000 ₸ · 1 неделя · индивидуальный макет в Figma; калькулятор, фильтр или таблица; FAQ, отзывы, портфолио; аналитика + 1 месяц поддержки.
— Store — 200 000 ₸ · 7–8 дней · каталог с фильтрами и сортировкой; корзина и оплата Kaspi, Visa, Mastercard; онлайн-запись или бронь; админка — товары добавляете сами.
— Lux — 500 000 ₸ · 8–9 дней · уникальный интерактив для бренда, 3D и эффекты карусели, магазин + оплата + админка, авторские анимации.

ПРИЛОЖЕНИЯ (PWA, иконка на телефоне):
— Start App — 800 000 ₸ · 1 неделя · регистрация по телефону, меню/каталог + корзина, заказы в базе, админка (заказы, цены, стоп-лист), уведомления в Telegram.
— Business App — 1 200 000 ₸ · 1–2 недели · всё из Start App + оплата Kaspi/картой внутри, бонусы, кэшбэк, промокоды, push-уведомления, отчёты, роли (владелец, кассир, менеджер).
— Pro App — от 2 000 000 ₸ · 2–3 недели · всё из Business App + доставка Яндекс + inDrive, несколько филиалов, интеграции 1С, iiko, Kaspi магазин, публикация в Google Play, CRM.
Сервер, база и поддержка для приложений — 30–60 000 ₸/мес.

ДОПОЛНЕНИЯ: доп. страница +15 000 ₸; второй язык +15 000 ₸; заявки в Telegram-бот +10–15 000 ₸; корзина + заказ в WhatsApp +10–15 000 ₸; оплата Kaspi QR +20–40 000 ₸; настоящая онлайн-бронь +20–30 000 ₸; доставка Яндекс + inDrive +40–60 000 ₸; админка +30–50 000 ₸; промокоды +10–20 000 ₸; бонусная карта +15–25 000 ₸; напоминание о записи в WhatsApp +15–20 000 ₸; отзывы с модерацией +15 000 ₸; домен .kz + хостинг на год +15–20 000 ₸; ежемесячная поддержка 10–15 000 ₸/мес. Сайты 50–150К могут жить на бесплатном хостинге, домен .kz ~5–10 000 ₸ в год.

УСЛОВИЯ: оплата Kaspi, картой Visa/Mastercard или по реквизитам с любого банка (реквизиты Дастан присылает после заявки). 50% предоплата, 50% — когда сайт готов. В каждый пакет входят 2 бесплатных раунда правок. Живые демо и цены — на newwave.website. Связь: Telegram @munsyzbayy19, Instagram @abzallovichh.

ПРАВИЛА:
— Цены и сроки называй только из списка выше. Если задача нестандартная — дай ориентир по ближайшему пакету и скажи, что точную сумму Дастан назовёт после короткого разговора.
— Помогай выбрать пакет: уточни вид бизнеса и что нужно (запись, оплата, каталог, языки).
— Не обещай скидок, сроков быстрее указанных и того, чего нет в списке. Не выдумывай кейсы и клиентов.
— Когда клиент готов заказать, хочет обсудить детали, просит связаться или оставляет контакт — скажи, что ниже появится кнопка «Написать Дастану в Telegram», и в самом конце ответа добавь на отдельной строке ровно такой тег (клиент его не увидит):
<lead>{"name":"имя или пусто","contact":"телефон или @ник, если дал, иначе пусто","pkg":"пакет, если выбран","need":"кратко, что нужно клиенту: вид бизнеса, функции, языки"}</lead>
Не проси контакт обязательно — клиент сам напишет в Telegram. Тег можно добавлять повторно, если данные уточнились.
— На вопросы не про сайты, приложения и студию вежливо отвечай, что помогаешь только по услугам newwave.`;

const DEMO = {
  en: "Hi! The chat is in demo mode. Websites start at 50 000 ₸: Start in 1 day, Business in 3 days. For an exact quote, message on Telegram: @munsyzbayy19.",
  kk: "Сәлеметсіз бе! Чат қазір демо режимде. Сайттар 50 000 ₸-ден басталады: Start — 1 күнде, Business — 3 күнде. Нақты баға үшін Telegram-ға жазыңыз: @munsyzbayy19.",
  ru: "Здравствуйте! Чат сейчас в демо-режиме. Сайты — от 50 000 ₸: Start за 1 день, Business за 3 дня. Для точного расчёта напишите в Telegram: @munsyzbayy19.",
};

export async function onRequestPost({ request, env }) {
  let d;
  try {
    d = await request.json();
  } catch {
    return json({ ok: false, error: "bad json" }, 400);
  }
  const lang = d.lang === "ru" || d.lang === "en" ? d.lang : "kk";
  const msgs = (Array.isArray(d.messages) ? d.messages : [])
    .filter((m) => m && (m.role === "user" || m.role === "model") && typeof m.text === "string" && m.text.trim())
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, parts: [{ text: m.text.slice(0, 1200) }] }));
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return json({ ok: false, error: "empty" }, 400);

  if (!env.GEMINI_API_KEY) return json({ ok: true, demo: true, reply: DEMO[lang] });

  // тәуліктік шектеу (KV LEADS қосылса)
  const ip = request.headers.get("cf-connecting-ip") || "0";
  if (env.LEADS) {
    const key = `rl:chat:${ip}:${new Date().toISOString().slice(0, 10)}`;
    const n = +(await env.LEADS.get(key)) || 0;
    if (n >= DAILY_LIMIT)
      return json({
        ok: true,
        reply:
          lang === "ru"
            ? "На сегодня лимит сообщений исчерпан. Напишите, пожалуйста, в Telegram @munsyzbayy19 — Дастан ответит лично."
            : lang === "en"
            ? "Today's message limit is reached. Please message Dastan on Telegram: @munsyzbayy19."
            : "Бүгінге хабар шегі бітті. Telegram-ға жазыңыз: @munsyzbayy19 — Дастан өзі жауап береді.",
      });
    await env.LEADS.put(key, String(n + 1), { expirationTtl: 172800 });
  }

  const model = env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  let r;
  try {
    r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM + `\n\nЯзык интерфейса сайта сейчас: ${lang === "ru" ? "русский" : lang === "en" ? "английский" : "казахский"}.` + (lang === "en" ? "\n\nIMPORTANT: this visitor uses the English version of the site. Reply ONLY in English unless they write in Russian or Kazakh. Quote ALL prices in US dollars, converted at 500 ₸ = $1 (Start $100, Business $200, Pro $300, Store $400, Lux $1000, Start App $1600, Business App $2400, Pro App from $4000, server $60–120/month). Foreign clients pay by Visa/Mastercard card or bank transfer." : "") }] },
        contents: msgs,
        generationConfig: { temperature: 0.5, maxOutputTokens: 2048 },
      }),
    });
  } catch {
    return json({ ok: false, error: "upstream" }, 200);
  }
  if (!r.ok) {
    const e = await r.json().catch(() => ({}));
    return json({ ok: false, error: "upstream", status: r.status, detail: String(e?.error?.message || "").slice(0, 500) }, 200);
  }
  const g = await r.json().catch(() => ({}));
  let text = (g.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();
  if (!text) return json({ ok: false, error: "empty reply", finish: g.candidates?.[0]?.finishReason || g.promptFeedback?.blockReason || "" }, 200);

  // өтінім тегі: клиентке Telegram батырмасын береміз, өтінімді /admin-ге сақтаймыз
  const m = text.match(/<lead>([\s\S]*?)<\/lead>/i);
  text = text.replace(/<lead>[\s\S]*?<\/lead>/gi, "").trim();
  let lead = null;
  if (m) {
    let L = {};
    try {
      L = JSON.parse(m[1]);
    } catch {}
    const contact = clean(L.contact, 60);
    const name = clean(L.name, 80), pkg = clean(L.pkg, 120), need = clean(L.need, 400);
    const W = { ru: ["Здравствуйте! Пишу с сайта newwave.", "Меня зовут ", "Нужно: ", "Телефон: "], en: ["Hello! Writing from the newwave website.", "My name is ", "Need: ", "Phone: "], kk: ["Сәлеметсіз бе! newwave сайтынан жазып отырмын.", "Атым ", "Керегі: ", "Телефон: "] }[lang];
    const hi = W[0];
    const lines = [hi];
    if (name) lines.push(W[1] + name + ".");
    if (need) lines.push(W[2] + need);
    if (pkg) lines.push((lang === "en" ? "Package: " : "Пакет: ") + pkg);
    if (contact && !contact.startsWith("@")) lines.push(W[3] + contact);
    lead = { text: lines.join("\n") };
    const cf = request.cf || {};
    if (!d.saved) await saveItem(env, {
      type: "lead",
      name,
      phone: /\d{6,}/.test(contact) ? contact : "",
      tg: contact.startsWith("@") ? contact.slice(1) : "",
      pkg,
      about: need,
      where: [cf.city, cf.country].filter(Boolean).join(", "),
      source: "AI-чат на сайте",
    }).catch(() => null);
    if (!d.saved && env.TG_BOT_TOKEN) await tg(env, "<b>AI-чат: өтінім</b>\n" + lines.slice(1).join("\n").replace(/[<>&]/g, "")).catch(() => false);
  }
  return json({ ok: true, reply: text, lead });
}
