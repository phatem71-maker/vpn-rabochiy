import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { RatingCard } from "@/components/RatingCard";
import { ServiceReview } from "@/components/ServiceReview";
import { ComparisonTable } from "@/components/ComparisonTable";
import { Faq, type FaqItem } from "@/components/Faq";
import { RelatedPages } from "@/components/RelatedPages";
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

const TITLE = `Рабочие VPN ${SITE.year} в России — топ сервисов`;
const DESCRIPTION = `Какие VPN реально работают в России в ${SITE.year}. 6 сервисов протестированы на МТС, Билайн, Мегафоне и Ростелекоме. Цены, протоколы, оплата российской картой.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/rabochie-vpn/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/rabochie-vpn/" },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    q: `Какие VPN рабочие в России в ${SITE.year} году?`,
    a: `В ${SITE.year} стабильно работают сервисы на современных протоколах с обфускацией: VLESS Reality, Shadowsocks 2022, AmneziaWG. Из готовых сервисов в нашем тесте лучше всех показал себя ${SITE.name} — 100% аптайм на четырёх крупных операторах РФ за квартал.`,
  },
  {
    q: "Почему многие VPN перестали работать в России?",
    a: "С 2024 года Роскомнадзор использует TSPU — оборудование DPI у каждого оператора. Оно распознаёт «технические протоколы» VPN (WireGuard, OpenVPN, IKEv2) и блокирует или замедляет их. Не блокируются только протоколы, маскирующиеся под настоящий HTTPS-трафик.",
  },
  {
    q: "Что такое VLESS Reality простыми словами",
    a: "Это протокол, который при установке соединения притворяется обычным сайтом (например, www.cloudflare.com). DPI видит легитимное TLS-рукопожатие к реальному сайту и пропускает трафик. Внутри — зашифрованный VPN-туннель.",
  },
  {
    q: "Бесплатные VPN — рабочие?",
    a: "Большинство бесплатных VPN либо не работают в РФ (используют WireGuard/OpenVPN), либо живут за счёт продажи данных пользователей. Если нужен надёжный канал — берите платный сервис с триалом. Триал ART VPN — 1 день, 1 ГБ, без карты.",
  },
  {
    q: "Сколько стоит рабочий VPN в России",
    a: `Адекватный диапазон — 100–300 ₽/мес. ${SITE.name}: 150 ₽/мес при покупке на месяц, 107 ₽/мес при покупке годового тарифа. Это ниже среднего по рынку — большинство зарубежных VPN сейчас стоят 300–800 ₽/мес.`,
  },
  {
    q: "Чем отличается рабочий VPN от нерабочего",
    a: "Рабочий: подключается за 1–3 секунды, не разрывается, держит скорость от 30 Мбит/с, открывает YouTube без буферизации, работает на Wi-Fi и сотовом. Нерабочий: подключается через раз, рвётся каждые 1–2 минуты, скорость падает до 1–5 Мбит/с, YouTube тормозит.",
  },
  {
    q: "Как проверить, что VPN рабочий",
    a: "После подключения откройте 2ip.ru — IP должен быть зарубежным. Откройте YouTube любое видео в 1080p — должно играть без буферизации. Запустите fast.com — скорость 30+ Мбит/с. Если все три условия выполнены — сервис рабочий.",
  },
  {
    q: "Какой VPN-клиент поставить",
    a: "Под VLESS Reality (рекомендуем) — V2Box (iOS), V2RayNG (Android), Hiddify (все платформы), Streisand (iOS). Все бесплатные. Конфигурация ART VPN добавляется одним QR-кодом из личного кабинета.",
  },
];

const PAGE_URL = `${SITE.url}/rabochie-vpn/`;

export default function RabochieVpnPage() {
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
            { name: "Рабочие VPN", url: PAGE_URL },
          ]),
        ]}
      />

      <Hero
        eyebrow={`Тесты ${SITE.year} · реальные замеры`}
        title={`Рабочие VPN в России ${SITE.year} — какие сервисы точно работают`}
        intro={`Список из 6 VPN-сервисов, которые мы лично тестировали на тарифах МТС, Билайн, Мегафон и Ростелеком в течение последнего квартала. Каждый — пробит на стабильность, скорость, оплату из РФ и реальный аптайм.`}
      />

      <div className="mx-auto max-w-6xl px-4 md:px-6 py-12 md:py-16 space-y-16">
        <SectionContent
          id="why-not-working"
          title="Почему обычные VPN перестали работать в России"
          intro="С конца 2023 года Роскомнадзор начал массово блокировать VPN на уровне DPI. К 2026 году картина такая:"
          blocks={[
            {
              bullets: [
                "WireGuard, OpenVPN, IKEv2 — определяются DPI и блокируются у большинства провайдеров.",
                "Прозрачные протоколы (без обфускации) не работают совсем или работают 1–2 минуты до разрыва.",
                "Иностранные сервисы (NordVPN, ExpressVPN, Surfshark) либо ушли с рынка РФ, либо не принимают оплату.",
                "Серверы в США/Азии добавляют 100+ мс пинга — игры и видеозвонки страдают.",
              ],
              paragraphs: [
                "Реально работают только сервисы, которые: 1) используют маскирующиеся протоколы (VLESS Reality, Shadowsocks 2022, AmneziaWG); 2) держат серверы в ЕС с пингом 30–60 мс до РФ; 3) принимают оплату российскими методами.",
              ],
            },
          ]}
        />

        <section id="rating" className="scroll-mt-20">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Рейтинг рабочих VPN — топ-{SERVICES.length} в {SITE.year}
          </h2>
          <p className="mt-3 max-w-3xl text-zinc-700">
            По итогам тестов на четырёх крупнейших операторах РФ. Места — по совокупности стабильности, скорости и доступности оплаты.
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

        <SectionContent
          id="checklist"
          title={`Как отличить рабочий VPN от нерабочего за 5 минут`}
          intro="Чек-лист, по которому имеет смысл проверять любой сервис, прежде чем платить за подписку."
          blocks={[
            {
              heading: "1. Современный протокол с обфускацией",
              paragraphs: [
                "В описании должно быть явно указано: VLESS Reality, Shadowsocks 2022, AmneziaWG. Если только «WireGuard» или «OpenVPN» — в РФ работать не будет, или будет с разрывами.",
              ],
            },
            {
              heading: "2. Серверы в ЕС, не дальше",
              paragraphs: [
                "Низкий пинг = плавный YouTube и видеозвонки. Серверы в Нидерландах, Германии, Швейцарии, Финляндии — оптимально. Сервера в США добавляют 100–150 мс задержки.",
              ],
            },
            {
              heading: "3. Оплата из РФ",
              paragraphs: [
                "Если сайт принимает только PayPal/Stripe — не подходит. Нужен СБП, карта РФ или крипта. ART VPN принимает все три варианта.",
              ],
            },
            {
              heading: "4. Триал без привязки карты",
              paragraphs: [
                "Хороший сервис даст попробовать без карты — проверить лично, что VPN работает у вас. У ART VPN — 1 день / 1 ГБ.",
              ],
            },
            {
              heading: "5. Реальная поддержка в Telegram",
              paragraphs: [
                "Не email-форма «ответим за 48 часов», а живой канал, где отвечают за минуты. У ART VPN — @artvpn_help, 24/7.",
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
                Попробовать рабочий VPN — {SITE.name}
              </h2>
              <p className="mt-3 text-zinc-700">
                {SITE.pricing.trial}. Подключение в 1 тап, оплата картой РФ или СБП, серверы в ЕС, поддержка в Telegram 24/7.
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
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold text-zinc-500">Тарифы</div>
              <ul className="mt-3 divide-y divide-zinc-100">
                {Object.entries(SITE.pricing).slice(0, 3).map(([k, v]) => {
                  if (typeof v === "string") return null;
                  return (
                    <li key={k} className="flex items-baseline justify-between py-2">
                      <span className="text-zinc-700">{v.label}</span>
                      <span className="font-semibold text-zinc-900">
                        {v.price} ₽{" "}
                        <span className="text-xs font-normal text-zinc-500">
                          ({v.perMonth} ₽/мес)
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        <RelatedPages exclude="/rabochie-vpn/" />

        <Faq items={FAQ_ITEMS} />
      </div>
    </>
  );
}
