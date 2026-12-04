# newwave.website — Cloudflare Pages баптауы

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
`marketing.js` басындағы `MK` блогына Meta Pixel, TikTok Pixel, GA4 ID-лерін жазыңыз.
Жарнама сілтемесіне UTM қосыңыз: `https://newwave.website/?utm_source=instagram&utm_campaign=dekabr`.
Пікірлер: `REVIEWS` тізіміне клиенттің нақты сөзін (және скриншотын `img/reviews/` папкасына) қосыңыз. Тізім толтырылғанда ғана бөлім көрінеді.
