# Edelwyn Kennel — Design Spec

**Дата:** 2026-04-18
**Статус:** Approved by user (Тимофей), ready for implementation
**Заводчик:** мама Егора, Москва, +7 985 615 55 55
**Платформа сайта:** Astro 5 (SSG) + Vercel

---

## 1. Концепция

Премиум питомник японских шиба-ину **Edelwyn Kennel** запускается в 2026 с одной производительницей — **Bright Ray Yumiko Smile** (рыжая сука 2022 г.р., из питомника Bright Ray, Россия). Это первая полноценная витрина бренда. Стилистика **Heritage premium** прямо развивает винтажное лого: бежево-таупе палитра, серифные шрифты Cormorant Garamond, бумажные текстуры, акварельные акценты. Главная — асимметричный editorial-разворот с Юмико как героиней.

## 2. Brand identity

- **Имя:** Edelwyn Kennel
- **Ниша:** Japanese Shiba Inu, premium breeding
- **География:** Москва, РФ
- **Ценности:** наследственность породы, японская эстетика, индивидуальный подход
- **Tone of voice:** уверенный, тёплый, классический; ноль инфоцыганщины
- **Лого:** винтажная акварельная типографика (Cormorant Garamond) + силуэт головы шибы в taupe-sepia

## 3. Tech Stack

| Слой | Решение |
|---|---|
| Framework | Astro 5 (SSG) |
| Language | TypeScript (strict) |
| Content | Astro Content Collections (Markdown + frontmatter) |
| Styling | Vanilla CSS + CSS Variables (без Tailwind — контролируемая типографика) |
| Images | Astro `<Image />` (auto WebP/AVIF) |
| Deploy | Vercel (auto-deploy из main) |
| Domain (старт) | `edelwyn.vercel.app` |
| Domain (потом) | `edelwynkennel.ru` или `edelwyn.dog` |
| Analytics | Yandex.Metrika + Vercel Analytics |
| Forms | mailto + опционально Formspree |
| Repo | GitHub `timproshka/edelwyn-kennel` (public) |

## 4. Sitemap

| Path | Page | Type |
|---|---|---|
| `/` | Главная | static |
| `/about` | О питомнике | static |
| `/dogs` | Каталог собак | listing of `dogs` collection |
| `/dogs/[slug]` | Карточка собаки | dynamic from collection |
| `/litters` | Каталог помётов | listing of `litters` collection |
| `/litters/[slug]` | Карточка помёта со щенками | dynamic |
| `/reservation` | Резерв и условия | static |
| `/contacts` | Контакты + форма | static |
| `/sitemap.xml` | Sitemap | auto (`@astrojs/sitemap`) |
| `/robots.txt` | Robots | static |

## 5. Content Collections

### `dogs` collection (`src/content/dogs/[slug].md`)
```yaml
name: "Bright Ray Yumiko Smile"     # full kennel name
callName: "Юмико"
slug: "yumiko"
sex: "female"                        # 'female' | 'male'
birthDate: 2022-XX-XX                # уточнить
color: "красный (red)"
origin: "Питомник Bright Ray, Россия"
status: "active"                     # 'active' | 'retired' | 'puppy-from-us'
sire:
  name: "Terra Di Amore Uinston For Redstory"
  link: ""                           # link to pedigree if exists
dam:
  name: "Beautiful Gold Ring With Bright Ray"
  link: ""
titles: []                           # TBD
health:
  hd: "TBD"                          # дисплазия тазобедренных
  ed: "TBD"                          # дисплазия локтевых
  eyes: "TBD"
  patella: "TBD"
  dna: "TBD"
heroImage: "./yumiko-hero.jpg"       # placeholder until photo provided
gallery: []
description: |
  [TBD от мамы — описание характера, любимые занятия, история]
```

### `litters` collection (`src/content/litters/[slug].md`)
```yaml
slug: "2026-i"
number: "I"
year: 2026
birthDate: 2026-XX-XX                # TBD
dam: "yumiko"                        # ref to dogs
sire:
  name: "[Sire Name TBD]"
  kennel: "[Kennel Name TBD]"
  link: ""
totalPups: 0                         # TBD
description: |
  [Краткое описание помёта — настроение, родители, ожидания]
pups:
  - callName: "[Имя 1 TBD]"
    sex: "male"
    color: "красный"
    status: "available"              # 'available' | 'reserved' | 'taken' | 'kept'
    photo: ""
```

## 6. Design System

### Palette (CSS variables)
```css
:root {
  --paper:     #faf6ef;  /* фон страниц */
  --cream:     #f5f0e8;  /* вспомогательный фон, карточки */
  --sand:      #d4c4ad;  /* декор, бордюры */
  --taupe:     #a89071;  /* лого, акценты, hover ссылок */
  --coffee:    #6d553a;  /* вторичный текст */
  --ink:       #3d2f24;  /* основной текст, заголовки */
  --gold-leaf: #b8956a;  /* активные состояния, sale */
  --shadow:    rgba(109, 85, 58, 0.15);
}
```

### Typography
- **Display (h1, hero, лого):** `Cormorant Garamond` — italic, weight 300-400, letter-spacing варьируется
- **H2-H3:** `Cormorant Garamond` regular
- **Body / sub / nav / labels:** `Inter` — weight 300-500
- **Декор:** unicode орнаменты `❦ ⌒ ✦ · 〝 〞`
- **Размеры (clamp для адаптива):**
  - h1: `clamp(36px, 6vw, 72px)`
  - h2: `clamp(24px, 3.5vw, 40px)`
  - h3: `clamp(18px, 2vw, 24px)`
  - body: `16px / 1.7`

### Core Components
- `BrandHeader` — лого + горизонтальное меню + контакты в правом углу
- `Footer` — контакты, © Edelwyn 2026, лого uppercase
- `DogCard` — обложка фото + имя (call name большой, полное мелким) + сворачиваемые родители
- `LitterCard` — обложка + год+номер + краткое описание + статус «доступны N щенков»
- `PuppyCard` — квадратное фото + пол + окрас + status badge (Доступен / Резерв / Мой / В семье)
- `PedigreeTable` — 3 поколения (родители, бабушки-дедушки, прадеды)
- `OrnamentalDivider` — `❦` или `⌒ ❦ ⌒` между секциями
- `CTAButton` — outline (border) + filled (ink на cream) варианты
- `ContactStrip` — WA + TG + Email + Instagram в footer/contacts

## 7. Page Specs

### Главная (`/`) — Asymmetric Editorial
1. **Header:** лого + меню
2. **Hero (asymmetric):**
   - Слева (40%): tag «№ 01 · Эст. 2026» → большой заголовок «Bright Ray / *Yumiko* / Smile» (Cormorant italic, разные веса) → краткое описание → CTA «Помёт 2026 →»
   - Справа (60%): фото Юмико, обрамление в paper-style рамку
3. **Линия с орнаментом:** `⌒ ❦ ⌒`
4. **«Питомник Edelwyn»:** короткое представление 2-3 строки + tag «Москва · 2026»
5. **Секция «Помёт 2026»:** обложка + краткое описание + CTA «Смотреть помёт»
6. **Секция «Знакомьтесь — Юмико»:** мини-карточка с краткой родословной → ссылка на профиль
7. **Контакты CTA:** WA + TG в orn-обрамлении
8. **Footer**

### О питомнике (`/about`)
- Заголовок + слоган
- 3 секции: «Почему шиба-ину» / «Наша философия разведения» / «Заводчик» (мама Егора, кратко)
- Принципы (3-4 пункта в столбик)
- Линия `❦` + переход к каталогу собак

### Каталог собак (`/dogs`)
- Listing из collection — пока 1 карточка (Юмико), архитектура под рост

### Карточка собаки (`/dogs/yumiko`)
- Hero фото full-width c overlay-заголовком
- Параметры в таблице: пол / окрас / дата / питомник происхождения
- Родословная (3 поколения)
- Тесты здоровья
- Описание характера (длинный текст)
- Галерея фото (grid)
- CTA «Посмотреть её помёт» → /litters/2026-i

### Каталог помётов (`/litters`)
- Listing — 1 карточка, архитектура под рост (архив прошлых)

### Карточка помёта (`/litters/2026-i`)
- Заголовок «Помёт I · 2026»
- Дата рождения, кол-во щенков
- Родители: Юмико × [Sire] (две карточки бок-о-бок)
- Сетка PuppyCard с фильтром по статусу
- CTA «Зарезервировать щенка» → /reservation

### Резерв (`/reservation`)
- Шаги покупки (1-2-3-4)
- Что входит: документы РКФ, ветпаспорт, чип, прививки, аванс/полная оплата
- Условия договора (текст или PDF)
- Доставка по РФ / СНГ
- Mini-FAQ: возраст переезда, корм, базовая социализация

### Контакты (`/contacts`)
- WhatsApp +7 985 615 55 55 (cta button)
- Telegram (TBD nickname)
- Email (TBD)
- Instagram @shibainu_yumiko
- Форма (имя / телефон / сообщение → mailto или Formspree)
- Адрес: «Москва» (без точного, как принято для питомников)

## 8. SEO

- **Schema.org:**
  - `Organization` для питомника (name, address, telephone, sameAs Instagram)
  - `Pet` (или `Product` с category «Pet») для Юмико и каждого помёта
  - `BreadcrumbList`
  - `FAQPage` на /reservation
- **Open Graph:** уникальные og:image для каждой страницы (hero фото 1200×630)
- **Meta titles (под Яндекс топ):**
  - `/`: «Питомник японских шиба-ину Москва — Edelwyn Kennel»
  - `/dogs/yumiko`: «Bright Ray Yumiko Smile — производительница питомника Edelwyn»
  - `/litters/2026-i`: «Помёт I · 2026 — щенки шиба-ину от Юмико — Edelwyn»
  - `/reservation`: «Купить щенка шиба-ину — условия резерва — Edelwyn»
- **Sitemap.xml + robots.txt** автоматом через `@astrojs/sitemap`
- **Yandex.Webmaster + Google Search Console** после деплоя
- **Структурированные данные для собак** — пилотно проверить через Google Rich Results test

## 9. Deployment

- **GitHub repo:** `timproshka/edelwyn-kennel` (public)
- **Vercel:** auto-deploy из main
- **Preview deploys:** для PR
- **Env vars:** `YANDEX_METRIKA_ID`, `YM_VERIFICATION`, опционально `FORMSPREE_ID`
- **Branching:** main → prod, dev для экспериментов
- **Image optimization:** Astro built-in (Sharp on build)

## 10. Open Questions / TBD от мамы

- [ ] Фото Юмико (несколько хороших из Instagram, ZIP в папку)
- [ ] Дата рождения Юмико (точная)
- [ ] Тесты здоровья Юмико (HD, ED, eyes, patella, DNA)
- [ ] Титулы / выставки Юмико
- [ ] Помёт 2026: дата рождения, имя/буква помёта, кол-во, имена/пол/окрас щенков
- [ ] Sire помёта — кличка, питомник, ссылка на родословную
- [ ] Фото щенков (когда будут)
- [ ] Цена щенков — конкретные суммы или «по запросу»
- [ ] Email для контактов
- [ ] Telegram nickname (если есть кроме номера)
- [ ] Текст философии питомника (могу набросать, мама поправит)
- [ ] Текст «о заводчике» (мама о себе — короткое представление)

## 11. Placeholder strategy

Все данные которых нет — `[TBD]` в frontmatter + комментарий в файле.
- **Фото Юмико:** Unsplash шиба-ину с пометкой `{/* фото-заглушка — заменить */}`
- **Тексты:** baseline нейтральный текст, помеченный комментарием для замены
- **Цены:** «По запросу — напишите в WhatsApp» (хороший UX даже если будут реальные цены)
- **Тесты здоровья:** «Информация по запросу»

## 12. Roadmap

| Этап | Задачи | Время |
|---|---|---|
| 1 | Astro init, design system (CSS vars, шрифты, компоненты) | 1 день |
| 2 | Главная + about + контакты | 1 день |
| 3 | Dogs collection + страница Юмико | 1 день |
| 4 | Litters collection + помёт 2026 | 1 день |
| 5 | Резерв + SEO + schema.org + OG-картинки | 0.5 дня |
| 6 | Deploy на Vercel + проверки + Я.Метрика | 0.5 дня |

**Итого:** ~5 рабочих дней до публикации с заглушками. После получения контента от мамы — 0.5-1 день на замену.

## 13. Что НЕ делаем на старте (Future)

- Блог
- FAQ-страница (мини-FAQ внутри /reservation)
- EN-версия (i18n)
- Online-резерв с оплатой
- Личный кабинет владельца щенка
- Декоративные акварельные иллюстрации (можно добавить позже через Midjourney/Banana)
- Многоязычные мета-теги
- Stripe / ЮKassa интеграция
