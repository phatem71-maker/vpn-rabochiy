# ART VPN — SEO landing pages

Многостраничник под Яндекс/Google для продвижения **ART VPN** (`artvpn.pro`). Стек: **Next.js 16 (App Router) + TypeScript + Tailwind v4**, 100% SSG (все страницы prerendered).

## Структура

```
src/
  app/
    layout.tsx                ← header / footer / шрифт Inter / Org+WebSite JSON-LD
    page.tsx                  ← /               главная: «Лучшие VPN 2026»
    vpn-dlya-iphone/page.tsx  ← /vpn-dlya-iphone/
    vpn-dlya-android/page.tsx ← /vpn-dlya-android/
    sitemap.ts                ← /sitemap.xml
    robots.ts                 ← /robots.txt
  components/                 ← Hero, RatingCard, ServiceReview, ComparisonTable, Faq, HowToList, Header, Footer, JsonLd, CtaButton
  lib/
    site.ts                   ← бренд, тарифы, контакты, NAV, PAGES
    services.ts               ← данные по 6 VPN (ART VPN №1 + 5 конкурентов)
    seo.ts                    ← JSON-LD генераторы (Article, FAQPage, ItemList, BreadcrumbList)
```

## Что уже есть на каждой странице

- H1 с ключом и годом
- Hero с тестовыми операторами (МТС, Билайн, Мегафон, Ростелеком, Tele2)
- Рейтинг карточками + большая сравнительная таблица
- «Как выбрать» / «Как установить» (специфично под платформу)
- Подробные обзоры 6 сервисов с таблицей параметров и плюсами/минусами
- FAQ-секция (8 вопросов на странице)
- JSON-LD: `Organization`, `WebSite`, `Article`, `ItemList`, `FAQPage`, `BreadcrumbList`
- Open Graph + Twitter Cards
- Canonical, lang=ru, hreflang ru-RU
- `trailingSlash: true` (как у эталона `rabochie-vpn.vercel.app`)

## Локально

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production-сборка
npm start        # запуск собранного
```

## Деплой на Vercel

Самый быстрый способ:

```bash
npx vercel       # первый раз — создаст проект
npx vercel --prod
```

Или через Git: запушьте в GitHub/GitLab, на vercel.com → New Project → Import. Никаких env-переменных не нужно. Vercel сам определит Next.js.

После первого деплоя:

1. **Подключите домен `artvpn.pro`** в Vercel → Project → Settings → Domains. Если основной сайт остаётся на корне `artvpn.pro`, поднимите этот лендинг на поддомене типа `vpn.artvpn.pro` или `obzor.artvpn.pro`, либо на отдельном домене (`artvpn-rating.ru`, `vpn-rabochie.ru` и т.п. — для разнесения SEO).
2. **Поправьте `SITE.url`** в `src/lib/site.ts` на финальный домен — от него генерятся canonical и sitemap.
3. **Подтвердите домен в Яндекс.Вебмастере** (`webmaster.yandex.ru`) — добавьте сайт, выберите DNS-подтверждение или загрузите HTML-файл в `public/`. Затем отправьте `/sitemap.xml`.
4. Аналогично — Google Search Console.
5. Включите **IndexNow** для Яндекса (быстрее индексация): сгенерируйте ключ на https://www.bing.com/indexnow, положите файл `<key>.txt` в `public/`, при публикации новой страницы пингуйте `https://yandex.com/indexnow?url=...&key=...`.

## Как добавить новую страницу (`/vpn-dlya-pk/`, `/vpn-dlya-youtube/` и т.д.)

1. Создайте `src/app/vpn-dlya-pk/page.tsx` (можно скопировать `vpn-dlya-iphone/page.tsx` как шаблон).
2. Поправьте: `TITLE`, `DESCRIPTION`, `FAQ_ITEMS`, тексты в `<Hero/>`, в `HowToList`.
3. Добавьте запись в `PAGES` в `src/lib/site.ts` — она сразу попадёт в `sitemap.xml`.
4. Добавьте ссылку в `NAV` или в `<Footer/>`, чтобы перелинковка работала.
5. `npm run build` — убедитесь, что страница стала статической (символ ○).

## Как менять контент

- **Бренд / тарифы / контакты** → `src/lib/site.ts`.
- **Данные по сервисам** (рейтинг, цены, плюсы/минусы) → `src/lib/services.ts`. ART VPN всегда `rank: 1` и `isOwn: true` — это даёт ему акцентную карточку и CTA.
- **Тексты страницы** правятся прямо в соответствующем `page.tsx`.
- **Цвета** — в `src/app/globals.css` (CSS-переменные) и в Tailwind-классах компонентов. Сейчас фирменный цвет — `emerald-600`.
- **SEO-теги** — `metadata` экспорт в каждом `page.tsx`.

## Что добавить дальше (по приоритету)

1. **Реальные OG-картинки** — сейчас OG без `images`. Создайте `src/app/opengraph-image.tsx` (динамическая `og:image` через `ImageResponse`) или положите PNG в `public/og.png` и пропишите в `metadata.openGraph.images`.
2. **Аналитика** — Я.Метрика + Google Analytics. Удобно через `next/script` в `layout.tsx`. Метрика обязательна для Яндекс.Вебмастера.
3. **Блог `/blog/`** для роста по информационным запросам («что такое VLESS», «обход блокировок»).
4. **Дополнительные посадки**: `/vpn-dlya-pk/`, `/vpn-dlya-youtube/`, `/vpn-dlya-telegram/`, `/vpn-dlya-routera/` — каждая закрывает отдельный кластер запросов.
5. **Скриншоты приложений** в обзорах — повышает E-E-A-T для Яндекса.
6. **Отзывы/рейтинг от пользователей** с `Review` JSON-LD — даёт звёздочки в выдаче.

## Дисклеймер

Информация о сторонних VPN-сервисах в `services.ts` собрана из открытых источников. Цены и параметры могут меняться — раз в 2–3 месяца имеет смысл актуализировать данные, иначе Яндекс понизит ранжирование за устаревший контент.
