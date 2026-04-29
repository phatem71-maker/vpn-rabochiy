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

const TITLE = `Лучшие VPN ${SITE.year} для России — рабочий рейтинг`;
const DESCRIPTION = `Рейтинг рабочих VPN в России ${SITE.year}. Тестируем на МТС, Билайн, Мегафон и Ростелеком. Выбор редакции — ${SITE.name}: VLESS Reality, оплата картой РФ, безлимит.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/" },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    q: `Какой VPN рабочий в России в ${SITE.year} году?`,
    a: `В ${SITE.year} году лучше всего работают VPN на протоколе VLESS Reality — он маскирует трафик под обычный HTTPS и сложно блокируется DPI. Наш выбор — ${SITE.name}: тестируем на МТС, Билайн, Мегафоне и Ростелекоме, скорость до 10 Гбит/с, оплата картой РФ. Триал на день — без привязки карты.`,
  },
  {
    q: "Можно ли оплатить VPN российской картой?",
    a: `Да. ${SITE.name} принимает оплату картой РФ, через СБП, USDT и TON. Большинство зарубежных сервисов оплату из России больше не принимают — это одна из главных причин, почему стоит выбирать сервис с локальной оплатой.`,
  },
  {
    q: "Чем VLESS Reality лучше WireGuard и OpenVPN?",
    a: `WireGuard и OpenVPN определяются провайдерскими DPI как «VPN-трафик» и блокируются. VLESS Reality маскируется под TLS 1.3 рукопожатие реального сайта и проходит через любые фильтры. Это причина, по которой он стабильно работает в РФ в ${SITE.year}.`,
  },
  {
    q: "Сколько стоит ART VPN?",
    a: `Тарифы ART VPN: 1 месяц — 150 ₽, 6 месяцев — 750 ₽ (125 ₽/мес), 12 месяцев — 1290 ₽ (107 ₽/мес). На все тарифы — безлимитный трафик и до 5 устройств одновременно. Триал — 1 день / 1 ГБ бесплатно, без карты.`,
  },
  {
    q: "Безопасно ли пользоваться VPN?",
    a: `Безопасно, если сервис не ведёт логи и юрисдикция не обязывает их хранить. ${SITE.name} работает по политике no-logs и зарегистрирован в Нидерландах. На уровне протокола трафик зашифрован TLS 1.3 + uTLS — расшифровать его в реальном времени невозможно.`,
  },
  {
    q: "Сколько устройств можно подключить?",
    a: `На любом тарифе ${SITE.name} — до 5 одновременных подключений. Один аккаунт подходит для смартфона, ноутбука, рабочего ПК, планшета и телевизора одновременно.`,
  },
  {
    q: "Что делать, если VPN не подключается?",
    a: `Сначала проверьте интернет без VPN. Затем — переключите сервер на другой регион (Нидерланды → Швейцария или наоборот). Если проблема осталась, переустановите конфигурацию через QR-код или напишите в поддержку @artvpn_help — отвечают круглосуточно.`,
  },
];

const PAGE_URL = `${SITE.url}/`;

export default function HomePage() {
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
          breadcrumbJsonLd([{ name: "Главная", url: PAGE_URL }]),
        ]}
      />

      <Hero
        eyebrow={`Обновлено в ${SITE.year}`}
        title={`Лучшие VPN ${SITE.year} в России — рабочие сервисы для iPhone, Android и ПК`}
        intro={`Команда ${SITE.name} протестировала 6 популярных VPN-сервисов на четырёх крупнейших операторах России — МТС, Билайн, Мегафон и Ростелеком. Ниже — честный рейтинг с реальными плюсами, минусами, ценами и инструкциями.`}
      />

      <div className="mx-auto max-w-6xl px-4 md:px-6 py-12 md:py-16 space-y-16">
        <section id="rating" className="scroll-mt-20">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Топ-{SERVICES.length} VPN для России в {SITE.year}
          </h2>
          <p className="mt-3 max-w-3xl text-zinc-700">
            Места распределены по итогам реальных замеров: стабильность подключения у 4 операторов, скорость, пинг до Европы, доступность оплаты из РФ и качество поддержки.
          </p>
          <div className="mt-8 grid gap-5">
            {SERVICES.map((s) => (
              <RatingCard key={s.slug} service={s} />
            ))}
          </div>
        </section>

        <section id="compare" className="scroll-mt-20">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Сравнительная таблица
          </h2>
          <p className="mt-3 text-zinc-700">
            Все ключевые параметры — в одной таблице. Кликабельные имена ведут к подробному обзору ниже.
          </p>
          <div className="mt-6">
            <ComparisonTable services={SERVICES} />
          </div>
        </section>

        <SectionContent
          id="how-to-choose"
          title={`Как выбрать VPN в России в ${SITE.year} году`}
          intro="6 критериев, на которые имеет смысл смотреть в первую очередь — особенно если до этого вы пользовались бесплатными VPN или сервисами «по подписке родителей»."
          blocks={[
            {
              heading: "1. Современный протокол с обходом DPI",
              paragraphs: [
                "С 2024 года Роскомнадзор и операторы научились распознавать WireGuard, OpenVPN и IKEv2. Эти протоколы блокируются на уровне DPI — VPN либо не подключается, либо разрывается через 1–2 минуты.",
                "Стабильно работают только маскирующиеся протоколы: VLESS Reality, Shadowsocks 2022, AmneziaWG. ART VPN использует VLESS Reality + uTLS — это самая надёжная комбинация на 2026 год.",
              ],
            },
            {
              heading: "2. Оплата российской картой и через СБП",
              paragraphs: [
                "PayPal, Stripe, Apple Pay у иностранных VPN не работают для пользователей из РФ. Реальный выбор — сервисы с интеграцией СБП, российских эквайеров и крипты.",
              ],
            },
            {
              heading: "3. Серверы рядом — низкий пинг",
              paragraphs: [
                "Для видеозвонков и игр пинг до сервера должен быть 30–60 мс. Это значит, что серверы должны быть в Нидерландах, Германии, Финляндии или Швейцарии. Сервера в США добавляют 100–150 мс задержки.",
              ],
            },
            {
              heading: "4. Kill Switch и DNS-leak protection",
              paragraphs: [
                "Если VPN-туннель внезапно отвалился, без Kill Switch ваш трафик пойдёт через провайдера в открытом виде. Современные клиенты (Hiddify, Streisand, v2rayNG) умеют это.",
              ],
            },
            {
              heading: "5. Политика логов и юрисдикция",
              paragraphs: [
                "Идеально — no-logs + юрисдикция вне 14-Eyes (Нидерланды, Швейцария, Сейшелы, Британские Виргинские острова). Если в сервисе требуют паспорт или номер телефона — это красный флаг.",
              ],
            },
            {
              heading: "6. Бесплатный триал без карты",
              paragraphs: [
                "Не платите вперёд. Хороший сервис даст попробовать без привязки карты — у ART VPN это 1 день / 1 ГБ. Если за это время не работает — возврат не понадобится.",
              ],
            },
          ]}
        />

        <section id="reviews" className="scroll-mt-20">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
            Подробные обзоры сервисов
          </h2>
          <p className="mt-3 text-zinc-700">
            Полные параметры, плюсы и минусы каждого VPN из рейтинга.
          </p>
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
                Готовы начать? Попробуйте {SITE.name} бесплатно
              </h2>
              <p className="mt-3 text-zinc-700">
                {SITE.pricing.trial}. Подключение в один тап через QR. Без рекламы и слежки. Если что-то не подойдёт — напишите в Telegram, отвечаем 24/7.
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

        <RelatedPages exclude="/" />

        <Faq items={FAQ_ITEMS} />
      </div>
    </>
  );
}
