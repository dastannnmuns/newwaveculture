#!/usr/bin/env python3
"""Builds designs/concept-<slug>.html from concepts/tpl.html + the brand configs below.
Run: python3 designs/concepts/build.py"""
import json, os, html, urllib.parse, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import blocks
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
VER = '10'
TPL = open(os.path.join(HERE, 'tpl.html'), encoding='utf-8').read()

DARK = dict(bg='#000', fg='#f4f2ee', mut='#8b8b8b', line='rgba(255,255,255,.12)', card='#000', card2='#0a0a0a', soft='#050505',
            btn='#fff', btnf='#000', ph1='#1b1b1b', ph2='#070707', nav='rgba(0,0,0,.86)', onacc='#000')
LIGHT = dict(bg='#f2f1ee', fg='#111', mut='#6d6d6a', line='rgba(0,0,0,.12)', card='#fbfbf9', card2='#fff', soft='#e9e8e3',
             btn='#111', btnf='#fff', ph1='#ffffff', ph2='#e2e1dc', nav='rgba(242,241,238,.88)', onacc='#fff')

def stats(rows):
    return ''.join(f'<div><span class="mono">{a}</span><b>{b}</b><p>{c}</p></div>' for a, b, c in rows)

COMMON_PITCH = ['Каталог, размеры, корзина', 'Оплата Kaspi QR / карта', 'Админка: товары и остатки', 'KZ / RU / EN']

BRANDS = []

# ───────────────────────── BASQA ─────────────────────────
BRANDS.append(dict(
    slug='basqa', lay='street', lb='h', kind='street', name='BASQA', theme='#000000', pal=DARK, acc='#ff5a1a',
    fonts='family=Archivo:wdth,wght@62..125,500..900', fd='Archivo', fw=900, fst='expanded', fs='125%',
    title='BASQA — Another Vision · концепт сайта от newwave',
    desc='Концепт нового сайта для BASQA от студии newwave: 3D-ткань, 3D-каталог с вышивкой, корзина и оплата Kaspi.',
    cbar='Концепт сайта от newwave — не официальный сайт BASQA', logo='BASQA',
    navs=['Drop', 'Shop', 'Lookbook', 'About'],
    hero=dict(mode='cloth', bg=['#ff6a1a', '#f24a00'], fg='#0a0a0a',
              l=[['BASQA', .205, .53], ['ANOTHER VISION', .018, .14, 'm'], ['ALMATY · KZ · DROP 07', .018, .88, 'm']],
              p=[['BAS', .36, .40], ['QA', .36, .64], ['ANOTHER VISION', .03, .14, 'm'], ['ALMATY · KZ · DROP 07', .03, .88, 'm']]),
    heroAria='3D-флаг BASQA — потяните ткань', hmeta='Another Vision. Уличная одежда из Казахстана — дропы, которые заканчиваются за выходные.',
    hint='Потяните ткань · скролл', mq=['BASQA', 'ANOTHER VISION', 'DROP 07', 'ALMATY', 'KASPI 0·0·12'],
    h2drop='Drop 07<br>Another<br>Vision', pdrop='Новая капсула выходит в пятницу в 20:00 по Алматы. Количество ограничено — подпишитесь, чтобы купить первыми.',
    tag='Limited · 300 pcs', h3drop='Старт продаж', h3small='Пятница · 20:00 · Алматы. Доставка по всему Казахстану, оплата Kaspi.',
    ig='https://instagram.com/basqawear', handle='@basqawear', btn1='Напомнить о дропе', btn2='Смотреть вещи',
    h2shop='Shop', pshop='Каждая вещь — 3D-модель с вышивкой. Крутите, выбирайте цвет и размер. Цены в концепте условные.',
    h2look='LOOK<br>BOOK', h2about='Сделано<br>в Алмате', pabout='Своё производство, свои фотографы, своё комьюнити. Сайт, который выглядит как бренд, а не как шаблон.',
    stats=[['Дропы', '07', 'капсул за историю бренда — каждая со своим лукбуком и съёмкой.'], ['Скорость', '48 ч', 'Доставка по Алматы и Астане. По Казахстану — 2–5 дней.'], ['Оплата', '0·0·12', 'Kaspi Red и рассрочка прямо на сайте, без переписки в директе.']],
    pitchLabel='Концепт newwave для BASQA', pitchH3='Это не макет. Это работающий сайт: флаг развевается, вещи крутятся в 3D, корзина считает, Kaspi QR генерируется.',
    pitch=['3D-ткань с физикой', '3D-вещи с вышивкой', 'Таймер дропа'] + COMMON_PITCH,
    ftp='BASQA — Another Vision. Концепт нового сайта, разработанный студией newwave. Все товары и цены на странице — демонстрационные.',
    e=dict(logo='BASQA', w1='ANOTHER', w2='VISION', mark='BQ', city='ALMATY · KZ', slogan='ANOTHER VISION'),
    ord='BQ', sizes=['S', 'M', 'L', 'XL'], szLabel='Размер', emptyHint='Выберите размер на карточке товара.', newTag='Drop 07',
    po=dict(bgs=[['#0d0d0d', '#262626'], ['#e9e4da', '#bdb5a6'], ['#120a05', '#2a160a'], ['#1a0d06', '#3a1a08'], ['#0b0b0b', '#1a1a1a'], ['#ff6a1a', '#d94300'], ['#121417', '#2c3138'], ['#efe9de', '#d1c7b4']],
            dark='#0b0b0b', light='#f4f2ee', t0='NEW IN', t1='DROP 07', v1='ANOTHER', v2='VISION', season='SS27 · ALMATY', cap1='STEPPE', cap2='CAPSULE 07 / 300 PCS',
            m=['B', 'Q'], line='ORANGE LINE — FRI 20:00', big=['SOLD', 'OUT', 'IN 48H'], bigs='LAST DROP · 2 DAYS'),
    P=[
        dict(id=1, n='Hoodie «Another Vision»', k='hoodie', cat='Худи', p=32900, c=[['#1a1a1a', '#f4f2ee'], ['#d9d3c7', '#111111'], ['#4a5236', '#ff5a1a']], nw=1),
        dict(id=2, n='Bomber «Steppe»', k='bomber', cat='Верхняя одежда', p=54900, c=[['#141414', '#ff5a1a'], ['#3c4a2e', '#f4f2ee']], nw=1),
        dict(id=3, n='Tee «Another Vision»', k='tee', cat='Футболки', p=14900, c=[['#f1eee8', '#111111'], ['#121212', '#ff5a1a'], ['#8d2a22', '#f4f2ee']]),
        dict(id=4, n='Cap «Champion»', k='cap', cat='Аксессуары', p=11900, c=[['#151515', '#f4f2ee'], ['#e9e5dc', '#111111']]),
        dict(id=5, n='Cargo «Bazaar»', k='pants', cat='Брюки', p=29900, c=[['#2a2a2a', '#ff5a1a'], ['#6b6150', '#111111']]),
        dict(id=6, n='Longsleeve «Almaty»', k='long', cat='Футболки', p=18900, c=[['#0f0f0f', '#f4f2ee'], ['#cfc8b8', '#1a1a1a']]),
        dict(id=7, n='Hoodie «Orange Line»', k='hoodie', cat='Худи', p=34900, c=[['#ff5a1a', '#f4f2ee'], ['#111111', '#ff5a1a']]),
        dict(id=8, n='Tee «BQ Logo»', k='tee', cat='Футболки', p=12900, c=[['#2b2b2b', '#f4f2ee'], ['#e4ff3a', '#111111']])],
))

SHOE_SZ = ['40', '41', '42', '43', '44']

# ───────────────────────── NIKE ─────────────────────────
BRANDS.append(dict(
    slug='nike', lay='sport', lb='grid', kind='sport', name='NIKE', theme='#f2f1ee', pal=LIGHT, acc='#ff4b12', light=True,
    fonts='family=Anton', fd='Anton', fw=400, fst='normal', fs='100%',
    css='.hd h2,.lb h2,.dinfo h3,.ft .big,.word{letter-spacing:-.01em}.nav .lg{letter-spacing:.02em}',
    title='NIKE · Almaty Run Club — концепт сайта от newwave',
    desc='Концепт сайта для Nike в Казахстане от студии newwave: 3D-кроссовок в первом экране, 3D-каталог, беговой клуб, оплата Kaspi.',
    cbar='Концепт сайта от newwave — не официальный сайт Nike', logo='NIKE',
    navs=['Забеги', 'Каталог', 'Лукбук', 'Клуб'],
    hero=dict(mode='obj', k='shoe', c='#151515', a='#ff4b12', word='NIKE', x=2.2, s=1.55),
    heroAria='3D-кроссовок — крутите мышью или пальцем', hmeta='Almaty Run Club. Беговая форма и кроссовки для гор, города и марафона — с примеркой в 3D.',
    hint='Крутите кроссовок · скролл', mq=['NIKE', 'ALMATY RUN CLUB', 'МЕДЕУ — ШЫМБУЛАК', 'MARATHON 2027', 'KASPI 0·0·12'],
    h2drop='Run<br>Pack<br>2027', pdrop='Лимитированная коллекция к Алматинскому марафону. Старт продаж — в пятницу в 20:00, участникам клуба — на час раньше.',
    tag='Run Pack · 500 pairs', h3drop='Старт продаж', h3small='Пятница · 20:00 · Алматы. Примерка в магазине или доставка за 48 часов.',
    ig='https://instagram.com/nike', handle='@nike', btn1='Вступить в клуб', btn2='Смотреть каталог',
    h2shop='Каталог', pshop='Кроссовки и форма в 3D — крутите модель, меняйте цвет, выбирайте размер. Модели и цены в концепте условные.',
    h2look='ALMATY<br>RUNS', h2about='Клуб<br>бегунов', pabout='Сайт, который не просто продаёт, а собирает людей: забеги, рейтинг, регистрация и покупка в одном месте.',
    stats=[['Забеги', 'СБ 07:00', 'Каждую субботу — Медеу, Терренкур, Набережная. Запись на сайте.'], ['Комьюнити', '2 400', 'участников клуба в Алматы и Астане (цифры демонстрационные).'], ['Оплата', '0·0·12', 'Kaspi Red и рассрочка прямо на сайте.']],
    pitchLabel='Концепт newwave для Nike Kazakhstan', pitchH3='Кроссовок крутится в 3D прямо на первом экране, а каталог работает: цвет, размер, корзина, Kaspi QR.',
    pitch=['3D-кроссовок в hero', '3D-каталог', 'Запись на забеги'] + COMMON_PITCH,
    ftp='Концепт сайта для Nike в Казахстане, разработанный студией newwave. Не официальный сайт. Все товары и цены — демонстрационные.',
    e=dict(logo='NIKE', w1='ALMATY', w2='RUN CLUB', mark='RUN', city='ALMATY · KZ', slogan='ALMATY RUN CLUB', ss=20, sw=.015, ls=44, ws=30),
    ord='NK', sizes=['S', 'M', 'L', 'XL'], szLabel='Размер', emptyHint='Выберите размер на карточке товара.', newTag='Run Pack',
    po=dict(bgs=[['#f4f3ef', '#d9d8d2'], ['#ff5a1a', '#e03a00'], ['#111111', '#2a2a2a'], ['#efeee9', '#cfcfc8'], ['#1b1b1b', '#000000'], ['#e8e7e1', '#c4c3bc'], ['#ff4b12', '#b82f00'], ['#121212', '#333333']],
            dark='#111111', light='#f4f3ef', t0='NEW IN', t1='RUN PACK', v1='ALMATY', v2='RUNS', season='MARATHON · 2027', cap1='MEDEU', cap2='1 700 M · UPHILL RUN',
            m=['4', '2'], line='42 KM — ALMATY MARATHON', big=['RUN', 'THE', 'CITY'], bigs='SAT 07:00 · RUN CLUB'),
    P=[
        dict(id=1, n='Runner «Almaty 01»', k='shoe', cat='Кроссовки', p=64900, sz=SHOE_SZ, c=[['#151515', '#ff4b12'], ['#f2f1ee', '#111111'], ['#2c3e5c', '#e4ff3a']], nw=1),
        dict(id=2, n='Trail «Medeu»', k='shoe', cat='Кроссовки', p=72900, sz=SHOE_SZ, c=[['#4a5236', '#ff4b12'], ['#3a3a3a', '#7fd3ff']], nw=1),
        dict(id=3, n='Hoodie «Run Club»', k='hoodie', cat='Одежда', p=36900, c=[['#151515', '#f2f1ee'], ['#d8d6cf', '#111111']]),
        dict(id=4, n='Tee «Almaty Runs»', k='tee', cat='Одежда', p=16900, c=[['#ff4b12', '#ffffff'], ['#f2f1ee', '#111111']]),
        dict(id=5, n='Court «Saryarka»', k='shoe', cat='Кроссовки', p=58900, sz=SHOE_SZ, c=[['#f2f1ee', '#2c3e5c'], ['#111111', '#f2f1ee']]),
        dict(id=6, n='Cap «Run Club»', k='cap', cat='Аксессуары', p=12900, c=[['#151515', '#ff4b12'], ['#f2f1ee', '#111111']]),
        dict(id=7, n='Joggers «Tempo»', k='pants', cat='Одежда', p=29900, c=[['#1d1d1d', '#ff4b12'], ['#5b5f66', '#f2f1ee']]),
        dict(id=8, n='Longsleeve «Marathon»', k='long', cat='Одежда', p=21900, c=[['#2c3e5c', '#f2f1ee'], ['#111111', '#ff4b12']])],
))

# ───────────────────────── ADIDAS ─────────────────────────
BRANDS.append(dict(
    slug='adidas', lay='terrace', lb='stack', kind='terrace', name='adidas', theme='#0a0a0a', pal=dict(DARK, bg='#0a0a0a', card='#0a0a0a', ph1='#1d1f24', ph2='#08090b'), acc='#3d6bff',
    fonts='family=Archivo:wdth,wght@62..125,500..900', fd='Archivo', fw=900, fst='normal', fs='100%', tt='none',
    css='.nav .lg{text-transform:lowercase;font-size:26px}.cbar,.pitch .btn,.pc .nw,.dcard .tag{color:#fff}',
    title='adidas · Almaty Terrace — концепт сайта от newwave',
    desc='Концепт сайта для adidas в Казахстане от студии newwave: 3D-флаг с физикой ткани, 3D-каталог с вышивкой, корзина и Kaspi.',
    cbar='Концепт сайта от newwave — не официальный сайт adidas', logo='adidas',
    navs=['Дроп', 'Каталог', 'Лукбук', 'История'],
    hero=dict(mode='cloth', bg=['#f6f6f4', '#dcdcd8'], fg='#0a0a0a', clear='#0a0a0a',
              l=[['adidas', .23, .5], ['ALMATY TERRACE · SS27', .018, .14, 'm'], ['STREET · FOOTBALL · KZ', .018, .88, 'm']],
              p=[['adi', .36, .40], ['das', .36, .64], ['ALMATY TERRACE', .03, .14, 'm'], ['SS27 · KZ', .03, .88, 'm']]),
    heroAria='3D-флаг adidas — потяните ткань', hmeta='Almaty Terrace. Футбольная классика и уличный стиль — капсула для Казахстана.',
    hint='Потяните ткань · скролл', mq=['adidas', 'ALMATY TERRACE', 'SS27', 'FOOTBALL CULTURE', 'KASPI 0·0·12'],
    h2drop='Almaty<br>Terrace<br>SS27', pdrop='Капсула в цветах стадиона «Центральный». Выходит в пятницу в 20:00 — уведомление придёт в Telegram.',
    tag='Capsule · 800 pcs', h3drop='Старт продаж', h3small='Пятница · 20:00 · Алматы. Доставка по Казахстану, оплата Kaspi.',
    ig='https://instagram.com/adidas', handle='@adidas', btn1='Напомнить о старте', btn2='Смотреть вещи',
    h2shop='Каталог', pshop='Вещи и кроссовки в 3D с вышитыми логотипами. Крутите, выбирайте цвет и размер. Цены в концепте условные.',
    h2look='LOOK<br>BOOK', h2about='Культура<br>улиц', pabout='Сайт под локальную историю: стадионы, дворы, футбол. Не шаблон глобального магазина, а голос Казахстана.',
    stats=[['Капсулы', '04', 'локальные коллекции в год — каждая со своей съёмкой в Алматы.'], ['Доставка', '48 ч', 'по Алматы и Астане, по Казахстану — 2–5 дней.'], ['Оплата', '0·0·12', 'Kaspi Red и рассрочка прямо на сайте.']],
    pitchLabel='Концепт newwave для adidas Kazakhstan', pitchH3='Ткань развевается от ветра и мышки, вещи крутятся в 3D, корзина и Kaspi QR работают.',
    pitch=['3D-ткань с физикой', '3D-вещи с вышивкой', 'Таймер капсулы'] + COMMON_PITCH,
    ftp='Концепт сайта для adidas в Казахстане, разработанный студией newwave. Не официальный сайт. Все товары и цены — демонстрационные.',
    e=dict(logo='adidas', w1='ALMATY', w2='TERRACE', mark='AT', city='ALMATY · KZ', slogan='ALMATY TERRACE'),
    ord='AD', sizes=['S', 'M', 'L', 'XL'], szLabel='Размер', emptyHint='Выберите размер на карточке товара.', newTag='SS27',
    po=dict(bgs=[['#f2f2f0', '#d6d6d2'], ['#3d6bff', '#1f3fbf'], ['#0d0d0d', '#22252b'], ['#101218', '#262a33'], ['#0b0b0b', '#1a1a1a'], ['#f2f2f0', '#cfcfca'], ['#121417', '#2c3138'], ['#e9e9e6', '#c8c8c3']],
            dark='#0a0a0a', light='#f6f6f4', t0='NEW IN', t1='SS27', v1='TERRACE', v2='KZ', season='SS27 · ALMATY', cap1='CENTRAL',
            cap2='STADIUM CAPSULE / 800 PCS', m=['a', 'd'], line='BLUE LINE — FRI 20:00', big=['MADE', 'FOR', 'THE STREET'], bigs='ALMATY TERRACE · SS27'),
    P=[
        dict(id=1, n='Track Top «Terrace»', k='bomber', cat='Верхняя одежда', p=44900, c=[['#141414', '#f6f6f4'], ['#1f3fbf', '#f6f6f4']], nw=1),
        dict(id=2, n='Sneaker «Central»', k='shoe', cat='Кроссовки', p=54900, sz=SHOE_SZ, c=[['#f6f6f4', '#141414'], ['#141414', '#3d6bff'], ['#e8dcc4', '#2a6b3a']], nw=1),
        dict(id=3, n='Hoodie «Almaty»', k='hoodie', cat='Худи', p=34900, c=[['#141414', '#f6f6f4'], ['#d8d8d4', '#141414']]),
        dict(id=4, n='Tee «Terrace»', k='tee', cat='Футболки', p=15900, c=[['#f6f6f4', '#141414'], ['#3d6bff', '#ffffff']]),
        dict(id=5, n='Track Pants «Classic»', k='pants', cat='Брюки', p=32900, c=[['#141414', '#f6f6f4'], ['#1f3fbf', '#f6f6f4']]),
        dict(id=6, n='Sneaker «Street 74»', k='shoe', cat='Кроссовки', p=49900, sz=SHOE_SZ, c=[['#2a6b3a', '#f6f6f4'], ['#8d2a22', '#f6f6f4']]),
        dict(id=7, n='Cap «Terrace»', k='cap', cat='Аксессуары', p=11900, c=[['#141414', '#f6f6f4'], ['#f6f6f4', '#141414']]),
        dict(id=8, n='Longsleeve «Football KZ»', k='long', cat='Футболки', p=19900, c=[['#0f0f0f', '#f6f6f4'], ['#3d6bff', '#f6f6f4']])],
))

# ───────────────────────── PUMA ─────────────────────────
RED = dict(bg='#c8102e', fg='#ffffff', mut='rgba(255,255,255,.72)', line='rgba(255,255,255,.22)', card='#c8102e', card2='#b20d27', soft='#a80b24',
           btn='#fff', btnf='#c8102e', ph1='#e0233f', ph2='#a50b22', nav='rgba(200,16,46,.9)', onacc='#fff')
BRANDS.append(dict(
    slug='puma', lay='speed', lb='rows', kind='speed', name='PUMA', theme='#c8102e', pal=RED, acc='#111111',
    fonts='family=Oswald:wght@500;700', fd='Oswald', fw=700, fst='normal', fs='100%',
    css='.word{letter-spacing:-.02em}.hero.obj .word{color:rgba(0,0,0,.88)}.pc .sw button[aria-pressed=true]{outline-color:#fff}.flt button[aria-pressed=true]{color:#c8102e}body:after{opacity:.05}',
    title='PUMA · Speed Almaty — концепт сайта от newwave',
    desc='Концепт сайта для PUMA в Казахстане от студии newwave: 3D-кроссовок, 3D-каталог с вышивкой, корзина и Kaspi.',
    cbar='Концепт сайта от newwave — не официальный сайт PUMA', logo='PUMA',
    navs=['Дроп', 'Каталог', 'Лукбук', 'Тест скорости'],
    hero=dict(mode='obj', k='shoe', c='#ffffff', a='#111111', word='PUMA'),
    heroAria='3D-кроссовок — крутите мышью или пальцем', hmeta='Speed Almaty. Скорость, футбол и улица — красный цвет, который видно издалека.',
    hint='Крутите кроссовок · скролл', mq=['PUMA', 'SPEED ALMATY', 'FOREVER FASTER', 'FOOTBALL KZ', 'KASPI 0·0·12'],
    h2drop='Speed<br>Pack<br>KZ', pdrop='Коллекция для футбола и улицы. Старт в пятницу в 20:00 — первые 100 заказов с бесплатной персонализацией.',
    tag='Speed Pack · 600 pairs', h3drop='Старт продаж', h3small='Пятница · 20:00 · Алматы. Доставка по Казахстану, оплата Kaspi.',
    ig='https://instagram.com/puma', handle='@puma', btn1='Напомнить о старте', btn2='Смотреть каталог',
    h2shop='Каталог', pshop='Кроссовки и одежда в 3D — крутите, меняйте цвет, выбирайте размер. Модели и цены в концепте условные.',
    h2look='SPEED<br>ALMATY', h2about='Скорость<br>во всём', pabout='Сайт, который грузится быстро и выглядит смело: один цвет, большие шрифты, 3D вместо скучных фото.',
    stats=[['Загрузка', '< 1 с', 'первый экран открывается быстрее, чем вы моргнёте.'], ['Доставка', '48 ч', 'по Алматы и Астане, по Казахстану — 2–5 дней.'], ['Оплата', '0·0·12', 'Kaspi Red и рассрочка прямо на сайте.']],
    pitchLabel='Концепт newwave для PUMA Kazakhstan', pitchH3='Красный сайт, который запоминается: кроссовок в 3D на первом экране и рабочий магазин с Kaspi QR.',
    pitch=['3D-кроссовок в hero', '3D-каталог', 'Персонализация'] + COMMON_PITCH,
    ftp='Концепт сайта для PUMA в Казахстане, разработанный студией newwave. Не официальный сайт. Все товары и цены — демонстрационные.',
    e=dict(sw=.03, logo='PUMA', w1='SPEED', w2='ALMATY', mark='PM', city='ALMATY · KZ', slogan='SPEED ALMATY'),
    ord='PM', sizes=['S', 'M', 'L', 'XL'], szLabel='Размер', emptyHint='Выберите размер на карточке товара.', newTag='Speed Pack',
    po=dict(bgs=[['#d81a36', '#a80b24'], ['#111111', '#2a2a2a'], ['#f4f2ee', '#d6d3cc'], ['#c8102e', '#7d0a1d'], ['#1a1a1a', '#000000'], ['#ffffff', '#e4e1da'], ['#8d0a20', '#c8102e'], ['#121212', '#333333']],
            dark='#111111', light='#ffffff', t0='NEW IN', t1='SPEED', v1='FASTER', v2='KZ', season='SPEED PACK · 2027', cap1='ALMATY',
            cap2='SPEED PACK / 600 PAIRS', m=['P', 'M'], line='RED LINE — FRI 20:00', big=['FAST', 'IS', 'A STYLE'], bigs='SPEED ALMATY · 2027'),
    P=[
        dict(id=1, n='Sneaker «Speed KZ»', k='shoe', cat='Кроссовки', p=59900, sz=SHOE_SZ, c=[['#ffffff', '#c8102e'], ['#111111', '#ffffff']], nw=1),
        dict(id=2, n='Football «Almaty FC»', k='shoe', cat='Кроссовки', p=67900, sz=SHOE_SZ, c=[['#c8102e', '#ffffff'], ['#f4f2ee', '#111111']], nw=1),
        dict(id=3, n='Hoodie «Speed»', k='hoodie', cat='Одежда', p=33900, c=[['#111111', '#c8102e'], ['#f4f2ee', '#c8102e']]),
        dict(id=4, n='Tee «Speed Almaty»', k='tee', cat='Одежда', p=14900, c=[['#ffffff', '#c8102e'], ['#111111', '#ffffff']]),
        dict(id=5, n='Track Jacket «Red Line»', k='bomber', cat='Одежда', p=46900, c=[['#111111', '#c8102e'], ['#c8102e', '#ffffff']]),
        dict(id=6, n='Runner «Steppe»', k='shoe', cat='Кроссовки', p=52900, sz=SHOE_SZ, c=[['#3a3a3a', '#ff6a1a'], ['#e8dcc4', '#2c3e5c']]),
        dict(id=7, n='Cap «Speed»', k='cap', cat='Аксессуары', p=10900, c=[['#111111', '#ffffff'], ['#ffffff', '#c8102e']]),
        dict(id=8, n='Joggers «Faster»', k='pants', cat='Одежда', p=27900, c=[['#111111', '#c8102e'], ['#5b5f66', '#ffffff']])],
))

# ───────────────────────── QAZAQ REPUBLIC ─────────────────────────
NAVY = dict(bg='#0b1d3a', fg='#f3efe6', mut='rgba(243,239,230,.62)', line='rgba(243,239,230,.14)', card='#0b1d3a', card2='#0e2347', soft='#08162d',
            btn='#f3efe6', btnf='#0b1d3a', ph1='#163262', ph2='#081630', nav='rgba(11,29,58,.9)', onacc='#0b1d3a')
BRANDS.append(dict(
    slug='qazaqrepublic', lay='steppe', lb='ring', kind='steppe', name='Qazaq Republic', theme='#0b1d3a', pal=NAVY, acc='#f2b705',
    fonts='family=Unbounded:wght@600;800', fd='Unbounded', fw=800, fst='normal', fs='100%',
    css='.hd h2,.lb h2{font-size:clamp(38px,6vw,96px)}.ft .big{font-size:clamp(56px,14vw,240px)}.nav .lg{font-size:18px}',
    title='Qazaq Republic — концепт сайта от newwave',
    desc='Концепт сайта для Qazaq Republic от студии newwave: 3D-флаг с орнаментом, 3D-каталог с вышивкой, корзина и Kaspi.',
    cbar='Концепт сайта от newwave — не официальный сайт Qazaq Republic', logo='QAZAQ REPUBLIC',
    navs=['Коллекция', 'Каталог', 'Лукбук', 'Сөздік'],
    hero=dict(mode='cloth', bg=['#13306a', '#0a1d42'], fg='#f2b705', clear='#0b1d3a', orn='#f2b705', stitch='rgba(242,183,5,.7)', rod=0xc9a227,
              l=[['QAZAQ', .17, .44], ['REPUBLIC', .075, .66], ['ALMATY · ASTANA · SHYMKENT', .016, .13, 'm'], ['MADE IN KAZAKHSTAN', .016, .89, 'm']],
              p=[['QAZAQ', .15, .42], ['REPUBLIC', .07, .55], ['MADE IN KZ', .03, .13, 'm'], ['ALMATY · ASTANA', .03, .89, 'm']]),
    heroAria='3D-флаг Qazaq Republic с орнаментом — потяните ткань', hmeta='Казахская идентичность в каждой вещи — орнамент, язык и цвета степи.',
    hint='Потяните ткань · скролл', mq=['QAZAQ REPUBLIC', 'ÓZIMIZDIKI', 'MADE IN KZ', 'ORNAMENT SS27', 'KASPI 0·0·12'],
    h2drop='Oiý<br>Ornament<br>SS27', pdrop='Новая коллекция с вышитым орнаментом. Старт — в пятницу в 20:00, предзаказ открыт для подписчиков.',
    tag='Ornament · SS27', h3drop='Старт продаж', h3small='Пятница · 20:00 · Алматы. Доставка по Казахстану и в СНГ, оплата Kaspi.',
    ig='https://instagram.com/qazaqrepublic', handle='@qazaqrepublic', btn1='Напомнить о старте', btn2='Смотреть вещи',
    h2shop='Каталог', pshop='Вещи в 3D с вышитым орнаментом и надписями. Крутите, выбирайте цвет и размер. Цены в концепте условные.',
    h2look='QAZAQ<br>STYLE', h2about='Біздің<br>бренд', pabout='Сайт на трёх языках, где казахский — первый. Орнамент не картинка, а живая вышивка в 3D.',
    stats=[['Языки', 'KZ · RU · EN', 'казахский по умолчанию, переключение одним нажатием.'], ['Доставка', '48 ч', 'по Алматы и Астане, по Казахстану — 2–5 дней.'], ['Оплата', '0·0·12', 'Kaspi Red и рассрочка прямо на сайте.']],
    pitchLabel='Концепт newwave для Qazaq Republic', pitchH3='Флаг с орнаментом развевается, вещи с вышивкой крутятся в 3D, корзина и Kaspi QR работают.',
    pitch=['3D-флаг с орнаментом', '3D-вышивка', 'Казахский первым'] + COMMON_PITCH,
    ftp='Концепт сайта для Qazaq Republic, разработанный студией newwave. Не официальный сайт. Все товары и цены — демонстрационные.',
    e=dict(logo='QAZAQ', w1='QAZAQ', w2='REPUBLIC', mark='QR', city='MADE IN KZ', slogan='QAZAQ REPUBLIC', ls=30, ws=22, cs=24),
    ord='QR', sizes=['S', 'M', 'L', 'XL'], szLabel='Размер', emptyHint='Выберите размер на карточке товара.', newTag='SS27',
    po=dict(bgs=[['#13306a', '#0a1d42'], ['#f3efe6', '#d9d1bf'], ['#0b1d3a', '#163262'], ['#f2b705', '#c99400'], ['#0a1630', '#13306a'], ['#e9e2d0', '#cbbf9f'], ['#081630', '#1d3d7a'], ['#f3efe6', '#e0d6bd']],
            dark='#0b1d3a', light='#f3efe6', t0='NEW IN', t1='SS27', v1='QAZAQ', v2='ELI', season='SS27 · MADE IN KZ', cap1='ORNAMENT',
            cap2='OIÝ COLLECTION / SS27', m=['Q', 'R'], line='ÓZIMIZDIKI — FRI 20:00', big=['BIZ', 'QAZAQ', 'PIZ'], bigs='QAZAQ REPUBLIC · 2027'),
    P=[
        dict(id=1, n='Hoodie «Qazaq»', k='hoodie', cat='Худи', p=29900, c=[['#0b1d3a', '#f2b705'], ['#f3efe6', '#0b1d3a'], ['#7a1d1d', '#f3efe6']], nw=1),
        dict(id=2, n='Tee «Qazaq Republic»', k='tee', cat='Футболки', p=12900, c=[['#f3efe6', '#0b1d3a'], ['#0b1d3a', '#f2b705']], nw=1),
        dict(id=3, n='Bomber «Dala»', k='bomber', cat='Верхняя одежда', p=49900, c=[['#0b1d3a', '#f2b705'], ['#4a5236', '#f3efe6']]),
        dict(id=4, n='Cap «QR»', k='cap', cat='Аксессуары', p=9900, c=[['#0b1d3a', '#f2b705'], ['#f3efe6', '#0b1d3a']]),
        dict(id=5, n='Longsleeve «Made in KZ»', k='long', cat='Футболки', p=16900, c=[['#f3efe6', '#0b1d3a'], ['#111111', '#f2b705']]),
        dict(id=6, n='Pants «Steppe»', k='pants', cat='Брюки', p=26900, c=[['#1d2a44', '#f2b705'], ['#6b6150', '#f3efe6']]),
        dict(id=7, n='Hoodie «Ornament»', k='hoodie', cat='Худи', p=32900, c=[['#f2b705', '#0b1d3a'], ['#163262', '#f3efe6']]),
        dict(id=8, n='Tee «Biz Qazaqpyz»', k='tee', cat='Футболки', p=13900, c=[['#7a1d1d', '#f3efe6'], ['#f3efe6', '#7a1d1d']])],
))

# ───────────────────────── ATYR (perfume, demo brand) ─────────────────────────
CHAMP = dict(bg='#f3ede4', fg='#1b1712', mut='#7a7062', line='rgba(27,23,18,.14)', card='#f8f4ee', card2='#fffdf9', soft='#ebe3d6',
             btn='#1b1712', btnf='#f3ede4', ph1='#ffffff', ph2='#e6dccd', nav='rgba(243,237,228,.9)', onacc='#fff')
ML = ['30 мл', '50 мл', '100 мл']
BRANDS.append(dict(
    slug='atyr', lay='lux', lb='fade', kind='lux', name='ATYR', theme='#f3ede4', pal=CHAMP, acc='#9c7a4b', light=True,
    fonts='family=Cormorant+Garamond:wght@500;600;700', fd='Cormorant Garamond', fw=600, fst='normal', fs='100%',
    css='.hd h2,.lb h2{letter-spacing:-.02em}.ft .big{letter-spacing:.02em}.nav .lg{letter-spacing:.3em;font-size:22px}.mq div{letter-spacing:.06em}',
    title='ATYR — парфюмерия · концепт сайта от newwave',
    desc='Концепт сайта парфюмерного магазина от студии newwave: 3D-флакон, 3D-каталог ароматов, подбор, корзина и Kaspi.',
    cbar='Концепт сайта парфюмерии от newwave — демо-бренд ATYR, название заменим на ваше', logo='ATYR',
    navs=['Новинка', 'Ароматы', 'Лукбук', 'Подбор'],
    hero=dict(mode='obj', k='bottle', c='#c98b3a', a='#1b1712', word='ATYR', y=.9, s=1.0),
    heroAria='3D-флакон — крутите мышью или пальцем', hmeta='Атыр — так по-казахски называется парфюм. Ароматы степи, гор и ночного Алматы.',
    hint='Крутите флакон · скролл', mq=['ATYR', 'ДАЛА', 'ТАУ', 'ТҮН', 'ЖАҢБЫР', 'KASPI 0·0·12'],
    h2drop='Dala<br>Eau de<br>Parfum', pdrop='Новый аромат: полынь, кожа и тёплый ветер степи. Старт продаж — в пятницу в 20:00, пробник в подарок к каждому заказу.',
    tag='Limited · 300 флаконов', h3drop='Старт продаж', h3small='Пятница · 20:00 · Алматы. Доставка в красивой упаковке за 24 часа.',
    ig='https://t.me/munsyzbayy19', handle='Telegram', btn1='Напомнить о старте', btn2='Все ароматы',
    h2shop='Ароматы', pshop='Каждый флакон — 3D-модель: крутите, выбирайте цвет и объём. Ароматы и цены в концепте условные.',
    h2look='NOTES<br>OF DALA', h2about='Дом<br>ароматов', pabout='Сайт, на котором аромат хочется «потрогать»: стекло, свет и подбор по настроению вместо длинных списков.',
    stats=[['Ароматы', '24', 'композиции — от свежих до тёплых восточных.'], ['Доставка', '24 ч', 'по Алматы и Астане, по Казахстану — 2–4 дня.'], ['Пробник', '2 мл', 'в подарок к каждому заказу, чтобы попробовать новый аромат.']],
    pitchLabel='Концепт newwave для парфюмерии', pitchH3='Стеклянный флакон крутится в 3D, каталог работает: объём, корзина, Kaspi QR. Подставим ваш бренд и ароматы.',
    pitch=['3D-флакон из стекла', 'Подбор аромата', 'Пробник к заказу'] + COMMON_PITCH,
    ftp='ATYR — демонстрационный бренд для концепта сайта парфюмерии от студии newwave. Все товары и цены — демонстрационные.',
    e=dict(logo='ATYR', w1='ATYR', w2='DALA', mark='A', city='EAU DE PARFUM', slogan='ATYR PARFUM'),
    ord='AT', sizes=ML, szLabel='Объём', emptyHint='Выберите объём на карточке аромата.', newTag='Новинка',
    po=dict(bgs=[['#f3ede4', '#d9cbb3'], ['#1b1712', '#3a3025'], ['#e8dcc6', '#c9b28c'], ['#2a2119', '#4a3a28'], ['#f7f2ea', '#e0d2bb'], ['#9c7a4b', '#6e5432'], ['#efe6d8', '#cdb994'], ['#1b1712', '#2e271f']],
            dark='#1b1712', light='#f3ede4', t0='Dala', t1='Nouveau', v1='ATYR', v2='Dala', season='EAU DE PARFUM · 2027', cap1='DALA',
            cap2='ПОЛЫНЬ · КОЖА · АМБРА', m=['A', 'T'], line='LIMITED — 300 FLACONS', big=['ТАУ', 'ТҮН', 'ДАЛА'], bigs='ATYR · ALMATY'),
    P=[
        dict(id=1, n='Dala — Eau de Parfum', k='bottle', cat='Унисекс', p=48900, sz=ML, c=[['#c98b3a', '#1b1712'], ['#8a5a2b', '#d8b56a']], nw=1),
        dict(id=2, n='Tau — Eau de Parfum', k='bottle', cat='Мужские', p=45900, sz=ML, c=[['#3f6b7a', '#1b1712'], ['#2f4a3a', '#d8b56a']]),
        dict(id=3, n='Gul — Eau de Parfum', k='bottle', cat='Женские', p=46900, sz=ML, c=[['#e7a0a8', '#d8b56a'], ['#c45a6a', '#f3ede4']], nw=1),
        dict(id=4, n='Tun — Extrait', k='bottle', cat='Унисекс', p=62900, sz=ML, c=[['#3a1f3f', '#d8b56a'], ['#1b1712', '#c0c0c0']]),
        dict(id=5, n='Zhanbyr — Eau Fraîche', k='bottle', cat='Унисекс', p=38900, sz=ML, c=[['#a9d4dc', '#f3ede4'], ['#d7e3c8', '#1b1712']]),
        dict(id=6, n='Alma — Eau de Parfum', k='bottle', cat='Женские', p=44900, sz=ML, c=[['#d94a3a', '#d8b56a'], ['#f2c46b', '#1b1712']]),
        dict(id=7, n='Kumis — Extrait', k='bottle', cat='Мужские', p=58900, sz=ML, c=[['#eae3d2', '#1b1712'], ['#b9a27a', '#d8b56a']]),
        dict(id=8, n='Набор «Discovery»', k='bottle', cat='Наборы', p=24900, sz=['5×5 мл'], c=[['#d8c3a0', '#1b1712']])],
))

# ───────────────────────── BALMUZDAQ (ice cream, demo brand) ─────────────────────────
PINK = dict(bg='#ffe4ec', fg='#2a0f1c', mut='#8a5a6c', line='rgba(42,15,28,.14)', card='#fff0f4', card2='#fff7f9', soft='#ffd6e2',
            btn='#2a0f1c', btnf='#ffe4ec', ph1='#ffffff', ph2='#ffd0de', nav='rgba(255,228,236,.9)', onacc='#fff')
PCS = ['1 шт', '4 шт', '12 шт']
BRANDS.append(dict(
    slug='balmuzdaq', lay='candy', lb='stickers', kind='candy', name='BALMUZDAQ', theme='#ffe4ec', pal=PINK, acc='#ff3d7f', light=True,
    fonts='family=Rubik:wght@700;900', fd='Rubik', fw=900, fst='normal', fs='100%',
    css='.hd h2,.lb h2,.word,.ft .big{letter-spacing:-.03em}.ft .big{font-size:clamp(48px,14vw,240px)}.pc,.dcard,.dinfo,.cd div,.ab div{border-radius:0}.btn{border-radius:999px}.flt button{border-radius:999px}',
    title='BALMUZDAQ — мороженое · концепт сайта от newwave',
    desc='Концепт сайта для производителя мороженого от студии newwave: 3D-рожок, 3D-каталог вкусов, доставка, корзина и Kaspi.',
    cbar='Концепт сайта мороженого от newwave — демо-бренд BALMUZDAQ, название заменим на ваше', logo='BALMUZDAQ',
    navs=['Новинка', 'Вкусы', 'Лукбук', 'Собрать'],
    hero=dict(mode='obj', k='cone', c='#ffb3c8', a='#6b3a2a', word='BALMUZDAQ', x=2.6),
    heroAria='3D-рожок мороженого — крутите мышью или пальцем', hmeta='Балмұздақ — мороженое на казахском. Настоящее молоко, ягоды с гор и доставка за 30 минут.',
    hint='Крутите рожок · скролл', mq=['BALMUZDAQ', 'ҚҰЛПЫНАЙ', 'ШОКОЛАД', 'ВАНИЛЬ', 'ДОСТАВКА 30 МИН'],
    h2drop='Taý<br>Berry<br>Summer', pdrop='Летний вкус с горной клубникой. Старт — в пятницу в 20:00, первым 200 заказам — второй рожок в подарок.',
    tag='Лето · 2027', h3drop='Старт продаж', h3small='Пятница · 20:00 · Алматы. Доставка в термосумке за 30 минут.',
    ig='https://t.me/munsyzbayy19', handle='Telegram', btn1='Напомнить о старте', btn2='Все вкусы',
    h2shop='Вкусы', pshop='Рожки, эскимо и стаканчики в 3D — крутите, выбирайте вкус и количество. Цены в концепте условные.',
    h2look='SWEET<br>ALMATY', h2about='Сделано<br>с молоком', pabout='Сайт, от которого хочется мороженого: яркие 3D-рожки, заказ в два нажатия и доставка по карте.',
    stats=[['Вкусы', '18', 'постоянных вкусов и сезонные новинки каждый месяц.'], ['Доставка', '30 мин', 'по Алматы в термосумке — мороженое не тает.'], ['Оптом', 'B2B', 'для кафе и магазинов — заявка прямо на сайте.']],
    pitchLabel='Концепт newwave для мороженого', pitchH3='Рожок крутится в 3D, вкусы выбираются в два нажатия, корзина и Kaspi QR работают. Подставим ваш бренд.',
    pitch=['3D-рожок в hero', 'Доставка за 30 минут', 'Оптовая заявка'] + COMMON_PITCH,
    ftp='BALMUZDAQ — демонстрационный бренд для концепта сайта мороженого от студии newwave. Все товары и цены — демонстрационные.',
    e=dict(logo='BALMUZDAQ', w1='SWEET', w2='ALMATY', mark='B', city='ALMATY · KZ', slogan='BALMUZDAQ'),
    ord='BM', sizes=PCS, szLabel='Количество', emptyHint='Выберите количество на карточке вкуса.', newTag='Новинка',
    po=dict(bgs=[['#ffe4ec', '#ffc2d4'], ['#ff3d7f', '#d81b60'], ['#fff3d6', '#ffd98a'], ['#6b3a2a', '#3e2016'], ['#fff7f9', '#ffd0de'], ['#ff3d7f', '#c2185b'], ['#e4f6ff', '#b3e0ff'], ['#2a0f1c', '#4a1c32']],
            dark='#2a0f1c', light='#fff7f9', t0='NEW', t1='SUMMER', v1='SWEET', v2='ALMATY', season='SUMMER · 2027', cap1='TAÝ BERRY',
            cap2='ГОРНАЯ КЛУБНИКА / СЛИВКИ', m=['B', 'Z'], line='DELIVERY — 30 MIN', big=['ICE', 'ICE', 'BABY'], bigs='BALMUZDAQ · ALMATY'),
    P=[
        dict(id=1, n='Рожок «Құлпынай»', k='cone', cat='Рожки', p=890, sz=PCS, c=[['#ffb3c8', '#ff6f9a'], ['#fff1d6', '#ffb3c8']], nw=1),
        dict(id=2, n='Эскимо «Шоколад»', k='pop', cat='Эскимо', p=690, sz=PCS, c=[['#5a2e1e', '#f4e6d0'], ['#f4e6d0', '#5a2e1e']]),
        dict(id=3, n='Стаканчик «Ваниль»', k='cup', cat='Стаканчики', p=790, sz=PCS, c=[['#fff1d6', '#ff3d7f'], ['#ffe08a', '#2a0f1c']]),
        dict(id=4, n='Рожок «Шоколад»', k='cone', cat='Рожки', p=890, sz=PCS, c=[['#6b3a2a', '#f4e6d0'], ['#8b5a3c', '#6b3a2a']]),
        dict(id=5, n='Эскимо «Малина»', k='pop', cat='Эскимо', p=690, sz=PCS, c=[['#ff3d7f', '#fff1d6'], ['#c2185b', '#fff1d6']], nw=1),
        dict(id=6, n='Стаканчик «Фисташка»', k='cup', cat='Стаканчики', p=990, sz=PCS, c=[['#b9d98a', '#2a0f1c'], ['#d8efb0', '#ff3d7f']]),
        dict(id=7, n='Рожок «Манго»', k='cone', cat='Рожки', p=890, sz=PCS, c=[['#ffc24b', '#ff8a3d'], ['#ffe08a', '#ffc24b']]),
        dict(id=8, n='Эскимо «Пломбир»', k='pop', cat='Эскимо', p=590, sz=PCS, c=[['#fff7ea', '#5a2e1e'], ['#ffe4ec', '#ff3d7f']])],
))


def build(b):
    pal = b['pal']
    v = dict(pal, acc=b['acc'], red=b['acc'], w=f"'{b['fd']}',system-ui,sans-serif", fs=b.get('fs', '100%'), fw=str(b['fw']), tt=b.get('tt', 'uppercase'))
    vars_ = ';'.join(f'--{k}:{val}' for k, val in v.items())
    hero = b['hero']
    word = ''
    if hero['mode'] == 'obj':
        fz = min(17, round(92 / (len(hero['word']) * .72), 1))
        word = f'<div class="word" aria-hidden="true" style="font-size:min({fz}vw,300px)">' + ''.join(f'<span>{ch}</span>' for ch in hero['word']) + '</div><div class="floor"></div>'
    js = dict(lay=b['lay'], lb=b['lb'], slug=b['slug'], name=b['name'], acc=b['acc'], fd=b['fd'], fw=b['fw'], fst=b['fst'], e=b['e'], P=b['P'], mq=b['mq'], po=dict(b['po'], kind=b['kind']),
              hero=hero, ord=b['ord'], sizes=b['sizes'], szLabel=b['szLabel'], emptyHint=b['emptyHint'], newTag=b['newTag'])
    tg = urllib.parse.quote(f"Здравствуйте! Посмотрел концепт сайта {b['name']} от newwave.")
    rep = dict(title=b['title'], desc=b['desc'], theme=b['theme'], fonts=b['fonts'], ver=VER, vars=vars_, css=b.get('css', ''),
               bodycls='light' if b.get('light') else '', cbar=b['cbar'], cbarS=b.get('cbarS') or ('Концепт newwave · демо-бренд' if 'демо' in b['cbar'] else 'Концепт newwave — не официальный сайт'), logo=b['logo'], nav1=b['navs'][0], nav2=b['navs'][1], nav3=b['navs'][2], nav4=b['navs'][3],
               herocls='obj' if hero['mode'] == 'obj' else '', heroword=word, heroAria=b['heroAria'], hmeta=b['hmeta'], hint=b['hint'],
               h2drop=b['h2drop'], pdrop=b['pdrop'], tag=b['tag'], h3drop=b['h3drop'], h3small=b['h3small'], ig=b['ig'], btn1=b['btn1'], btn2=b['btn2'],
               h2shop=b['h2shop'], pshop=b['pshop'], h2look=b['h2look'], h2about=b['h2about'], pabout=b['pabout'], stats=stats(b['stats']),
               pitchLabel=b['pitchLabel'], pitchH3=b['pitchH3'], pitchList=''.join(f'<li>{x}</li>' for x in b['pitch']), tg=tg, ftp=b['ftp'], handle=b['handle'],
               B=json.dumps(js, ensure_ascii=False).replace('</', '<\\/'))
    NAVH = {'street': ['#drop', '#shop', '#look', '#about'], 'sport': ['#runs', '#shop', '#look', '#about'], 'terrace': ['#drop', '#shop', '#look', '#history'],
            'speed': ['#drop', '#shop', '#look', '#react'], 'steppe': ['#drop', '#shop', '#look', '#words'], 'lux': ['#drop', '#shop', '#look', '#quiz'], 'candy': ['#drop', '#shop', '#look', '#build']}
    rep['navhtml'] = ''.join(f'<a href="{h}">{l}</a>' for h, l in zip(NAVH[b['lay']], b['navs']))
    out = TPL.replace('{{body}}', blocks.body(b['lay']))
    for k, val in rep.items():
        out = out.replace('{{' + k + '}}', str(val))
    assert '{{' not in out.replace('{{{', '').replace('}}}', ''), [l for l in out.splitlines() if '{{' in l][:3]
    with open(os.path.join(OUT, f"concept-{b['slug']}.html"), 'w', encoding='utf-8') as f:
        f.write(out)
    return b['slug']


if __name__ == '__main__':
    import sys
    only = sys.argv[1:]
    for b in BRANDS:
        if b['slug'] == 'qazaqrepublic':
            continue  # hand-built page: designs/concept-qazaqrepublic.html + lib/qr3d.js
        if not only or b['slug'] in only:
            print('built', build(b))
