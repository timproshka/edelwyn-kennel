# SEO Strategy — Edelwyn Kennel
**Source:** SEO Specialist agent, 2026-04-18
**Focus:** Yandex (~40-60% market) + Google, RU only

## Top-20 Keywords (Yandex Wordstat est.)

**HF commercial:**
- купить щенка сиба ину москва — ~2400/mo
- сиба ину питомник москва — ~1800/mo
- щенки сиба ину москва — ~1500/mo
- купить сиба ину — ~5200/mo (Russia-wide)
- сиба ину цена москва — ~880/mo

**MF mixed:**
- питомник сиба ину москва отзывы — ~320/mo
- сиба ину с документами ркф — ~210/mo
- щенки сиба ину с родословной — ~280/mo
- сиба ину окрас рыжий купить — ~190/mo
- сиба ину окрас кунжутный — ~150/mo
- сиба ину окрас крем — ~340/mo
- помёт сиба ину 2026 — ~90/mo
- резерв щенка сиба ину — ~70/mo
- шиба ину или сиба ину — ~410/mo

**LF long-tail:**
- купить щенка сиба ину девочка москва с документами — ~40/mo
- щенок сиба ину рыжий мальчик москва — ~50/mo
- сиба ину питомник ркф мкф москва — ~30/mo
- сколько стоит щенок сиба ину шоу класса — ~70/mo
- сиба ину щенки от титулованных родителей москва — ~25/mo
- забронировать щенка сиба ину москва 2026 — ~20/mo

## URL → Keywords map

| URL | Primary | Secondary |
|---|---|---|
| `/` | купить щенка сиба ину москва | питомник сиба ину москва, щенки с документами |
| `/about` | питомник сиба ину москва отзывы | ркф мкф, шиба ину или сиба ину |
| `/dogs` | производители сиба ину питомник | сиба ину окрас (рыжий/кунжутный/крем) |
| `/dogs/yumiko` | сиба ину сука производитель москва | сиба ину рыжая, титулованные родители |
| `/litters` | помёты сиба ину москва | щенки сиба ину с родословной |
| `/litters/2026-i` | помёт сиба ину 2026 москва | резерв щенка, забронировать щенка |
| `/reservation` | резерв щенка сиба ину москва | условия бронирования щенка |
| `/contacts` | питомник Edelwyn контакты | сиба ину москва купить контакты |

## Title + Description templates

**`/`** (158ch) — `Edelwyn Kennel — питомник сиба ину в Москве | Щенки с документами РКФ` / `Премиум-питомник шиба-ину в Москве. Щенки от титулованных родителей, документы РКФ/МКФ, сопровождение. Открыт резерв на помёт 2026.`

**`/about`** (152ch) — `О питомнике Edelwyn — заводчик сиба ину в Москве` / `История питомника Edelwyn, философия разведения шиба-ину, членство в РКФ/НКП, отзывы владельцев. Узнайте, почему щенков ждут годами.`

**`/dogs`** (155ch) — `Наши собаки — производители сиба ину | Edelwyn Kennel` / `Каталог производителей питомника Edelwyn: рыжие, кунжутные и кремовые шиба-ину с титулами, тестами здоровья (PRA, GM1) и родословными.`

**`/dogs/yumiko`** (157ch) — `Юмико — сиба ину рыжего окраса, сука производитель | Edelwyn` / `Юмико: рыжая сиба-ину 2022 г.р., титулы, тесты PRA/GM1 чисто, родословная Японии. Мать помёта 2026 в питомнике Edelwyn (Москва).`

**`/litters`** (148ch) — `Помёты сиба ину питомника Edelwyn Kennel | Москва` / `Все помёты питомника Edelwyn: щенки шиба-ину с документами РКФ, фото с рождения до выпуска, цены и условия резерва.`

**`/litters/2026-i`** (158ch) — `Помёт сиба ину 2026 — щенки в Москве | Edelwyn Kennel` / `Помёт N от Юмико х [Кобель], 2026 г. Девочки и мальчики, окрасы рыжий/кунжутный. Документы РКФ, чипирование, прививки. Резерв открыт.`

**`/reservation`** (155ch) — `Резерв щенка сиба ину — условия бронирования | Edelwyn` / `Как забронировать щенка шиба-ину в питомнике Edelwyn: анкета, очередь, предоплата, выбор по приоритету. Сопровождение после продажи.`

**`/contacts`** (115ch) — `Контакты питомника Edelwyn — сиба ину Москва` / `Связаться с заводчиком: WhatsApp, Telegram, Instagram, визит в питомник по записи. Москва, район […].`

## Schema.org JSON-LD

**Sitewide:** `Organization` + `BreedingService`, `BreadcrumbList`
**Page-specific:** `FAQPage` (главная, /reservation, /about), `Product`+`Offer` (помёты), `Animal` (производители)

**Yumiko (`/dogs/yumiko`):**
```json
{
  "@context":"https://schema.org",
  "@type":"Animal",
  "name":"Юмико",
  "species":"Canis lupus familiaris",
  "breed":"Shiba Inu (сиба-ину)",
  "gender":"Female",
  "birthDate":"2022-XX-XX",
  "color":"Red (рыжий)",
  "identifier":{"@type":"PropertyValue","propertyID":"РКФ","value":"XXXXXXX"},
  "healthCondition":[
    {"@type":"MedicalCondition","name":"PRA clear"},
    {"@type":"MedicalCondition","name":"GM1 clear"}
  ],
  "owner":{"@type":"Organization","name":"Edelwyn Kennel"},
  "image":"https://edelwyn.vercel.app/img/yumiko.jpg"
}
```

**Помёт 2026 — Product+AggregateOffer:**
```json
{
  "@context":"https://schema.org",
  "@type":"Product",
  "name":"Щенки сиба-ину, помёт I 2026",
  "category":"Pet/Dog/Shiba Inu",
  "brand":{"@type":"Brand","name":"Edelwyn Kennel"},
  "description":"Помёт от Юмико. Документы РКФ, чип, прививки.",
  "offers":{
    "@type":"AggregateOffer",
    "priceCurrency":"RUB",
    "lowPrice":"120000",
    "highPrice":"250000",
    "availability":"https://schema.org/PreOrder",
    "seller":{"@type":"Organization","name":"Edelwyn Kennel"}
  }
}
```

`Organization` обязательно: `address`, `telephone`, `sameAs` (Instagram, TG, VK), `logo`, `areaServed: Russia`.

## Technical SEO checklist

- [x] `@astrojs/sitemap` — auto `/sitemap-index.xml`
- [x] `robots.txt` в `/public`
- [x] Canonical link in Layout
- [x] `<html lang="ru">`
- [x] Open Graph + Twitter Card (og:image 1200×630, абсолют)
- [x] `astro:assets` `<Image>` → AVIF/WebP, lazy except hero, semantic alt
- [x] Vercel Image Opt + Speed Insights + security headers
- [x] `<SEO>` компонент с дефолтами
- [x] 301 www→apex и http→https через `vercel.json`
- [x] LCP <2.5s: hero priority, fonts swap+preload
- [x] Breadcrumbs на всех URL кроме `/`

## Content ideas (Phase 2 после launch)

1. `/about` с E-E-A-T: биография мамы, фото с выставок, сертификаты РКФ/НКП, отзывы с фото
2. FAQ-блок на главной (под PAA Яндекса): «Сколько стоит щенок сиба-ину?», «Шоу-класс vs пет-класс?», «Какие документы?», «Доставка в регионы?»
3. `/blog/okrasy-shiba-inu` — рыжий/кунжутный/чёрно-подпалый/крем (~1000/mo combined)
4. `/blog/kak-vybrat-pitomnik-shiba-inu` — чек-лист
5. `/blog/shiba-ili-akita` — сравнение, низкая конкуренция

## После деплоя

**Yandex.Webmaster:** домен → DNS TXT (Vercel) → sitemap → переобход → регион Москва → ИКС мониторинг
**Я.Бизнес (КРИТИЧНО):** карточка «Питомник Edelwyn», категория, адрес, фото 10+, услуги, 5+ первых отзывов от владельцев → топ-3 «Колдунщик» Яндекса
**Я.Метрика:** цели на отправку анкеты резерва, клик WA/TG, вебвизор включить, связать с Webmaster
