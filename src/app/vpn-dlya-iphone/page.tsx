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

const TITLE = `VPN для iPhone ${SITE.year} в России — рейтинг`;
const DESCRIPTION = `Какой VPN установить на iPhone в ${SITE.year} году в России. Рейтинг 6 рабочих сервисов, инструкция установки на iOS, как сменить регион Apple ID.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/vpn-dlya-iphone/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/vpn-dlya-iphone/" },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    q: `Какой VPN лучший для iPhone в России в ${SITE.year}?`,
    a: `Для iOS в ${SITE.year} лучше всего работает связка VLESS Reality + клиент Shadowrocket или V2Box. Из коробки рекомендуем ${SITE.name} — конфигурация подключается одним QR-кодом, оплата картой РФ и СБП, серверы в Нидерландах и Швейцарии.`,
  },
  {
    q: "Можно ли скачать VPN, если его нет в App Store России?",
    a: "Да, тремя способами: 1) сменить регион Apple ID на Турцию или Казахстан и скачать из их App Store; 2) использовать TestFlight с приглашением; 3) поставить универсальный клиент типа V2Box / Streisand / Shadowrocket — они есть в иностранных App Store и работают с любым VPN-провайдером.",
  },
  {
    q: "Как сменить регион Apple ID на iPhone",
    a: "Настройки → ваше имя → Медиа и покупки → Просмотреть учётную запись → Страна/регион → Изменить страну. Привязки к российской карте не должно быть, способ оплаты — None / Нет. Адрес — любой реальный в выбранной стране.",
  },
  {
    q: "Какой клиент VPN поставить на iPhone?",
    a: "Для конфигов VLESS / Reality / Shadowsocks подходят: Shadowrocket (платный, $2.99), V2Box (бесплатный), Streisand (бесплатный, требует Outline-config). Для подписки ART VPN мы поддерживаем все три — установка занимает 30 секунд через QR.",
  },
  {
    q: "Будет ли разряжаться батарея сильнее с включённым VPN?",
    a: "На VLESS Reality потребление выше всего на 3–7% — протокол лёгкий и держит соединение через keep-alive. WireGuard аналогичен. OpenVPN с TCP-fallback может расходовать на 15% больше — это устаревший вариант для iPhone.",
  },
  {
    q: "Работает ли VPN с iCloud Private Relay?",
    a: "Их можно совмещать, но смысла мало: Private Relay не открывает заблокированные сайты и работает только в Safari. Если включаете VPN — Private Relay лучше отключить (Настройки → ваше имя → iCloud → Приватный узел).",
  },
  {
    q: "Можно ли пользоваться одним аккаунтом VPN на iPhone и MacBook?",
    a: `${SITE.name} разрешает до 5 одновременных подключений. Один аккаунт работает на iPhone, iPad, MacBook, домашнем ПК и Apple TV — конфигурация одна, добавляется через QR.`,
  },
  {
    q: "Что делать, если VPN работает, но YouTube не открывается?",
    a: "Это типичный кейс с DNS-leak. Решение: в клиенте включите «Force DNS via VPN» (в Shadowrocket — Settings → DNS Override). Если это не помогает — переключитесь на сервер в другой стране (например, Швейцария вместо Нидерландов).",
  },
];

const PAGE_URL = `${SITE.url}/vpn-dlya-iphone/`;

export default function IphonePage() {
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
            { name: "VPN для iPhone", url: PAGE_URL },
          ]),
        ]}
      />

      <Hero
        eyebrow={`iOS · обновлено в ${SITE.year}`}
        title={`Лучшие VPN для iPhone в России ${SITE.year} — рабочие сервисы на iOS`}
        intro={`Подобрали 6 VPN, которые стабильно работают на iPhone у российских операторов. Ниже — рейтинг, инструкция по установке без App Store, как сменить регион Apple ID и какой клиент поставить (Shadowrocket, V2Box, Streisand).`}
      />

      <div className="mx-auto max-w-6xl px-4 md:px-6 py-12 md:py-16 space-y-16">
        <section id="rating" className="scroll-mt-20">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Топ-{SERVICES.length} VPN для iPhone в {SITE.year}
          </h2>
          <p className="mt-3 max-w-3xl text-zinc-700">
            Рейтинг по итогам тестов на iPhone 13 / 15 / 16, iOS 17 и 18, у четырёх крупнейших операторов России.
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
          id="install-without-appstore"
          title="Как установить VPN на iPhone без App Store"
          steps={[
            {
              title: "Способ 1. Сменить регион Apple ID",
              body: "Откройте Настройки → ваше имя → Медиа и покупки → Просмотреть учётную запись → Страна/регион. Выберите Турцию или Казахстан, способ оплаты None. После этого в App Store появятся VPN-приложения, удалённые из российского магазина.",
            },
            {
              title: "Способ 2. Универсальный клиент V2Box",
              body: "V2Box есть во всех зарубежных App Store. Это open-source клиент, поддерживающий VLESS, VMess, Trojan и Shadowsocks. Конфигурация ART VPN добавляется одним QR-кодом из личного кабинета.",
            },
            {
              title: "Способ 3. Streisand или Shadowrocket",
              body: "Streisand — бесплатный, поддерживает Reality из коробки. Shadowrocket — $2.99 единоразово, удобный UI и автопереключение серверов. Оба требуют иностранный Apple ID, но никак не привязаны к конкретному VPN-провайдеру.",
            },
          ]}
        />

        <HowToList
          id="change-region"
          title="Как сменить регион в iPhone — пошагово"
          steps={[
            { title: "Откройте Настройки", body: "Тапните на свой Apple ID наверху." },
            { title: "Перейдите в «Медиа и покупки»", body: "Выберите «Просмотреть учётную запись», авторизуйтесь по Face ID." },
            { title: "Откройте «Страна/регион»", body: "Тапните «Изменить страну или регион»." },
            { title: "Уберите способ оплаты", body: "Если привязана российская карта — нужно её сначала снять. Останется None / Нет." },
            { title: "Выберите страну", body: "Турция, Казахстан, Армения, Грузия — самые удобные варианты." },
            { title: "Введите адрес", body: "Любой реальный адрес выбранной страны (можно найти в Google Maps)." },
            { title: "Готово", body: "Через 1–2 минуты App Store перезагрузится с интерфейсом нового региона. Все ваши покупки и подписки сохранятся." },
          ]}
          variant="cards"
        />

        <SectionContent
          id="why-not-appstore"
          title="Почему многие VPN пропали из российского App Store"
          intro="С 2022 года Apple удаляет VPN-приложения из App Store России по запросам Роскомнадзора. К 2026 году в RU-регионе осталось менее 10% когда-то доступных VPN."
          blocks={[
            {
              paragraphs: [
                "Приложения «удалены», но не уничтожены — они продолжают работать на iPhone, если вы их уже установили, и доступны в App Store других стран. Поэтому смена региона Apple ID — самый простой способ снова получить доступ.",
                "Альтернатива — универсальные клиенты (V2Box, Streisand, Shadowrocket), которые не привязаны к конкретному провайдеру. Они работают как контейнер для любой VPN-конфигурации, и в App Store России пока остаются доступны.",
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
                Поставить {SITE.name} на iPhone — 30 секунд
              </h2>
              <p className="mt-3 text-zinc-700">
                Откройте {SITE.domain} → активируйте триал → отсканируйте QR-код в Shadowrocket / V2Box / Streisand. Готово, VPN работает.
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
              <div className="font-semibold text-zinc-900">Поддерживаемые клиенты iOS</div>
              <ul className="mt-3 space-y-2">
                <li className="flex items-center gap-2">📱 V2Box (бесплатно)</li>
                <li className="flex items-center gap-2">⚡ Shadowrocket ($2.99)</li>
                <li className="flex items-center gap-2">🛡️ Streisand (бесплатно)</li>
                <li className="flex items-center gap-2">🌐 Hiddify (бесплатно)</li>
              </ul>
            </div>
          </div>
        </section>

        <RelatedPages exclude="/vpn-dlya-iphone/" />

        <Faq items={FAQ_ITEMS} />
      </div>
    </>
  );
}
