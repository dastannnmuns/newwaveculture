"""Page blocks for brand concepts. Each brand lists its own order; heroes and footers differ per layout."""

HERO = '''<section class="hero {{herocls}}" id="top">
 {{heroword}}
 <canvas id="gl" aria-label="{{heroAria}}"></canvas>
 {{herox}}
 <div class="hmeta">
  <p>{{hmeta}}</p>
  <div class="hint mono"><i></i>{{hint}}</div>
 </div>
</section>'''

HEROX = {
    'street': '',
    'sport': '''<div class="hx hx-sport"><span class="mono">Almaty Run Club · 2027</span><h1>Беги<br>свой<br><em>город</em></h1>
 <p>Кроссовки и форма для гор, города и марафона. Примерка в 3D — прямо здесь.</p><div class="brow"><a class="btn" href="#shop">Каталог</a><a class="btn o" href="#runs">Забеги</a></div></div>''',
    'terrace': '''<div class="hx hx-terrace"><h1>Almaty<br>Terrace</h1><div class="brow"><a class="btn" href="#shop">Смотреть капсулу</a><a class="btn o" href="#history">История</a></div></div>''',
    'speed': '''<div class="hx hx-speed"><div class="spd"><b id="spd">000</b><span class="mono">км/ч · крутите кроссовок</span></div><h1>Forever<br>faster</h1></div>''',
    'steppe': '''<div class="hx hx-steppe"><span class="mono">Қош келдіңіз · Добро пожаловать</span></div>''',
    'lux': '''<div class="hx hx-lux"><span class="mono">Новый аромат</span><h1>Dala</h1><p>Eau de Parfum · полынь, кожа, амбра</p><a class="btn" href="#quiz">Подобрать аромат</a></div>''',
    'candy': '''<div class="hx hx-candy"><h1>Холодно?<br><em>Вкусно!</em></h1><p>Доставка по Алматы за 30 минут</p><div class="brow"><a class="btn" href="#build">Собрать своё</a><a class="btn o" href="#shop">Все вкусы</a></div></div>''',
}

MQ = '<div class="mq" aria-hidden="true"><div id="mqi"></div></div>'

DROP = '''<section class="sec" id="drop">
 <div class="hd rv"><h2>{{h2drop}}</h2><p>{{pdrop}}</p></div>
 <div class="drop">
  <div class="dcard rv"><canvas id="dropCv"></canvas><span class="tag mono">{{tag}}</span></div>
  <div class="dinfo rv">
   <h3>{{h3drop}}<small>{{h3small}}</small></h3>
   <div class="cd" id="cd"><div><b>00</b><span class="mono">дней</span></div><div><b>00</b><span class="mono">часов</span></div><div><b>00</b><span class="mono">минут</span></div><div><b>00</b><span class="mono">секунд</span></div></div>
   <div class="brow"><a class="btn" href="{{ig}}" target="_blank" rel="noopener">{{btn1}}</a><a class="btn o" href="#shop">{{btn2}}</a></div>
  </div>
 </div>
</section>'''

SHOP = '''<section class="sec" id="shop">
 <div class="hd rv"><h2>{{h2shop}}</h2><p>{{pshop}}</p></div>
 <div class="flt" id="flt"></div>
 <div class="grid" id="grid"></div>
</section>'''

LOOK = '''<section class="lb" id="look">
 <div class="stick"><h2>{{h2look}}</h2><div class="tr" id="lbt"></div></div>
</section>'''

ABOUT = '''<section class="sec" id="about">
 <div class="hd rv"><h2>{{h2about}}</h2><p>{{pabout}}</p></div>
 <div class="ab rv">{{stats}}</div>
</section>'''

PITCH = '''<div class="pitch rv">
 <div><span class="mono" style="color:var(--acc)">{{pitchLabel}}</span>
  <h3>{{pitchH3}}</h3>
  <ul>{{pitchList}}</ul></div>
 <a class="btn" href="https://t.me/munsyzbayy19?text={{tg}}" target="_blank" rel="noopener">Обсудить проект</a>
</div>'''

FOOT_LINKS = '<div class="brow"><a class="btn o" href="{{ig}}" target="_blank" rel="noopener">{{handle}}</a><a class="btn o" href="https://newwave.website" target="_blank" rel="noopener">newwave.website</a></div>'

FOOT = {
    'street': '''<footer class="ft">
 <div class="row"><p>{{ftp}}</p>''' + FOOT_LINKS + '''</div>
 <div class="big" aria-hidden="true">{{logo}}</div>
</footer>''',
    'sport': '''<footer class="ft ft-sport">
 <div class="join"><h3>Вступай<br>в клуб</h3><form class="jf" onsubmit="event.preventDefault();this.classList.add('ok')"><input type="email" required placeholder="Email" aria-label="Email"><button class="btn" type="submit">Вступить</button><span class="mono">Готово — увидимся в субботу в 07:00</span></form></div>
 <div class="cols"><div><b class="mono">Каталог</b><a href="#shop">Кроссовки</a><a href="#shop">Одежда</a><a href="#shop">Аксессуары</a></div><div><b class="mono">Клуб</b><a href="#runs">Забеги</a><a href="#look">Лукбук</a><a href="#drop">Run Pack</a></div><div><b class="mono">Помощь</b><a href="#top">Доставка</a><a href="#top">Возврат</a><a href="#top">Размеры</a></div><div><b class="mono">Концепт</b><p>{{ftp}}</p></div></div>
 <div class="row">''' + FOOT_LINKS + '''<span class="mono">© 2027 · Almaty</span></div>
</footer>''',
    'terrace': '''<footer class="ft ft-terrace">
 <div class="stripes" aria-hidden="true"></div>
 <div class="cols"><div><b class="mono">Капсула</b><a href="#shop">Верхняя одежда</a><a href="#shop">Кроссовки</a><a href="#shop">Аксессуары</a></div><div><b class="mono">Терраса</b><a href="#history">История</a><a href="#look">Лукбук</a><a href="#drop">SS27</a></div><div><b class="mono">Сервис</b><a href="#top">Доставка</a><a href="#top">Kaspi 0·0·12</a><a href="#top">Возврат</a></div></div>
 <div class="row"><div class="lgx">{{logo}}</div><p>{{ftp}}</p>''' + FOOT_LINKS + '''</div>
</footer>''',
    'speed': '''<footer class="ft ft-speed">
 <div class="big" aria-hidden="true">{{logo}}</div><div class="big b2" aria-hidden="true">{{logo}}</div>
 <div class="row"><p>{{ftp}}</p>''' + FOOT_LINKS + '''</div>
</footer>''',
    'steppe': '''<footer class="ft ft-steppe">
 <div class="ornb" aria-hidden="true"></div>
 <p class="motto">Өзіміздікі — своё, родное.</p>
 <div class="big" aria-hidden="true">{{logo}}</div>
 <div class="row"><p>{{ftp}}</p>''' + FOOT_LINKS + '''</div>
</footer>''',
    'lux': '''<footer class="ft ft-lux">
 <div class="big" aria-hidden="true">{{logo}}</div>
 <nav class="fl"><a href="#shop">Ароматы</a><a href="#quiz">Подбор</a><a href="#look">Лукбук</a><a href="#drop">Новинка</a></nav>
 <p>{{ftp}}</p>''' + FOOT_LINKS + '''
</footer>''',
    'candy': '''<footer class="ft ft-candy">
 <div class="big" aria-hidden="true">{{logo}}</div>
 <div class="hrs"><div><b>10:00–23:00</b><span>каждый день</span></div><div><b>30 мин</b><span>доставка по Алматы</span></div><div><b>от 3 000 ₸</b><span>бесплатная доставка</span></div></div>
 <div class="row"><p>{{ftp}}</p>''' + FOOT_LINKS + '''</div>
</footer>''',
}

# ── unique blocks ──
RUNS = '''<section class="sec" id="runs">
 <div class="hd rv"><h2>Забеги<br>клуба</h2><p>Запишитесь на ближайший забег — тренер, вода и фото на финише бесплатно. Демо-расписание.</p></div>
 <div class="runs rv">''' + ''.join(
    f'<div class="run"><b class="d">{d}</b><div><b>{n}</b><span class="mono">{m}</span></div><span class="km">{k}</span><button class="btn o" type="button" data-run>Записаться</button></div>'
    for d, n, m, k in [('СБ 07:00', 'Медеу → Шымбулак', 'В гору · сбор у катка', '7 км'), ('ВС 08:00', 'Набережная Есентай', 'Лёгкий темп · для новичков', '5 км'),
                        ('СР 19:30', 'Терренкур', 'Интервалы · с тренером', '8 км'), ('СБ 06:30', 'Almaty Marathon — тренировка', 'Длинная · вода на 10 км', '21 км')]) + '''</div>
</section>'''

STRIP = '''<div class="strip">''' + ''.join(f'<div><b>{a}</b><span class="mono">{b}</span></div>' for a, b in [('42', 'км марафон'), ('1 700', 'м — подъём на Медеу'), ('07:00', 'старт каждую субботу'), ('2 400', 'участников клуба')]) + '</div>'

HISTORY = '''<section class="sec" id="history">
 <div class="hd rv"><h2>История<br>террасы</h2><p>Каждая капсула — глава про футбол и улицы Алматы. Демо-таймлайн для концепта.</p></div>
 <div class="tl rv">''' + ''.join(f'<div><span class="y">{y}</span><b>{t}</b><p>{p}</p></div>' for y, t, p in [
    ('2024', 'Central', 'Первая капсула в цветах стадиона «Центральный».'), ('2025', 'Dvor', 'Футбол во дворах: коробки, сетки, кеды.'),
    ('2026', 'Away Days', 'Выезды болельщиков — Астана, Шымкент, Караганда.'), ('2027', 'Terrace SS27', 'Новая капсула — старт в пятницу.')]) + '''</div>
</section>'''

REACT = '''<section class="sec" id="react">
 <div class="hd rv"><h2>Насколько<br>ты быстрый?</h2><p>Нажмите «Старт», дождитесь красного и жмите как можно быстрее. Лучший результат дня — скидка 10% (демо).</p></div>
 <button class="rx rv" id="rx" type="button"><b id="rxT">Старт</b><span class="mono" id="rxS">Нажмите, чтобы начать</span></button>
</section>'''

WORDS = '''<section class="sec" id="words">
 <div class="hd rv"><h2>Сөздік</h2><p>Каждая вещь коллекции — про одно казахское слово. Наведите на карточку.</p></div>
 <div class="wd rv">''' + ''.join(f'<div class="w" tabindex="0"><div class="f"><b>{k}</b><span class="mono">{tr}</span></div><div class="bk"><b>{ru}</b><p>{p}</p></div></div>' for k, tr, ru, p in [
    ('Дала', 'dala', 'Степь', 'Простор, ветер и свобода — принт худи «Dala».'), ('Шаңырақ', 'shańyraq', 'Купол юрты', 'Символ дома и рода — вышивка на спине бомбера.'),
    ('Өзіміздікі', 'ózimizdiki', 'Своё, родное', 'Главная идея бренда — гордость за своё.'), ('Ою', 'oıý', 'Орнамент', 'Узоры, которые мы вышиваем на каждой вещи.')]) + '''</div>
</section>'''

QUIZ = '''<section class="sec" id="quiz">
 <div class="hd rv"><h2>Подбор<br>аромата</h2><p>Три вопроса — и мы подскажем ваш аромат. Пробник 2 мл в подарок к заказу.</p></div>
 <div class="qz rv" id="qz"></div>
</section>'''

BUILD = '''<section class="sec" id="build">
 <div class="hd rv"><h2>Собери<br>своё</h2><p>Выберите два шарика — рожок обновится в 3D. Добавьте в корзину, и мы привезём за 30 минут.</p></div>
 <div class="bld rv"><div class="bv"><canvas class="g3" data-id="99" aria-label="3D-рожок, который вы собираете"></canvas></div>
  <div class="bo"><b class="mono">Нижний шарик</b><div class="bs" data-s="0"></div><b class="mono">Верхний шарик</b><div class="bs" data-s="1"></div>
  <div class="bt"><b id="bldN">Клубника + Шоколад</b><em>990 ₸</em></div><button class="btn" id="bldA" type="button">В корзину</button></div></div>
</section>'''

BLOCKS = dict(drop=DROP, shop=SHOP, look=LOOK, about=ABOUT, pitch=PITCH, mq=MQ, runs=RUNS, strip=STRIP, history=HISTORY, react=REACT, words=WORDS, quiz=QUIZ, build=BUILD)

ORDER = {
    'street': ['mq', 'drop', 'shop', 'look', 'about', 'pitch'],
    'sport': ['strip', 'shop', 'runs', 'drop', 'look', 'about', 'pitch'],
    'terrace': ['shop', 'mq', 'drop', 'look', 'history', 'pitch'],
    'speed': ['mq', 'react', 'shop', 'look', 'drop', 'pitch'],
    'steppe': ['about', 'shop', 'words', 'look', 'drop', 'mq', 'pitch'],
    'lux': ['quiz', 'shop', 'look', 'drop', 'pitch'],
    'candy': ['build', 'shop', 'look', 'mq', 'about', 'drop', 'pitch'],
}


def body(lay):
    parts = [HERO.replace('{{herox}}', HEROX[lay])]
    parts += [BLOCKS[b] for b in ORDER[lay]]
    parts.append(FOOT[lay])
    return '\n\n'.join(parts)
