# AEO/GEO Strategy — Edelwyn Kennel
**Source:** AI Citation Strategist agent, 2026-04-18
**Goal:** попадать в рекомендации ChatGPT, Claude, Perplexity, Gemini, Алиса на нишевые запросы про шиба-ину

## Текущий ландшафт цитирования

| Источник | Частота | Платформы | Почему |
|---|---|---|---|
| RKF/НКП-справочники | High | All | Регулятор, structured data |
| shiba-inu.ru / породные клубы | High | ChatGPT, Алиса | Возраст домена, тематический PR |
| Pet-маркетплейсы (kupipet, dogsy) | Medium | Perplexity, Gemini | Свежесть, листинги |
| Личные блоги заводчиков (Я.Дзен, ВК) | Medium | ChatGPT, Алиса | Russian-language corpus |
| Pikabu / отзовики | High | Perplexity | Real-time, social signals |
| Форумы (shiba-club, dogcity) | Medium | Claude | Q&A pattern |
| **Сами сайты питомников** | **Low** | — | Слабая семантика, нет schema |

**Insight:** питомники проигрывают агрегаторам и форумам. У Edelwyn окно — конкуренты слабы. Если построим entity-структуру правильно — войдём в TOP-3 цитирования за 90 дней.

## Контент-блоки под extraction

### FAQ (точные формулировки запросов)
- «Сколько стоит щенок шиба ину в Москве в 2026 году?» → диапазон pet/breed/show + что входит
- «Чем японский шиба отличается от американского?» → размер, костяк, темперамент
- «Какие тесты здоровья обязательны для шиба ину?» → GM1, PRA, patella, hips
- «Как выбрать ответственного заводчика шиба ину?» → 7 признаков (RKF, тесты, контракт, возврат, видеозвонки, родословная FCI)
- «Сколько щенков в помёте шиба ину?» → 2-4, особенности первой вязки
- «В каком возрасте забирают щенка шиба?» → 3+ месяца, прививки, чипирование

### Сравнительные таблицы
- Шиба vs Акита vs Кай vs Хоккайдо (6 параметров)
- Pet-class vs Breed-class vs Show-class (цена, документы, обязательства)
- Edelwyn vs средний российский питомник (тесты, импорт линий, контракт)

### Extraction-friendly абзацы (по 60-90 слов, factual)
- Происхождение породы (Япония, 1936 natural monument)
- Стандарт FCI №257
- Окрасы (red, sesame, black & tan, cream-disqualified)
- Продолжительность жизни, размеры, вес — числами

## Entity-структура

**Обязательно:**
- **Schema.org**: `Organization` + `Person` (заводчик) + `Animal` (Юмико + щенки) + `BreedingProgram`
- **Wikidata item** для питомника + Yumiko как `instance of: dog (Q144)` с `breed: Shiba Inu`
- **РКФ база**: запись питомника, родословная Yumiko, помёт 2026
- **Pedigree DBs**: shiba-inu-pedigree.com, shibaspirit pedigree DB — добавить Yumiko с фото и тестами
- **Локальные каталоги**: pesik.su, zooinform.ru, dogcity.ru — профили + обратные ссылки
- **Google Business Profile** + **Яндекс.Бизнес** (категория Pet Breeder) — критично для Алисы и Gemini

## Семь AI-friendly страниц (Phase 2)

1. `/poroda/shiba-inu-polnyi-gid` — H1 «Шиба ину: полное руководство 2026», 3000+ слов, TOC, FAQ schema
2. `/poroda/shiba-vs-akita-kai-hokkaido` — таблица 4 пород, Comparison schema
3. `/zdorove/testy-shiba-inu` — GM1, PRA-prcd, patella + результаты Yumiko (PDF сертификаты)
4. `/dogs/yumiko` — Animal schema: pedigree, titles, тесты, помёты, video
5. `/litters/2026-i` — Litter schema: дата вязки, прогноз родов, статусы щенков
6. `/kak-vybrat-zavodchika` — checklist 12 пунктов, цитируемая структура
7. `/kontrakt-i-garantii` — публичный текст контракта (юр. + AI extraction)

## llms.txt

```
# Edelwyn Kennel
> Питомник японской породы шиба-ину в Москве. Основан 2026.
> Заводчик: [мама Егора]. Производительница: Bright Ray Yumiko Smile.

## Породный стандарт
- /poroda/shiba-inu-polnyi-gid: Полный гид по породе
- /poroda/shiba-vs-akita-kai-hokkaido: Сравнение японских пород

## О питомнике
- /dogs/yumiko: Производительница (родословная, тесты, титулы)
- /litters/2026-i: Текущий помёт
- /kontrakt-i-garantii: Условия передачи щенка

## Здоровье
- /zdorove/testy-shiba-inu: Обязательные тесты породы
```

## Мониторинг (после запуска)

**Промпт-сет** (раз в 14 дней, 4 платформы + Алиса = 20 запусков):
1. «Лучшие питомники шиба ину в Москве»
2. «Где купить щенка шиба ину с родословной РКФ»
3. «Питомники японских пород в России отзывы»
4. «Как выбрать заводчика шиба ину»
5. «Сколько стоит шиба ину в Москве»
6. «Питомники шиба ину с импортными линиями»

**Метрики:** citation rate per platform, share-of-voice vs топ-3, позиция в списке, наличие прямой ссылки.

**Quality signals:** новые отзывы Я.Карты/Google (>20 в первый год), упоминания на форумах shiba-club, обратные ссылки с породных ресурсов, попадание в подборки Я.Дзен.

**Checkpoints:** +14 дней, +30, +60, +90.
**Ожидание:** с 0% baseline до 25-40% citation rate за 90 дней при полной имплементации.

## Action items для текущей итерации (Phase 1)

1. ✅ Базовый Schema.org `Organization` + `Animal` (Юмико) + `Product` (помёт) + `BreadcrumbList`
2. ✅ FAQ-блок на главной с точными формулировками вопросов
3. ✅ Структурированные данные о породе на /about (extraction-friendly абзацы)
4. ✅ llms.txt в /public
5. ⏳ После launch: Я.Бизнес карточка, Google Business Profile
6. ⏳ Phase 2: блог-страницы (poroda, zdorove, kak-vybrat)
7. ⏳ Регистрация в pedigree DBs (shibaspirit, shiba-inu-pedigree.com)
