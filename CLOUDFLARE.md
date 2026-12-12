# newwave.website — Cloudflare Pages баптауы

> **Қазіргі жариялау тәсілі (2026-12-12):** `newwavest` жобасы GitHub-қа қосылмаған, сондықтан push өзі жарияламайды.
> Жариялау: `deploy/deploy.sh` — сайт файлдары `newwave-assets` KV-ге (binding `SITE`) жүктеледі,
> `deploy/worker.js` оларды береді және `/api/*` бэкендін іске қосады. Өтінімдер базасы — `newwave-leads` KV (binding `LEADS`).
> Артқа қайтару: Cloudflare → newwavest → Deployments → алдыңғысы → Rollback.

## 1. Жобаны GitHub-қа қосу (бір рет)
Cloudflare → Workers & Pages → Create → Pages → **Connect to Git** → `dastannnmuns/newwaveculture`.

- Production branch: `claude/erekshelegen-isteu-rngxo9`
- Build command: `rm -rf instagram bot *.zip`  (25 МБ-тан үлкен видеолар Pages-ке сыймайды)
- Build output directory: `.`

Содан кейін GitHub-қа әр push жасағанда сайт өзі жаңарады, ал `functions/` папкасы бэкенд болып іске қосылады.
Домен: жоба → Custom domains → `newwave.website`.

## 2. Telegram хабарлары (жоба → Settings → Variables and Secrets)
| Аты | Мәні |
|---|---|
| `TG_BOT_TOKEN` | @BotFather берген бот токені (Secret ретінде) |
| `TG_CHAT_ID` | Хабар келетін чат ID. Ботқа /start жазыңыз, ID-іңізді @userinfobot көрсетеді |
| `TG_VISITS` | (міндетті емес) `off` деп қойсаңыз, келушілер туралы хабар келмейді, тек өтінімдер келеді |

Өзгерткен соң: Deployments → соңғысын **Retry deployment**.

## 3. Не келеді
- 🔥 **Жаңа өтінім** — негізгі формадан: аты, телефоны (басып қоңырау шалуға / WhatsApp-қа жазуға болады), пакет, қаладан, қай жарнамадан келді, не қарады.
- 📞 **Қайта қоңырау сұрады** — «Тегін кеңес» терезесінен.
- 👀 / 🟢 **Келуші** — сайттан шыққанда: қаласы, құрылғысы, қайдан келді, қанша отырды, не қарады, неге басты, нешінші рет келді.

## 4. Жарнама пиксельдері мен пікірлер
`js/marketing.js` басындағы `MK` блогына Meta Pixel, TikTok Pixel, GA4 ID-лерін жазыңыз.
Жарнама сілтемесіне UTM қосыңыз: `https://newwave.website/?utm_source=instagram&utm_campaign=dekabr`.
Пікірлер: `REVIEWS` тізіміне клиенттің нақты сөзін (және скриншотын `img/reviews/` папкасына) қосыңыз. Тізім толтырылғанда ғана бөлім көрінеді.

## 5. Бэкенд: өтінімдер базасы, онлайн тапсырыс, /admin
**а) KV база (бір рет):** Cloudflare → Storage & Databases → KV → **Create namespace** → атауы `newwave-leads`.
Содан кейін жоба → Settings → Bindings → **Add → KV namespace**: Variable name `LEADS`, namespace `newwave-leads`.

**ә) Айнымалылар (Settings → Variables and Secrets):**
| Аты | Мәні |
|---|---|
| `ADMIN_PASSWORD` | Админкаға кіретін құпиясөз, кемінде 10 таңба (міндетті түрде **Secret** етіп қойыңыз) |
| `KASPI_PHONE` | (міндетті емес) Kaspi аударымына арналған нөмір, клиентке тапсырыстан кейін көрсетіледі |
| `KASPI_NAME` | (міндетті емес) Аударым алушының аты, мысалы «Дастан М.» |
| `FREEDOM_PHONE` | (міндетті емес) Freedom-ға аударуға арналған нөмір |
| `FREEDOM_NAME` | (міндетті емес) Freedom алушысының аты |
| `KASPI_IBAN` / `FREEDOM_IBAN` | (міндетті емес) Шот нөмірі `KZ...`. Қойылса, телефон клиентке **көрсетілмейді** |
| `KASPI_LINK` / `FREEDOM_LINK` | (міндетті емес) Төлем сілтемесі `https://...`. Қойылса, «...-пен төлеу →» батырмасы шығады, телефон көрсетілмейді |

Өзгерткен соң: Deployments → **Retry deployment**.

**б) Не жұмыс істейді:**
- Әр өтінім мен «Қайта қоңырау» KV-ге сақталады, Telegram хабарында `#id` көрінеді.
- Пакет карточкаларындағы **«Онлайн тапсырыс беру»** батырмасы → тапсырыс жасалады, 50% алдын ала төлем есептеледі, Kaspi / Freedom деректері көрсетіледі (екеуі қойылса, клиент таңдайды), клиент «Төледім ✓» басса Telegram-ға хабар келеді.
- `https://newwave.website/admin` → құпиясөзбен кіресіз: барлық өтінімдер мен тапсырыстар, статус (жаңа → хабарласты → төлем күтуде → төленді → жұмыста → дайын), ескертпе, іздеу, өшіру.
- Пакет бағалары `functions/api/order.js` ішіндегі `PACKS`, бэкенд модульдерінің бағасы `js/backend.js` ішіндегі `BK`.
- KV немесе құпиясөз қойылмаса, сайт бұрынғыдай жұмыс істейді (тек Telegram), ал админка «баптанбаған» дейді.
