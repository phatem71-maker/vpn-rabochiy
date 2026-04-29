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

const TITLE = `VPN для Android ${SITE.year} в России — рейтинг`;
const DESCRIPTION = `Топ рабочих VPN для Android в России ${SITE.year}. Установка APK и из Google Play, настройка V2RayNG и Hiddify, советы по доступу к зарубежным сервисам.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/vpn-dlya-android/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/vpn-dlya-android/" },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    q: `Какой VPN установить на Android в России в ${SITE.year}?`,
    a: `Лучше всего работают связки V2RayNG + VLESS Reality и Hiddify + Shadowsocks 2022. Из готовых сервисов рекомендуем ${SITE.name}: подключается одним QR-кодом, оплата картой РФ, серверы в Нидерландах и Швейцарии.`,
  },
  {
    q: "Можно ли скачать VPN из Google Play в России?",
    a: "Большинство известных VPN из российского Google Play удалены, но универсальные клиенты — V2RayNG, Hiddify, NekoBox — пока доступны. Если конкретное приложение пропало, его можно установить через APK с APKMirror или f-droid.",
  },
  {
    q: "Что делать, если приложения VPN нет в Google Play",
    a: "Скачайте APK напрямую: 1) откройте APKMirror.com или f-droid.org; 2) найдите нужное приложение; 3) разрешите установку из неизвестных источников в настройках Android; 4) установите APK. Все обновления будут идти через сам APKMirror.",
  },
  {
    q: "V2RayNG или Hiddify — что выбрать?",
    a: "V2RayNG — старый и стабильный, поддерживает все протоколы (VLESS, VMess, Trojan, Shadowsocks). Hiddify — современнее, имеет автотест серверов и удобнее для новичков. Если вы технически продвинутый — берите V2RayNG, если хотите «нажал и работает» — Hiddify.",
  },
  {
    q: "Как настроить V2RayNG для ART VPN?",
    a: `Установите V2RayNG из Google Play или APK. Откройте личный кабинет ${SITE.name} на ${SITE.domain} → нажмите «Получить конфиг» → отсканируйте QR из приложения (плюсик → Сканировать QR). Готово — нажмите «V» в углу для подключения.`,
  },
  {
    q: "VPN работает, но YouTube тормозит. Что делать?",
    a: "Скорее всего, провайдер уже замедляет YouTube на уровне DPI, и часть трафика всё равно идёт через провайдера. Проверьте, что в клиенте включён «route ALL traffic via VPN» (Settings → Routing). Если включено — переключите сервер на менее нагруженный.",
  },
  {
    q: "Можно ли пользоваться VPN на Android TV?",
    a: `Да. ${SITE.name} работает через v2rayNG TV — это сборка V2RayNG под Android TV. Конфигурация добавляется тем же QR-кодом. Подходит для разблокировки YouTube TV, Netflix и других сервисов на телевизоре.`,
  },
  {
    q: "Безопасно ли ставить APK не из Play Market?",
    a: "Безопасно, если источник проверенный. APKMirror, f-droid, GitHub releases — это репутационные источники, которые подписывают APK сертификатами разработчиков и не модифицируют исходный код. Не качайте APK с форумов и сторонних агрегаторов.",
  },
];

const PAGE_URL = `${SITE.url}/vpn-dlya-android/`;

export default function AndroidPage() {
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
            { name: "VPN для Android", url: PAGE_URL },
          ]),
        ]}
      />

      <Hero
        eyebrow={`Android · обновлено в ${SITE.year}`}
        title={`Лучшие VPN для Android в России ${SITE.year} — рабочие сервисы`}
        intro={`Собрали 6 VPN, которые стабильно работают на Android в России. Ниже — рейтинг, установка APK, настройка V2RayNG и Hiddify, что делать с YouTube и Telegram.`}
      />

      <div className="mx-auto max-w-6xl px-4 md:px-6 py-12 md:py-16 space-y-16">
        <section id="rating" className="scroll-mt-20">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Топ-{SERVICES.length} VPN для Android в {SITE.year}
          </h2>
          <p className="mt-3 max-w-3xl text-zinc-700">
            Тестировали на Samsung, Xiaomi, Pixel, Honor — Android 12, 13, 14 — на тарифах МТС, Билайн, Мегафон и Ростелеком.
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
          id="install-apk"
          title="Как установить VPN на Android, если приложения нет в Google Play"
          steps={[
            {
              title: "Способ 1. Универсальный клиент из Google Play",
              body: "Поставьте V2RayNG, Hiddify или NekoBox — они до сих пор есть в Google Play России. Это контейнеры под VLESS / Shadowsocks / Trojan, в которые загружается конфигурация любого VPN-провайдера.",
            },
            {
              title: "Способ 2. APK с APKMirror",
              body: "Зайдите на apkmirror.com, найдите нужное приложение, скачайте последнюю стабильную версию. В настройках Android разрешите «Установка из неизвестных источников» для браузера. Установите APK двойным тапом.",
            },
            {
              title: "Способ 3. F-Droid",
              body: "F-Droid — каталог open-source приложений. Там есть NekoBox, Hiddify и AmneziaVPN. Эти приложения проверены сообществом и не содержат трекеров.",
            },
          ]}
        />

        <HowToList
          id="setup-v2rayng"
          title="Как настроить V2RayNG для ART VPN"
          steps={[
            { title: "Установите V2RayNG", body: "Из Google Play или APK с APKMirror. Размер ~25 МБ, поддерживает Android 7+." },
            { title: "Получите конфиг", body: `Откройте личный кабинет ${SITE.name} на ${SITE.domain}, нажмите «Получить конфигурацию». Появится QR-код.` },
            { title: "Отсканируйте QR в V2RayNG", body: "В V2RayNG нажмите «+» в правом верхнем углу → «Сканировать QR-код» → наведите камеру на QR." },
            { title: "Включите VPN", body: "В списке появится новый сервер. Тапните по нему, затем нажмите большую «V» внизу. Готово — VPN активен." },
            { title: "Проверьте подключение", body: "Откройте 2ip.ru — IP должен быть нидерландским. Если IP остался российским — переоткройте приложение и нажмите «V» ещё раз." },
          ]}
          variant="cards"
        />

        <SectionContent
          id="protocols"
          title="Какой протокол выбрать для Android"
          intro="На Android доступно больше протоколов, чем на iOS. Вот короткая шпаргалка."
          blocks={[
            {
              paragraphs: [
                "VLESS Reality + uTLS — самый стабильный вариант для России в 2026. Маскируется под TLS 1.3 рукопожатие к настоящему сайту, не определяется DPI. Поддерживается V2RayNG, Hiddify, NekoBox.",
                "Shadowsocks 2022 — лёгкий и быстрый, хорошо подходит для слабых телефонов и плохого интернета. Чуть более уязвим к DPI, чем Reality, но в большинстве регионов РФ работает.",
                "WireGuard — самый быстрый, но определяется DPI и блокируется. Подходит, если у вас нет проблем с провайдером.",
                "AmneziaWG — модификация WireGuard с обфускацией. Подходит, если хочется скорости WireGuard и обхода блокировок.",
              ],
            },
          ]}
        />

        <section id="reviews" className="scroll-mt-20">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Подробные обзоры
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
                Поставить {SITE.name} на Android — 30 секунд
              </h2>
              <p className="mt-3 text-zinc-700">
                Откройте {SITE.domain} → активируйте триал → отсканируйте QR в V2RayNG / Hiddify / NekoBox. Триал — 1 день, 1 ГБ, без карты.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <CtaButton href={SITE.ctaPrimary.href} size="lg" external>
                  {SITE.ctaPrimary.label} →
                </CtaButton>
                <CtaButton href={SITE.ctaSecondary.href} size="lg" variant="ghost" external>
                  {SITE.ctaSecondary.label}
                </CtaButton>
              </div>
            </div>
            <div className="rounded-2xl bg-white p-5 shadow-sm text-sm text-zinc-700">
              <div className="font-semibold text-zinc-900">Поддерживаемые клиенты Android</div>
              <ul className="mt-3 space-y-2">
                <li className="flex items-center gap-2">📲 V2RayNG (бесплатно)</li>
                <li className="flex items-center gap-2">⚡ Hiddify (бесплатно)</li>
                <li className="flex items-center gap-2">🐱 NekoBox (бесплатно)</li>
                <li className="flex items-center gap-2">🛡️ AmneziaVPN (бесплатно)</li>
              </ul>
            </div>
          </div>
        </section>

        <RelatedPages exclude="/vpn-dlya-android/" />

        <Faq items={FAQ_ITEMS} />
      </div>
    </>
  );
}
