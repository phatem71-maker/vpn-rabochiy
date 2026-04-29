import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { RatingCard } from "@/components/RatingCard";
import { ServiceReview } from "@/components/ServiceReview";
import { ComparisonTable } from "@/components/ComparisonTable";
import { Faq, type FaqItem } from "@/components/Faq";
import { RelatedPages } from "@/components/RelatedPages";
import { HowToList } from "@/components/HowToList";
import { SectionContent } from "@/components/SectionContent";
import { JsonLd } from "@/components/JsonLd";
import { CtaButton } from "@/components/CtaButton";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import {
  articleJsonLd,
  faqJsonLd,
  itemListJsonLd,
  breadcrumbJsonLd,
} from "@/lib/seo";

const TITLE = `VPN для телефона ${SITE.year} — iOS и Android`;
const DESCRIPTION = `Какой VPN поставить на смартфон в ${SITE.year} — рейтинг для iPhone и Android, какой клиент выбрать (V2Box, Hiddify, V2RayNG, Shadowrocket), пошаговая установка.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/vpn-dlya-telefona/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/vpn-dlya-telefona/" },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    q: `Какой VPN поставить на телефон в ${SITE.year}?`,
    a: `Универсальный совет: VLESS Reality + V2Box (для iPhone) или V2RayNG (для Android). Это бесплатные клиенты, в которые загружается конфигурация любого VPN-провайдера. Из готовых сервисов рекомендуем ${SITE.name} — конфигурация подключается одним QR-кодом.`,
  },
  {
    q: "iPhone или Android — на чём VPN работает лучше?",
    a: "Технически — одинаково: оба используют один и тот же протокол VLESS Reality. Разница в клиентах: на iOS лучшие — V2Box и Shadowrocket, на Android — V2RayNG и Hiddify. На Android чуть проще ставить APK мимо Google Play, на iOS — нужно либо иностранный Apple ID, либо клиент из российского App Store.",
  },
  {
    q: "Сильно ли разряжается батарея с VPN на телефоне?",
    a: "На современных протоколах (VLESS Reality, WireGuard) дополнительный расход батареи — 3–7%. На устаревшем OpenVPN с TCP — до 15%. Если батарея садится сильнее — клиент работает в режиме «всегда включён» с keep-alive ping каждые 10 секунд, можно увеличить интервал в настройках.",
  },
  {
    q: "Какой VPN-клиент бесплатный и хороший",
    a: `Для iPhone: V2Box (бесплатно, App Store), Streisand (бесплатно, App Store), Hiddify (бесплатно, App Store). Для Android: V2RayNG (Google Play и f-droid), Hiddify (Google Play), NekoBox (f-droid). Все — open-source, без рекламы и трекеров. Конфигурация ${SITE.name} работает в любом из них.`,
  },
  {
    q: "Можно ли поставить один VPN на iPhone и Android одновременно?",
    a: `Да, ${SITE.name} даёт до 5 одновременных подключений на одну подписку. Один аккаунт — на iPhone, Android, MacBook, ПК, планшет. Конфигурация одинаковая, заводится через тот же QR.`,
  },
  {
    q: "Что делать, если на телефоне VPN подключается, но интернет не идёт",
    a: "Самая частая причина — DNS не идёт через VPN. Решение: в клиенте найдите Settings → DNS Override → включите. Альтернатива: переключите сервер на другой регион. Если проблема осталась — переустановите конфигурацию из QR-кода заново.",
  },
  {
    q: "Безопасно ли давать VPN-приложению разрешения",
    a: "Любое VPN-приложение запрашивает «разрешение настроить VPN» — это стандартное системное разрешение, без него VPN работать не может. Опасные разрешения — доступ к контактам, СМС, файлам. Их VPN не должен запрашивать. Если запрашивает — это плохой клиент, удалите.",
  },
  {
    q: "Какой VPN лучше для просмотра видео на телефоне",
    a: `Тот, у которого ниже пинг и выше скорость. По нашим тестам ${SITE.name} даёт 50–80 Мбит/с до Нидерландов с пингом 32 мс — этого хватает на 4K без буферизации. ZoogVPN и Trust.Zone — около 30–40 Мбит/с.`,
  },
];

const PAGE_URL = `${SITE.url}/vpn-dlya-telefona/`;

export default function PhonePage() {
  return (
    <>
      <JsonLd
        data={[
          articleJsonLd({
            url: PAGE_URL,
            headline: TITLE,
            description: DESCRIPTION,
          }),
          itemListJsonLd(SERVICES, PAGE_URL),
          faqJsonLd(FAQ_ITEMS),
          breadcrumbJsonLd([
            { name: "Главная", url: `${SITE.url}/` },
            { name: "VPN для телефона", url: PAGE_URL },
          ]),
        ]}
      />

      <Hero
        eyebrow={`Смартфоны · обновлено в ${SITE.year}`}
        title={`VPN для телефона ${SITE.year} — лучшие приложения для iOS и Android`}
        intro={`Универсальный гайд по выбору VPN для смартфона. Подходит и для iPhone, и для Android. Рейтинг сервисов, какой клиент-приложение поставить, как загрузить конфигурацию через QR-код, что делать с разрядом батареи и тормозящим YouTube.`}
      />

      <div className="mx-auto max-w-6xl px-4 md:px-6 py-12 md:py-16 space-y-16">
        <SectionContent
          id="phone-clients"
          title="Какой VPN-клиент поставить на телефон"
          intro="В 2026 году большинство популярных VPN-сервисов больше не имеют собственных приложений в магазинах России. Стандартный подход — использовать универсальные клиенты, в которые загружается конфигурация любого VPN-провайдера."
          blocks={[
            {
              heading: "Для iPhone",
              bullets: [
                "V2Box — бесплатный, в зарубежном App Store, поддерживает VLESS / VMess / Trojan / Shadowsocks. Самый популярный.",
                "Shadowrocket — $2.99 единоразово, удобный UI, автотест серверов и автопереключение.",
                "Streisand — бесплатный, поддерживает Reality из коробки, простой интерфейс.",
                "Hiddify — бесплатный, есть встроенный тест серверов.",
              ],
            },
            {
              heading: "Для Android",
              bullets: [
                "V2RayNG — старейший и самый стабильный, поддерживает все протоколы. Доступен в Google Play.",
                "Hiddify — современнее, удобнее для новичков, есть автоматический тест серверов.",
                "NekoBox — продвинутый клиент, поддерживает много протоколов, есть в f-droid.",
                "AmneziaVPN — open-source, поддерживает протоколы с обфускацией (включая AmneziaWG).",
              ],
            },
          ]}
        />

        <section id="rating" className="scroll-mt-20">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Топ-{SERVICES.length} VPN для смартфона в {SITE.year}
          </h2>
          <p className="mt-3 max-w-3xl text-zinc-700">
            Рейтинг работает и для iPhone, и для Android. Места — по итогам тестов на четырёх крупных операторах России в течение последнего квартала.
          </p>
          <div className="mt-8 grid gap-5">
            {SERVICES.map((s) => (
              <RatingCard key={s.slug} service={s} />
            ))}
          </div>
        </section>

        <section id="compare" className="scroll-mt-20">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Сравнение по характеристикам
          </h2>
          <div className="mt-6">
            <ComparisonTable services={SERVICES} />
          </div>
        </section>

        <HowToList
          id="how-to-install"
          title="Как поставить VPN на телефон — универсальная инструкция"
          steps={[
            {
              title: "Выберите VPN-провайдера",
              body: `Это сервис, который даёт вам конфигурацию (логин/пароль или QR-код). Рекомендуем ${SITE.name} — оплата российской картой, триал 1 день бесплатно без привязки карты.`,
            },
            {
              title: "Установите клиент-приложение",
              body: "На iPhone — V2Box (если нет в RU App Store, нужен иностранный Apple ID). На Android — V2RayNG из Google Play или f-droid. Это контейнер для VPN-конфигурации.",
            },
            {
              title: "Получите QR-код от провайдера",
              body: `В личном кабинете ${SITE.name} нажмите «Получить конфигурацию» — появится QR-код.`,
            },
            {
              title: "Отсканируйте QR в клиенте",
              body: "В V2Box/V2RayNG нажмите «+» в углу → «Сканировать QR» → наведите камеру на QR. Сервер добавится в список автоматически.",
            },
            {
              title: "Включите VPN",
              body: "Тапните по новому серверу в списке, затем нажмите большую кнопку подключения (V в V2RayNG, треугольник в V2Box). При первом запуске система запросит разрешение «Настроить VPN» — разрешите.",
            },
            {
              title: "Проверьте работу",
              body: "Откройте 2ip.ru в браузере — IP должен быть зарубежным. YouTube и Telegram должны открываться без задержек.",
            },
          ]}
          variant="cards"
        />

        <SectionContent
          id="battery"
          title="Сколько VPN ест батареи на телефоне"
          intro="Один из самых частых вопросов — насколько сильно VPN сажает батарею. Цифры из реальных замеров на iPhone 15 и Samsung S23:"
          blocks={[
            {
              bullets: [
                "VLESS Reality (рекомендуем): +3–7% к расходу батареи в фоне.",
                "WireGuard: +5–10%.",
                "OpenVPN UDP: +10–15%.",
                "OpenVPN TCP: +15–25% (избегайте).",
              ],
              paragraphs: [
                "Если включён VPN-only-on-Wi-Fi или VPN-only-for-apps — расход ещё ниже. На iPhone начиная с 15 серии разница в реальной жизни почти незаметна — телефоны держат заряд так же.",
              ],
            },
          ]}
        />

        <section id="reviews" className="scroll-mt-20">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Подробные обзоры сервисов
          </h2>
          <div className="mt-6 space-y-6">
            {SERVICES.map((s) => (
              <ServiceReview key={s.slug} service={s} />
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 md:p-10">
          <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                {SITE.name} на телефоне — 30 секунд установки
              </h2>
              <p className="mt-3 text-zinc-700">
                Откройте {SITE.domain} → активируйте триал → отсканируйте QR в V2Box/V2RayNG. Подходит для iPhone и Android.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <CtaButton href={SITE.ctaPrimary.href} size="lg" external>
                  {SITE.ctaPrimary.label} →
                </CtaButton>
                <CtaButton href="/vpn-dlya-iphone/" size="lg" variant="ghost">
                  Гайд для iPhone
                </CtaButton>
                <CtaButton href="/vpn-dlya-android/" size="lg" variant="ghost">
                  Гайд для Android
                </CtaButton>
              </div>
            </div>
            <div className="rounded-2xl bg-white p-5 shadow-sm text-sm text-zinc-700">
              <div className="font-semibold text-zinc-900">Поддерживаемые клиенты</div>
              <ul className="mt-3 space-y-2">
                <li className="flex items-center gap-2">📱 V2Box (iOS, free)</li>
                <li className="flex items-center gap-2">⚡ Shadowrocket (iOS, $2.99)</li>
                <li className="flex items-center gap-2">📲 V2RayNG (Android, free)</li>
                <li className="flex items-center gap-2">🌐 Hiddify (iOS+Android, free)</li>
              </ul>
            </div>
          </div>
        </section>

        <RelatedPages exclude="/vpn-dlya-telefona/" />

        <Faq items={FAQ_ITEMS} />
      </div>
    </>
  );
}
